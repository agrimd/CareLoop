import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import { PatientHeader } from './PatientHeader';
import { PatientDashboard } from './PatientDashboard';
import { PatientRecords } from './PatientRecords';
import { PatientBilling } from './PatientBilling';
import { PatientAppointmentsReal } from './PatientAppointmentsReal';
import { PatientMessages } from './PatientMessages';
import { PatientCareTimeline } from './PatientCareTimeline';
import { CaregiverManagement } from './CaregiverManagement';
import { PatientSelfMonitoring } from './PatientSelfMonitoring';
import { AIMedicalOfficeAssistant } from './AIMedicalOfficeAssistant';
import { ThemeToggleFooter } from './ThemeToggleFooter';

interface PatientPortalWithSupabaseProps {
  onLogout: () => void;
}

export const PatientPortalWithSupabase: React.FC<PatientPortalWithSupabaseProps> = ({ onLogout }) => {
  const [currentPatientId] = useState('aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa'); // Sarah Williams from seed data
  const [currentView, setCurrentView] = useState('dashboard');

  const handleViewChange = (view: string) => {
    setCurrentView(view);
    // Navigate to the corresponding route
    window.location.hash = `#/patient/${view}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100/80 via-teal-50/60 to-cyan-50/80 dark:from-slate-900 dark:via-teal-900 dark:to-slate-800 transition-colors duration-500">
      <PatientHeader 
        currentView={currentView}
        onViewChange={handleViewChange}
        onLogout={onLogout} 
      />
      
      <main className="transition-all duration-300">
        <Routes>
          <Route path="/" element={<PatientDashboard />} />
          <Route path="/dashboard" element={<PatientDashboard />} />
          <Route path="/timeline" element={<PatientCareTimeline />} />
          <Route path="/health-tracking" element={<PatientSelfMonitoring />} />
          <Route 
            path="/appointments" 
            element={<PatientAppointmentsReal patientId={currentPatientId} />} 
          />
          <Route path="/records" element={<PatientRecords />} />
          <Route path="/billing" element={<PatientBilling />} />
          <Route path="/messages" element={<PatientMessages />} />
          <Route path="/caregivers" element={<CaregiverManagement />} />
          <Route path="/ai-moa" element={<AIMedicalOfficeAssistant />} />
        </Routes>
      </main>

      <ThemeToggleFooter />
      
      {/* Supabase Integration Notice */}
      <div className="fixed bottom-20 right-4 bg-gradient-to-r from-teal-500 to-cyan-600 text-white p-3 rounded-lg shadow-lg text-sm max-w-xs">
        <div className="flex items-center space-x-2">
          <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
          <span className="font-medium">Supabase Integration Active</span>
        </div>
        <p className="text-xs mt-1 opacity-90">
          Appointments now use real database data. Patient ID: {currentPatientId.slice(0, 8)}...
        </p>
      </div>
    </div>
  );
}; 