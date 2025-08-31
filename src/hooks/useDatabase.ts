import { useState, useEffect } from 'react';
import {
  patientService,
  appointmentService,
  healthRecordService,
  medicationService,
  billingService,
  billingInquiryService,
  messageService,
  careTimelineService,
  providerService,
  labResultService,
  vitalsService
} from '../services/database';

// Generic hook for async operations
function useAsyncOperation<T>() {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const execute = async (operation: () => Promise<T>) => {
    setLoading(true);
    setError(null);
    try {
      const result = await operation();
      setData(result);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, execute, setData };
}

// ================================================
// Patient Hooks
// ================================================
export function usePatients() {
  const { data: patients, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchPatients = () => execute(patientService.getAll);
  const createPatient = (patient: any) => execute(() => patientService.create(patient));
  const updatePatient = (id: string, updates: any) => execute(() => patientService.update(id, updates));
  const deletePatient = async (id: string) => {
    await patientService.delete(id);
    await fetchPatients(); // Refresh the list
  };

  useEffect(() => {
    fetchPatients();
  }, []);

  return {
    patients,
    loading,
    error,
    fetchPatients,
    createPatient,
    updatePatient,
    deletePatient
  };
}

export function usePatient(id: string) {
  const { data: patient, loading, error, execute } = useAsyncOperation<any>();

  const fetchPatient = () => execute(() => patientService.getById(id));

  useEffect(() => {
    if (id) {
      fetchPatient();
    }
  }, [id]);

  return { patient, loading, error, fetchPatient };
}

// ================================================
// Appointment Hooks
// ================================================
export function useAppointments(patientId?: string) {
  const { data: appointments, loading, error, execute, setData } = useAsyncOperation<any[]>();

  const fetchAppointments = () => {
    if (patientId) {
      return execute(() => appointmentService.getByPatientId(patientId));
    } else {
      return execute(appointmentService.getAll);
    }
  };

  const createAppointment = async (appointment: any) => {
    const result = await execute(() => appointmentService.create(appointment));
    // Refresh the list after creating
    await fetchAppointments();
    return result;
  };

  const updateAppointment = async (id: string, updates: any) => {
    const result = await execute(() => appointmentService.update(id, updates));
    // Refresh the list after updating
    await fetchAppointments();
    return result;
  };

  const deleteAppointment = async (id: string) => {
    await appointmentService.delete(id);
    // Refresh the list after deleting
    await fetchAppointments();
  };

  useEffect(() => {
    fetchAppointments();
  }, [patientId]);

  return {
    appointments,
    loading,
    error,
    fetchAppointments,
    createAppointment,
    updateAppointment,
    deleteAppointment
  };
}

export function useTodaysAppointments() {
  const { data: appointments, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchTodaysAppointments = () => execute(appointmentService.getTodaysAppointments);

  useEffect(() => {
    fetchTodaysAppointments();
  }, []);

  return { appointments, loading, error, fetchTodaysAppointments };
}

// ================================================
// Health Records Hooks
// ================================================
export function useHealthRecords(patientId: string) {
  const { data: records, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchRecords = () => execute(() => healthRecordService.getByPatientId(patientId));
  const createRecord = async (record: any) => {
    const result = await execute(() => healthRecordService.create(record));
    await fetchRecords(); // Refresh
    return result;
  };
  const updateRecord = async (id: string, updates: any) => {
    const result = await execute(() => healthRecordService.update(id, updates));
    await fetchRecords(); // Refresh
    return result;
  };
  const deleteRecord = async (id: string) => {
    await healthRecordService.delete(id);
    await fetchRecords(); // Refresh
  };

  useEffect(() => {
    if (patientId) {
      fetchRecords();
    }
  }, [patientId]);

  return {
    records,
    loading,
    error,
    fetchRecords,
    createRecord,
    updateRecord,
    deleteRecord
  };
}

// ================================================
// Medications Hooks
// ================================================
export function useMedications(patientId: string) {
  const { data: medications, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchMedications = () => execute(() => medicationService.getByPatientId(patientId));
  const createMedication = async (medication: any) => {
    const result = await execute(() => medicationService.create(medication));
    await fetchMedications(); // Refresh
    return result;
  };
  const updateMedication = async (id: string, updates: any) => {
    const result = await execute(() => medicationService.update(id, updates));
    await fetchMedications(); // Refresh
    return result;
  };

  useEffect(() => {
    if (patientId) {
      fetchMedications();
    }
  }, [patientId]);

  return {
    medications,
    loading,
    error,
    fetchMedications,
    createMedication,
    updateMedication
  };
}

// ================================================
// Billing Hooks
// ================================================
export function useBilling(patientId: string) {
  const { data: bills, loading, error, execute } = useAsyncOperation<any[]>();
  const [outstandingBalance, setOutstandingBalance] = useState<number>(0);

  const fetchBills = async () => {
    const result = await execute(() => billingService.getByPatientId(patientId));
    // Also fetch outstanding balance
    try {
      const balance = await billingService.getOutstandingBalance(patientId);
      setOutstandingBalance(balance);
    } catch (err) {
      console.error('Error fetching outstanding balance:', err);
    }
    return result;
  };

  const createBill = async (bill: any) => {
    const result = await execute(() => billingService.create(bill));
    await fetchBills(); // Refresh
    return result;
  };

  const updateBill = async (id: string, updates: any) => {
    const result = await execute(() => billingService.update(id, updates));
    await fetchBills(); // Refresh
    return result;
  };

  useEffect(() => {
    if (patientId) {
      fetchBills();
    }
  }, [patientId]);

  return {
    bills,
    outstandingBalance,
    loading,
    error,
    fetchBills,
    createBill,
    updateBill
  };
}

// ================================================
// Billing Inquiries Hooks
// ================================================
export function useBillingInquiries(patientId: string) {
  const { data: inquiries, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchInquiries = () => execute(() => billingInquiryService.getByPatientId(patientId));
  const createInquiry = async (inquiry: any) => {
    const result = await execute(() => billingInquiryService.create(inquiry));
    await fetchInquiries(); // Refresh
    return result;
  };
  const addResponse = async (inquiryId: string, response: any) => {
    const result = await execute(() => billingInquiryService.addResponse(inquiryId, response));
    await fetchInquiries(); // Refresh
    return result;
  };

  useEffect(() => {
    if (patientId) {
      fetchInquiries();
    }
  }, [patientId]);

  return {
    inquiries,
    loading,
    error,
    fetchInquiries,
    createInquiry,
    addResponse
  };
}

// ================================================
// Messages Hooks
// ================================================
export function useMessages(patientId: string) {
  const { data: messages, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchMessages = () => execute(() => messageService.getByPatientId(patientId));
  const createMessage = async (message: any) => {
    const result = await execute(() => messageService.create(message));
    await fetchMessages(); // Refresh
    return result;
  };
  const updateMessageStatus = async (id: string, status: string) => {
    const result = await execute(() => messageService.updateStatus(id, status));
    await fetchMessages(); // Refresh
    return result;
  };

  useEffect(() => {
    if (patientId) {
      fetchMessages();
    }
  }, [patientId]);

  return {
    messages,
    loading,
    error,
    fetchMessages,
    createMessage,
    updateMessageStatus
  };
}

// ================================================
// Care Timeline Hooks
// ================================================
export function useCareTimeline(patientId: string) {
  const { data: timeline, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchTimeline = () => execute(() => careTimelineService.getByPatientId(patientId));
  const createEvent = async (event: any) => {
    const result = await execute(() => careTimelineService.create(event));
    await fetchTimeline(); // Refresh
    return result;
  };

  useEffect(() => {
    if (patientId) {
      fetchTimeline();
    }
  }, [patientId]);

  return {
    timeline,
    loading,
    error,
    fetchTimeline,
    createEvent
  };
}

// ================================================
// Providers Hooks
// ================================================
export function useProviders() {
  const { data: providers, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchProviders = () => execute(providerService.getAll);

  useEffect(() => {
    fetchProviders();
  }, []);

  return { providers, loading, error, fetchProviders };
}

// ================================================
// Lab Results Hooks
// ================================================
export function useLabResults(patientId: string) {
  const { data: labResults, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchLabResults = () => execute(() => labResultService.getByPatientId(patientId));
  const createLabResult = async (result: any) => {
    const newResult = await execute(() => labResultService.create(result));
    await fetchLabResults(); // Refresh
    return newResult;
  };

  useEffect(() => {
    if (patientId) {
      fetchLabResults();
    }
  }, [patientId]);

  return {
    labResults,
    loading,
    error,
    fetchLabResults,
    createLabResult
  };
}

// ================================================
// Vitals Hooks
// ================================================
export function useVitals(patientId: string) {
  const { data: vitals, loading, error, execute } = useAsyncOperation<any[]>();

  const fetchVitals = () => execute(() => vitalsService.getByPatientId(patientId));
  const createVitals = async (vitalsData: any) => {
    const result = await execute(() => vitalsService.create(vitalsData));
    await fetchVitals(); // Refresh
    return result;
  };

  useEffect(() => {
    if (patientId) {
      fetchVitals();
    }
  }, [patientId]);

  return {
    vitals,
    loading,
    error,
    fetchVitals,
    createVitals
  };
} 