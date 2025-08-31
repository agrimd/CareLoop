import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { supabase } from '../lib/supabase';

interface Appointment {
  id: string;
  doctorId: string;
  doctorName: string;
  specialty: string;
  date: string;
  time: string;
  type: string;
  status: 'scheduled' | 'confirmed' | 'completed' | 'cancelled';
  location: string;
  reason: string;
  created_at?: string;
  updated_at?: string;
}

interface AppointmentsContextType {
  appointments: Appointment[];
  loading: boolean;
  error: string | null;
  addAppointment: (appointment: Omit<Appointment, 'id'>) => Promise<void>;
  updateAppointment: (id: string, updates: Partial<Appointment>) => Promise<void>;
  deleteAppointment: (id: string) => Promise<void>;
  getUpcomingAppointments: () => Appointment[];
  getNextAppointment: () => Appointment | null;
  refreshAppointments: () => Promise<void>;
}

const AppointmentsContext = createContext<AppointmentsContextType | undefined>(undefined);

export const AppointmentsProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Convert time from Supabase TIME format to display format
  const formatTime = (timeStr: string): string => {
    if (!timeStr) return '';
    
    // Handle both "HH:MM:SS" and "HH:MM" formats
    const timeParts = timeStr.split(':');
    if (timeParts.length < 2) return timeStr;
    
    const hours = parseInt(timeParts[0]);
    const minutes = timeParts[1];
    
    if (hours === 0) return `12:${minutes} AM`;
    if (hours < 12) return `${hours}:${minutes} AM`;
    if (hours === 12) return `12:${minutes} PM`;
    return `${hours - 12}:${minutes} PM`;
  };

  // Convert time from display format to Supabase TIME format
  const parseTime = (timeStr: string): string => {
    if (!timeStr) return '';
    
    const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
    if (!match) return timeStr;
    
    let hours = parseInt(match[1]);
    const minutes = match[2];
    const period = match[3].toUpperCase();
    
    if (period === 'AM' && hours === 12) hours = 0;
    if (period === 'PM' && hours !== 12) hours += 12;
    
    return `${String(hours).padStart(2, '0')}:${minutes}:00`;
  };

  // Get or create patient ID
  const getPatientId = async (): Promise<string> => {
    try {
      // First try to get the demo patient
      const { data: patients, error: patientsError } = await supabase
        .from('patients')
        .select('id')
        .eq('email', 'patient@demo.com')
        .limit(1);

      if (patientsError) {
        console.error('Error fetching patient:', patientsError);
        return 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'; // fallback ID
      }

      if (patients && patients.length > 0) {
        console.log('Found patient ID:', patients[0].id);
        return patients[0].id;
      }

      // If no patient found, create one
      console.log('Creating demo patient...');
      const { data: newPatient, error: createError } = await supabase
        .from('patients')
        .insert([{
          id: 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
          mrn: 'MRN001',
          first_name: 'Sarah',
          last_name: 'Johnson',
          email: 'patient@demo.com',
          phone: '555-0101',
          date_of_birth: '1990-05-15'
        }])
        .select('id')
        .single();

      if (createError) {
        console.error('Error creating patient:', createError);
        return 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'; // fallback ID
      }

      return newPatient.id;
    } catch (error) {
      console.error('Error in getPatientId:', error);
      return 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'; // fallback ID
    }
  };

  // Fetch appointments from Supabase
  const fetchAppointments = async () => {
    try {
      console.log('Fetching appointments...');
      setError(null);
      
      // Try to fetch all appointments (bypass RLS temporarily)
      const { data, error } = await supabase
        .from('appointments')
        .select(`
          id,
          patient_id,
          provider_id,
          doctor_name,
          specialty,
          appointment_date,
          appointment_time,
          appointment_type,
          status,
          location,
          reason_for_visit,
          notes,
          created_at,
          updated_at
        `)
        .order('appointment_date', { ascending: true });

      console.log('Supabase fetch result:', { data, error, count: data?.length });

      if (error) {
        console.error('Supabase fetch error:', error.message);
        setError(`Database error: ${error.message}`);
        
        // Try to load from localStorage as fallback
        const saved = localStorage.getItem('patient-appointments');
        if (saved) {
          console.log('Loading from localStorage...');
          const savedAppointments = JSON.parse(saved);
          setAppointments(savedAppointments);
          return;
        }
        
        // Use mock data as last resort
        console.log('Using mock appointments...');
        const mockAppointments = [
          {
            id: '1',
            doctorId: '11111111-1111-1111-1111-111111111111',
            doctorName: 'Dr. Emily Rodriguez',
            specialty: 'Internal Medicine',
            date: '2024-11-28',
            time: '10:00 AM',
            type: 'follow-up',
            status: 'confirmed' as const,
            location: 'Main Clinic - Room 203',
            reason: 'Diabetes check-up and medication review'
          },
          {
            id: '2',
            doctorId: '22222222-2222-2222-2222-222222222222',
            doctorName: 'Dr. Michael Chen',
            specialty: 'Cardiology',
            date: '2024-12-05',
            time: '2:30 PM',
            type: 'consultation',
            status: 'scheduled' as const,
            location: 'Cardiology Center',
            reason: 'Heart palpitations and chest tightness'
          }
        ];
        setAppointments(mockAppointments);
        localStorage.setItem('patient-appointments', JSON.stringify(mockAppointments));
        return;
      }

      if (data && data.length > 0) {
        console.log('Raw appointments data:', data);
        
        // Transform Supabase data to match our interface
        const transformedAppointments = data.map(apt => {
          const transformed = {
            id: apt.id,
            doctorId: apt.provider_id || 'unknown',
            doctorName: apt.doctor_name || 'Unknown Doctor',
            specialty: apt.specialty || 'General Practice',
            date: apt.appointment_date,
            time: formatTime(apt.appointment_time || ''),
            type: apt.appointment_type || 'consultation',
            status: apt.status || 'scheduled',
            location: apt.location || 'Main Clinic',
            reason: apt.reason_for_visit || '',
            created_at: apt.created_at,
            updated_at: apt.updated_at
          };
          console.log('Transformed appointment:', transformed);
          return transformed;
        });
        
        console.log('Setting appointments:', transformedAppointments);
        setAppointments(transformedAppointments);
        localStorage.setItem('patient-appointments', JSON.stringify(transformedAppointments));
      } else {
        console.log('No appointments found in database');
        setAppointments([]);
      }
    } catch (error) {
      console.error('Error in fetchAppointments:', error);
      setError(`Fetch error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      
      // Try localStorage fallback
      const saved = localStorage.getItem('patient-appointments');
      if (saved) {
        const savedAppointments = JSON.parse(saved);
        setAppointments(savedAppointments);
      }
    } finally {
      setLoading(false);
    }
  };

  // Load appointments on mount
  useEffect(() => {
    fetchAppointments();
  }, []);

  const addAppointment = async (appointmentData: Omit<Appointment, 'id'>) => {
    try {
      console.log('Adding appointment:', appointmentData);
      setError(null);
      
      // Get patient ID
      const patientId = await getPatientId();
      console.log('Using patient ID:', patientId);
      
      // Convert time to Supabase format
      const supabaseTime = parseTime(appointmentData.time);
      console.log('Converted time:', appointmentData.time, '->', supabaseTime);
      
      // Prepare appointment data for Supabase
      const appointmentForDB = {
        patient_id: patientId,
        provider_id: appointmentData.doctorId,
        doctor_name: appointmentData.doctorName,
        specialty: appointmentData.specialty,
        appointment_date: appointmentData.date,
        appointment_time: supabaseTime,
        appointment_type: appointmentData.type,
        status: appointmentData.status,
        location: appointmentData.location,
        reason_for_visit: appointmentData.reason
      };
      
      console.log('Inserting appointment:', appointmentForDB);
      
      // Insert into Supabase
      const { data, error } = await supabase
        .from('appointments')
        .insert([appointmentForDB])
        .select()
        .single();

      console.log('Insert result:', { data, error });

      if (error) {
        console.error('Supabase insert error:', error);
        setError(`Failed to save appointment: ${error.message}`);
        
        // Fall back to local storage
        const newAppointment: Appointment = {
          ...appointmentData,
          id: Date.now().toString()
        };
        const updatedAppointments = [...appointments, newAppointment];
        setAppointments(updatedAppointments);
        localStorage.setItem('patient-appointments', JSON.stringify(updatedAppointments));
        console.log('Added appointment to localStorage');
        return;
      }

      // Transform and add to state
      const newAppointment: Appointment = {
        id: data.id,
        doctorId: data.provider_id,
        doctorName: data.doctor_name,
        specialty: data.specialty,
        date: data.appointment_date,
        time: formatTime(data.appointment_time),
        type: data.appointment_type,
        status: data.status,
        location: data.location,
        reason: data.reason_for_visit,
        created_at: data.created_at,
        updated_at: data.updated_at
      };
      
      const updatedAppointments = [...appointments, newAppointment];
      setAppointments(updatedAppointments);
      localStorage.setItem('patient-appointments', JSON.stringify(updatedAppointments));
      console.log('Successfully added appointment to Supabase and state');
      
    } catch (error) {
      console.error('Error in addAppointment:', error);
      setError(`Error adding appointment: ${error instanceof Error ? error.message : 'Unknown error'}`);
      
      // Fall back to local storage
      const newAppointment: Appointment = {
        ...appointmentData,
        id: Date.now().toString()
      };
      const updatedAppointments = [...appointments, newAppointment];
      setAppointments(updatedAppointments);
      localStorage.setItem('patient-appointments', JSON.stringify(updatedAppointments));
    }
  };

  const updateAppointment = async (id: string, updates: Partial<Appointment>) => {
    try {
      setError(null);
      
      // Prepare Supabase updates
      const supabaseUpdates: any = {};
      if (updates.doctorId) supabaseUpdates.provider_id = updates.doctorId;
      if (updates.doctorName) supabaseUpdates.doctor_name = updates.doctorName;
      if (updates.specialty) supabaseUpdates.specialty = updates.specialty;
      if (updates.date) supabaseUpdates.appointment_date = updates.date;
      if (updates.time) supabaseUpdates.appointment_time = parseTime(updates.time);
      if (updates.type) supabaseUpdates.appointment_type = updates.type;
      if (updates.status) supabaseUpdates.status = updates.status;
      if (updates.location) supabaseUpdates.location = updates.location;
      if (updates.reason) supabaseUpdates.reason_for_visit = updates.reason;

      const { error } = await supabase
        .from('appointments')
        .update(supabaseUpdates)
        .eq('id', id);

      if (error) {
        console.error('Error updating appointment:', error);
        setError(`Update failed: ${error.message}`);
      }

      // Update local state regardless
      const updatedAppointments = appointments.map(apt =>
        apt.id === id ? { ...apt, ...updates } : apt
      );
      setAppointments(updatedAppointments);
      localStorage.setItem('patient-appointments', JSON.stringify(updatedAppointments));
    } catch (error) {
      console.error('Error in updateAppointment:', error);
      setError(`Update error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      
      // Update local state
      const updatedAppointments = appointments.map(apt =>
        apt.id === id ? { ...apt, ...updates } : apt
      );
      setAppointments(updatedAppointments);
      localStorage.setItem('patient-appointments', JSON.stringify(updatedAppointments));
    }
  };

  const deleteAppointment = async (id: string) => {
    try {
      setError(null);
      
      // Delete from Supabase
      const { error } = await supabase
        .from('appointments')
        .delete()
        .eq('id', id);

      if (error) {
        console.error('Error deleting appointment:', error);
        setError(`Delete failed: ${error.message}`);
      }

      // Update local state regardless
      const updatedAppointments = appointments.filter(apt => apt.id !== id);
      setAppointments(updatedAppointments);
      localStorage.setItem('patient-appointments', JSON.stringify(updatedAppointments));
    } catch (error) {
      console.error('Error in deleteAppointment:', error);
      setError(`Delete error: ${error instanceof Error ? error.message : 'Unknown error'}`);
      
      // Update local state
      const updatedAppointments = appointments.filter(apt => apt.id !== id);
      setAppointments(updatedAppointments);
      localStorage.setItem('patient-appointments', JSON.stringify(updatedAppointments));
    }
  };

  const getUpcomingAppointments = () => {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    return appointments.filter(apt => {
      const aptDate = new Date(apt.date);
      return aptDate >= today && apt.status !== 'completed' && apt.status !== 'cancelled';
    }).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  };

  const getNextAppointment = () => {
    const upcoming = getUpcomingAppointments();
    return upcoming.length > 0 ? upcoming[0] : null;
  };

  const refreshAppointments = async () => {
    setLoading(true);
    await fetchAppointments();
  };

  return (
    <AppointmentsContext.Provider value={{
      appointments,
      loading,
      error,
      addAppointment,
      updateAppointment,
      deleteAppointment,
      getUpcomingAppointments,
      getNextAppointment,
      refreshAppointments
    }}>
      {children}
    </AppointmentsContext.Provider>
  );
};

export const useAppointments = () => {
  const context = useContext(AppointmentsContext);
  if (context === undefined) {
    throw new Error('useAppointments must be used within an AppointmentsProvider');
  }
  return context;
}; 