-- ================================================
-- CareLoop Healthcare Platform - Seed Data
-- ================================================

-- Clear existing data (use with caution in production)
TRUNCATE patients, providers, appointments, health_records, medications, billing, billing_inquiries, billing_responses, care_timeline, messages, clinical_notes, lab_results, vitals RESTART IDENTITY CASCADE;

-- ================================================
-- SEED PROVIDERS
-- ================================================
INSERT INTO providers (id, first_name, last_name, email, specialty, license_number, department, phone) VALUES
('11111111-1111-1111-1111-111111111111', 'Elena', 'Martinez', 'dr.martinez@careloop.com', 'Internal Medicine', 'MD123456', 'Primary Care', '(555) 100-0001'),
('22222222-2222-2222-2222-222222222222', 'David', 'Johnson', 'dr.johnson@careloop.com', 'Family Medicine', 'MD123457', 'Primary Care', '(555) 100-0002'),
('33333333-3333-3333-3333-333333333333', 'Sarah', 'Anderson', 'dr.anderson@careloop.com', 'Cardiology', 'MD123458', 'Cardiology', '(555) 100-0003'),
('44444444-4444-4444-4444-444444444444', 'Michael', 'Wilson', 'dr.wilson@careloop.com', 'Endocrinology', 'MD123459', 'Endocrinology', '(555) 100-0004');

-- ================================================
-- SEED PATIENTS
-- ================================================
INSERT INTO patients (id, mrn, first_name, last_name, email, phone, date_of_birth, address, emergency_contact, insurance, allergies, patient_type) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'MRN012345', 'Sarah', 'Williams', 'sarah.williams@email.com', '(555) 123-4567', '1990-03-15', 
 '{"street": "123 Main St", "city": "Springfield", "state": "IL", "zip": "62701"}',
 '{"name": "John Williams", "relationship": "Spouse", "phone": "(555) 123-4568"}',
 '{"provider": "Blue Cross Blue Shield", "policy_number": "BC123456789", "group_number": "GRP001"}',
 ARRAY['Penicillin', 'Shellfish'], 'outpatient'),

('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'MRN067890', 'Michael', 'Brown', 'michael.brown@email.com', '(555) 987-6543', '1985-07-22', 
 '{"street": "456 Oak Ave", "city": "Springfield", "state": "IL", "zip": "62702"}',
 '{"name": "Lisa Brown", "relationship": "Wife", "phone": "(555) 987-6544"}',
 '{"provider": "Aetna", "policy_number": "AET987654321", "group_number": "GRP002"}',
 ARRAY['Latex'], 'outpatient'),

('cccccccc-cccc-cccc-cccc-cccccccccccc', 'MRN054321', 'Lisa', 'Thompson', 'lisa.thompson@email.com', '(555) 456-7890', '1978-12-10', 
 '{"street": "789 Pine Rd", "city": "Springfield", "state": "IL", "zip": "62703"}',
 '{"name": "Robert Thompson", "relationship": "Husband", "phone": "(555) 456-7891"}',
 '{"provider": "Medicare", "policy_number": "MED123456789", "group_number": ""}',
 ARRAY[]::text[], 'outpatient'),

('dddddddd-dddd-dddd-dddd-dddddddddddd', 'MRN001234', 'John', 'Smith', 'john.smith@email.com', '(555) 321-0987', '1962-11-08', 
 '{"street": "321 Elm St", "city": "Springfield", "state": "IL", "zip": "62704"}',
 '{"name": "Mary Smith", "relationship": "Wife", "phone": "(555) 321-0988"}',
 '{"provider": "UnitedHealth", "policy_number": "UH456789123", "group_number": "GRP003"}',
 ARRAY['Aspirin'], 'inpatient');

