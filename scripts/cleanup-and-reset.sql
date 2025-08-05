-- Use this script if you want to clean up and start fresh
-- WARNING: This will delete all existing data

-- Drop existing objects
DROP VIEW IF EXISTS admin_registrations_view;
DROP TRIGGER IF EXISTS update_registrations_updated_at ON registrations;
DROP FUNCTION IF EXISTS update_updated_at_column();
DROP TABLE IF EXISTS registrations CASCADE;

-- Now run the update-database.sql script after this
