-- ================================================
-- CareLoop Quick Setup - Copy & Paste This Entire File
-- ================================================
-- This file contains the minimal setup needed to get authentication working
-- Copy this entire file and paste it into Supabase SQL Editor

-- 1. Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Create user_profiles table
CREATE TABLE IF NOT EXISTS user_profiles (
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

-- 3. Enable RLS on user_profiles
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;

-- 4. Create RLS policies (drop existing ones first to avoid conflicts)
DROP POLICY IF EXISTS "Allow users to read their own profile" ON user_profiles;
DROP POLICY IF EXISTS "Allow users to update their own profile" ON user_profiles;
CREATE POLICY "Allow users to read their own profile" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Allow users to update their own profile" ON user_profiles FOR UPDATE USING (auth.uid() = id);

-- 5. Create demo user accounts directly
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
   false, NOW(), NOW(), NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL)
ON CONFLICT (id) DO NOTHING;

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
   false, NOW(), NOW(), NULL, NULL, '', '', NULL, '', 0, NULL, '', NULL)
ON CONFLICT (id) DO NOTHING;

-- 6. Create user profiles
INSERT INTO user_profiles (id, email, first_name, last_name, user_type, patient_id)
VALUES 
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'patient@demo.com', 'Sarah', 'Williams', 'patient', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa')
ON CONFLICT (id) DO NOTHING;

INSERT INTO user_profiles (id, email, first_name, last_name, user_type, provider_id)
VALUES 
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'doctor@demo.com', 'Michael', 'Johnson', 'clinical', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb')
ON CONFLICT (id) DO NOTHING;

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
-- SUCCESS! Your demo accounts are now ready:
-- Patient: patient@demo.com / demo123
-- Doctor: doctor@demo.com / demo123
-- ================================================ 