# 🏥 CareLoop Healthcare Platform - Supabase Integration

A comprehensive full-stack healthcare platform with AI chat assistants, video avatars, and complete patient/provider management powered by Supabase.

## 📊 Database Schema Overview

This application includes a complete healthcare database schema with:

### 🗄️ Core Tables
- **`patients`** - Patient demographics, insurance, emergency contacts
- **`providers`** - Healthcare providers, specialties, departments  
- **`appointments`** - Scheduling, status tracking, locations
- **`health_records`** - Medical records, lab results, imaging
- **`medications`** - Current and past prescriptions
- **`billing`** - Bills, payments, insurance claims
- **`billing_inquiries`** - Patient billing questions and responses
- **`care_timeline`** - Patient care events and history
- **`messages`** - Provider-patient communication
- **`clinical_notes`** - SOAP notes, clinical documentation
- **`lab_results`** - Lab values, trends, normal ranges
- **`vitals`** - Blood pressure, weight, BMI, etc.

### 🔐 Security Features
- Row Level Security (RLS) enabled on all tables
- UUID primary keys for security
- Foreign key relationships for data integrity
- Indexed columns for performance
- **Supabase Auth integration** with patient/clinical user types

### 👥 Authentication System
- **`user_profiles`** - User authentication profiles linked to patients/providers
- **Demo Accounts** - Pre-configured patient and doctor accounts for testing
- **Role-Based Access** - Different interfaces for patients vs. clinical staff
- **Protected Routes** - Authentication required for sensitive areas

## 🚀 Quick Setup

### 1. Run the Setup Script
```bash
npm run setup
```

