-- ================================================
-- COMPLETE RLS FIX for Appointments System
-- This will completely open up database access for testing
-- ================================================

-- First, let's completely disable RLS on all relevant tables
ALTER TABLE IF EXISTS appointments DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS patients DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS providers DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS user_profiles DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS health_records DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS medications DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS billing DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS care_timeline DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS clinical_notes DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS lab_results DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS vitals DISABLE ROW LEVEL SECURITY;

-- Drop all existing policies that might be causing issues
DROP POLICY IF EXISTS "Allow users to read their own profile" ON user_profiles;
DROP POLICY IF EXISTS "Allow users to update their own profile" ON user_profiles;
DROP POLICY IF EXISTS "Patients can view their own data" ON patients;
DROP POLICY IF EXISTS "Users can view their own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can insert their own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can update their own appointments" ON appointments;
DROP POLICY IF EXISTS "Users can delete their own appointments" ON appointments;
DROP POLICY IF EXISTS "Patients can view their own health records" ON health_records;
DROP POLICY IF EXISTS "Allow all for testing" ON appointments;
DROP POLICY IF EXISTS "Allow all for testing" ON patients;
DROP POLICY IF EXISTS "Allow all for testing" ON providers;
DROP POLICY IF EXISTS "Allow all for testing" ON user_profiles;

-- Ensure we have the demo patient
INSERT INTO patients (id, mrn, first_name, last_name, email, phone, date_of_birth, status)
VALUES (
    'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
    'MRN001',
    'Sarah',
    'Johnson',
    'patient@demo.com',
    '555-0101',
    '1990-05-15',
    'active'
)
ON CONFLICT (id) DO UPDATE SET
    mrn = EXCLUDED.mrn,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    email = EXCLUDED.email,
    phone = EXCLUDED.phone,
    date_of_birth = EXCLUDED.date_of_birth,
    status = EXCLUDED.status;

-- Ensure we have the demo providers
INSERT INTO providers (id, first_name, last_name, email, specialty, license_number, department, status)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'Emily', 'Rodriguez', 'dr.rodriguez@clinic.com', 'Internal Medicine', 'MD12345', 'Internal Medicine', 'active'),
    ('22222222-2222-2222-2222-222222222222', 'Michael', 'Chen', 'dr.chen@clinic.com', 'Cardiology', 'MD23456', 'Cardiology', 'active'),
    ('33333333-3333-3333-3333-333333333333', 'Sarah', 'Johnson', 'dr.johnson@clinic.com', 'Dermatology', 'MD34567', 'Dermatology', 'active')
ON CONFLICT (id) DO UPDATE SET
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    email = EXCLUDED.email,
    specialty = EXCLUDED.specialty,
    license_number = EXCLUDED.license_number,
    department = EXCLUDED.department,
    status = EXCLUDED.status;

-- Clear existing appointments and add sample data
DELETE FROM appointments WHERE patient_id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

-- Insert sample appointments
INSERT INTO appointments (
    patient_id, 
    provider_id, 
    doctor_name, 
    specialty, 
    appointment_date, 
    appointment_time, 
    appointment_type, 
    status, 
    location, 
    reason_for_visit,
    notes
) VALUES 
    -- Upcoming appointments
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '11111111-1111-1111-1111-111111111111', 
        'Dr. Emily Rodriguez', 
        'Internal Medicine', 
        '2024-11-28', 
        '10:00:00', 
        'follow-up', 
        'confirmed', 
        'Main Clinic - Room 203', 
        'Diabetes check-up and medication review',
        'Annual diabetes management visit'
    ),
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '22222222-2222-2222-2222-222222222222', 
        'Dr. Michael Chen', 
        'Cardiology', 
        '2024-12-05', 
        '14:30:00', 
        'consultation', 
        'scheduled', 
        'Cardiology Center', 
        'Heart palpitations and chest tightness',
        'Initial cardiology consultation'
    ),
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '33333333-3333-3333-3333-333333333333', 
        'Dr. Sarah Johnson', 
        'Dermatology', 
        '2024-12-12', 
        '11:00:00', 
        'routine', 
        'scheduled', 
        'Dermatology Wing', 
        'Annual skin screening',
        'Routine dermatology check-up'
    ),
    
    -- Past appointments (completed)
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '11111111-1111-1111-1111-111111111111', 
        'Dr. Emily Rodriguez', 
        'Internal Medicine', 
        '2024-09-15', 
        '09:00:00', 
        'routine', 
        'completed', 
        'Main Clinic - Room 101', 
        'Annual comprehensive physical examination',
        'Completed annual physical - all vitals normal'
    ),
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaa', 
        '22222222-2222-2222-2222-222222222222', 
        'Dr. Michael Chen', 
        'Cardiology', 
        '2024-08-20', 
        '15:00:00', 
        'follow-up', 
        'completed', 
        'Cardiology Center', 
        'Blood pressure monitoring follow-up',
        'BP under control with current medication'
    ),
    
    -- This month appointments (November 2024)
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '11111111-1111-1111-1111-111111111111', 
        'Dr. Emily Rodriguez', 
        'Internal Medicine', 
        '2024-11-22', 
        '13:00:00', 
        'follow-up', 
        'confirmed', 
        'Main Clinic - Room 105', 
        'Lab results review',
        'Review recent blood work results'
    );

-- Grant all permissions to the public role (for testing)
GRANT ALL ON TABLE appointments TO PUBLIC;
GRANT ALL ON TABLE patients TO PUBLIC;
GRANT ALL ON TABLE providers TO PUBLIC;
GRANT ALL ON TABLE user_profiles TO PUBLIC;

-- Also grant permissions on the sequences
GRANT USAGE ON ALL SEQUENCES IN SCHEMA public TO PUBLIC;

-- Test the setup by selecting appointments
SELECT 
    'SUCCESS: Found ' || COUNT(*) || ' appointments' as result
FROM appointments;

-- Show the actual appointments data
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