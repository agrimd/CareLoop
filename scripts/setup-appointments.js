#!/usr/bin/env node

/**
 * CareLoop Appointments Setup Script
 * Enhances the appointments system with real Supabase integration
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🏥 CareLoop Appointments Enhancement Setup');
console.log('==========================================\n');

// Check if Supabase credentials exist
const envPath = path.join(__dirname, '..', '.env');
const envLocalPath = path.join(__dirname, '..', '.env.local');

let hasSupabaseConfig = false;

if (fs.existsSync(envPath) || fs.existsSync(envLocalPath)) {
  const envContent = fs.existsSync(envPath) ? fs.readFileSync(envPath, 'utf8') : '';
  const envLocalContent = fs.existsSync(envLocalPath) ? fs.readFileSync(envLocalPath, 'utf8') : '';
  const combined = envContent + '\n' + envLocalContent;
  
  if (combined.includes('REACT_APP_SUPABASE_URL') && combined.includes('REACT_APP_SUPABASE_ANON_KEY')) {
    hasSupabaseConfig = true;
  }
}

if (!hasSupabaseConfig) {
  console.log('❌ Supabase configuration not found!');
  console.log('\nPlease set up your Supabase credentials first:');
  console.log('1. Copy your Supabase URL and anon key from your Supabase dashboard');
  console.log('2. Add them to your .env or .env.local file:');
  console.log('   REACT_APP_SUPABASE_URL=your_supabase_url');
  console.log('   REACT_APP_SUPABASE_ANON_KEY=your_supabase_anon_key');
  console.log('\nThen run this script again.');
  process.exit(1);
}

console.log('✅ Supabase configuration found!\n');

console.log('📝 SETUP INSTRUCTIONS');
console.log('=====================\n');

console.log('1. **Run the database migration:**');
console.log('   Execute the appointments migration in your Supabase SQL editor:');
console.log('   - Go to your Supabase dashboard');
console.log('   - Navigate to SQL Editor');
console.log('   - Copy and paste the contents of: scripts/appointments-migration.sql');
console.log('   - Click "Run" to execute the migration\n');

console.log('2. **Set up authentication (if not already done):**');
console.log('   - Run: npm run setup-auth');
console.log('   - This will create the demo user accounts\n');

console.log('3. **Test the system:**');
console.log('   - Start your development server: npm start');
console.log('   - Login with: patient@demo.com / demo123');
console.log('   - Go to the appointments page');
console.log('   - Try scheduling a new appointment\n');

console.log('🎯 FEATURES INCLUDED');
console.log('===================\n');

console.log('✨ Enhanced Appointments System:');
console.log('   • Scrollable yearly calendar with doctor availability');
console.log('   • Simplified 3-step booking (Doctor → Calendar → Reason)');
console.log('   • Real-time Supabase integration');
console.log('   • Automatic dashboard updates');
console.log('   • Persistent appointment storage');
console.log('   • Loading states and error handling\n');

console.log('📅 Sample Data Included:');
console.log('   • 3 sample doctors with different specialties');
console.log('   • Multiple appointment types and statuses');
console.log('   • Realistic availability patterns');
console.log('   • Past, current, and future appointments\n');

console.log('🔧 TROUBLESHOOTING');
console.log('==================\n');

console.log('If you encounter issues:');
console.log('1. Check that your Supabase project is active');
console.log('2. Verify your environment variables are correct');
console.log('3. Make sure Row Level Security (RLS) policies are properly set');
console.log('4. Check the browser console for detailed error messages\n');

console.log('📋 SQL MIGRATION CONTENT');
console.log('========================\n');

// Read and display the migration content
const migrationPath = path.join(__dirname, 'appointments-migration.sql');
if (fs.existsSync(migrationPath)) {
  console.log('Copy this SQL to your Supabase SQL Editor:');
  console.log('----------------------------------------\n');
  const migrationContent = fs.readFileSync(migrationPath, 'utf8');
  console.log(migrationContent);
} else {
  console.log('❌ Migration file not found at: scripts/appointments-migration.sql');
}

console.log('\n🚀 You\'re all set! The enhanced appointments system is ready to use.');
console.log('Happy coding! 💙'); 