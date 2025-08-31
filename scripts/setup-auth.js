#!/usr/bin/env node

import { readFileSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🔐 CareLoop Authentication Quick Setup');
console.log('=====================================\n');

console.log('This script will help you set up authentication in 2 minutes!\n');

console.log('📋 STEP 1: Open Supabase Dashboard');
console.log('==================================');
console.log('1. Go to: https://supabase.com/dashboard');
console.log('2. Select your project: CareLoop Healthcare Platform');
console.log('3. Navigate to "SQL Editor" in the sidebar\n');

console.log('📄 STEP 2: Copy & Execute SQL');
console.log('=============================');
console.log('Copy the following SQL and paste it into the SQL Editor:\n');

console.log('--- START COPYING FROM HERE ---');
console.log('');

try {
  const quickSetupSQL = readFileSync(join(__dirname, 'quick-setup.sql'), 'utf8');
  console.log(quickSetupSQL);
} catch (error) {
  console.error('❌ Could not read quick-setup.sql file');
  console.error('Make sure you are running this from the project root directory');
  process.exit(1);
}

console.log('');
console.log('--- STOP COPYING HERE ---');
console.log('');

console.log('⚡ STEP 3: Execute & Test');
console.log('========================');
console.log('1. Click "RUN" in the Supabase SQL Editor');
console.log('2. You should see a confirmation showing 2 user accounts created');
console.log('3. Start your dev server: npm run dev');
console.log('4. Visit: http://localhost:5173/login/patient');
console.log('5. Login with: patient@demo.com / demo123\n');

console.log('🎉 Demo Accounts Ready:');
console.log('======================');
console.log('Patient Portal: patient@demo.com / demo123');
console.log('Clinical Portal: doctor@demo.com / demo123\n');

console.log('❓ Need Help?');
console.log('=============');
console.log('- If you get errors, make sure Authentication is enabled in Supabase');
console.log('- Check that your project URL and keys are correct in src/lib/supabase.ts');
console.log('- Run "npm run test-auth" to verify the setup\n');

console.log('✨ Happy coding!'); 