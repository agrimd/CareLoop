import { createClient } from '@supabase/supabase-js';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

// Get current directory in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Read environment variables from .env file
import dotenv from 'dotenv';
dotenv.config();

const SUPABASE_URL = process.env.VITE_SUPABASE_URL;
const SUPABASE_SERVICE_KEY = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!SUPABASE_URL || !SUPABASE_SERVICE_KEY) {
  console.error('❌ Missing Supabase credentials in .env file');
  console.log('Make sure you have:');
  console.log('VITE_SUPABASE_URL=your_url_here');
  console.log('SUPABASE_SERVICE_ROLE_KEY=your_service_key_here');
  process.exit(1);
}

async function runFix() {
  console.log('🔧 Diagnosing appointments system issues...\n');

  // Create Supabase client with service role key
  const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

  try {
    console.log('📡 Testing database connection...');

    // Test basic connection
    const { data: testConnection, error: connectionError } = await supabase
      .from('appointments')
      .select('count')
      .single();

    if (connectionError) {
      console.log('⚠️  Connection issue:', connectionError.message);
    } else {
      console.log('✅ Database connection successful');
    }

    // Test reading appointments
    const { data: appointments, error: appointmentsError } = await supabase
      .from('appointments')
      .select('*')
      .limit(5);

    if (appointmentsError) {
      console.error('❌ Error reading appointments:', appointmentsError.message);
      console.log('\n🔧 This is likely an RLS (Row Level Security) issue.');
    } else {
      console.log(`✅ Successfully read ${appointments.length} appointments`);
      if (appointments.length > 0) {
        console.log('📋 Sample appointment:');
        console.log(`   Doctor: ${appointments[0].doctor_name}`);
        console.log(`   Date: ${appointments[0].appointment_date}`);
        console.log(`   Time: ${appointments[0].appointment_time}`);
      } else {
        console.log('📋 No appointments found in database');
      }
    }

    // Test reading patients
    const { data: patients, error: patientsError } = await supabase
      .from('patients')
      .select('id, first_name, last_name, email')
      .eq('email', 'patient@demo.com')
      .limit(1);

    if (patientsError) {
      console.error('❌ Error reading patients:', patientsError.message);
    } else if (patients && patients.length > 0) {
      console.log(`✅ Successfully found demo patient: ${patients[0].first_name} ${patients[0].last_name}`);
    } else {
      console.log('⚠️  No demo patient found');
    }

    console.log('\n🎯 SOLUTION - Follow these steps:');
    console.log('─'.repeat(50));
    console.log('1. 📋 Copy the SQL from: scripts/fix-rls-completely.sql');
    console.log('2. 🌐 Go to your Supabase dashboard: https://supabase.com/dashboard');
    console.log('3. 📊 Navigate to: SQL Editor');
    console.log('4. 📝 Paste the SQL and click "Run"');
    console.log('5. 🔄 Restart your dev server: npm run dev');
    console.log('6. 🧪 Test appointments at: http://localhost:5173/patient/appointments');
    
    console.log('\n📄 Alternative - Run SQL manually:');
    console.log('─'.repeat(50));
    
    const sqlPath = path.join(__dirname, 'fix-rls-completely.sql');
    if (fs.existsSync(sqlPath)) {
      const sqlContent = fs.readFileSync(sqlPath, 'utf8');
      console.log('Copy this SQL to your Supabase SQL Editor:');
      console.log('\n' + '='.repeat(80));
      console.log(sqlContent);
      console.log('='.repeat(80));
    } else {
      console.log('❌ SQL file not found at:', sqlPath);
    }

  } catch (error) {
    console.error('❌ Error running diagnostics:', error.message);
    console.log('\n🔧 Manual fix instructions:');
    console.log('   1. Go to Supabase Dashboard > SQL Editor');
    console.log('   2. Run: ALTER TABLE appointments DISABLE ROW LEVEL SECURITY;');
    console.log('   3. Run: GRANT ALL ON TABLE appointments TO PUBLIC;');
    console.log('   4. Restart your app and test');
  }
}

runFix().catch(console.error); 