-- Insert sample data for testing (run this after creating the table)
-- Calculate next Sunday for sample data
WITH next_sunday AS (
    SELECT (CURRENT_DATE + (7 - EXTRACT(DOW FROM CURRENT_DATE)::INTEGER) % 7)::DATE as workshop_date
)
INSERT INTO registrations (
    full_name, 
    email, 
    mobile, 
    country_code, 
    age_range, 
    amount_paid, 
    payment_status, 
    workshop_date
) 
SELECT 
    'Test User 1', 
    'test1@example.com', 
    '9876543210', 
    '+91', 
    '21-29', 
    17.76, 
    'completed',
    ns.workshop_date
FROM next_sunday ns
WHERE NOT EXISTS (SELECT 1 FROM registrations WHERE email = 'test1@example.com')

UNION ALL

SELECT 
    'Test User 2', 
    'test2@example.com', 
    '9876543211', 
    '+91', 
    '30-50', 
    17.76, 
    'completed',
    ns.workshop_date
FROM next_sunday ns
WHERE NOT EXISTS (SELECT 1 FROM registrations WHERE email = 'test2@example.com');
