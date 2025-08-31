import React from 'react';
import { Activity, Clock, Users, FileText, Plus, Calendar, ArrowLeft, Image, MessageSquare, Brain, Zap, UserCheck, Sun, Moon, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ModeSelector } from './ModeSelector';
import { useTheme } from '../hooks/useTheme';

interface HeaderProps {
  currentView: string;
  currentMode: 'hospital' | 'clinic';
  onViewChange: (view: string) => void;
  onModeChange: (mode: 'hospital' | 'clinic') => void;
  onNewTask: () => void;
  onLogout: () => void;
  taskStats: {
    total: number;
    critical: number;
    overdue: number;
    completed: number;
  };
}

export const Header: React.FC<HeaderProps> = ({ 
  currentView, 
  currentMode, 
  onViewChange, 
  onModeChange, 
  onNewTask, 
  onLogout,
  taskStats 
}) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme, toggleTheme } = useTheme();

  const getTitle = () => {
    return currentMode === 'hospital' ? 'CareLoop Hospital' : 'CareLoop Clinic';
  };

  const getNavItems = () => {
    const baseItems = [
      { id: 'dashboard', label: 'Dashboard', icon: null, path: '/clinical' },
      { 
        id: 'patients', 
        label: 'Patients', 
        icon: Users,
        path: '/clinical'
      }
    ];

    // Add mode-specific navigation items
    if (currentMode === 'clinic') {
      baseItems.push({
        id: 'todays-appointments',
        label: 'Today\'s Appointments',
        icon: Calendar,
        path: '/clinical'
      });
    } else {
      baseItems.push({
        id: 'todays-appointments',
        label: 'Today\'s Schedule',
        icon: Calendar,
        path: '/clinical'
      });
    }

    if (currentMode === 'hospital') {
      baseItems.push({
        id: 'handoff',
        label: 'Handoff Summary',
        icon: FileText,
        path: '/clinical'
      });
    }

    // Add clinical-specific features
    baseItems.push(
      {
        id: 'records',
        label: 'Patient Records',
        icon: Image,
        path: '/clinical/records'
      },
      {
        id: 'document-ingestion',
        label: 'Document AI',
        icon: Brain,
        path: '/clinical/document-ingestion'
      },
      {
        id: 'billing',
        label: 'Billing Inquiries',
        icon: MessageSquare,
        path: '/clinical/billing'
      }
    );

    return baseItems;
  };

  const handleNavClick = (item: any) => {
    if (item.path === '/clinical') {
      // Always navigate to /clinical first, then set the view
      navigate('/clinical');
      onViewChange(item.id);
    } else {
      navigate(item.path);
    }
  };

  return (
    <header className="bg-gradient-to-r from-slate-100/90 via-slate-50/90 to-slate-100/90 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 shadow-xl border-b border-slate-300 dark:border-slate-700/50 backdrop-blur-sm">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center space-x-6">            
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Activity className="h-8 w-8 text-cyan-600 dark:text-cyan-400" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-cyan-500 dark:bg-cyan-400 rounded-full animate-ping opacity-75"></div>
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
                  {getTitle()}
                </h1>
              </div>
            </div>
            
            <ModeSelector currentMode={currentMode} onModeChange={onModeChange} />
            
            <nav className="hidden md:flex space-x-1">
              {getNavItems().map((item) => {
                const currentPath = location.pathname;
                const isActive = item.path === '/clinical' 
                  ? (currentView === item.id && currentPath === '/clinical')
                  : currentPath === item.path;
                
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item)}
                    className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-700 dark:text-cyan-300 border border-cyan-500/40 shadow-lg'
                        : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white hover:bg-white/70 dark:hover:bg-slate-700/50 hover:shadow-md'
                    }`}
                  >
                    {item.icon && <item.icon className="h-4 w-4" />}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center space-x-4">
            {/* Task Stats */}
            <div className="hidden lg:flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2 bg-white/80 dark:bg-slate-800/50 px-3 py-1 rounded-lg border border-slate-300 dark:border-slate-700/50 shadow-sm">
                <Clock className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                <span className="text-slate-800 dark:text-slate-300 font-medium">{taskStats.total} tasks</span>
              </div>
              {taskStats.critical > 0 && (
                <div className="flex items-center space-x-2 bg-red-50 dark:bg-red-500/10 px-3 py-1 rounded-lg border border-red-300 dark:border-red-500/30 shadow-sm">
                  <div className="h-2 w-2 bg-red-500 dark:bg-red-400 rounded-full animate-pulse"></div>
                  <span className="text-red-700 dark:text-red-300 font-semibold">{taskStats.critical} critical</span>
                </div>
              )}
              {taskStats.overdue > 0 && (
                <div className="flex items-center space-x-2 bg-orange-50 dark:bg-orange-500/10 px-3 py-1 rounded-lg border border-orange-300 dark:border-orange-500/30 shadow-sm">
                  <div className="h-2 w-2 bg-orange-500 dark:bg-orange-400 rounded-full animate-pulse"></div>
                  <span className="text-orange-700 dark:text-orange-300 font-semibold">{taskStats.overdue} overdue</span>
                </div>
              )}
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