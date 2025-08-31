-- ================================================
-- Quick Fix for Appointments RLS Issues
-- Temporarily disable RLS to test appointments system
-- ================================================

-- Disable RLS on appointments table (for testing)
ALTER TABLE appointments DISABLE ROW LEVEL SECURITY;

-- Also disable RLS on related tables for testing
ALTER TABLE patients DISABLE ROW LEVEL SECURITY;
ALTER TABLE providers DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles DISABLE ROW LEVEL SECURITY;

-- Create a simple policy that allows all operations for testing
-- (You can re-enable RLS later with proper policies)

-- For appointments
DROP POLICY IF EXISTS "Allow all for testing" ON appointments;
CREATE POLICY "Allow all for testing" ON appointments FOR ALL USING (true) WITH CHECK (true);

-- For patients  
DROP POLICY IF EXISTS "Allow all for testing" ON patients;
CREATE POLICY "Allow all for testing" ON patients FOR ALL USING (true) WITH CHECK (true);

-- For providers
DROP POLICY IF EXISTS "Allow all for testing" ON providers;
CREATE POLICY "Allow all for testing" ON providers FOR ALL USING (true) WITH CHECK (true);

-- For user_profiles
DROP POLICY IF EXISTS "Allow all for testing" ON user_profiles;
CREATE POLICY "Allow all for testing" ON user_profiles FOR ALL USING (true) WITH CHECK (true);

-- Re-enable RLS with the new permissive policies
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Verify the data exists
SELECT 
    id,
    doctor_name,
    specialty,
    appointment_date,
    appointment_time,
    status,
    reason_for_visit
FROM appointments 
ORDER BY appointment_date;

COMMIT; 