-- ================================================
-- SEED APPOINTMENTS
-- ================================================
INSERT INTO appointments (id, patient_id, provider_id, appointment_date, appointment_time, duration_minutes, appointment_type, status, reason_for_visit, location, room_number) VALUES
('app11111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', '2024-01-25', '10:00:00', 30, 'follow-up', 'confirmed', 'Diabetes follow-up', 'Main Clinic', 'Room 203'),
('app22222-2222-2222-2222-222222222222', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', '2024-01-24', '09:30:00', 20, 'routine', 'checked-in', 'Hypertension management', 'Main Clinic', 'Room 101'),
('app33333-3333-3333-3333-333333333333', 'cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', '2024-02-15', '14:30:00', 45, 'routine', 'scheduled', 'Annual Physical', 'Main Clinic', 'Room 105'),
('app44444-4444-4444-4444-444444444444', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', '2024-01-20', '11:00:00', 30, 'telehealth', 'completed', 'Diabetes Check', 'Telehealth', NULL);

-- ================================================
-- SEED MEDICATIONS
-- ================================================
INSERT INTO medications (patient_id, prescribed_by, medication_name, dosage, frequency, indication, start_date, status) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Metformin', '500mg', 'Twice daily', 'Type 2 Diabetes', '2020-01-01', 'active'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Lisinopril', '5mg', 'Once daily', 'Hypertension', '2021-06-01', 'active'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 'Amlodipine', '5mg', 'Once daily', 'Hypertension', '2023-01-15', 'active'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 'Atorvastatin', '20mg', 'Once daily', 'High Cholesterol', '2023-03-01', 'active'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', 'Multivitamin', '1 tablet', 'Once daily', 'Nutritional supplement', '2024-01-01', 'active');

-- ================================================
-- SEED LAB RESULTS
-- ================================================
INSERT INTO lab_results (patient_id, test_name, value, unit, normal_range, test_date, status, trend, ordering_provider) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'HbA1c', '6.8', '%', '<7.0%', '2024-01-15', 'abnormal', 'improving', '11111111-1111-1111-1111-111111111111'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Fasting Glucose', '125', 'mg/dL', '70-100 mg/dL', '2024-01-15', 'abnormal', 'stable', '11111111-1111-1111-1111-111111111111'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Total Cholesterol', '180', 'mg/dL', '<200 mg/dL', '2024-01-15', 'normal', 'stable', '11111111-1111-1111-1111-111111111111'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'LDL Cholesterol', '145', 'mg/dL', '<100 mg/dL', '2024-01-10', 'abnormal', 'worsening', '11111111-1111-1111-1111-111111111111'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Blood Pressure', '142/88', 'mmHg', '<120/80 mmHg', '2024-01-10', 'abnormal', 'stable', '11111111-1111-1111-1111-111111111111');

-- ================================================
-- SEED HEALTH RECORDS
-- ================================================
INSERT INTO health_records (patient_id, title, category, description, test_results, status, reviewed_by, reviewed_at, clinic_notes) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Blood Work Results', 'lab-results', 'Comprehensive metabolic panel', 
 '{"A1C": "6.8%", "Glucose": "125 mg/dL", "Cholesterol": "180 mg/dL"}', 'reviewed', '11111111-1111-1111-1111-111111111111', '2024-01-15', 'A1C improved to 6.8%. Continue current medication regimen.'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Blood Pressure Monitoring', 'vitals', 'Home BP readings', 
 '{"average": "128/82 mmHg", "readings": ["130/85", "125/80", "130/81"]}', 'reviewed', '11111111-1111-1111-1111-111111111111', '2024-01-10', 'Average: 128/82 mmHg - slightly elevated, continue monitoring'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Insurance Card - Updated', 'insurance', 'New insurance policy information', NULL, 'pending-review', NULL, NULL, NULL),
('cccccccc-cccc-cccc-cccc-cccccccccccc', 'Prescription Bottle Photo', 'prescription', 'Patient asking about medication dosage', NULL, 'requires-action', NULL, NULL, NULL);

-- ================================================
-- SEED VITALS
-- ================================================
INSERT INTO vitals (patient_id, appointment_id, blood_pressure_systolic, blood_pressure_diastolic, heart_rate, temperature, weight, height, bmi, oxygen_saturation, recorded_by) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'app11111-1111-1111-1111-111111111111', 142, 88, 78, 98.6, 185.0, 70.0, 26.5, 98, '11111111-1111-1111-1111-111111111111'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'app22222-2222-2222-2222-222222222222', 135, 82, 72, 98.4, 190.0, 72.0, 25.8, 99, '11111111-1111-1111-1111-111111111111'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', NULL, 120, 75, 68, 98.7, 145.0, 65.0, 24.1, 98, '22222222-2222-2222-2222-222222222222');

-- ================================================
-- SEED BILLING
-- ================================================
INSERT INTO billing (patient_id, appointment_id, description, amount, billing_date, due_date, status) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'app11111-1111-1111-1111-111111111111', 'Office Visit - Dr. Martinez', 125.50, '2024-01-15', '2024-02-15', 'outstanding'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', NULL, 'Lab Work - Comprehensive Metabolic Panel', 85.00, '2024-01-15', '2024-02-15', 'outstanding'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'app22222-2222-2222-2222-222222222222', 'Office Visit - Follow-up', 89.00, '2024-01-10', '2024-02-10', 'paid'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', NULL, 'Prescription - Multivitamin', 15.75, '2024-01-05', '2024-02-05', 'paid');

-- ================================================
-- SEED BILLING INQUIRIES
-- ================================================
INSERT INTO billing_inquiries (id, patient_id, subject, category, status, priority) VALUES
('inq11111-1111-1111-1111-111111111111', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'Question about insurance coverage', 'insurance-claim', 'open', 'medium'),
('inq22222-2222-2222-2222-222222222222', 'bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'Payment plan request', 'payment-plan', 'resolved', 'low'),
('inq33333-3333-3333-3333-333333333333', 'cccccccc-cccc-cccc-cccc-cccccccccccc', 'Billing dispute - duplicate charge', 'dispute', 'resolved', 'high');

-- ================================================
-- SEED BILLING RESPONSES
-- ================================================
INSERT INTO billing_responses (inquiry_id, message, is_from_patient, created_by) VALUES
('inq11111-1111-1111-1111-111111111111', 'Hi, I have a question about my recent lab work bill. My insurance should have covered 80% but I was charged the full amount. Can you help me understand why?', true, 'Sarah Williams'),
('inq22222-2222-2222-2222-222222222222', 'I would like to set up a payment plan for my outstanding balance. What options are available?', true, 'Michael Brown'),
('inq22222-2222-2222-2222-222222222222', 'Hi Michael, we can set up a 3-month payment plan for your balance. I will send you the paperwork to sign.', false, 'Billing Department'),
('inq33333-3333-3333-3333-333333333333', 'I was charged twice for the same office visit on January 10th. Please review and correct this error.', true, 'Lisa Thompson'),
('inq33333-3333-3333-3333-333333333333', 'Thank you for bringing this to our attention. I have reviewed your account and found the duplicate charge. It has been removed and you should see a credit on your next statement.', false, 'Billing Manager');

-- ================================================
-- SEED CARE TIMELINE
-- ================================================
INSERT INTO care_timeline (patient_id, provider_id, event_type, title, description, event_date, status, results) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'result', 'Lab Results Reviewed', 'A1C and glucose levels reviewed', '2024-01-15', 'completed', 'A1C improved to 6.8%. Continue current medication regimen.'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'appointment', 'Follow-up Visit', 'Diabetes management follow-up', '2024-01-10', 'completed', 'Patient reports better glucose control. BP slightly elevated.'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 'medication', 'Medication Started', 'Started Atorvastatin for cholesterol', '2023-03-01', 'completed', 'Patient tolerating medication well'),
('cccccccc-cccc-cccc-cccc-cccccccccccc', '22222222-2222-2222-2222-222222222222', 'test', 'Annual Lab Work Ordered', 'Routine annual bloodwork', '2024-01-01', 'scheduled', NULL);

-- ================================================
-- SEED MESSAGES
-- ================================================
INSERT INTO messages (patient_id, provider_id, subject, content, is_from_patient, status, priority, category) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Lab Results Available', 'Your recent blood work results are now available for review. Your A1C levels have improved to 6.8%, which is great progress! Please continue with your current medication regimen and we will recheck in 3 months.', false, 'unread', 'medium', 'test-results'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', '11111111-1111-1111-1111-111111111111', 'Appointment Reminder', 'This is a reminder for your upcoming appointment on January 25th at 10:00 AM with Dr. Martinez. Please arrive 15 minutes early and bring your insurance card and current medication list.', false, 'read', 'low', 'appointment'),
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', '11111111-1111-1111-1111-111111111111', 'Prescription Refill Approved', 'Your prescription for Metformin has been approved and sent to CVS Pharmacy on Main Street. It should be ready for pickup within 2 hours. Please let us know if you have any questions.', false, 'read', 'medium', 'medication');

