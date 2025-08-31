import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, Plus, Phone, Video, CheckCircle } from 'lucide-react';

export const PatientAppointments: React.FC = () => {
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [showScheduleModal, setShowScheduleModal] = useState(false);

  const mockAppointments = [
    {
      id: '1',
      date: new Date('2024-01-25'),
      time: '10:00 AM',
      provider: 'Dr. Martinez',
      type: 'Follow-up',
      location: 'Main Clinic - Room 203',
      status: 'confirmed',
      appointmentType: 'in-person'
    },
    {
      id: '2',
      date: new Date('2024-02-15'),
      time: '2:30 PM',
      provider: 'Dr. Johnson',
      type: 'Annual Physical',
      location: 'Main Clinic - Room 105',
      status: 'scheduled',
      appointmentType: 'in-person'
    },
    {
      id: '3',
      date: new Date('2024-01-20'),
      time: '11:00 AM',
      provider: 'Dr. Martinez',
      type: 'Diabetes Check',
      location: 'Telehealth',
      status: 'completed',
      appointmentType: 'telehealth'
    }
  ];

  const upcomingAppointments = mockAppointments.filter(apt => 
    apt.date >= new Date() && apt.status !== 'completed'
  );

  const pastAppointments = mockAppointments.filter(apt => 
    apt.date < new Date() || apt.status === 'completed'
  );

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

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">My Appointments</h2>
          <p className="text-slate-400 mt-1">View and manage your healthcare appointments</p>
        </div>
        
        <button
          onClick={() => setShowScheduleModal(true)}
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
              <span>Upcoming Appointments</span>
            </h3>
            
            <div className="space-y-4">
              {upcomingAppointments.map(appointment => (
                <div key={appointment.id} className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      {appointment.appointmentType === 'telehealth' ? (
                        <Video className="h-5 w-5 text-blue-400" />
                      ) : (
                        <MapPin className="h-5 w-5 text-teal-400" />
                      )}
                      <div>
                        <h4 className="font-medium text-white text-sm">{appointment.type}</h4>
                        <p className="text-xs text-slate-400">{appointment.provider}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-slate-300">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span>{appointment.date.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-slate-400" />
                      <span>{appointment.time}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      {appointment.appointmentType === 'telehealth' ? (
                        <Video className="h-4 w-4 text-slate-400" />
                      ) : (
                        <MapPin className="h-4 w-4 text-slate-400" />
                      )}
                      <span>{appointment.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mt-4">
                    {appointment.appointmentType === 'telehealth' ? (
                      <button className="flex-1 bg-blue-500 hover:bg-blue-400 text-white px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1">
                        <Video className="h-3 w-3" />
                        <span>Join Video Call</span>
                      </button>
                    ) : (
                      <button className="flex-1 bg-teal-500 hover:bg-teal-400 text-white px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1">
                        <MapPin className="h-3 w-3" />
                        <span>Get Directions</span>
                      </button>
                    )}
                    <button className="bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200">
                      Reschedule
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Past Appointments */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-green-400" />
              <span>Past Appointments</span>
            </h3>
            
            <div className="space-y-4">
              {pastAppointments.map(appointment => (
                <div key={appointment.id} className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <CheckCircle className="h-5 w-5 text-green-400" />
                      <div>
                        <h4 className="font-medium text-white text-sm">{appointment.type}</h4>
                        <p className="text-xs text-slate-400">{appointment.provider}</p>
                      </div>
                    </div>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                      {appointment.status}
                    </span>
                  </div>
                  
                  <div className="space-y-2 text-sm text-slate-300">
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-slate-400" />
                      <span>{appointment.date.toLocaleDateString()}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-slate-400" />
                      <span>{appointment.time}</span>
                    </div>
                  </div>

                  <div className="flex items-center space-x-2 mt-4">
                    <button className="flex-1 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200">
                      View Summary
                    </button>
                    <button className="bg-teal-500 hover:bg-teal-400 text-white px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200">
                      Book Follow-up
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Schedule Appointment Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl shadow-2xl max-w-md w-full border border-slate-600/50">
            <div className="flex items-center justify-between p-6 border-b border-slate-600/50">
              <h3 className="text-lg font-semibold text-white">Schedule New Appointment</h3>
              <button
                onClick={() => setShowScheduleModal(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                ×
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Appointment Type</label>
                <select className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50">
                  <option>Routine Check-up</option>
                  <option>Follow-up Visit</option>
                  <option>Urgent Care</option>
                  <option>Consultation</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Preferred Provider</label>
                <select className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50">
                  <option>Dr. Martinez</option>
                  <option>Dr. Johnson</option>
                  <option>Dr. Smith</option>
                  <option>Any Available</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Preferred Date</label>
                <input
                  type="date"
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Appointment Format</label>
                <div className="space-y-2">
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="format" value="in-person" className="text-teal-500" defaultChecked />
                    <span className="text-slate-300">In-Person Visit</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input type="radio" name="format" value="telehealth" className="text-teal-500" />
                    <span className="text-slate-300">Telehealth Video Call</span>
                  </label>
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Reason for Visit</label>
                <textarea
                  rows={3}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  placeholder="Brief description of your concern or reason for the appointment..."
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2 text-slate-300 bg-slate-700/50 border border-slate-600/50 rounded-lg hover:bg-slate-600/50 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  onClick={() => setShowScheduleModal(false)}
                  className="px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white rounded-lg transition-all duration-200"
                >
                  Request Appointment
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};