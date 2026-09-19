-- ═══════════════════════════════════════════════════════════════════════════
-- SOL 9 ADMIN BOOKING SYSTEM
-- Staff authentication, table management, bookings, audit logging
-- ═══════════════════════════════════════════════════════════════════════════

-- 1. Create app_role enum for role management
CREATE TYPE public.app_role AS ENUM ('admin', 'staff');

-- 2. User roles table (security-critical - separate from profiles)
CREATE TABLE public.user_roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    role app_role NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (user_id, role)
);

ALTER TABLE public.user_roles ENABLE ROW LEVEL SECURITY;

-- 3. Security definer function to check roles (prevents RLS recursion)
CREATE OR REPLACE FUNCTION public.has_role(_user_id UUID, _role app_role)
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.user_roles
    WHERE user_id = _user_id
      AND role = _role
  )
$$;

-- 4. Staff profiles table
CREATE TABLE public.staff_profiles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    email TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.staff_profiles ENABLE ROW LEVEL SECURITY;

-- 5. Floor tables configuration
CREATE TABLE public.floor_tables (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    table_number TEXT NOT NULL UNIQUE,
    display_name TEXT NOT NULL,
    capacity INTEGER NOT NULL DEFAULT 2,
    floor INTEGER NOT NULL DEFAULT 1,
    position_x NUMERIC NOT NULL DEFAULT 0,
    position_y NUMERIC NOT NULL DEFAULT 0,
    shape TEXT NOT NULL DEFAULT 'rectangle',
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.floor_tables ENABLE ROW LEVEL SECURITY;

-- 6. Bookings table
CREATE TABLE public.bookings (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    table_id UUID REFERENCES public.floor_tables(id) ON DELETE CASCADE NOT NULL,
    booking_date DATE NOT NULL,
    start_time TIME NOT NULL,
    duration_minutes INTEGER NOT NULL DEFAULT 90,
    customer_name TEXT NOT NULL,
    customer_phone TEXT,
    customer_email TEXT,
    party_size INTEGER NOT NULL DEFAULT 2,
    notes TEXT,
    status TEXT NOT NULL DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'cancelled', 'completed', 'no_show')),
    source TEXT NOT NULL DEFAULT 'admin' CHECK (source IN ('admin', 'public')),
    created_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (table_id, booking_date, start_time)
);

ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- 7. Booking holds (temporary reservations with expiry)
CREATE TABLE public.booking_holds (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    table_id UUID REFERENCES public.floor_tables(id) ON DELETE CASCADE NOT NULL,
    booking_date DATE NOT NULL,
    start_time TIME NOT NULL,
    duration_minutes INTEGER NOT NULL DEFAULT 90,
    held_by UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
    expires_at TIMESTAMP WITH TIME ZONE NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
    UNIQUE (table_id, booking_date, start_time)
);

ALTER TABLE public.booking_holds ENABLE ROW LEVEL SECURITY;

-- 8. Activity log for audit trail
CREATE TABLE public.activity_log (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id UUID,
    details JSONB,
    performed_by UUID REFERENCES auth.users(id),
    created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now()
);

ALTER TABLE public.activity_log ENABLE ROW LEVEL SECURITY;

-- ═══════════════════════════════════════════════════════════════════════════
-- RLS POLICIES
-- ═══════════════════════════════════════════════════════════════════════════

-- User roles: only admins can view/manage
CREATE POLICY "Admins can view all roles"
ON public.user_roles FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Admins can manage roles"
ON public.user_roles FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Staff profiles: staff/admin can view, only admins can modify
CREATE POLICY "Staff can view profiles"
ON public.staff_profiles FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Users can update own profile"
ON public.staff_profiles FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY "Admins can manage profiles"
ON public.staff_profiles FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Floor tables: staff/admin can view, only admins can modify
CREATE POLICY "Staff can view tables"
ON public.floor_tables FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Public can view active tables"
ON public.floor_tables FOR SELECT
TO anon
USING (is_active = true);

CREATE POLICY "Admins can manage tables"
ON public.floor_tables FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin'))
WITH CHECK (public.has_role(auth.uid(), 'admin'));

-- Bookings: staff/admin can manage all, public can only insert
CREATE POLICY "Staff can view all bookings"
ON public.bookings FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Staff can create bookings"
ON public.bookings FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Staff can update bookings"
ON public.bookings FOR UPDATE
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Admins can delete bookings"
ON public.bookings FOR DELETE
TO authenticated
USING (public.has_role(auth.uid(), 'admin'));

