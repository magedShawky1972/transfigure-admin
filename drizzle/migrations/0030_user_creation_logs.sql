CREATE TABLE public.user_creation_logs (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid NOT NULL UNIQUE,
  email text,
  source text NOT NULL DEFAULT 'api' CHECK (source IN ('app', 'guest_invite', 'api', 'legacy')),
  channel text,
  created_by uuid,
  created_by_name text,
  ip_address text,
  user_agent text,
  created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX user_creation_logs_created_at_idx ON public.user_creation_logs (created_at DESC);

GRANT SELECT ON public.user_creation_logs TO authenticated;
GRANT ALL ON public.user_creation_logs TO service_role;

ALTER TABLE public.user_creation_logs ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Admins can view user creation logs"
  ON public.user_creation_logs FOR SELECT TO authenticated
  USING ((select public.has_role((select auth.uid()), 'admin'::public.app_role)));

-- Existing accounts: creator and IP were never recorded.
INSERT INTO public.user_creation_logs (user_id, email, source, channel, created_at)
SELECT p.user_id, p.email,
       CASE WHEN p.email ~* '^artx[0-9]+@maildrop\.cc$' THEN 'api' ELSE 'legacy' END,
       CASE WHEN p.email ~* '^artx[0-9]+@maildrop\.cc$' THEN 'Direct sign-up API (outside Edara)' ELSE 'Created before logging started' END,
       p.created_at
FROM public.profiles p
WHERE p.user_id IS NOT NULL
ON CONFLICT (user_id) DO NOTHING;

-- Every new account gets an entry at creation; Edara's own creation paths then
-- complete it with the creator and IP. An entry left as 'api' was created outside the app.
CREATE OR REPLACE FUNCTION public.log_user_creation()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  _headers jsonb;
BEGIN
  BEGIN
    _headers := nullif(current_setting('request.headers', true), '')::jsonb;
  EXCEPTION WHEN OTHERS THEN
    _headers := NULL;
  END;

  BEGIN
    INSERT INTO public.user_creation_logs (user_id, email, source, channel, ip_address, user_agent)
    VALUES (
      NEW.user_id,
      NEW.email,
      'api',
      'Direct API (outside Edara)',
      nullif(trim(split_part(coalesce(_headers->>'x-forwarded-for', ''), ',', 1)), ''),
      _headers->>'user-agent'
    )
    ON CONFLICT (user_id) DO NOTHING;
  EXCEPTION WHEN OTHERS THEN
    -- Logging must never block account creation.
    NULL;
  END;
  RETURN NEW;
END;
$$;

REVOKE EXECUTE ON FUNCTION public.log_user_creation() FROM public, anon, authenticated;

CREATE TRIGGER log_user_creation_after_profile_insert
AFTER INSERT ON public.profiles
FOR EACH ROW EXECUTE FUNCTION public.log_user_creation();