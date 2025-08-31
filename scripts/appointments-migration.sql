-- ================================================
-- Appointments Table Enhancement Migration
-- Adds doctor_name and specialty columns for frontend compatibility
-- ================================================

-- Add missing columns to appointments table
ALTER TABLE appointments 
ADD COLUMN IF NOT EXISTS doctor_name VARCHAR(200),
ADD COLUMN IF NOT EXISTS specialty VARCHAR(100);

-- Update existing appointments with doctor information from providers table
UPDATE appointments 
SET 
    doctor_name = 'Dr. ' || providers.first_name || ' ' || providers.last_name,
    specialty = providers.specialty
FROM providers 
WHERE appointments.provider_id = providers.id
AND appointments.doctor_name IS NULL;

-- Insert sample providers if they don't exist
INSERT INTO providers (id, first_name, last_name, email, specialty, license_number, department)
VALUES 
    ('11111111-1111-1111-1111-111111111111', 'Emily', 'Rodriguez', 'dr.rodriguez@clinic.com', 'Internal Medicine', 'MD12345', 'Internal Medicine'),
    ('22222222-2222-2222-2222-222222222222', 'Michael', 'Chen', 'dr.chen@clinic.com', 'Cardiology', 'MD23456', 'Cardiology'),
    ('33333333-3333-3333-3333-333333333333', 'Sarah', 'Johnson', 'dr.johnson@clinic.com', 'Dermatology', 'MD34567', 'Dermatology')
ON CONFLICT (id) DO UPDATE SET
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    email = EXCLUDED.email,
    specialty = EXCLUDED.specialty,
    license_number = EXCLUDED.license_number,
    department = EXCLUDED.department;

-- Insert sample patient if they don't exist
INSERT INTO patients (id, mrn, first_name, last_name, email, phone, date_of_birth)
VALUES 
    ('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'MRN001', 'Sarah', 'Johnson', 'patient@demo.com', '555-0101', '1990-05-15')
ON CONFLICT (id) DO UPDATE SET
    mrn = EXCLUDED.mrn,
    first_name = EXCLUDED.first_name,
    last_name = EXCLUDED.last_name,
    email = EXCLUDED.email,
    phone = EXCLUDED.phone,
    date_of_birth = EXCLUDED.date_of_birth;

-- Delete existing sample appointments to avoid conflicts
DELETE FROM appointments WHERE patient_id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

-- Insert sample appointments with proper data for demo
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
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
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

COMMIT; 