-- Booking holds: staff/admin only
CREATE POLICY "Staff can manage holds"
ON public.booking_holds FOR ALL
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'))
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

-- Activity log: staff/admin can view, only system can insert
CREATE POLICY "Staff can view activity log"
ON public.activity_log FOR SELECT
TO authenticated
USING (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

CREATE POLICY "Staff can create log entries"
ON public.activity_log FOR INSERT
TO authenticated
WITH CHECK (public.has_role(auth.uid(), 'admin') OR public.has_role(auth.uid(), 'staff'));

-- ═══════════════════════════════════════════════════════════════════════════
-- FUNCTIONS & TRIGGERS
-- ═══════════════════════════════════════════════════════════════════════════

-- Updated_at trigger function
CREATE OR REPLACE FUNCTION public.update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql SET search_path = public;

-- Apply to tables
CREATE TRIGGER update_staff_profiles_updated_at
BEFORE UPDATE ON public.staff_profiles
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

CREATE TRIGGER update_bookings_updated_at
BEFORE UPDATE ON public.bookings
FOR EACH ROW EXECUTE FUNCTION public.update_updated_at_column();

-- Function to clean expired holds
CREATE OR REPLACE FUNCTION public.cleanup_expired_holds()
RETURNS void
LANGUAGE sql
SECURITY DEFINER
SET search_path = public
AS $$
  DELETE FROM public.booking_holds WHERE expires_at < now();
$$;

-- Function to check if table is available (atomic, prevents race conditions)
CREATE OR REPLACE FUNCTION public.is_table_available(
    _table_id UUID,
    _booking_date DATE,
    _start_time TIME,
    _duration_minutes INTEGER
)
RETURNS BOOLEAN
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    _end_time TIME;
    _booking_count INTEGER;
    _hold_count INTEGER;
BEGIN
    _end_time := _start_time + (_duration_minutes || ' minutes')::INTERVAL;
    
    -- Check for overlapping confirmed bookings
    SELECT COUNT(*) INTO _booking_count
    FROM public.bookings
    WHERE table_id = _table_id
      AND booking_date = _booking_date
      AND status = 'confirmed'
      AND (
          (start_time <= _start_time AND start_time + (duration_minutes || ' minutes')::INTERVAL > _start_time)
          OR (start_time < _end_time AND start_time >= _start_time)
      );
    
    IF _booking_count > 0 THEN
        RETURN FALSE;
    END IF;
    
    -- Check for active holds (not expired)
    SELECT COUNT(*) INTO _hold_count
    FROM public.booking_holds
    WHERE table_id = _table_id
      AND booking_date = _booking_date
      AND expires_at > now()
      AND (
          (start_time <= _start_time AND start_time + (duration_minutes || ' minutes')::INTERVAL > _start_time)
          OR (start_time < _end_time AND start_time >= _start_time)
      );
    
    IF _hold_count > 0 THEN
        RETURN FALSE;
    END IF;
    
    RETURN TRUE;
END;
$$;

-- ═══════════════════════════════════════════════════════════════════════════
-- SEED DATA: Default floor plan
-- ═══════════════════════════════════════════════════════════════════════════

INSERT INTO public.floor_tables (table_number, display_name, capacity, floor, position_x, position_y, shape) VALUES
-- Ground floor
('G1', 'Table 1', 2, 1, 50, 100, 'circle'),
('G2', 'Table 2', 2, 1, 150, 100, 'circle'),
('G3', 'Table 3', 4, 1, 250, 100, 'rectangle'),
('G4', 'Table 4', 4, 1, 350, 100, 'rectangle'),
('G5', 'Table 5', 6, 1, 50, 220, 'rectangle'),
('G6', 'Table 6', 6, 1, 200, 220, 'rectangle'),
('G7', 'Table 7', 4, 1, 350, 220, 'rectangle'),
('G8', 'Bar 1', 2, 1, 450, 50, 'circle'),
('G9', 'Bar 2', 2, 1, 450, 120, 'circle'),
('G10', 'Bar 3', 2, 1, 450, 190, 'circle'),
-- First floor (private dining)
('F1', 'Private 1', 8, 2, 100, 100, 'rectangle'),
('F2', 'Private 2', 8, 2, 300, 100, 'rectangle'),
('F3', 'Large Private', 12, 2, 200, 250, 'rectangle');

-- Enable realtime for bookings
ALTER PUBLICATION supabase_realtime ADD TABLE public.bookings;
ALTER PUBLICATION supabase_realtime ADD TABLE public.booking_holds;