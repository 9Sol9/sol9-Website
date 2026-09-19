-- Drop old constraint and add new one that includes 'website'
ALTER TABLE public.bookings DROP CONSTRAINT bookings_source_check;

ALTER TABLE public.bookings ADD CONSTRAINT bookings_source_check 
  CHECK (source = ANY (ARRAY['admin'::text, 'public'::text, 'website'::text]));