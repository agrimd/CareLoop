-- ================================================
-- CareLoop Healthcare Platform - Supabase Schema
-- ================================================

-- Enable RLS (Row Level Security)
-- Note: JWT secret is automatically managed by Supabase

-- ================================================
-- 1. USER_PROFILES TABLE (Authentication)
-- ================================================
CREATE TABLE IF NOT EXISTS user_profiles (
  id UUID REFERENCES auth.users(id) ON DELETE CASCADE PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  first_name VARCHAR(100),
  last_name VARCHAR(100),
  user_type VARCHAR(20) NOT NULL CHECK (user_type IN ('patient', 'clinical')),
  patient_id UUID REFERENCES patients(id),
  provider_id UUID REFERENCES providers(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 2. PATIENTS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS patients (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  mrn VARCHAR(50) UNIQUE NOT NULL,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE,
  phone VARCHAR(20),
  date_of_birth DATE,
  address JSONB,
  emergency_contact JSONB,
  insurance JSONB,
  allergies TEXT[],
  patient_type VARCHAR(20) DEFAULT 'outpatient' CHECK (patient_type IN ('inpatient', 'outpatient')),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive', 'deceased')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 3. PROVIDERS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS providers (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  first_name VARCHAR(100) NOT NULL,
  last_name VARCHAR(100) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  specialty VARCHAR(100),
  license_number VARCHAR(50),
  department VARCHAR(100),
  phone VARCHAR(20),
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'inactive')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 4. APPOINTMENTS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS appointments (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  provider_id UUID REFERENCES providers(id) ON DELETE CASCADE,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  duration_minutes INTEGER DEFAULT 30,
  appointment_type VARCHAR(50) NOT NULL CHECK (appointment_type IN ('routine', 'follow-up', 'urgent', 'consultation', 'telehealth')),
  status VARCHAR(20) DEFAULT 'scheduled' CHECK (status IN ('scheduled', 'confirmed', 'checked-in', 'in-room', 'completed', 'cancelled', 'no-show')),
  reason_for_visit TEXT,
  location VARCHAR(200),
  room_number VARCHAR(20),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 5. HEALTH_RECORDS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS health_records (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  title VARCHAR(200) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('lab-results', 'imaging', 'prescription', 'insurance', 'referral', 'vitals', 'other')),
  description TEXT,
  file_url TEXT,
  file_type VARCHAR(20) CHECK (file_type IN ('pdf', 'image', 'document')),
  test_results JSONB,
  status VARCHAR(20) DEFAULT 'pending-review' CHECK (status IN ('pending-review', 'reviewed', 'requires-action')),
  reviewed_by UUID REFERENCES providers(id),
  reviewed_at TIMESTAMP WITH TIME ZONE,
  clinic_notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 6. MEDICATIONS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS medications (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  prescribed_by UUID REFERENCES providers(id),
  medication_name VARCHAR(200) NOT NULL,
  dosage VARCHAR(100),
  frequency VARCHAR(100),
  indication VARCHAR(200),
  start_date DATE,
  end_date DATE,
  status VARCHAR(20) DEFAULT 'active' CHECK (status IN ('active', 'discontinued', 'completed')),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 7. BILLING TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS billing (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES appointments(id),
  description TEXT NOT NULL,
  amount DECIMAL(10,2) NOT NULL,
  billing_date DATE NOT NULL,
  due_date DATE,
  status VARCHAR(20) DEFAULT 'outstanding' CHECK (status IN ('outstanding', 'paid', 'pending', 'cancelled')),
  payment_date DATE,
  payment_method VARCHAR(50),
  insurance_claim_id VARCHAR(100),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 8. BILLING_INQUIRIES TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS billing_inquiries (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  subject VARCHAR(200) NOT NULL,
  category VARCHAR(50) NOT NULL CHECK (category IN ('billing-question', 'insurance-claim', 'payment-plan', 'dispute', 'other')),
  status VARCHAR(20) DEFAULT 'open' CHECK (status IN ('open', 'in-progress', 'resolved', 'closed')),
  priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 9. BILLING_RESPONSES TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS billing_responses (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  inquiry_id UUID REFERENCES billing_inquiries(id) ON DELETE CASCADE,
  message TEXT NOT NULL,
  is_from_patient BOOLEAN NOT NULL,
  created_by VARCHAR(200) NOT NULL,
  attachments TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 10. CARE_TIMELINE TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS care_timeline (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  provider_id UUID REFERENCES providers(id),
  event_type VARCHAR(50) NOT NULL CHECK (event_type IN ('test', 'diagnosis', 'procedure', 'appointment', 'medication', 'result')),
  title VARCHAR(200) NOT NULL,
  description TEXT,
  event_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'completed' CHECK (status IN ('completed', 'scheduled', 'pending', 'cancelled')),
  location VARCHAR(200),
  results TEXT,
  next_steps TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 11. MESSAGES TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS messages (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  provider_id UUID REFERENCES providers(id),
  subject VARCHAR(200) NOT NULL,
  content TEXT NOT NULL,
  is_from_patient BOOLEAN NOT NULL,
  status VARCHAR(20) DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'replied')),
  priority VARCHAR(10) DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high')),
  category VARCHAR(50) NOT NULL CHECK (category IN ('general', 'appointment', 'medication', 'test-results', 'billing')),
  estimated_response_time INTEGER, -- hours
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 12. CLINICAL_NOTES TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS clinical_notes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES appointments(id),
  provider_id UUID REFERENCES providers(id) ON DELETE CASCADE,
  note_type VARCHAR(20) DEFAULT 'soap' CHECK (note_type IN ('soap', 'apso', 'custom')),
  status VARCHAR(20) DEFAULT 'draft' CHECK (status IN ('draft', 'final', 'amended')),
  sections JSONB,
  billing_level VARCHAR(20),
  version INTEGER DEFAULT 1,
  previous_version_id UUID REFERENCES clinical_notes(id),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 13. LAB_RESULTS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS lab_results (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  test_name VARCHAR(200) NOT NULL,
  value VARCHAR(100) NOT NULL,
  unit VARCHAR(50),
  normal_range VARCHAR(100),
  test_date DATE NOT NULL,
  status VARCHAR(20) DEFAULT 'normal' CHECK (status IN ('normal', 'abnormal', 'critical')),
  trend VARCHAR(20) CHECK (trend IN ('improving', 'stable', 'worsening')),
  lab_facility VARCHAR(200),
  ordering_provider UUID REFERENCES providers(id),
  notes TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- ================================================
-- 14. VITALS TABLE
-- ================================================
CREATE TABLE IF NOT EXISTS vitals (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  patient_id UUID REFERENCES patients(id) ON DELETE CASCADE,
  appointment_id UUID REFERENCES appointments(id),
  blood_pressure_systolic INTEGER,
  blood_pressure_diastolic INTEGER,
  heart_rate INTEGER,
  temperature DECIMAL(4,1),
  weight DECIMAL(5,1),
  height DECIMAL(5,1),
  bmi DECIMAL(4,1),
  oxygen_saturation INTEGER,
  recorded_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  recorded_by UUID REFERENCES providers(id)
);

-- ================================================
-- INDEXES for Performance
-- ================================================
CREATE INDEX IF NOT EXISTS idx_user_profiles_email ON user_profiles(email);
CREATE INDEX IF NOT EXISTS idx_user_profiles_patient_id ON user_profiles(patient_id);
CREATE INDEX IF NOT EXISTS idx_user_profiles_provider_id ON user_profiles(provider_id);
CREATE INDEX IF NOT EXISTS idx_patients_mrn ON patients(mrn);
CREATE INDEX IF NOT EXISTS idx_appointments_patient_date ON appointments(patient_id, appointment_date);
CREATE INDEX IF NOT EXISTS idx_appointments_provider_date ON appointments(provider_id, appointment_date);
CREATE INDEX IF NOT EXISTS idx_health_records_patient ON health_records(patient_id);
CREATE INDEX IF NOT EXISTS idx_medications_patient ON medications(patient_id);
CREATE INDEX IF NOT EXISTS idx_billing_patient ON billing(patient_id);
CREATE INDEX IF NOT EXISTS idx_care_timeline_patient ON care_timeline(patient_id);
CREATE INDEX IF NOT EXISTS idx_messages_patient ON messages(patient_id);
CREATE INDEX IF NOT EXISTS idx_lab_results_patient ON lab_results(patient_id);
CREATE INDEX IF NOT EXISTS idx_vitals_patient ON vitals(patient_id);

-- ================================================
-- ENABLE ROW LEVEL SECURITY
-- ================================================
ALTER TABLE user_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE patients ENABLE ROW LEVEL SECURITY;
ALTER TABLE providers ENABLE ROW LEVEL SECURITY;
ALTER TABLE appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE health_records ENABLE ROW LEVEL SECURITY;
ALTER TABLE medications ENABLE ROW LEVEL SECURITY;
ALTER TABLE billing ENABLE ROW LEVEL SECURITY;
ALTER TABLE billing_inquiries ENABLE ROW LEVEL SECURITY;
ALTER TABLE billing_responses ENABLE ROW LEVEL SECURITY;
ALTER TABLE care_timeline ENABLE ROW LEVEL SECURITY;
ALTER TABLE messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE clinical_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE lab_results ENABLE ROW LEVEL SECURITY;
ALTER TABLE vitals ENABLE ROW LEVEL SECURITY;

-- ================================================
-- BASIC RLS POLICIES (Update these based on your auth requirements)
-- ================================================

-- Allow all operations for now (customize based on your auth setup)
DROP POLICY IF EXISTS "Allow users to read their own profile" ON user_profiles;
DROP POLICY IF EXISTS "Allow users to update their own profile" ON user_profiles;
DROP POLICY IF EXISTS "Allow all access" ON patients;
CREATE POLICY "Allow users to read their own profile" ON user_profiles FOR SELECT USING (auth.uid() = id);
CREATE POLICY "Allow users to update their own profile" ON user_profiles FOR UPDATE USING (auth.uid() = id);
-- Drop all existing policies first to avoid conflicts
DROP POLICY IF EXISTS "Allow all access" ON providers;
DROP POLICY IF EXISTS "Allow all access" ON appointments;
DROP POLICY IF EXISTS "Allow all access" ON health_records;
DROP POLICY IF EXISTS "Allow all access" ON medications;
DROP POLICY IF EXISTS "Allow all access" ON billing;
DROP POLICY IF EXISTS "Allow all access" ON billing_inquiries;
DROP POLICY IF EXISTS "Allow all access" ON billing_responses;
DROP POLICY IF EXISTS "Allow all access" ON care_timeline;
DROP POLICY IF EXISTS "Allow all access" ON messages;
DROP POLICY IF EXISTS "Allow all access" ON clinical_notes;
DROP POLICY IF EXISTS "Allow all access" ON lab_results;
DROP POLICY IF EXISTS "Allow all access" ON vitals;

-- Create policies
CREATE POLICY "Allow all access" ON patients FOR ALL USING (true);
CREATE POLICY "Allow all access" ON providers FOR ALL USING (true);
CREATE POLICY "Allow all access" ON appointments FOR ALL USING (true);
CREATE POLICY "Allow all access" ON health_records FOR ALL USING (true);
CREATE POLICY "Allow all access" ON medications FOR ALL USING (true);
CREATE POLICY "Allow all access" ON billing FOR ALL USING (true);
CREATE POLICY "Allow all access" ON billing_inquiries FOR ALL USING (true);
CREATE POLICY "Allow all access" ON billing_responses FOR ALL USING (true);
CREATE POLICY "Allow all access" ON care_timeline FOR ALL USING (true);
CREATE POLICY "Allow all access" ON messages FOR ALL USING (true);
CREATE POLICY "Allow all access" ON clinical_notes FOR ALL USING (true);
CREATE POLICY "Allow all access" ON lab_results FOR ALL USING (true);
CREATE POLICY "Allow all access" ON vitals FOR ALL USING (true);

-- ================================================
-- FUNCTIONS for Updated Timestamps
-- ================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create triggers for updated_at (drop existing ones first to avoid conflicts)
DROP TRIGGER IF EXISTS update_user_profiles_updated_at ON user_profiles;
DROP TRIGGER IF EXISTS update_patients_updated_at ON patients;
DROP TRIGGER IF EXISTS update_providers_updated_at ON providers;
DROP TRIGGER IF EXISTS update_appointments_updated_at ON appointments;
DROP TRIGGER IF EXISTS update_health_records_updated_at ON health_records;
DROP TRIGGER IF EXISTS update_medications_updated_at ON medications;
DROP TRIGGER IF EXISTS update_billing_updated_at ON billing;
DROP TRIGGER IF EXISTS update_billing_inquiries_updated_at ON billing_inquiries;
DROP TRIGGER IF EXISTS update_care_timeline_updated_at ON care_timeline;
DROP TRIGGER IF EXISTS update_messages_updated_at ON messages;
DROP TRIGGER IF EXISTS update_clinical_notes_updated_at ON clinical_notes;

CREATE TRIGGER update_user_profiles_updated_at BEFORE UPDATE ON user_profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_patients_updated_at BEFORE UPDATE ON patients FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_providers_updated_at BEFORE UPDATE ON providers FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_appointments_updated_at BEFORE UPDATE ON appointments FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_health_records_updated_at BEFORE UPDATE ON health_records FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_medications_updated_at BEFORE UPDATE ON medications FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_billing_updated_at BEFORE UPDATE ON billing FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_billing_inquiries_updated_at BEFORE UPDATE ON billing_inquiries FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_care_timeline_updated_at BEFORE UPDATE ON care_timeline FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_messages_updated_at BEFORE UPDATE ON messages FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_clinical_notes_updated_at BEFORE UPDATE ON clinical_notes FOR EACH ROW EXECUTE FUNCTION update_updated_at_column(); 