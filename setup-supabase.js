#!/usr/bin/env node

import { execSync } from 'child_process';
import { readFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

console.log('🏥 CareLoop Healthcare Platform - Supabase Setup');
console.log('================================================\n');

// Function to run shell commands
function runCommand(command) {
  try {
    execSync(command, { stdio: 'inherit' });
    return true;
  } catch (error) {
    console.error(`❌ Failed to run: ${command}`);
    return false;
  }
}

// Check if required files exist
function checkFiles() {
  const requiredFiles = [
    'scripts/supabase-setup.sql',
    'scripts/seed-data.sql',
    'scripts/auth-seed-data.sql',
    'scripts/quick-setup.sql',
    'src/lib/supabase.ts'
  ];

  console.log('📋 Checking required files...');
  for (const file of requiredFiles) {
    if (!existsSync(join(__dirname, file))) {
      console.error(`❌ Missing required file: ${file}`);
      return false;
    }
    console.log(`✅ Found: ${file}`);
  }
  return true;
}

// Install dependencies
function installDependencies() {
  console.log('\n📦 Installing dependencies...');
  
  const dependencies = [
    '@supabase/supabase-js'
  ];

  for (const dep of dependencies) {
    console.log(`Installing ${dep}...`);
    if (!runCommand(`npm install ${dep}`)) {
      return false;
    }
  }
  
  console.log('✅ Dependencies installed successfully!');
  return true;
}

// Main setup function
async function setup() {
  console.log('🚀 Starting Supabase setup...\n');

  // Step 1: Check files
  if (!checkFiles()) {
    console.error('\n❌ Setup failed: Missing required files');
    process.exit(1);
  }

  // Step 2: Install dependencies
  if (!installDependencies()) {
    console.error('\n❌ Setup failed: Could not install dependencies');
    process.exit(1);
  }

  // Step 3: Instructions for manual database setup
  console.log('\n🚀 QUICK SETUP (RECOMMENDED):');
  console.log('=============================');
  console.log('1. Go to your Supabase project dashboard: https://supabase.com/dashboard');
  console.log('2. Navigate to the SQL Editor');
  console.log('3. Copy and paste the contents of scripts/quick-setup.sql');
  console.log('4. Execute the script - this will create auth accounts instantly!');
  console.log('5. Done! You can now login with:');
  console.log('   Patient: patient@demo.com / demo123');
  console.log('   Doctor: doctor@demo.com / demo123');

  console.log('\n📊 Full Database Setup (Optional):');
  console.log('==================================');
  console.log('For complete healthcare data, also run:');
  console.log('1. Copy and paste the contents of scripts/supabase-setup.sql');
  console.log('2. Execute the schema script');
  console.log('3. Copy and paste the contents of scripts/seed-data.sql');
  console.log('4. Execute the seed data script');

  console.log('\n🔧 Interactive Setup Helper:');
  console.log('============================');
  console.log('For step-by-step guidance, run:');
  console.log('npm run setup-auth');

  console.log('\n🧹 Having Conflicts?');
  console.log('====================');
  console.log('If you get policy/table conflicts, run:');
  console.log('npm run fix-auth');

  console.log('\n🔧 Alternative: Use the CLI setup');
  console.log('=================================');
  console.log('If you prefer automated setup, run:');
  console.log('npm run setup-db');

  console.log('\n📝 Configuration:');
  console.log('=================');
  console.log('Your Supabase credentials are configured in src/lib/supabase.ts');
  console.log('Project URL: https://hovirsapvvubkblwoahn.supabase.co');

  console.log('\n🎯 Testing Your Setup:');
  console.log('======================');
  console.log('1. Start the development server: npm run dev');
  console.log('2. Visit: http://localhost:5173');
  console.log('3. Navigate to /login/patient or /login/clinical');
  console.log('4. Use demo credentials to test authentication:');
  console.log('   Patient: patient@demo.com / demo123');
  console.log('   Doctor: doctor@demo.com / demo123');
  console.log('5. Test appointments, billing, records, etc.');

  console.log('\n✨ Sample Patient Data:');
  console.log('=======================');
  console.log('MRN: MRN012345 (Sarah Williams)');
  console.log('MRN: MRN067890 (Michael Brown)');
  console.log('MRN: MRN054321 (Lisa Thompson)');

  console.log('\n🔐 Database Access:');
  console.log('==================');
  console.log('Use the Supabase dashboard to:');
  console.log('- View and edit data in Table Editor');
  console.log('- Set up authentication');
  console.log('- Configure Row Level Security');
  console.log('- Monitor API usage');

  console.log('\n🎉 Setup completed successfully!');
  console.log('Start developing with: npm run dev');
}

// Run the setup
setup().catch(error => {
  console.error('❌ Setup failed:', error);
  process.exit(1);
}); 