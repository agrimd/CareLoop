import { supabase } from '../lib/supabase';
import type { 
  Patient, 
  Appointment, 
  MedicalRecord, 
  BillingInquiry, 
  Message, 
  CareTimelineEvent 
} from '../types';

// ================================================
// PATIENTS CRUD
// ================================================
export const patientService = {
  // Get all patients
  async getAll() {
    const { data, error } = await supabase
      .from('patients')
      .select(`
        *,
        appointments:appointments(*, provider:providers(*)),
        medications:medications(*),
        health_records:health_records(*),
        lab_results:lab_results(*),
        billing:billing(*)
      `)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Get patient by ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('patients')
      .select(`
        *,
        appointments:appointments(*, provider:providers(*)),
        medications:medications(*),
        health_records:health_records(*),
        lab_results:lab_results(*),
        billing:billing(*),
        care_timeline:care_timeline(*),
        vitals:vitals(*)
      `)
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  },

  // Get patient by MRN
  async getByMRN(mrn: string) {
    const { data, error } = await supabase
      .from('patients')
      .select('*')
      .eq('mrn', mrn)
      .single();

    if (error) throw error;
    return data;
  },

  // Create patient
  async create(patient: any) {
    const { data, error } = await supabase
      .from('patients')
      .insert([{
        mrn: patient.mrn,
        first_name: patient.name?.split(' ')[0] || patient.first_name,
        last_name: patient.name?.split(' ').slice(1).join(' ') || patient.last_name,
        email: patient.email,
        phone: patient.contactNumber || patient.phone,
        date_of_birth: patient.dateOfBirth || patient.date_of_birth,
        patient_type: patient.patientType || patient.patient_type,
        allergies: patient.allergies,
        address: patient.address || {
          street: '',
          city: '',
          state: '',
          zip: ''
        },
        emergency_contact: patient.emergencyContact || patient.emergency_contact,
        insurance: patient.insurance
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update patient
  async update(id: string, updates: Partial<Patient>) {
    const { data, error } = await supabase
      .from('patients')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete patient
  async delete(id: string) {
    const { error } = await supabase
      .from('patients')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

// ================================================
// APPOINTMENTS CRUD
// ================================================
export const appointmentService = {
  // Get all appointments
  async getAll() {
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        patient:patients(*),
        provider:providers(*)
      `)
      .order('appointment_date', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Get appointments by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        provider:providers(*)
      `)
      .eq('patient_id', patientId)
      .order('appointment_date', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Get today's appointments
  async getTodaysAppointments() {
    const today = new Date().toISOString().split('T')[0];
    
    const { data, error } = await supabase
      .from('appointments')
      .select(`
        *,
        patient:patients(*),
        provider:providers(*)
      `)
      .eq('appointment_date', today)
      .order('appointment_time', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Create appointment
  async create(appointment: Omit<Appointment, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('appointments')
      .insert([{
        patient_id: appointment.patientId,
        provider_id: appointment.providerId,
        appointment_date: appointment.date.toISOString().split('T')[0],
        appointment_time: appointment.time,
        duration_minutes: appointment.duration,
        appointment_type: appointment.type,
        status: appointment.status,
        reason_for_visit: appointment.reason,
        location: appointment.location,
        notes: appointment.notes
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update appointment
  async update(id: string, updates: Partial<Appointment>) {
    const { data, error } = await supabase
      .from('appointments')
      .update({
        ...updates,
        appointment_date: updates.date?.toISOString().split('T')[0],
        appointment_time: updates.time,
        duration_minutes: updates.duration,
        appointment_type: updates.type,
        reason_for_visit: updates.reason,
        provider_id: updates.providerId,
        patient_id: updates.patientId
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete appointment
  async delete(id: string) {
    const { error } = await supabase
      .from('appointments')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

// ================================================
// HEALTH RECORDS CRUD
// ================================================
export const healthRecordService = {
  // Get records by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('health_records')
      .select(`
        *,
        reviewed_by:providers(*)
      `)
      .eq('patient_id', patientId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Create health record
  async create(record: Omit<MedicalRecord, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('health_records')
      .insert([{
        patient_id: record.patientId,
        title: record.title,
        description: record.description,
        category: record.category,
        file_url: record.fileUrl,
        file_type: record.fileType,
        status: record.status,
        clinic_notes: record.clinicNotes
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update health record
  async update(id: string, updates: Partial<MedicalRecord>) {
    const { data, error } = await supabase
      .from('health_records')
      .update({
        title: updates.title,
        description: updates.description,
        category: updates.category,
        status: updates.status,
        reviewed_by: updates.reviewedBy,
        reviewed_at: updates.reviewedAt,
        clinic_notes: updates.clinicNotes
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Delete health record
  async delete(id: string) {
    const { error } = await supabase
      .from('health_records')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
};

// ================================================
// MEDICATIONS CRUD
// ================================================
export const medicationService = {
  // Get medications by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('medications')
      .select(`
        *,
        prescribed_by:providers(*)
      `)
      .eq('patient_id', patientId)
      .eq('status', 'active')
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Create medication
  async create(medication: any) {
    const { data, error } = await supabase
      .from('medications')
      .insert([medication])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update medication
  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('medications')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// ================================================
// BILLING CRUD
// ================================================
export const billingService = {
  // Get bills by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('billing')
      .select('*')
      .eq('patient_id', patientId)
      .order('billing_date', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Get outstanding balance for patient
  async getOutstandingBalance(patientId: string) {
    const { data, error } = await supabase
      .from('billing')
      .select('amount')
      .eq('patient_id', patientId)
      .eq('status', 'outstanding');

    if (error) throw error;
    
    const total = data?.reduce((sum, bill) => sum + parseFloat(bill.amount), 0) || 0;
    return total;
  },

  // Create bill
  async create(bill: any) {
    const { data, error } = await supabase
      .from('billing')
      .insert([bill])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update bill
  async update(id: string, updates: any) {
    const { data, error } = await supabase
      .from('billing')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// ================================================
// BILLING INQUIRIES CRUD
// ================================================
export const billingInquiryService = {
  // Get inquiries by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('billing_inquiries')
      .select(`
        *,
        responses:billing_responses(*)
      `)
      .eq('patient_id', patientId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Create inquiry
  async create(inquiry: Omit<BillingInquiry, 'id' | 'created_at' | 'updated_at' | 'responses'>) {
    const { data, error } = await supabase
      .from('billing_inquiries')
      .insert([inquiry])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Add response to inquiry
  async addResponse(inquiryId: string, response: any) {
    const { data, error } = await supabase
      .from('billing_responses')
      .insert([{
        inquiry_id: inquiryId,
        message: response.message,
        is_from_patient: response.isFromPatient,
        created_by: response.createdBy
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// ================================================
// MESSAGES CRUD
// ================================================
export const messageService = {
  // Get messages by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('messages')
      .select(`
        *,
        provider:providers(*)
      `)
      .eq('patient_id', patientId)
      .order('created_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Create message
  async create(message: any) {
    const { data, error } = await supabase
      .from('messages')
      .insert([{
        patient_id: message.patientId || message.patient_id,
        provider_id: message.providerId || message.provider_id,
        subject: message.subject,
        content: message.content,
        is_from_patient: message.isFromPatient || message.is_from_patient,
        status: message.status,
        priority: message.priority,
        category: message.category
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  // Update message status
  async updateStatus(id: string, status: string) {
    const { data, error } = await supabase
      .from('messages')
      .update({ status })
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// ================================================
// CARE TIMELINE CRUD
// ================================================
export const careTimelineService = {
  // Get timeline by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('care_timeline')
      .select(`
        *,
        provider:providers(*)
      `)
      .eq('patient_id', patientId)
      .order('event_date', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Create timeline event
  async create(event: Omit<CareTimelineEvent, 'id' | 'created_at' | 'updated_at'>) {
    const { data, error } = await supabase
      .from('care_timeline')
      .insert([{
        patient_id: event.patientId,
        provider_id: event.provider,
        event_type: event.type,
        title: event.title,
        description: event.description,
        event_date: event.date.toISOString().split('T')[0],
        status: event.status,
        location: event.location,
        results: event.results,
        next_steps: event.nextSteps
      }])
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// ================================================
// PROVIDERS CRUD
// ================================================
export const providerService = {
  // Get all providers
  async getAll() {
    const { data, error } = await supabase
      .from('providers')
      .select('*')
      .eq('status', 'active')
      .order('last_name', { ascending: true });

    if (error) throw error;
    return data;
  },

  // Get provider by ID
  async getById(id: string) {
    const { data, error } = await supabase
      .from('providers')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw error;
    return data;
  }
};

// ================================================
// LAB RESULTS CRUD
// ================================================
export const labResultService = {
  // Get lab results by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('lab_results')
      .select(`
        *,
        ordering_provider:providers(*)
      `)
      .eq('patient_id', patientId)
      .order('test_date', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Create lab result
  async create(result: any) {
    const { data, error } = await supabase
      .from('lab_results')
      .insert([result])
      .select()
      .single();

    if (error) throw error;
    return data;
  }
};

// ================================================
// VITALS CRUD
// ================================================
export const vitalsService = {
  // Get vitals by patient ID
  async getByPatientId(patientId: string) {
    const { data, error } = await supabase
      .from('vitals')
      .select(`
        *,
        recorded_by:providers(*),
        appointment:appointments(*)
      `)
      .eq('patient_id', patientId)
      .order('recorded_at', { ascending: false });

    if (error) throw error;
    return data;
  },

  // Create vitals record
  async create(vitals: any) {
    const { data, error } = await supabase
      .from('vitals')
      .insert([vitals])
      .select()
      .single();

    if (error) throw error;
    return data;
  }
}; 