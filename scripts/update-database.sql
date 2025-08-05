-- Drop existing table if it exists (be careful with this in production)
DROP TABLE IF EXISTS registrations;

-- Create updated registrations table with all required fields
CREATE TABLE registrations (
  id SERIAL PRIMARY KEY,
  full_name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL UNIQUE,
  mobile VARCHAR(20) NOT NULL,
  country_code VARCHAR(10) NOT NULL DEFAULT '+91',
  age_range VARCHAR(50) NOT NULL,
  amount_paid DECIMAL(10,2) NOT NULL DEFAULT 17.76,
  payment_status VARCHAR(50) NOT NULL DEFAULT 'completed',
  workshop_date DATE NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX idx_registrations_email ON registrations(email);
CREATE INDEX idx_registrations_payment_status ON registrations(payment_status);
CREATE INDEX idx_registrations_workshop_date ON registrations(workshop_date);
CREATE INDEX idx_registrations_created_at ON registrations(created_at);

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_registrations_updated_at 
    BEFORE UPDATE ON registrations 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS) for better security
ALTER TABLE registrations ENABLE ROW LEVEL SECURITY;

-- Create policy to allow all operations for authenticated users
CREATE POLICY "Allow all operations for authenticated users" ON registrations
    FOR ALL USING (true);

-- Insert some sample data for testing (optional - remove in production)
-- This is just for testing the admin dashboard
INSERT INTO registrations (
    full_name, 
    email, 
    mobile, 
    country_code, 
    age_range, 
    amount_paid, 
    payment_status, 
    workshop_date
) VALUES 
(
    'Test User 1', 
    'test1@example.com', 
    '9876543210', 
    '+91', 
    '21-29', 
    17.76, 
    'completed',
    (SELECT DATE_TRUNC('week', CURRENT_DATE) + INTERVAL '6 days')::DATE
),
(
    'Test User 2', 
    'test2@example.com', 
    '9876543211', 
    '+91', 
    '30-50', 
    17.76, 
    'completed',
    (SELECT DATE_TRUNC('week', CURRENT_DATE) + INTERVAL '6 days')::DATE
);

-- Create a view for easier admin queries
CREATE OR REPLACE VIEW admin_registrations_view AS
SELECT 
    id,
    full_name,
    email,
    CONCAT(country_code, ' ', mobile) as full_mobile,
    age_range,
    amount_paid,
    payment_status,
    workshop_date,
    TO_CHAR(workshop_date, 'Day, DD Mon YYYY') as formatted_workshop_date,
    created_at,
    TO_CHAR(created_at, 'DD Mon YYYY HH24:MI') as formatted_created_at,
    CASE 
        WHEN workshop_date = CURRENT_DATE THEN 'Today'
        WHEN workshop_date = CURRENT_DATE + 1 THEN 'Tomorrow'
        WHEN workshop_date > CURRENT_DATE THEN 'Upcoming'
        ELSE 'Past'
    END as workshop_status
FROM registrations
ORDER BY created_at DESC;

-- Grant necessary permissions
GRANT ALL ON registrations TO authenticated;
GRANT ALL ON admin_registrations_view TO authenticated;
GRANT USAGE ON SEQUENCE registrations_id_seq TO authenticated;
