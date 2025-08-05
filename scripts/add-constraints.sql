-- Additional constraints for data integrity

-- Add check constraints
ALTER TABLE registrations 
ADD CONSTRAINT check_age_range 
CHECK (age_range IN ('under-21', '21-29', '30-50', 'above-50'));

ALTER TABLE registrations 
ADD CONSTRAINT check_payment_status 
CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded'));

ALTER TABLE registrations 
ADD CONSTRAINT check_amount_paid 
CHECK (amount_paid >= 0);

ALTER TABLE registrations 
ADD CONSTRAINT check_mobile_length 
CHECK (LENGTH(mobile) >= 10);

-- Add unique constraint on email + workshop_date to prevent duplicate registrations
ALTER TABLE registrations 
ADD CONSTRAINT unique_email_workshop 
UNIQUE (email, workshop_date);
