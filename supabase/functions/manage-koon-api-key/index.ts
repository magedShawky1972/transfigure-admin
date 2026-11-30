import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3.23.8';

const BodySchema = z.object({
  environment: z.enum(['test', 'production']),
  apiKey: z.string().trim().min(20).max(512).regex(/^\S+$/).optional(),
});
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), {
  status,
  headers: { ...corsHeaders, 'Content-Type': 'application/json' },
});
const mask = (key?: string | null) => key ? `${'•'.repeat(8)}${key.slice(-4)}` : null;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (!['GET', 'POST'].includes(req.method)) return json({ error: 'Method not allowed' }, 405);

  try {
    const supabaseAdmin = createClient(
      Deno.env.get('SUPABASE_URL') ?? '',
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      { auth: { autoRefreshToken: false, persistSession: false } },
    );
    const authHeader = req.headers.get('Authorization');
    if (!authHeader?.startsWith('Bearer ')) return json({ error: 'Unauthorized' }, 401);
    const { data: userData, error: userError } = await supabaseAdmin.auth.getUser(authHeader.slice(7));
    if (userError || !userData.user) return json({ error: 'Unauthorized' }, 401);
    const { data: isAdmin, error: roleError } = await supabaseAdmin.rpc('has_role', { _user_id: userData.user.id, _role: 'admin' });
    if (roleError) throw roleError;
    if (!isAdmin) return json({ error: 'Forbidden: Admin access required' }, 403);

    const read = async () => {
      const { data, error } = await supabaseAdmin.from('koon_settings')
        .select('environment, test_api_key, production_api_key, updated_at').eq('id', true).maybeSingle();
      if (error) throw error;
      return {
        environment: data?.environment === 'production' ? 'production' : 'test',
        test: { configured: Boolean(data?.test_api_key), masked: mask(data?.test_api_key) },
        production: { configured: Boolean(data?.production_api_key), masked: mask(data?.production_api_key) },
        updated_at: data?.updated_at ?? null,
      };
    };

    if (req.method === 'GET') return json(await read());

    const raw = await req.json().catch(() => null);
    if (raw && (raw.reveal === 'test' || raw.reveal === 'production')) {
      // Admin-only, on-demand reveal of a saved key for the System Configuration show icon.
      const { data, error } = await supabaseAdmin.from('koon_settings')
        .select('test_api_key, production_api_key').eq('id', true).maybeSingle();
      if (error) throw error;
      const key = raw.reveal === 'production' ? data?.production_api_key : data?.test_api_key;
      if (!key) return json({ error: 'No key saved for this environment' }, 404);
      return json({ apiKey: key });
    }

    const parsed = BodySchema.safeParse(raw);
    if (!parsed.success) return json({ error: 'Enter a valid KOON API key (at least 20 characters, no spaces)' }, 400);
    const { environment, apiKey } = parsed.data;
    const current = await read();
    if (!apiKey && !current[environment].configured) {
      return json({ error: `Save a ${environment === 'production' ? 'Production' : 'Test'} API key before switching to it` }, 400);
    }
    const row: Record<string, unknown> = { id: true, environment, updated_at: new Date().toISOString(), updated_by: userData.user.id };
    if (apiKey) row[environment === 'production' ? 'production_api_key' : 'test_api_key'] = apiKey;
    const { data, error } = await supabaseAdmin.from('koon_settings').upsert(row, { onConflict: 'id' }).select('id');
    if (error) throw error;
    if (!data?.length) return json({ error: 'The KOON settings could not be saved' }, 500);
    return json(await read());
  } catch (error) {
    console.error('KOON settings operation failed:', error instanceof Error ? error.message : (error as any)?.message ?? 'Unknown error');
    return json({ error: error instanceof Error ? error.message : (error as any)?.message ?? 'KOON settings operation failed' }, 500);
  }
});
