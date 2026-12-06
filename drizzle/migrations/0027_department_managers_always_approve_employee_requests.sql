DROP POLICY IF EXISTS "Dept managers can view department requests" ON public.employee_requests;
CREATE POLICY "Dept managers can view department requests"
ON public.employee_requests
FOR SELECT
TO authenticated
USING (
  department_id IN (
    SELECT da.department_id
    FROM public.department_admins da
    WHERE da.user_id = auth.uid()
      AND (da.approve_employee_request = true OR da.is_department_manager = true)
  )
);

DROP POLICY IF EXISTS "Dept managers can update department requests" ON public.employee_requests;
CREATE POLICY "Dept managers can update department requests"
ON public.employee_requests
FOR UPDATE
TO authenticated
USING (
  department_id IN (
    SELECT da.department_id
    FROM public.department_admins da
    WHERE da.user_id = auth.uid()
      AND (da.approve_employee_request = true OR da.is_department_manager = true)
  )
);

DROP POLICY IF EXISTS "Employees and managers can create requests" ON public.employee_requests;
CREATE POLICY "Employees and managers can create requests"
ON public.employee_requests
FOR INSERT
TO authenticated
WITH CHECK (
  employee_id IN (
    SELECT e.id FROM public.employees e WHERE e.user_id = auth.uid()
  )
  OR department_id IN (
    SELECT da.department_id
    FROM public.department_admins da
    WHERE da.user_id = auth.uid()
      AND (da.approve_employee_request = true OR da.is_department_manager = true)
  )
  OR EXISTS (
    SELECT 1 FROM public.hr_managers hm
    WHERE hm.user_id = auth.uid() AND hm.is_active = true
  )
  OR EXISTS (
    SELECT 1 FROM public.user_roles ur
    WHERE ur.user_id = auth.uid() AND ur.role = 'admin'::app_role
  )
);