### 2. Manual Database Setup
1. Go to [Supabase Dashboard](https://supabase.com/dashboard)
2. Navigate to **SQL Editor**
3. Copy and paste `scripts/supabase-setup.sql`
4. Execute the schema script
5. Copy and paste `scripts/seed-data.sql`  
6. Execute the seed data script
7. Copy and paste `scripts/auth-seed-data.sql`
8. Execute the auth seed data script
9. Verify tables in **Table Editor**

### 3. Start Development
```bash
npm run dev
```

## 🎯 Testing Your Setup

### 🔐 Demo Login Credentials
- **Patient Account**: `patient@demo.com` / `demo123`
- **Doctor Account**: `doctor@demo.com` / `demo123`

### 🏥 Sample Patients
- **MRN012345** - Sarah Williams (Diabetes management)
- **MRN067890** - Michael Brown (Hypertension) 
- **MRN054321** - Lisa Thompson (Annual physical)

### 🧪 Test User Flows
1. **Visit** http://localhost:5173
2. **Navigate** to `/login/patient` or `/login/clinical`
3. **Login** with demo credentials above
4. **Patient Portal** - View appointments, billing, records, messages
5. **Clinical App** - View today's appointments, patient charts, clinical notes
6. **AI Features** - Test chat assistant and video avatar MOA
7. **Authentication** - Test logout and role-based access

## 🔧 Configuration

### Supabase Credentials
```typescript
// src/lib/supabase.ts
const supabaseUrl = 'https://hovirsapvvubkblwoahn.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'
```

### Environment Variables (Optional)
```env
VITE_SUPABASE_URL=https://hovirsapvvubkblwoahn.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

## 📚 Usage Examples

### Fetching Patient Data
```typescript
import { usePatient } from './hooks/useDatabase';

function PatientProfile({ patientId }: { patientId: string }) {
  const { patient, loading, error } = usePatient(patientId);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  
  return (
    <div>
      <h1>{patient.first_name} {patient.last_name}</h1>
      <p>MRN: {patient.mrn}</p>
    </div>
  );
}
```

### Creating Appointments
```typescript
import { useAppointments } from './hooks/useDatabase';

function ScheduleAppointment({ patientId }: { patientId: string }) {
  const { createAppointment } = useAppointments(patientId);
  
  const handleSubmit = async (appointmentData: any) => {
    try {
      await createAppointment({
        patient_id: patientId,
        provider_id: 'provider-uuid',
        appointment_date: '2024-01-25',
        appointment_time: '10:00',
        appointment_type: 'routine',
        reason_for_visit: 'Annual checkup'
      });
    } catch (error) {
      console.error('Failed to create appointment:', error);
    }
  };
}
```

### Managing Health Records
```typescript
import { useHealthRecords } from './hooks/useDatabase';

function HealthRecords({ patientId }: { patientId: string }) {
  const { records, createRecord, updateRecord } = useHealthRecords(patientId);
  
  const addRecord = async () => {
    await createRecord({
      patient_id: patientId,
      title: 'Blood Work Results',
      category: 'lab-results',
      description: 'Annual lab panel',
      status: 'pending-review'
    });
  };
}
```

## 🏗️ Architecture

### Database Layer
- **Supabase Postgres** - Primary database
- **Row Level Security** - Data protection
- **Real-time subscriptions** - Live updates

### Service Layer
```
src/services/database.ts - CRUD operations
src/hooks/useDatabase.ts - React hooks with state management
src/lib/supabase.ts - Client configuration
```

### Component Layer
- **Real Components** - Use Supabase data (e.g., `PatientAppointmentsReal.tsx`)
- **Mock Components** - Static data for demo purposes
- **Hooks** - Automatic loading states and error handling

## 🔍 Available Hooks

### Patient Management
- `usePatients()` - All patients with CRUD operations
- `usePatient(id)` - Single patient with related data

### Appointment System  
- `useAppointments(patientId?)` - Appointments with scheduling
- `useTodaysAppointments()` - Today's schedule

### Clinical Data
- `useHealthRecords(patientId)` - Medical records
- `useMedications(patientId)` - Current medications
- `useLabResults(patientId)` - Lab values and trends
- `useVitals(patientId)` - Vital signs history

### Financial
- `useBilling(patientId)` - Bills and payments
- `useBillingInquiries(patientId)` - Billing questions

### Communication
- `useMessages(patientId)` - Provider-patient messages
- `useCareTimeline(patientId)` - Care event history

## 🛠️ Customization

### Adding New Tables
1. Add table schema to `scripts/supabase-setup.sql`
2. Add seed data to `scripts/seed-data.sql`
3. Create service functions in `src/services/database.ts`
4. Create React hooks in `src/hooks/useDatabase.ts`

### Modifying Existing Tables
1. Add migration SQL to a new file
2. Update TypeScript interfaces in `src/types/index.ts`
3. Update service layer and hooks accordingly

### Authentication Setup
1. Enable Auth in Supabase dashboard
2. Configure authentication providers
3. Update RLS policies for user-based access
4. Add auth middleware to components

## 🔐 Security Best Practices

### Row Level Security Policies
```sql
-- Example: Patients can only see their own data
CREATE POLICY "Patients can view own data" ON patients
FOR SELECT USING (auth.uid() = id);

-- Example: Providers can see their patients
CREATE POLICY "Providers can view assigned patients" ON appointments
FOR SELECT USING (provider_id = auth.uid());
```

### Data Validation
- Use Supabase's built-in validation
- Add client-side validation in forms
- Sanitize inputs before database operations

## 📊 Monitoring & Analytics

### Supabase Dashboard
- **Table Editor** - Direct data management
- **SQL Editor** - Custom queries and reports
- **API Logs** - Monitor database usage
- **Auth** - User management

### Application Monitoring
- Error boundaries for graceful failures
- Loading states for better UX
- Real-time updates with Supabase subscriptions

## 🚨 Troubleshooting

### Common Issues

**"Database not found" Error**
- Ensure you've run the setup scripts
- Check Supabase credentials are correct
- Verify tables exist in dashboard

**"Permission denied" Error**  
- Check RLS policies are configured
- Verify API keys have correct permissions
- Ensure user is authenticated if required

**"Network Error"**
- Check internet connection
- Verify Supabase project is active
- Check for CORS issues in browser

### Debug Mode
```typescript
// Enable debug logging
import { supabase } from './lib/supabase';

supabase
  .from('patients')
  .select('*')
  .then(console.log)
  .catch(console.error);
```

## 📈 Performance Optimization

### Database Optimization
- Use indexes on frequently queried columns
- Limit result sets with pagination
- Use selective queries (only fetch needed columns)

### Frontend Optimization
- Implement data caching with React Query
- Use optimistic updates for better UX
- Lazy load components and data

## 🔄 Data Migration

### Backing Up Data
```sql
-- Export patient data
COPY patients TO '/tmp/patients_backup.csv' DELIMITER ',' CSV HEADER;
```

### Restoring Data
```sql
-- Import patient data
COPY patients FROM '/tmp/patients_backup.csv' DELIMITER ',' CSV HEADER;
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Add tests for new functionality
4. Update documentation
5. Submit a pull request

## 📞 Support

- **GitHub Issues** - Bug reports and feature requests
- **Supabase Docs** - [docs.supabase.com](https://docs.supabase.com)
- **Community** - Supabase Discord server

---

## 🎉 You're All Set!

Your healthcare platform is now powered by Supabase with:
- ✅ Complete database schema
- ✅ Sample data for testing  
- ✅ React hooks for easy data access
- ✅ Real-time capabilities
- ✅ Security best practices

Start building amazing healthcare experiences! 🚀 