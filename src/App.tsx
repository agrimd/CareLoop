import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { AppointmentsProvider } from './contexts/AppointmentsContext';
import { LandingPage } from './components/LandingPage';
import { ClinicalApp } from './components/ClinicalApp';
import { PatientPortal } from './components/PatientPortal';
import { LoginPage } from './components/LoginPage';
import { ChatTestPage } from './components/ChatTestPage';
import { AIMOAPage } from './components/AIMOAPage';

// Protected Route Component
const ProtectedRoute: React.FC<{ 
  children: React.ReactNode; 
  requiredUserType: 'clinical' | 'patient';
}> = ({ children, requiredUserType }) => {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-600 mx-auto mb-4"></div>
          <p className="text-slate-600 dark:text-slate-400">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Navigate to={`/login/${requiredUserType}`} replace />;
  }

  if (user.userType !== requiredUserType) {
    return <Navigate to={`/login/${requiredUserType}`} replace />;
  }

  return <>{children}</>;
};

// App Routes Component
const AppRoutes: React.FC = () => {
  const { signOut } = useAuth();

  const handleLogout = async () => {
    await signOut();
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/chat" element={<ChatTestPage />} />
        <Route path="/doctor" element={<AIMOAPage />} />
        <Route 
          path="/login/:type" 
          element={<LoginPage onLogin={() => {}} />} 
        />
        <Route 
          path="/clinical/*" 
          element={
            <ProtectedRoute requiredUserType="clinical">
              <ClinicalApp onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        />
        <Route 
          path="/patient/*" 
          element={
            <ProtectedRoute requiredUserType="patient">
              <PatientPortal onLogout={handleLogout} />
            </ProtectedRoute>
          } 
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </div>
  );
};

// Main App Component with Auth Provider
function App() {
  return (
    <AuthProvider>
      <AppointmentsProvider>
        <AppRoutes />
      </AppointmentsProvider>
    </AuthProvider>
  );
}

export default App;