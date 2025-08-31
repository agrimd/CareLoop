import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Plus, Phone, Video, CheckCircle, Loader2, AlertCircle, Trash2, Edit } from 'lucide-react';
import { useAppointments, useProviders } from '../hooks/useDatabase';

interface PatientAppointmentsRealProps {
  patientId: string;
}

export const PatientAppointmentsReal: React.FC<PatientAppointmentsRealProps> = ({ patientId }) => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [editingAppointment, setEditingAppointment] = useState<any>(null);
  const [newAppointment, setNewAppointment] = useState({
    appointment_date: '',
    appointment_time: '',
    appointment_type: 'routine',
    reason_for_visit: '',
    provider_id: '',
    location: 'Main Clinic',
    duration_minutes: 30
  });

  const { 
    appointments, 
    loading: appointmentsLoading, 
    error: appointmentsError,
    createAppointment, 
    updateAppointment, 
    deleteAppointment 
  } = useAppointments(patientId);

  const { providers, loading: providersLoading } = useProviders();

  const upcomingAppointments = appointments?.filter(apt => 
    new Date(apt.appointment_date + ' ' + apt.appointment_time) >= new Date() && 
    apt.status !== 'completed'
  ) || [];

  const pastAppointments = appointments?.filter(apt => 
    new Date(apt.appointment_date + ' ' + apt.appointment_time) < new Date() || 
    apt.status === 'completed'
  ) || [];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'scheduled':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'completed':
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
      case 'cancelled':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (editingAppointment) {
        await updateAppointment(editingAppointment.id, {
          ...newAppointment,
          patient_id: patientId
        });
        setEditingAppointment(null);
      } else {
        await createAppointment({
          ...newAppointment,
          patient_id: patientId
        });
      }
      setShowScheduleModal(false);
      setNewAppointment({
        appointment_date: '',
        appointment_time: '',
        appointment_type: 'routine',
        reason_for_visit: '',
        provider_id: '',
        location: 'Main Clinic',
        duration_minutes: 30
      });
    } catch (error) {
      console.error('Error saving appointment:', error);
    }
  };

  const handleEdit = (appointment: any) => {
    setEditingAppointment(appointment);
    setNewAppointment({
      appointment_date: appointment.appointment_date,
      appointment_time: appointment.appointment_time,
      appointment_type: appointment.appointment_type,
      reason_for_visit: appointment.reason_for_visit,
      provider_id: appointment.provider_id,
      location: appointment.location,
      duration_minutes: appointment.duration_minutes
    });
    setShowScheduleModal(true);
  };

  const handleDelete = async (appointmentId: string) => {
    if (window.confirm('Are you sure you want to cancel this appointment?')) {
      try {
        await deleteAppointment(appointmentId);
      } catch (error) {
        console.error('Error deleting appointment:', error);
      }
    }
  };

  if (appointmentsLoading || providersLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-teal-400" />
        <span className="ml-2 text-white">Loading appointments...</span>
      </div>
    );
  }

  if (appointmentsError) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 flex items-center space-x-2">
          <AlertCircle className="h-5 w-5 text-red-400" />
          <span className="text-red-300">Error loading appointments: {appointmentsError}</span>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">My Appointments</h2>
          <p className="text-slate-400 mt-1">Schedule and manage your healthcare visits</p>
        </div>
        
        <button
          onClick={() => {
            setEditingAppointment(null);
            setNewAppointment({
              appointment_date: '',
              appointment_time: '',
              appointment_type: 'routine',
              reason_for_visit: '',
              provider_id: '',
              location: 'Main Clinic',
              duration_minutes: 30
            });
            setShowScheduleModal(true);
          }}
          className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 hover:shadow-lg hover:shadow-teal-500/25"
        >
          <Plus className="h-4 w-4" />
          <span>Schedule Appointment</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Upcoming Appointments */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-teal-400" />
              <span>Upcoming Appointments ({upcomingAppointments.length})</span>
            </h3>
            
            <div className="space-y-4">
              {upcomingAppointments.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <Calendar className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No upcoming appointments</p>
                  <p className="text-sm">Schedule your next visit</p>
                </div>
              ) : (
                upcomingAppointments.map(appointment => (
                  <div key={appointment.id} className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 hover:bg-slate-700/50 transition-all duration-200">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 bg-teal-500/20 rounded-lg">
                          {appointment.appointment_type === 'telehealth' ? (
                            <Video className="h-4 w-4 text-teal-400" />
                          ) : (
                            <User className="h-4 w-4 text-teal-400" />
                          )}
                        </div>
                        <div>
                          <h4 className="font-medium text-white text-sm">{appointment.reason_for_visit}</h4>
                          <p className="text-slate-400 text-xs">
                            Dr. {appointment.provider?.last_name || 'Provider'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                          {appointment.status}
                        </span>
                        <button
                          onClick={() => handleEdit(appointment)}
                          className="p-1 text-slate-400 hover:text-blue-400 transition-colors"
                        >
                          <Edit className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(appointment.id)}
                          className="p-1 text-slate-400 hover:text-red-400 transition-colors"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Calendar className="h-3 w-3 text-slate-400" />
                        <span>{new Date(appointment.appointment_date).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Clock className="h-3 w-3 text-slate-400" />
                        <span>{appointment.appointment_time}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-300">
                        <MapPin className="h-3 w-3 text-slate-400" />
                        <span>{appointment.location}</span>
                      </div>
                      <div className="flex items-center space-x-2 text-slate-300">
                        <Clock className="h-3 w-3 text-slate-400" />
                        <span>{appointment.duration_minutes} min</span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Past Appointments */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Past Appointments ({pastAppointments.length})</span>
            </h3>
            
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {pastAppointments.length === 0 ? (
                <div className="text-center py-8 text-slate-400">
                  <CheckCircle className="h-12 w-12 mx-auto mb-3 opacity-50" />
                  <p>No past appointments</p>
                </div>
              ) : (
                pastAppointments.slice(0, 5).map(appointment => (
                  <div key={appointment.id} className="p-4 bg-slate-700/20 rounded-xl border border-slate-600/20">
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium text-white text-sm">{appointment.reason_for_visit}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                        {appointment.status}
                      </span>
                    </div>
                    
                    <div className="grid grid-cols-2 gap-2 text-xs text-slate-400">
                      <div>{new Date(appointment.appointment_date).toLocaleDateString()}</div>
                      <div>Dr. {appointment.provider?.last_name || 'Provider'}</div>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Appointment Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-slate-800/90 backdrop-blur-lg rounded-2xl border border-slate-600/50 p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold text-white mb-4">
              {editingAppointment ? 'Edit Appointment' : 'Schedule New Appointment'}
            </h3>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Provider</label>
                <select
                  value={newAppointment.provider_id}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, provider_id: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  required
                >
                  <option value="">Select a provider</option>
                  {providers?.map(provider => (
                    <option key={provider.id} value={provider.id}>
                      Dr. {provider.first_name} {provider.last_name} - {provider.specialty}
                    </option>
                  ))}
                </select>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Date</label>
                  <input
                    type="date"
                    value={newAppointment.appointment_date}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, appointment_date: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                    required
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Time</label>
                  <input
                    type="time"
                    value={newAppointment.appointment_time}
                    onChange={(e) => setNewAppointment(prev => ({ ...prev, appointment_time: e.target.value }))}
                    className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                    required
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Appointment Type</label>
                <select
                  value={newAppointment.appointment_type}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, appointment_type: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                >
                  <option value="routine">Routine Visit</option>
                  <option value="follow-up">Follow-up</option>
                  <option value="urgent">Urgent Care</option>
                  <option value="consultation">Consultation</option>
                  <option value="telehealth">Telehealth</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Reason for Visit</label>
                <textarea
                  value={newAppointment.reason_for_visit}
                  onChange={(e) => setNewAppointment(prev => ({ ...prev, reason_for_visit: e.target.value }))}
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  placeholder="Brief description of your concern or reason for the appointment..."
                  required
                />
              </div>
              
              <div className="flex space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setShowScheduleModal(false);
                    setEditingAppointment(null);
                  }}
                  className="flex-1 px-4 py-2 bg-slate-600/50 text-slate-300 rounded-lg hover:bg-slate-600/70 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 text-white rounded-lg hover:from-teal-400 hover:to-cyan-500 transition-all duration-200 font-medium"
                >
                  {editingAppointment ? 'Update' : 'Schedule'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}; 