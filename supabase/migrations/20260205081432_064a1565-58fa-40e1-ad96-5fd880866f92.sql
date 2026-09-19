-- Allow public users to create bookings via the website
-- This is safe because:
-- 1. We only allow INSERT (no read/update/delete)
-- 2. We enforce source = 'website' for public bookings
-- 3. All other fields are validated in the application

CREATE POLICY "Public can create website bookings" 
ON public.bookings 
FOR INSERT 
WITH CHECK (source = 'website');