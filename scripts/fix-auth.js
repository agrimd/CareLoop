#!/usr/bin/env node

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🔧 CareLoop Authentication Fix');
console.log('==============================\n');

console.log('⚠️  Getting policy conflicts? This script will fix it!\n');

console.log('📋 STEP 1: Open Supabase SQL Editor');
console.log('===================================');
console.log('1. Go to: https://supabase.com/dashboard');
console.log('2. Select your CareLoop project');
console.log('3. Navigate to "SQL Editor"\n');

console.log('🧹 STEP 2: Run Clean Setup');
console.log('==========================');
console.log('Copy and paste this conflict-free SQL:\n');

console.log('--- START COPYING FROM HERE ---');
console.log('');

try {
  const cleanSQL = readFileSync(join(__dirname, 'auth-only-setup.sql'), 'utf8');
  console.log(cleanSQL);
} catch (error) {
  console.error('❌ Could not read auth-only-setup.sql');
  process.exit(1);
}

console.log('');
console.log('--- STOP COPYING HERE ---');
console.log('');

console.log('⚡ STEP 3: Test Login');
console.log('====================');
console.log('1. Click "RUN" in Supabase SQL Editor');
console.log('2. Start your app: npm run dev');
console.log('3. Visit: http://localhost:5173/login/patient');
console.log('4. Login with: patient@demo.com / demo123\n');

console.log('🎉 This script:');
console.log('==============');
console.log('✅ Drops existing conflicting policies');
console.log('✅ Recreates user_profiles table cleanly');
console.log('✅ Deletes and recreates demo accounts');
console.log('✅ Guarantees conflict-free setup\n');

console.log('🔐 Demo Credentials:');
console.log('===================');
console.log('Patient: patient@demo.com / demo123');
console.log('Doctor: doctor@demo.com / demo123\n');

console.log('✨ After this, authentication will work perfectly!'); 