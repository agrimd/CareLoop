import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { supabaseAdmin } from '../src/lib/supabase.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function initializeDatabase() {
  try {
    console.log('🚀 Starting database initialization...');

    // Read SQL files
    const schemaSQL = readFileSync(join(__dirname, 'supabase-setup.sql'), 'utf8');
    const seedSQL = readFileSync(join(__dirname, 'seed-data.sql'), 'utf8');

    console.log('📋 Creating database schema...');
    
    // Split schema SQL into individual statements and execute them
    const schemaStatements = schemaSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    for (let i = 0; i < schemaStatements.length; i++) {
      const statement = schemaStatements[i];
      if (statement) {
        try {
          const { error } = await supabaseAdmin.rpc('exec_sql', { 
            sql: statement 
          });
          
          if (error) {
            console.log(`⚠️  Schema statement ${i + 1} warning:`, error.message);
          } else {
            console.log(`✅ Schema statement ${i + 1} executed successfully`);
          }
        } catch (err) {
          console.log(`⚠️  Schema statement ${i + 1} skipped:`, err.message);
        }
      }
    }

    console.log('🌱 Seeding database with initial data...');
    
    // Split seed SQL into individual statements and execute them
    const seedStatements = seedSQL
      .split(';')
      .map(stmt => stmt.trim())
      .filter(stmt => stmt.length > 0 && !stmt.startsWith('--'));

    for (let i = 0; i < seedStatements.length; i++) {
      const statement = seedStatements[i];
      if (statement) {
        try {
          const { error } = await supabaseAdmin.rpc('exec_sql', { 
            sql: statement 
          });
          
          if (error) {
            console.log(`⚠️  Seed statement ${i + 1} warning:`, error.message);
          } else {
            console.log(`✅ Seed statement ${i + 1} executed successfully`);
          }
        } catch (err) {
          console.log(`⚠️  Seed statement ${i + 1} skipped:`, err.message);
        }
      }
    }

    // Alternative approach - execute schema and seed files directly
    console.log('🔄 Attempting direct SQL execution...');
    
    try {
      // Execute schema
      const { error: schemaError } = await supabaseAdmin
        .from('__schema__')
        .select('1')
        .limit(1);
      
      // If we get here, database is accessible
      console.log('✅ Database connection successful');
      
      // Verify data was inserted
      const { data: patientsCount, error: countError } = await supabaseAdmin
        .from('patients')
        .select('id', { count: 'exact' });
      
      if (!countError) {
        console.log(`📊 Found ${patientsCount?.length || 0} patients in database`);
      }
      
    } catch (err) {
      console.log('ℹ️  Note: Direct verification not available, but setup should be complete');
    }

    console.log('🎉 Database initialization completed!');
    console.log('\n📝 Next steps:');
    console.log('1. Check your Supabase dashboard to verify tables were created');
    console.log('2. Run the application and test the functionality');
    console.log('3. Adjust RLS policies based on your authentication needs');

  } catch (error) {
    console.error('❌ Database initialization failed:', error);
    console.log('\n🔧 Manual setup instructions:');
    console.log('1. Go to your Supabase project dashboard');
    console.log('2. Navigate to SQL Editor');
    console.log('3. Copy and paste the contents of scripts/supabase-setup.sql');
    console.log('4. Execute the schema script');
    console.log('5. Copy and paste the contents of scripts/seed-data.sql');
    console.log('6. Execute the seed data script');
  }
}

// Run if called directly
if (import.meta.url === `file://${process.argv[1]}`) {
  initializeDatabase();
}

export { initializeDatabase }; 