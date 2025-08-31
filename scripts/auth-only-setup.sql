-- ================================================
-- CareLoop Authentication-Only Setup
-- ================================================
-- This script creates ONLY what's needed for authentication
-- Use this if you're getting conflicts from previous runs

-- 1. Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Drop and recreate user_profiles table to ensure clean state
DROP TABLE IF EXISTS user_profiles CASCADE;
CREATE TABLE user_profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  user_type VARCHAR(20) NOT NULL CHECK (user_type IN ('patient', 'clinical')),
  patient_id UUID,
  provider_id UUID,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 3. Enable RLS and create policies
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Allow users to read their own profile" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Allow users to update their own profile" ON user_profiles FOR UPDATE USING (auth.uid() = id);

-- 4. Delete any existing demo users first
DELETE FROM auth.users WHERE email IN ('patient@demo.com', 'doctor@demo.com');

-- 5. Create demo user accounts
-- Patient: patient@demo.com / demo123
INSERT INTO auth.users 
  (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, 
   invited_at, confirmation_token, confirmation_sent_at, recovery_token, 
   recovery_sent_at, email_change_token_new, email_change, email_change_sent_at, 
   last_sign_in_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, 
   created_at, updated_at, phone, phone_confirmed_at, phone_change, 
   phone_change_token, phone_change_sent_at, email_change_token_current, 
   email_change_confirm_status, banned_until, reauthentication_token, 
   reauthentication_sent_at)
VALUES 
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '00000000-0000-0000-0000-000000000000', 
   'authenticated', 'authenticated', 'patient@demo.com', 
   crypt('demo123', gen_salt('bf')), NOW(), NULL, '', NULL, '', NULL, '', '', NULL, 
   NULL, '{"provider": "email", "providers": ["email"]}', 
   '{"first_name": "Sarah", "last_name": "Williams", "user_type": "patient"}', 
   false, NOW(), NOW(), NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL);

-- Doctor: doctor@demo.com / demo123
INSERT INTO auth.users 
  (id, instance_id, aud, role, email, encrypted_password, email_confirmed_at, 
   invited_at, confirmation_token, confirmation_sent_at, recovery_token, 
   recovery_sent_at, email_change_token_new, email_change, email_change_sent_at, 
   last_sign_in_at, raw_app_meta_data, raw_user_meta_data, is_super_admin, 
   created_at, updated_at, phone, phone_confirmed_at, phone_change, 
   phone_change_token, phone_change_sent_at, email_change_token_current, 
   email_change_confirm_status, banned_until, reauthentication_token, 
   reauthentication_sent_at)
VALUES 
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '00000000-0000-0000-0000-000000000000', 
   'authenticated', 'authenticated', 'doctor@demo.com', 
   crypt('demo123', gen_salt('bf')), NOW(), NULL, '', NULL, '', NULL, '', '', NULL, 
   NULL, '{"provider": "email", "providers": ["email"]}', 
   '{"first_name": "Michael", "last_name": "Johnson", "user_type": "clinical"}', 
   false, NOW(), NOW(), NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL);

-- 6. Create user profiles
INSERT INTO user_profiles (id, email, first_name, last_name, user_type, patient_id)
VALUES 
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'patient@demo.com', 'Sarah', 'Williams', 'patient', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa');

INSERT INTO user_profiles (id, email, first_name, last_name, user_type, provider_id)
VALUES 
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'doctor@demo.com', 'Michael', 'Johnson', 'clinical', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb');

-- 7. Verification - Check if accounts were created
SELECT 
  u.email,
  u.email_confirmed_at IS NOT NULL as email_confirmed,
  up.first_name,
  up.last_name,
  up.user_type
FROM auth.users u
LEFT JOIN user_profiles up ON u.id = up.id
WHERE u.email IN ('patient@demo.com', 'doctor@demo.com')
ORDER BY u.email;

-- ================================================
-- ✅ AUTHENTICATION SETUP COMPLETE!
-- 
-- Demo Accounts Ready:
-- Patient: patient@demo.com / demo123
-- Doctor: doctor@demo.com / demo123
-- 
-- Next Steps:
-- 1. Start your app: npm run dev
-- 2. Visit: http://localhost:5173/login/patient
-- 3. Login with demo credentials
-- ================================================ 

-- Add missing columns to appointments table
ALTER TABLE appointments 
ADD COLUMN IF NOT EXISTS doctor_name VARCHAR(200),
ADD COLUMN IF NOT EXISTS specialty VARCHAR(100);

-- Insert sample providers
INSERT INTO providers (id, first_name, last_name, email, specialty, license_number, department)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'Emily', 'Rodriguez', 'dr.rodriguez@clinic.com', 'Internal Medicine', 'MD12345', 'Internal Medicine'),
    ('22222222-2222-2222-2222-222222222222', 'Michael', 'Chen', 'dr.chen@clinic.com', 'Cardiology', 'MD23456', 'Cardiology'),
    ('33333333-3333-3333-3333-333333333333', 'Sarah', 'Johnson', 'dr.johnson@clinic.com', 'Dermatology', 'MD34567', 'Dermatology')
ON CONFLICT (id) DO NOTHING;

-- Insert sample patient
INSERT INTO patients (id, mrn, first_name, last_name, email, phone, date_of_birth)
VALUES 
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'MRN001', 'Sarah', 'Johnson', 'patient@demo.com', '555-0101', '1990-05-15')
ON CONFLICT (id) DO NOTHING;

-- Insert sample appointments
INSERT INTO appointments (patient_id, provider_id, doctor_name, specialty, appointment_date, appointment_time, appointment_type, status, location, reason_for_visit) VALUES 
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Dr. Emily Rodriguez', 'Internal Medicine', '2024-11-28', '10:00:00', 'follow-up', 'confirmed', 'Main Clinic', 'Diabetes check-up'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '22222222-2222-2222-2222-222222222222', 'Dr. Michael Chen', 'Cardiology', '2024-12-05', '14:30:00', 'consultation', 'scheduled', 'Cardiology Center', 'Heart palpitations'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '33333333-3333-3333-3333-333333333333', 'Dr. Sarah Johnson', 'Dermatology', '2024-12-12', '11:00:00', 'routine', 'scheduled', 'Dermatology Wing', 'Annual skin screening');

-- Temporarily disable RLS for testing
ALTER TABLE appointments DISABLE ROW LEVEL SECURITY;
ALTER TABLE patients DISABLE ROW LEVEL SECURITY;
ALTER TABLE providers DISABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles DISABLE ROW LEVEL SECURITY;

-- Create permissive policies for testing
DROP POLICY IF EXISTS "Allow all for testing" ON appointments;
CREATE POLICY "Allow all for testing" ON appointments FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow all for testing" ON patients;
CREATE POLICY "Allow all for testing" ON patients FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow all for testing" ON providers;
CREATE POLICY "Allow all for testing" ON providers FOR ALL USING (true) WITH CHECK (true);

DROP POLICY IF EXISTS "Allow all for testing" ON user_profiles;
CREATE POLICY "Allow all for testing" ON user_profiles FOR ALL USING (true) WITH CHECK (true);

-- Re-enable RLS with new policies
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- Verify data exists
SELECT * FROM appointments ORDER BY appointment_date; 