-- CAUTION: This will remove ALL data and reset for production
-- Only run this if you want to start completely fresh

-- Remove all existing data
TRUNCATE TABLE registrations RESTART IDENTITY CASCADE;

-- Reset the sequence to start from 1
ALTER SEQUENCE registrations_id_seq RESTART WITH 1;

-- Verify clean state
SELECT 
    'Production Reset Complete' as status,
    COUNT(*) as remaining_records,
    'Database is now ready for real-time registrations only' as message
FROM registrations;
