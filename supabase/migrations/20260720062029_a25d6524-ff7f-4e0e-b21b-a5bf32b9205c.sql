-- Drop the helper function that was only used by the removed staff portal
DROP FUNCTION IF EXISTS public.has_role(uuid, public.app_role) CASCADE;