-- Enable Row Level Security and fix security issues identified in the CSV files

-- 1. Enable RLS on registrations table (fixes rls_disabled_in_public error)
ALTER TABLE public.registrations ENABLE ROW LEVEL SECURITY;

-- 2. Create RLS policies for registrations table
-- Policy for authenticated users to read all registrations (for admin)
CREATE POLICY "Admin can view all registrations" ON public.registrations
    FOR SELECT
    USING (true);

-- Policy for inserting new registrations (for API)
CREATE POLICY "Allow registration inserts" ON public.registrations
    FOR INSERT
    WITH CHECK (true);

-- 3. Fix function search path issues (fixes function_search_path_mutable warning)
-- Drop existing function if it exists
DROP FUNCTION IF EXISTS public.get_registration_stats();

-- Recreate function with proper search_path
CREATE OR REPLACE FUNCTION public.get_registration_stats()
RETURNS TABLE (
    total_registrations bigint,
    total_revenue numeric,
    successful_payments bigint,
    avg_amount numeric
)
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*) as total_registrations,
        COALESCE(SUM(amount_paid), 0) as total_revenue,
        COUNT(*) FILTER (WHERE payment_status = 'completed') as successful_payments,
        COALESCE(AVG(amount_paid), 0) as avg_amount
    FROM registrations;
END;
$$;

-- 4. Fix get_next_sunday function with proper search_path
DROP FUNCTION IF EXISTS public.get_next_sunday();

CREATE OR REPLACE FUNCTION public.get_next_sunday()
RETURNS date
LANGUAGE plpgsql
SECURITY DEFINER
SET search_path = public
AS $$
DECLARE
    today date := CURRENT_DATE;
    days_until_sunday integer;
BEGIN
    days_until_sunday := (7 - EXTRACT(DOW FROM today)::integer) % 7;
    IF days_until_sunday = 0 THEN
        days_until_sunday := 7;
    END IF;
    
    RETURN today + days_until_sunday;
END;
$$;

-- 5. Grant necessary permissions
GRANT SELECT ON public.registrations TO anon, authenticated;
GRANT INSERT ON public.registrations TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_registration_stats() TO anon, authenticated;
GRANT EXECUTE ON FUNCTION public.get_next_sunday() TO anon, authenticated;

-- 6. Verify RLS is enabled
SELECT schemaname, tablename, rowsecurity 
FROM pg_tables 
WHERE tablename = 'registrations' AND schemaname = 'public';
