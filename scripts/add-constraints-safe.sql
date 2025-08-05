-- Add constraints safely (won't fail if they already exist)

-- Add check constraint for age_range
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'check_age_range'
    ) THEN
        ALTER TABLE registrations 
        ADD CONSTRAINT check_age_range 
        CHECK (age_range IN ('under-21', '21-29', '30-50', 'above-50'));
    END IF;
END $$;

-- Add check constraint for payment_status
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'check_payment_status'
    ) THEN
        ALTER TABLE registrations 
        ADD CONSTRAINT check_payment_status 
        CHECK (payment_status IN ('pending', 'completed', 'failed', 'refunded'));
    END IF;
END $$;

-- Add check constraint for amount_paid
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'check_amount_paid'
    ) THEN
        ALTER TABLE registrations 
        ADD CONSTRAINT check_amount_paid 
        CHECK (amount_paid >= 0);
    END IF;
END $$;

-- Add check constraint for mobile length
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM pg_constraint 
        WHERE conname = 'check_mobile_length'
    ) THEN
        ALTER TABLE registrations 
        ADD CONSTRAINT check_mobile_length 
        CHECK (LENGTH(mobile) >= 10);
    END IF;
END $$;
