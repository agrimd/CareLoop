import React from 'react';
import { Activity, Heart, Calendar, FileText, CreditCard, MessageSquare, User, Baseline as Timeline, Users, Brain, Sun, Moon, Activity as HealthIcon, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useTheme } from '../hooks/useTheme';

interface PatientHeaderProps {
  currentView: string;
  onViewChange: (view: string) => void;
  onLogout: () => void;
  patient?: { name: string };
}

export const PatientHeader: React.FC<PatientHeaderProps> = ({ 
  currentView, 
  onViewChange, 
  onLogout,
  patient
}) => {
  const { theme, toggleTheme } = useTheme();
  const navigate = useNavigate();
  const location = useLocation();

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Heart, path: '/patient/dashboard' },
    { id: 'timeline', label: 'Care Timeline', icon: Timeline, path: '/patient/timeline' },
    { id: 'health-tracking', label: 'My Health', icon: HealthIcon, path: '/patient/health-tracking' },
    { id: 'appointments', label: 'Appointments', icon: Calendar, path: '/patient/appointments' },
    { id: 'records', label: 'My Records', icon: FileText, path: '/patient/records' },
    { id: 'billing', label: 'Billing', icon: CreditCard, path: '/patient/billing' },
    { id: 'messages', label: 'Messages', icon: MessageSquare, path: '/patient/messages' },
    { id: 'caregivers', label: 'Caregivers', icon: Users, path: '/patient/caregivers' }
  ];

  // Determine current active item based on URL
  const getCurrentActiveItem = () => {
    const currentPath = location.pathname;
    
    // Find matching nav item
    const activeItem = navItems.find(item => 
      item.path === currentPath || 
      (item.path !== '/patient/dashboard' && currentPath.startsWith(item.path))
    );
    
    return activeItem?.id || 'dashboard';
  };

  const activeItem = getCurrentActiveItem();

  const handleNavClick = (item: typeof navItems[0]) => {
    navigate(item.path);
    onViewChange(item.id);
  };

  return (
    <header className="bg-gradient-to-r from-slate-100/90 via-teal-50/90 to-slate-100/90 dark:from-slate-900 dark:via-teal-900 dark:to-slate-900 shadow-xl border-b border-slate-300 dark:border-slate-700/50 backdrop-blur-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-6">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Activity className="h-8 w-8 text-teal-600 dark:text-teal-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-teal-500 dark:bg-teal-400 rounded-full animate-ping opacity-75"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  CareLoop Patient
                </h1>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item)}
                  className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
                    activeItem === item.id
                      ? 'bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-700 dark:text-teal-300 border border-teal-500/40 shadow-lg'
                      : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/50 hover:shadow-md'
                  }`}
                >
                  <item.icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {/* Smart Features Indicator */}
            <div className="hidden lg:flex items-center space-x-2 bg-gradient-to-r from-teal-500/15 to-cyan-500/15 border border-teal-500/40 px-3 py-1 rounded-lg shadow-sm">
              <Brain className="h-4 w-4 text-teal-600 dark:text-teal-400" />
              <span className="text-xs text-teal-700 dark:text-teal-300 font-semibold">Smart Health</span>
            </div>

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 bg-white/80 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600/50 rounded-lg hover:bg-white dark:hover:bg-slate-600/50 transition-all duration-200 shadow-sm"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <div className="hidden lg:flex items-center space-x-3 text-sm text-slate-700 dark:text-slate-300">
              <User className="h-4 w-4" />
              <span className="font-semibold">{patient?.name || 'Patient'}</span>
            </div>

            {/* Logout Button - Moved to the right */}
            <button
              onClick={onLogout}
              className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-red-600 dark:hover:text-red-400 transition-colors px-3 py-2 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
              <span className="text-sm font-semibold hidden sm:block">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};