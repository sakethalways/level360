-- Comprehensive verification that the system is ready for real-time data

-- 1. Check table structure is correct
SELECT 'Table Structure Check' as check_type, 
       CASE WHEN COUNT(*) = 10 THEN 'PASS' ELSE 'FAIL' END as status
FROM information_schema.columns 
WHERE table_name = 'registrations';

-- 2. Check required indexes exist
SELECT 'Index Check' as check_type,
       CASE WHEN COUNT(*) >= 4 THEN 'PASS' ELSE 'FAIL' END as status
FROM pg_indexes 
WHERE tablename = 'registrations';

-- 3. Check constraints are in place
SELECT 'Constraints Check' as check_type,
       CASE WHEN COUNT(*) >= 2 THEN 'PASS' ELSE 'FAIL' END as status
FROM pg_constraint 
WHERE conrelid = 'registrations'::regclass;

-- 4. Check trigger exists for auto-update timestamps
SELECT 'Trigger Check' as check_type,
       CASE WHEN COUNT(*) >= 1 THEN 'PASS' ELSE 'FAIL' END as status
FROM pg_trigger 
WHERE tgrelid = 'registrations'::regclass;

-- 5. Verify no sample data exists
SELECT 'Sample Data Check' as check_type,
       CASE WHEN COUNT(*) = 0 THEN 'PASS - No sample data found' 
            ELSE CONCAT('WARNING - ', COUNT(*), ' potential sample records found') 
       END as status
FROM registrations 
WHERE email LIKE '%@example.com' OR full_name LIKE 'Test%';

-- 6. Check current real registrations count
SELECT 'Real Data Count' as check_type,
       CONCAT(COUNT(*), ' real registrations in database') as status
FROM registrations;

-- 7. Test next Sunday calculation function
SELECT 'Next Sunday Function' as check_type,
       CASE WHEN get_next_sunday() > CURRENT_DATE THEN 'PASS' ELSE 'FAIL' END as status;

-- Final status summary
SELECT 
    '=== SYSTEM STATUS ===' as summary,
    CASE 
        WHEN (SELECT COUNT(*) FROM registrations WHERE email LIKE '%@example.com') = 0 
        THEN 'READY FOR PRODUCTION - Real-time data only'
        ELSE 'CLEANUP NEEDED - Sample data still exists'
    END as final_status;
