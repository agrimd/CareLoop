import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { PatientHeader } from './PatientHeader';
import { PatientDashboard } from './PatientDashboard';
import { PatientRecords } from './PatientRecords';
import { PatientBilling } from './PatientBilling';
import { PatientAppointments } from './PatientAppointments';
import { PatientMessages } from './PatientMessages';
import { PatientCareTimeline } from './PatientCareTimeline';
import { CaregiverManagement } from './CaregiverManagement';
import { PatientSelfMonitoring } from './PatientSelfMonitoring';
import { AIMedicalOfficeAssistant } from './AIMedicalOfficeAssistant';
import { ThemeToggleFooter } from './ThemeToggleFooter';
import { PatientAppointmentsPage } from './PatientAppointmentsPage';
import { PatientRecordsPage } from './PatientRecordsPage';
import { PatientBillingPage } from './PatientBillingPage';
import { PatientMessagesPage } from './PatientMessagesPage';

interface PatientPortalProps {
  onLogout: () => void;
}

export const PatientPortal: React.FC<PatientPortalProps> = ({ onLogout }) => {
  const [currentView, setCurrentView] = useState('dashboard');
  const location = useLocation();

  // Update currentView based on URL changes
  useEffect(() => {
    const path = location.pathname;
    
    if (path === '/doctor') {
      setCurrentView('ai-moa');
    } else if (path.includes('/dashboard')) {
      setCurrentView('dashboard');
    } else if (path.includes('/appointments')) {
      setCurrentView('appointments');
    } else if (path.includes('/records')) {
      setCurrentView('records');
    } else if (path.includes('/billing')) {
      setCurrentView('billing');
    } else if (path.includes('/messages')) {
      setCurrentView('messages');
    } else if (path.includes('/timeline')) {
      setCurrentView('timeline');
    } else if (path.includes('/health-tracking')) {
      setCurrentView('health-tracking');
    } else if (path.includes('/caregivers')) {
      setCurrentView('caregivers');
    } else {
      setCurrentView('dashboard');
    }
  }, [location.pathname]);

  // Add a mock patient for demonstration
  const mockPatient = { name: 'Agrim Dogra' };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100/80 via-teal-50/60 to-cyan-50/80 dark:from-slate-900 dark:via-teal-900 dark:to-slate-800">
      <PatientHeader
        currentView={currentView}
        onViewChange={setCurrentView}
        onLogout={onLogout}
        patient={mockPatient}
      />

      <Routes>
        {/* Redirect root to dashboard */}
        <Route path="/" element={<Navigate to="/patient/dashboard" replace />} />
        
        {/* New dedicated pages */}
        <Route path="/dashboard" element={<PatientDashboard />} />
        <Route path="/appointments" element={<PatientAppointmentsPage />} />
        <Route path="/records" element={<PatientRecordsPage />} />
        <Route path="/billing" element={<PatientBillingPage />} />
        <Route path="/messages" element={<PatientMessagesPage />} />
        
        {/* Legacy pages with old routing */}
        <Route path="/timeline" element={<PatientCareTimeline />} />
        <Route path="/health-tracking" element={<PatientSelfMonitoring />} />
        <Route path="/ai-moa" element={<AIMedicalOfficeAssistant />} />
        <Route path="/caregivers" element={<CaregiverManagement />} />
        
        {/* Old component versions (kept for backward compatibility) */}
        <Route path="/appointments-old" element={<PatientAppointments />} />
        <Route path="/records-old" element={<PatientRecords />} />
        <Route path="/billing-old" element={<PatientBilling />} />
        <Route path="/messages-old" element={<PatientMessages />} />
        
        {/* Fallback to dashboard */}
        <Route path="*" element={<Navigate to="/patient/dashboard" replace />} />
      </Routes>

      {/* Theme Toggle Footer */}
      <ThemeToggleFooter />
    </div>
  );
};