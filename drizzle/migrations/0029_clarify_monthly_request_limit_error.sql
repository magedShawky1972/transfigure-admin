CREATE OR REPLACE FUNCTION public.enforce_monthly_delay_early_leave_limit()
RETURNS trigger LANGUAGE plpgsql SECURITY DEFINER SET search_path = public AS $$
DECLARE month_start date; used_count integer;
BEGIN
  IF NEW.request_type NOT IN ('delay', 'early_leave') OR NEW.status IN ('rejected', 'cancelled') THEN RETURN NEW; END IF;
  IF TG_OP = 'UPDATE' THEN
    IF OLD.request_type IN ('delay', 'early_leave') AND OLD.status NOT IN ('rejected', 'cancelled') AND OLD.employee_id = NEW.employee_id
      AND (OLD.delay_date IS NOT DISTINCT FROM NEW.delay_date OR date_trunc('month', OLD.delay_date) = date_trunc('month', NEW.delay_date)) THEN RETURN NEW; END IF;
  END IF;
  IF NEW.delay_date IS NULL THEN RAISE EXCEPTION USING ERRCODE = '23514', MESSAGE = 'Select a date for the Delay or Early Leave request.'; END IF;
  PERFORM id FROM public.employees WHERE id = NEW.employee_id FOR UPDATE;
  month_start := date_trunc('month', NEW.delay_date)::date;
  SELECT count(*) INTO used_count FROM public.employee_requests r
  WHERE r.employee_id = NEW.employee_id AND r.request_type IN ('delay', 'early_leave') AND r.status NOT IN ('rejected', 'cancelled')
    AND r.delay_date >= month_start AND r.delay_date < (month_start + interval '1 month')::date AND r.id IS DISTINCT FROM NEW.id;
  IF used_count >= 2 THEN RAISE EXCEPTION USING ERRCODE = '23514', MESSAGE = 'This request exceeds the monthly limit. Only 2 combined Delay and Early Leave requests are allowed per employee per calendar month. Pending and approved requests count; rejected and cancelled requests do not.'; END IF;
  RETURN NEW;
END;
$$;