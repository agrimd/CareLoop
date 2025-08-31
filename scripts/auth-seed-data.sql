-- ================================================
-- CareLoop Authentication Seed Data
-- ================================================
-- This file creates demo user accounts for development and testing
-- Run this AFTER setting up the main database schema

-- ================================================
-- DEMO USER ACCOUNTS
-- ================================================

-- Note: These are demo accounts with the credentials provided by the user
-- In production, users would sign up through the application

-- Demo Patient Account
-- Email: patient@demo.com
-- Password: demo123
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

-- Demo Doctor Account
-- Email: doctor@demo.com
-- Password: demo123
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

-- Create corresponding user profiles
INSERT INTO user_profiles (id, email, first_name, last_name, user_type, patient_id)
VALUES 
  ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'patient@demo.com', 'Sarah', 'Williams', 'patient', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa')
ON CONFLICT (id) DO NOTHING;

INSERT INTO user_profiles (id, email, first_name, last_name, user_type, provider_id)
VALUES 
  ('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'doctor@demo.com', 'Michael', 'Johnson', 'clinical', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb')
ON CONFLICT (id) DO NOTHING;

-- Note: You may need to link these to existing patients/providers in your main data
-- or create corresponding records in the patients/providers tables

-- ================================================
-- CONFIRMATION
-- ================================================
-- Verify the demo accounts were created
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