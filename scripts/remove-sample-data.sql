-- Remove all sample/test data to ensure only real registrations exist
DELETE FROM registrations 
WHERE email IN ('test1@example.com', 'test2@example.com')
   OR full_name LIKE 'Test User%'
   OR email LIKE '%@example.com';

-- Verify sample data removal
SELECT 
    COUNT(*) as remaining_records,
    CASE 
        WHEN COUNT(*) = 0 THEN 'SUCCESS: All sample data removed - ready for real-time data'
        ELSE CONCAT('INFO: ', COUNT(*), ' real registrations remain in database')
    END as status
FROM registrations;

-- Show any remaining data (should be real registrations only)
SELECT 
    id,
    full_name,
    email,
    mobile,
    workshop_date,
    payment_status,
    created_at
FROM registrations 
ORDER BY created_at DESC;
