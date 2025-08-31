import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Calendar, 
  FileText, 
  DollarSign, 
  MessageCircle, 
  Bot,
  ChevronRight,
  Activity,
  Clock,
  AlertCircle,
  CheckCircle,
  Loader2
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppointments } from '../contexts/AppointmentsContext';

export const PatientDashboard: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { 
    appointments, 
    loading: appointmentsLoading, 
    error: appointmentsError,
    getUpcomingAppointments, 
    getNextAppointment,
    refreshAppointments 
  } = useAppointments();

  const nextAppointment = getNextAppointment();
  const upcomingAppointments = getUpcomingAppointments();

  console.log('Dashboard - Appointments debug:', {
    appointments,
    appointmentsLoading,
    appointmentsError,
    upcomingCount: getUpcomingAppointments().length,
    nextAppointment: getNextAppointment()
  });

  // Refresh appointments when component mounts and periodically
  useEffect(() => {
    refreshAppointments();
    
    // Set up interval to refresh every 30 seconds
    const interval = setInterval(() => {
      refreshAppointments();
    }, 30000);

    return () => clearInterval(interval);
  }, [refreshAppointments]);

  // Mock data - in real app, this would come from your Supabase hooks
  const dashboardData = {
    recentResults: [
      { type: 'Blood Work', date: 'Sep 15, 2024', status: 'normal' },
      { type: 'X-Ray Chest', date: 'Sep 10, 2024', status: 'pending' }
    ],
    outstandingBalance: 125.50,
    unreadMessages: 3,
    healthScore: 85
  };

  const quickActions = [
    {
      title: 'AI Medical Assistant',
      description: 'Chat with our AI assistant for health questions',
      icon: Bot,
      color: 'bg-purple-500',
      path: '/doctor',
      count: null
    },
    {
      title: 'Appointments',
      description: 'View and manage your appointments',
      icon: Calendar,
      color: 'bg-blue-500',
      path: '/patient/appointments',
      count: appointmentsLoading ? 'Loading...' : upcomingAppointments.length > 0 ? `${upcomingAppointments.length} upcoming` : 'No upcoming'
    },
    {
      title: 'Test Results',
      description: 'View your lab results and medical records',
      icon: FileText,
      color: 'bg-green-500',
      path: '/patient/records',
      count: '2 recent'
    },
    {
      title: 'Billing',
      description: 'View bills and payment history',
      icon: DollarSign,
      color: 'bg-yellow-500',
      path: '/patient/billing',
      count: dashboardData.outstandingBalance > 0 ? `$${dashboardData.outstandingBalance}` : 'Paid up'
    },
    {
      title: 'Messages',
      description: 'Secure messages from your care team',
      icon: MessageCircle,
      color: 'bg-cyan-500',
      path: '/patient/messages',
      count: dashboardData.unreadMessages > 0 ? `${dashboardData.unreadMessages} unread` : 'All read'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Header */}
        <div className="mb-8">
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">
                  Welcome back, Agrim! 👋
                </h1>
                <p className="text-lg text-slate-600 dark:text-slate-400">
                  Here's your health summary and recent activity
                </p>
              </div>
              <div className="text-right">
                <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                  <Activity className="h-6 w-6" />
                  <span className="text-2xl font-bold">{dashboardData.healthScore}%</span>
                </div>
                <p className="text-sm text-slate-500 dark:text-slate-400">Health Score</p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Overview Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {/* Next Appointment */}
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Next Appointment</h3>
              <Calendar className="h-5 w-5 text-blue-500" />
            </div>
            <div className="space-y-2">
              {appointmentsLoading ? (
                <div className="text-center py-4">
                  <Calendar className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">No Appointments Scheduled</p>
                </div>
              ) : nextAppointment ? (
                <>
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    {new Date(nextAppointment.date).toLocaleDateString('en-US', { 
                      weekday: 'long', 
                      year: 'numeric', 
                      month: 'long', 
                      day: 'numeric' 
                    })}
                  </p>
                  <p className="font-medium text-slate-900 dark:text-white">{nextAppointment.time}</p>
                  <p className="text-sm text-slate-600 dark:text-slate-400">with {nextAppointment.doctorName}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{nextAppointment.type}</p>
                  <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-600/30">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium">Reason:</span> {nextAppointment.reason}
                    </p>
                  </div>
                </>
              ) : (
                <div className="text-center py-4">
                  <Calendar className="h-8 w-8 text-slate-400 mx-auto mb-2" />
                  <p className="text-sm text-slate-500 dark:text-slate-400">No upcoming appointments</p>
                  <button 
                    onClick={() => navigate('/patient/appointments')}
                    className="text-xs text-blue-500 hover:text-blue-600 mt-1"
                  >
                    Schedule one now
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Recent Results */}
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Results</h3>
              <FileText className="h-5 w-5 text-green-500" />
            </div>
            <div className="space-y-3">
              {dashboardData.recentResults.map((result, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-slate-900 dark:text-white">{result.type}</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">{result.date}</p>
                  </div>
                  <div className="flex items-center">
                    {result.status === 'normal' ? (
                      <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                      <Clock className="h-4 w-4 text-yellow-500" />
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Outstanding Balance */}
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Account Balance</h3>
              <DollarSign className="h-5 w-5 text-yellow-500" />
            </div>
            <div className="space-y-2">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                ${dashboardData.outstandingBalance.toFixed(2)}
              </p>
              {dashboardData.outstandingBalance > 0 ? (
                <div className="flex items-center space-x-1">
                  <AlertCircle className="h-4 w-4 text-orange-500" />
                  <p className="text-sm text-orange-600 dark:text-orange-400">Payment due</p>
                </div>
              ) : (
                <div className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-green-500" />
                  <p className="text-sm text-green-600 dark:text-green-400">All paid up</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {quickActions.map((action, index) => (
            <button
              key={index}
              onClick={() => navigate(action.path)}
              className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200 text-left group hover:scale-105"
            >
              <div className="flex items-start justify-between mb-4">
                <div className={`${action.color} p-3 rounded-lg text-white`}>
                  <action.icon className="h-6 w-6" />
                </div>
                <ChevronRight className="h-5 w-5 text-slate-400 group-hover:text-slate-600 dark:group-hover:text-slate-300 transition-colors" />
              </div>
              
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                {action.title}
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">
                {action.description}
              </p>
              
              {action.count && (
                <div className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-slate-100 dark:bg-slate-700 text-slate-700 dark:text-slate-300">
                  {action.count}
                </div>
              )}
            </button>
          ))}
        </div>

        {/* Recent Appointments Activity */}
        {!appointmentsLoading && upcomingAppointments.length > 0 && (
          <div className="mt-8">
            <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Recent Activity</h3>
              <div className="space-y-4">
                {upcomingAppointments.slice(0, 3).map((apt, index) => (
                  <div key={apt.id} className="flex items-center space-x-4 p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                      <Calendar className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        Upcoming appointment with {apt.doctorName}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(apt.date).toLocaleDateString()} at {apt.time} • {apt.reason}
                      </p>
                    </div>
                    <span className="text-xs text-blue-600 dark:text-blue-400 font-medium">
                      {apt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Debug section - remove after fixing */}
        {appointmentsError && (
          <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
            <h3 className="text-sm font-medium text-red-800 dark:text-red-200">Debug: Appointments Error</h3>
            <p className="text-sm text-red-600 dark:text-red-300 mt-1">{appointmentsError}</p>
          </div>
        )}

        <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
          <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">Debug: Appointments Status</h3>
          <div className="text-sm text-blue-600 dark:text-blue-300 mt-1">
            <p>Loading: {appointmentsLoading ? 'Yes' : 'No'}</p>
            <p>Total appointments: {appointments.length}</p>
            <p>Upcoming appointments: {getUpcomingAppointments().length}</p>
            <p>Error: {appointmentsError || 'None'}</p>
          </div>
        </div>
      </div>
    </div>
  );
};