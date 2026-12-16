REVOKE EXECUTE ON FUNCTION public.exec_sql(text) FROM PUBLIC, anon;
GRANT EXECUTE ON FUNCTION public.exec_sql(text) TO authenticated, service_role;

REVOKE EXECUTE ON FUNCTION public._i276_q(text) FROM PUBLIC, anon, authenticated;
REVOKE EXECUTE ON FUNCTION public.xq(text) FROM PUBLIC, anon, authenticated;