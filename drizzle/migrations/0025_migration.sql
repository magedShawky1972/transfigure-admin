ALTER TABLE public.koon_settings
  ADD COLUMN IF NOT EXISTS test_api_key text,
  ADD COLUMN IF NOT EXISTS production_api_key text,
  ADD COLUMN IF NOT EXISTS environment text NOT NULL DEFAULT 'test' CHECK (environment IN ('test','production'));
UPDATE public.koon_settings SET test_api_key = api_key WHERE test_api_key IS NULL AND api_key IS NOT NULL AND api_key <> '';