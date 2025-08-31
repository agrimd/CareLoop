import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, AlertTriangle, ChevronRight, ChevronDown, Filter } from 'lucide-react';
import { TodaysAppointment } from '../types';

interface ClinicalDashboardSidebarProps {
  appointments: TodaysAppointment[];
  onPatientClick: (appointment: TodaysAppointment) => void;
  selectedPatientId?: string;
}

export const ClinicalDashboardSidebar: React.FC<ClinicalDashboardSidebarProps> = ({
  appointments,
  onPatientClick,
  selectedPatientId
}) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [filterStatus, setFilterStatus] = useState('all');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'scheduled':
        return 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30';
      case 'checked-in':
        return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30';
      case 'in-room':
        return 'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30';
      case 'completed':
        return 'bg-slate-500/20 text-slate-700 dark:text-slate-300 border-slate-500/30';
      default:
        return 'bg-slate-500/20 text-slate-700 dark:text-slate-300 border-slate-500/30';
    }
  };

  const getUrgencyCount = (appointment: TodaysAppointment) => {
    return appointment.urgentFlags.filter(flag => flag.severity === 'high' || flag.severity === 'critical').length;
  };

  const filteredAppointments = filterStatus === 'all' 
    ? appointments 
    : appointments.filter(apt => apt.status === filterStatus);

  const sortedAppointments = filteredAppointments.sort((a, b) => {
    // Sort by appointment time
    return a.appointmentTime.localeCompare(b.appointmentTime);
  });

  if (isCollapsed) {
    return (
      <div className="w-16 bg-white dark:bg-slate-800/50 backdrop-blur-sm border-r border-slate-200 dark:border-slate-600/30 p-4">
        <button
          onClick={() => setIsCollapsed(false)}
          className="w-full p-2 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50 text-slate-600 dark:text-slate-300 rounded-lg transition-colors"
        >
          <ChevronRight className="h-5 w-5 mx-auto" />
        </button>
        
        <div className="mt-4 space-y-2">
          {sortedAppointments.map(appointment => {
            const urgentCount = getUrgencyCount(appointment);
            return (
              <button
                key={appointment.id}
                onClick={() => onPatientClick(appointment)}
                className={`w-full p-2 rounded-lg transition-all duration-200 relative ${
                  selectedPatientId === appointment.patientId
                    ? 'bg-teal-500/20 border border-teal-500/30'
                    : 'bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50'
                }`}
              >
                <div className="text-xs text-slate-800 dark:text-slate-200">
                  {appointment.appointmentTime}
                </div>
                {urgentCount > 0 && (
                  <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center">
                    {urgentCount}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="w-80 bg-white dark:bg-slate-800/50 backdrop-blur-sm border-r border-slate-200 dark:border-slate-600/30 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-200 dark:border-slate-600/30">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-semibold text-slate-900 dark:text-white flex items-center space-x-2">
            <Calendar className="h-5 w-5 text-teal-500" />
            <span>Today's Schedule</span>
          </h3>
          <button
            onClick={() => setIsCollapsed(true)}
            className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors"
          >
            <ChevronDown className="h-4 w-4" />
          </button>
        </div>
        
        <div className="text-sm text-slate-800 dark:text-slate-200 mb-3">
          {new Date().toLocaleDateString('en-US', { 
            weekday: 'long', 
            month: 'long', 
            day: 'numeric' 
          })}
        </div>

        {/* Filter */}
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600/50 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
        >
          <option value="all">All Appointments ({appointments.length})</option>
          <option value="scheduled">Scheduled</option>
          <option value="checked-in">Checked In</option>
          <option value="in-room">In Room</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Appointments List */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {sortedAppointments.map(appointment => {
          const urgentCount = getUrgencyCount(appointment);
          
          return (
            <div
              key={appointment.id}
              onClick={() => onPatientClick(appointment)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedPatientId === appointment.patientId
                  ? 'bg-teal-500/10 border-teal-500/30 shadow-lg'
                  : 'bg-slate-50 dark:bg-slate-700/30 border-slate-200 dark:border-slate-600/30 hover:bg-slate-100 dark:hover:bg-slate-600/30 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white text-sm">
                    {appointment.patientName}
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-200">
                    {appointment.mrn}
                  </p>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                    {appointment.status.replace('-', ' ')}
                  </span>
                  {urgentCount > 0 && (
                    <div className="flex items-center space-x-1 bg-red-500/20 text-red-600 dark:text-red-400 px-2 py-1 rounded-full">
                      <AlertTriangle className="h-3 w-3" />
                      <span className="text-xs font-medium">{urgentCount}</span>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="space-y-1 text-xs text-slate-700 dark:text-slate-200">
                <div className="flex items-center space-x-2">
                  <Clock className="h-3 w-3" />
                  <span>{appointment.appointmentTime}</span>
                  <span>({appointment.duration}min)</span>
                </div>
                
                {appointment.roomNumber && (
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-3 w-3" />
                    <span>{appointment.roomNumber}</span>
                  </div>
                )}
                
                <div className="flex items-center space-x-2">
                  <User className="h-3 w-3" />
                  <span className="truncate">{appointment.reasonForVisit}</span>
                </div>
              </div>

              {/* Urgent Flags Preview */}
              {appointment.urgentFlags.length > 0 && (
                <div className="mt-2 space-y-1">
                  {appointment.urgentFlags.slice(0, 2).map(flag => (
                    <div
                      key={flag.id}
                      className={`px-2 py-1 rounded text-xs font-medium border ${
                        flag.severity === 'critical' ? 'bg-red-500/20 text-red-600 dark:text-red-400 border-red-500/30' :
                        flag.severity === 'high' ? 'bg-orange-500/20 text-orange-600 dark:text-orange-400 border-orange-500/30' :
                        'bg-yellow-500/20 text-yellow-600 dark:text-yellow-400 border-yellow-500/30'
                      }`}
                    >
                      {flag.message}
                    </div>
                  ))}
                  {appointment.urgentFlags.length > 2 && (
                    <div className="text-xs text-slate-700 dark:text-slate-300">
                      +{appointment.urgentFlags.length - 2} more alerts
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
        
        {sortedAppointments.length === 0 && (
          <div className="text-center py-8 text-slate-600 dark:text-slate-300">
            <Calendar className="h-8 w-8 mx-auto mb-2 opacity-50" />
            <p className="text-sm">No appointments match the current filter</p>
          </div>
        )}
      </div>

      {/* Summary Footer */}
      <div className="p-4 border-t border-slate-200 dark:border-slate-600/30 bg-slate-50 dark:bg-slate-700/30">
        <div className="grid grid-cols-2 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-slate-900 dark:text-white">
              {appointments.filter(a => a.status !== 'completed').length}
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-200 font-medium">Remaining</div>
          </div>
          <div>
            <div className="text-lg font-bold text-red-600 dark:text-red-400">
              {appointments.reduce((acc, apt) => acc + getUrgencyCount(apt), 0)}
            </div>
            <div className="text-xs text-slate-700 dark:text-slate-200 font-medium">Urgent Flags</div>
          </div>
        </div>
      </div>
    </div>
  );
};