-- ================================================
-- SEED CLINICAL NOTES
-- ================================================
INSERT INTO clinical_notes (patient_id, appointment_id, provider_id, note_type, status, sections, billing_level) VALUES
('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa', 'app44444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'soap', 'final', 
 '{"subjective": "Patient reports improved glucose control since last visit. No hypoglycemic episodes. Diet compliance good.", "objective": "BP 142/88, HR 78, Weight 185 lbs. A1C 6.8% (improved from 8.2%)", "assessment": "Type 2 DM with improved glycemic control. Hypertension stable.", "plan": "Continue Metformin 500mg BID. RTC in 3 months for lab recheck."}', '99213'),
('bbbbbbbb-bbbb-bbbb-bbbb-bbbbbbbbbbbb', 'app22222-2222-2222-2222-222222222222', '11111111-1111-1111-1111-111111111111', 'soap', 'final', 
 '{"subjective": "Patient reports good BP control at home. No chest pain or shortness of breath.", "objective": "BP 135/82, HR 72. Medications reconciled.", "assessment": "Hypertension well controlled on current regimen.", "plan": "Continue Amlodipine. Follow up in 6 months."}', '99212');

-- Update sequences to avoid conflicts with future inserts
SELECT setval('patients_id_seq', 1000, false);
SELECT setval('providers_id_seq', 1000, false);
SELECT setval('appointments_id_seq', 1000, false);

-- ================================================
-- VERIFICATION QUERIES
-- ================================================
-- Uncomment these to verify data was inserted correctly

-- SELECT 'Patients Count' as table_name, count(*) as record_count FROM patients
-- UNION ALL
-- SELECT 'Providers Count', count(*) FROM providers
-- UNION ALL  
-- SELECT 'Appointments Count', count(*) FROM appointments
-- UNION ALL
-- SELECT 'Medications Count', count(*) FROM medications
-- UNION ALL
-- SELECT 'Lab Results Count', count(*) FROM lab_results
-- UNION ALL
-- SELECT 'Health Records Count', count(*) FROM health_records
-- UNION ALL
-- SELECT 'Billing Count', count(*) FROM billing
-- UNION ALL
-- SELECT 'Messages Count', count(*) FROM messages; 