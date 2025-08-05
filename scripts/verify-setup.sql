-- Verify that everything is set up correctly

-- Check if table exists
SELECT 
    table_name, 
    table_type 
FROM information_schema.tables 
WHERE table_name = 'registrations';

-- Check table structure
SELECT 
    column_name, 
    data_type, 
    is_nullable, 
    column_default
FROM information_schema.columns 
WHERE table_name = 'registrations'
ORDER BY ordinal_position;

-- Check indexes
SELECT 
    indexname, 
    indexdef 
FROM pg_indexes 
WHERE tablename = 'registrations';

-- Check constraints
SELECT 
    conname as constraint_name,
    contype as constraint_type
FROM pg_constraint 
WHERE conrelid = 'registrations'::regclass;

-- Check if there's any data
SELECT COUNT(*) as total_records FROM registrations;

-- Show sample data
SELECT * FROM registrations LIMIT 5;
