#!/usr/bin/env node

import { createClient } from '@supabase/supabase-js';

// Read Supabase configuration from the lib file
const supabaseUrl = 'https://hovirsapvvubkblwoahn.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imhvdmlyc2FwdnZ1YmtibHdvYWhuIiwicm9sZSI6ImFub24iLCJpYXQiOjE3MzUyNjc1NzMsImV4cCI6MjA1MDg0MzU3M30.RhOUShFQ5LTBkLzM4OaHtBDkx5VcPnHLJ6LQxX7NRGU';

const supabase = createClient(supabaseUrl, supabaseKey);

console.log('🔐 CareLoop Authentication Test');
console.log('==============================\n');

async function testAuth() {
  try {
    console.log('📡 Testing Supabase connection...');
    
    // Test 1: Check if we can connect to Supabase
    const { data, error } = await supabase.from('user_profiles').select('count').limit(1);
    if (error) {
      console.error('❌ Database connection failed:', error.message);
      return false;
    }
    console.log('✅ Database connection successful');

    // Test 2: Test patient login
    console.log('\n👤 Testing Patient Login...');
    const { data: patientAuth, error: patientError } = await supabase.auth.signInWithPassword({
      email: 'patient@demo.com',
      password: 'demo123'
    });

    if (patientError) {
      console.error('❌ Patient login failed:', patientError.message);
    } else {
      console.log('✅ Patient login successful');
      console.log(`   User ID: ${patientAuth.user?.id}`);
      console.log(`   Email: ${patientAuth.user?.email}`);
      
      // Sign out the patient
      await supabase.auth.signOut();
    }

    // Test 3: Test doctor login
    console.log('\n👨‍⚕️ Testing Doctor Login...');
    const { data: doctorAuth, error: doctorError } = await supabase.auth.signInWithPassword({
      email: 'doctor@demo.com',
      password: 'demo123'
    });

    if (doctorError) {
      console.error('❌ Doctor login failed:', doctorError.message);
    } else {
      console.log('✅ Doctor login successful');
      console.log(`   User ID: ${doctorAuth.user?.id}`);
      console.log(`   Email: ${doctorAuth.user?.email}`);
      
      // Sign out the doctor
      await supabase.auth.signOut();
    }

    // Test 4: Check user profiles
    console.log('\n📋 Testing User Profiles...');
    const { data: profiles, error: profilesError } = await supabase
      .from('user_profiles')
      .select('email, first_name, last_name, user_type')
      .in('email', ['patient@demo.com', 'doctor@demo.com']);

    if (profilesError) {
      console.error('❌ User profiles query failed:', profilesError.message);
    } else {
      console.log('✅ User profiles found:');
      profiles.forEach(profile => {
        console.log(`   ${profile.email} - ${profile.first_name} ${profile.last_name} (${profile.user_type})`);
      });
    }

    console.log('\n🎉 Authentication test completed!');
    console.log('\n📝 Next Steps:');
    console.log('1. Run: npm run dev');
    console.log('2. Visit: http://localhost:5173');
    console.log('3. Navigate to /login/patient or /login/clinical');
    console.log('4. Use the demo credentials to login');

    return true;

  } catch (error) {
    console.error('❌ Test failed with error:', error);
    return false;
  }
}

// Run the test
testAuth().then(success => {
  process.exit(success ? 0 : 1);
}).catch(error => {
  console.error('❌ Test failed:', error);
  process.exit(1);
}); 