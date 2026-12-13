CREATE INDEX IF NOT EXISTS employee_requests_monthly_delay_limit_idx ON public.employee_requests(employee_id, delay_date) WHERE request_type IN ('delay', 'early_leave') AND status NOT IN ('rejected', 'cancelled');

CREATE OR REPLACE FUNCTION public.enforce_monthly_delay_early_leave_limit()
RETURNS trigger
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
  month_start date;
  used_count integer;
BEGIN
  IF NEW.request_type NOT IN ('delay', 'early_leave') OR NEW.status IN ('rejected', 'cancelled') THEN
    RETURN NEW;
  END IF;

  -- Existing counted requests may progress through approval without consuming a new slot.
  IF TG_OP = 'UPDATE' THEN
    IF OLD.request_type IN ('delay', 'early_leave')
      AND OLD.status NOT IN ('rejected', 'cancelled')
      AND OLD.employee_id = NEW.employee_id
      AND (OLD.delay_date IS NOT DISTINCT FROM NEW.delay_date
        OR date_trunc('month', OLD.delay_date) = date_trunc('month', NEW.delay_date)) THEN
      RETURN NEW;
    END IF;
  END IF;

  IF NEW.delay_date IS NULL THEN
    RAISE EXCEPTION USING ERRCODE = '23514', MESSAGE = 'Select a date for the Delay or Early Leave request.';
  END IF;

  -- Serialize allowance checks for the employee, including submissions on their behalf.
  PERFORM id FROM public.employees WHERE id = NEW.employee_id FOR UPDATE;
  month_start := date_trunc('month', NEW.delay_date)::date;
  SELECT count(*) INTO used_count
  FROM public.employee_requests r
  WHERE r.employee_id = NEW.employee_id
    AND r.request_type IN ('delay', 'early_leave')
    AND r.status NOT IN ('rejected', 'cancelled')
    AND r.delay_date >= month_start
    AND r.delay_date < (month_start + interval '1 month')::date
    AND r.id IS DISTINCT FROM NEW.id;

  IF used_count >= 2 THEN
    RAISE EXCEPTION USING ERRCODE = '23514', MESSAGE =
      'Monthly limit reached: only 2 combined Delay and Early Leave requests are allowed per employee per calendar month. Pending and approved requests count; rejected and cancelled requests do not.';
  END IF;
  RETURN NEW;
END;
$$;
REVOKE ALL ON FUNCTION public.enforce_monthly_delay_early_leave_limit() FROM PUBLIC, anon, authenticated;
CREATE TRIGGER enforce_monthly_delay_early_leave_limit
BEFORE INSERT OR UPDATE OF employee_id, request_type, delay_date, status
ON public.employee_requests
FOR EACH ROW EXECUTE FUNCTION public.enforce_monthly_delay_early_leave_limit();