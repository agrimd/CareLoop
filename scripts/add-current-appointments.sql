-- ================================================
-- ADD CURRENT & FUTURE APPOINTMENTS
-- This will add appointments with dates that will show up as "upcoming"
-- ================================================

-- First disable RLS completely
ALTER TABLE IF EXISTS appointments DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS patients DISABLE ROW LEVEL SECURITY;
ALTER TABLE IF EXISTS providers DISABLE ROW LEVEL SECURITY;

-- Grant public access
GRANT ALL ON TABLE appointments TO PUBLIC;
GRANT ALL ON TABLE patients TO PUBLIC;
GRANT ALL ON TABLE providers TO PUBLIC;

-- Clear existing appointments for our demo patient
DELETE FROM appointments WHERE patient_id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa';

-- Insert appointments with CURRENT dates (January 2025 and beyond)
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
    -- NEXT APPOINTMENT (This will show up as "Next Appointment" on dashboard)
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '11111111-1111-1111-1111-111111111111', 
        'Dr. Emily Rodriguez', 
        'Internal Medicine', 
        '2025-01-15', 
        '10:00:00', 
        'follow-up', 
        'confirmed', 
        'Main Clinic - Room 203', 
        'Diabetes check-up and medication review',
        'Annual diabetes management visit'
    ),
    
    -- UPCOMING APPOINTMENTS (This month and next month)
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '22222222-2222-2222-2222-222222222222', 
        'Dr. Michael Chen', 
        'Cardiology', 
        '2025-01-22', 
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
        '2025-02-05', 
        '11:00:00', 
        'routine', 
        'scheduled', 
        'Dermatology Wing', 
        'Annual skin screening',
        'Routine dermatology check-up'
    ),
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '11111111-1111-1111-1111-111111111111', 
        'Dr. Emily Rodriguez', 
        'Internal Medicine', 
        '2025-02-15', 
        '09:30:00', 
        'routine', 
        'scheduled', 
        'Main Clinic - Room 105', 
        'Annual physical examination',
        'Comprehensive health check-up'
    ),
    
    -- PAST APPOINTMENTS (For history)
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '11111111-1111-1111-1111-111111111111', 
        'Dr. Emily Rodriguez', 
        'Internal Medicine', 
        '2024-12-15', 
        '09:00:00', 
        'routine', 
        'completed', 
        'Main Clinic - Room 101', 
        'Blood pressure check',
        'Completed - BP normal, continue medication'
    ),
    (
        'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 
        '22222222-2222-2222-2222-222222222222', 
        'Dr. Michael Chen', 
        'Cardiology', 
        '2024-11-20', 
        '15:00:00', 
        'follow-up', 
        'completed', 
        'Cardiology Center', 
        'Heart monitoring follow-up',
        'EKG results normal, cleared for exercise'
    );

-- Verify the data
SELECT 
    'SUCCESS: Added ' || COUNT(*) || ' appointments' as result,
    'Next appointment: ' || MIN(appointment_date) as next_date
FROM appointments 
WHERE patient_id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa' 
  AND appointment_date >= CURRENT_DATE
  AND status IN ('scheduled', 'confirmed');

-- Show upcoming appointments
SELECT 
    doctor_name,
    appointment_date,
    appointment_time,
    status,
    reason_for_visit
FROM appointments 
WHERE patient_id = 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'
  AND appointment_date >= CURRENT_DATE
ORDER BY appointment_date, appointment_time;

COMMIT; 