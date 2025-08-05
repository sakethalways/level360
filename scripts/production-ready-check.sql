-- Final production readiness check

-- Check for any potential issues
WITH system_checks AS (
    SELECT 
        'Database Structure' as component,
        CASE WHEN EXISTS (SELECT 1 FROM information_schema.tables WHERE table_name = 'registrations') 
             THEN 'OK' ELSE 'ERROR' END as status
    
    UNION ALL
    
    SELECT 
        'Sample Data Cleanup' as component,
        CASE WHEN (SELECT COUNT(*) FROM registrations WHERE email LIKE '%@example.com') = 0 
             THEN 'OK' ELSE 'NEEDS CLEANUP' END as status
    
    UNION ALL
    
    SELECT 
        'Indexes' as component,
        CASE WHEN (SELECT COUNT(*) FROM pg_indexes WHERE tablename = 'registrations') >= 4 
             THEN 'OK' ELSE 'INCOMPLETE' END as status
    
    UNION ALL
    
    SELECT 
        'Constraints' as component,
        CASE WHEN (SELECT COUNT(*) FROM pg_constraint WHERE conrelid = 'registrations'::regclass) >= 2 
             THEN 'OK' ELSE 'INCOMPLETE' END as status
)
SELECT 
    component,
    status,
    CASE WHEN status = 'OK' THEN '✅' ELSE '❌' END as indicator
FROM system_checks;

-- Show current state
SELECT 
    '=== CURRENT DATABASE STATE ===' as info,
    (SELECT COUNT(*) FROM registrations) as total_registrations,
    (SELECT COUNT(*) FROM registrations WHERE payment_status = 'completed') as completed_payments,
    (SELECT COALESCE(SUM(amount_paid), 0) FROM registrations WHERE payment_status = 'completed') as total_revenue;

-- Show upcoming workshops
SELECT 
    '=== UPCOMING WORKSHOPS ===' as info,
    workshop_date,
    COUNT(*) as registered_users
FROM registrations 
WHERE workshop_date >= CURRENT_DATE 
  AND payment_status = 'completed'
GROUP BY workshop_date
ORDER BY workshop_date;
