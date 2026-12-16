// Blocks or restores sign-in for accounts. A blocked account cannot sign in or
// renew its session; nothing is deleted, so the account stays as evidence.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";
import { z } from "https://esm.sh/zod@3.23.8";
import { corsHeaders } from "../_shared/cors.ts";

const Body = z.object({
  user_ids: z.array(z.string().uuid()).min(1).max(50),
  blocked: z.boolean(),
});

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, "Content-Type": "application/json" } });

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders });
  if (req.method !== "POST") return json({ error: "Method not allowed" }, 405);

  try {
    const admin = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, {
      auth: { autoRefreshToken: false, persistSession: false },
    });

    const token = (req.headers.get("Authorization") || "").replace("Bearer ", "");
    if (!token) return json({ error: "Unauthorized" }, 401);
    const { data: { user }, error: authError } = await admin.auth.getUser(token);
    if (authError || !user) return json({ error: "Unauthorized" }, 401);
    const { data: isAdmin } = await admin.rpc("has_role", { _user_id: user.id, _role: "admin" });
    if (!isAdmin) return json({ error: "Forbidden - Admin access required" }, 403);

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const { user_ids, blocked } = parsed.data;
    if (blocked && user_ids.includes(user.id)) return json({ error: "You cannot block your own account" }, 400);

    const results: { user_id: string; ok: boolean; error?: string }[] = [];
    for (const id of user_ids) {
      const { error } = await admin.auth.admin.updateUserById(id, { ban_duration: blocked ? "876000h" : "none" });
      if (!error) await admin.from("profiles").update({ is_active: !blocked }).eq("user_id", id);
      results.push({ user_id: id, ok: !error, error: error?.message });
    }
    return json({ blocked, results });
  } catch (e) {
    return json({ error: (e as Error).message }, 500);
  }
});
