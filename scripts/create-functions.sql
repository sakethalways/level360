-- Useful functions for the application

-- Function to get next Sunday date
CREATE OR REPLACE FUNCTION get_next_sunday(input_date DATE DEFAULT CURRENT_DATE)
RETURNS DATE AS $$
BEGIN
    RETURN input_date + (7 - EXTRACT(DOW FROM input_date))::INTEGER;
END;
$$ LANGUAGE plpgsql;

-- Function to get registration statistics
CREATE OR REPLACE FUNCTION get_registration_stats()
RETURNS TABLE(
    total_registrations BIGINT,
    completed_payments BIGINT,
    pending_payments BIGINT,
    total_revenue NUMERIC,
    upcoming_workshops BIGINT,
    today_registrations BIGINT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        COUNT(*) as total_registrations,
        COUNT(*) FILTER (WHERE payment_status = 'completed') as completed_payments,
        COUNT(*) FILTER (WHERE payment_status = 'pending') as pending_payments,
        COALESCE(SUM(amount_paid) FILTER (WHERE payment_status = 'completed'), 0) as total_revenue,
        COUNT(*) FILTER (WHERE workshop_date > CURRENT_DATE) as upcoming_workshops,
        COUNT(*) FILTER (WHERE DATE(created_at) = CURRENT_DATE) as today_registrations
    FROM registrations;
END;
$$ LANGUAGE plpgsql;

-- Function to get registrations for a specific workshop date
CREATE OR REPLACE FUNCTION get_workshop_registrations(workshop_date_param DATE)
RETURNS TABLE(
    id INTEGER,
    full_name VARCHAR,
    email VARCHAR,
    mobile VARCHAR,
    country_code VARCHAR,
    age_range VARCHAR,
    created_at TIMESTAMP WITH TIME ZONE
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        r.id,
        r.full_name,
        r.email,
        r.mobile,
        r.country_code,
        r.age_range,
        r.created_at
    FROM registrations r
    WHERE r.workshop_date = workshop_date_param
    AND r.payment_status = 'completed'
    ORDER BY r.created_at;
END;
$$ LANGUAGE plpgsql;
