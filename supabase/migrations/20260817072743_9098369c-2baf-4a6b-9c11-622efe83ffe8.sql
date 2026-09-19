DROP FUNCTION IF EXISTS public.is_table_available(uuid, date, time without time zone, integer);
DROP FUNCTION IF EXISTS public.cleanup_expired_holds();
REVOKE EXECUTE ON FUNCTION public.update_updated_at_column() FROM anon, authenticated, PUBLIC;

DROP POLICY IF EXISTS "Anyone can subscribe to newsletter" ON public.newsletter_subscribers;
REVOKE ALL ON public.newsletter_subscribers FROM anon, authenticated;
REVOKE ALL ON public.activity_log FROM anon, authenticated;
GRANT ALL ON public.newsletter_subscribers TO service_role;
GRANT ALL ON public.activity_log TO service_role;