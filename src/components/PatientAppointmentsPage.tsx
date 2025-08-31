import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, User, Plus, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { useAppointments } from '../contexts/AppointmentsContext';

interface Doctor {
  id: string;
  name: string;
  specialty: string;
  rating: number;
  nextAvailable: string;
  image: string;
  availableDates: string[]; // Available dates for this doctor
}

// Generate realistic availability dates for the next 12 months
const generateAvailabilityDates = (doctorId: string) => {
  const dates = [];
  const now = new Date();
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth();
  
  // Generate dates for next 12 months
  for (let monthOffset = 0; monthOffset < 12; monthOffset++) {
    const monthDate = new Date(currentYear, currentMonth + monthOffset, 1);
    const year = monthDate.getFullYear();
    const month = monthDate.getMonth();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    // Different patterns for different doctors
    for (let day = 1; day <= daysInMonth; day++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
      const dayOfWeek = new Date(year, month, day).getDay();
      
      // Skip past dates
      if (new Date(dateStr) < new Date(now.getFullYear(), now.getMonth(), now.getDate())) {
        continue;
      }
      
      // Different availability patterns per doctor
      if (doctorId === '1') {
        // Dr. Rodriguez: Available Mon, Wed, Fri
        if (dayOfWeek === 1 || dayOfWeek === 3 || dayOfWeek === 5) {
          dates.push(dateStr);
        }
      } else if (doctorId === '2') {
        // Dr. Chen: Available Tue, Thu, Sat
        if (dayOfWeek === 2 || dayOfWeek === 4 || dayOfWeek === 6) {
          dates.push(dateStr);
        }
      } else if (doctorId === '3') {
        // Dr. Johnson: Available Mon, Tue, Wed, Thu
        if (dayOfWeek >= 1 && dayOfWeek <= 4) {
          dates.push(dateStr);
        }
      }
    }
  }
  
  return dates;
};

const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. Emily Rodriguez',
    specialty: 'Internal Medicine',
    rating: 4.9,
    nextAvailable: 'Tomorrow',
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=100&h=100&fit=crop&crop=face',
    availableDates: generateAvailabilityDates('1')
  },
  {
    id: '2',
    name: 'Dr. Michael Chen',
    specialty: 'Cardiology',
    rating: 4.8,
    nextAvailable: 'Nov 28',
    image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=100&h=100&fit=crop&crop=face',
    availableDates: generateAvailabilityDates('2')
  },
  {
    id: '3',
    name: 'Dr. Sarah Johnson',
    specialty: 'Dermatology',
    rating: 4.9,
    nextAvailable: 'Dec 2',
    image: 'https://images.unsplash.com/photo-1594824388531-2b4a9e8b9c5a?w=100&h=100&fit=crop&crop=face',
    availableDates: generateAvailabilityDates('3')
  }
];

export const PatientAppointmentsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { appointments, loading, addAppointment, getUpcomingAppointments } = useAppointments();
  
  const [activeTab, setActiveTab] = useState<'upcoming' | 'thisMonth' | 'providers'>('upcoming');
  const [showScheduleForm, setShowScheduleForm] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // 1: Doctor, 2: Calendar, 3: Reason
  const [selectedDoctor, setSelectedDoctor] = useState<Doctor | null>(null);
  
  const [newAppointment, setNewAppointment] = useState({
    date: '',
    time: '',
    reason: ''
  });

  const upcomingAppointments = getUpcomingAppointments();

  const thisMonthAppointments = appointments.filter(apt => {
    const aptDate = new Date(apt.date);
    const now = new Date();
    return aptDate.getMonth() === now.getMonth() && aptDate.getFullYear() === now.getFullYear();
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      case 'completed':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
      case 'cancelled':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-900/30 dark:text-gray-300';
    }
  };

  const handleScheduleAppointment = async () => {
    if (!selectedDoctor || !newAppointment.date || !newAppointment.time || !newAppointment.reason) {
      alert('Please fill in all required fields');
      return;
    }

    try {
      await addAppointment({
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        specialty: selectedDoctor.specialty,
        date: newAppointment.date,
        time: newAppointment.time,
        type: 'consultation',
        status: 'scheduled',
        location: 'Main Clinic',
        reason: newAppointment.reason
      });

      // Reset form
      setShowScheduleForm(false);
      setCurrentStep(1);
      setSelectedDoctor(null);
      setNewAppointment({
        date: '',
        time: '',
        reason: ''
      });
    } catch (error) {
      console.error('Error scheduling appointment:', error);
      alert('Error scheduling appointment. Please try again.');
    }
  };

  const handleNextStep = () => {
    console.log('handleNextStep called, currentStep:', currentStep);
    console.log('selectedDoctor:', selectedDoctor?.name);
    console.log('newAppointment:', newAppointment);
    
    if (currentStep === 1 && selectedDoctor) {
      console.log('Moving to step 2');
      setCurrentStep(2);
    } else if (currentStep === 2 && newAppointment.date && newAppointment.time) {
      console.log('Moving to step 3');
      setCurrentStep(3);
    }
  };

  const handlePrevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const resetScheduleForm = () => {
    setShowScheduleForm(false);
    setCurrentStep(1);
    setSelectedDoctor(null);
    setNewAppointment({
      date: '',
      time: '',
      reason: ''
    });
  };

  // Generate calendar months for the year
  const generateYearlyCalendar = () => {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth();
    const months = [];
    
    console.log('Generating calendar, current date:', now);
    console.log('Selected doctor availability:', selectedDoctor?.availableDates);
    
    // Start from current month and go for 12 months
    for (let monthOffset = 0; monthOffset < 12; monthOffset++) {
      const monthDate = new Date(currentYear, currentMonth + monthOffset, 1);
      const year = monthDate.getFullYear();
      const month = monthDate.getMonth();
      
      const firstDay = new Date(year, month, 1);
      const lastDay = new Date(year, month + 1, 0);
      const daysInMonth = lastDay.getDate();
      const startingDayOfWeek = firstDay.getDay();
      
      const days = [];
      
      // Add empty cells for days before the first day of the month
      for (let i = 0; i < startingDayOfWeek; i++) {
        days.push(null);
      }
      
      // Add days of the month
      for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const todayStr = now.toISOString().split('T')[0];
        const isToday = dateStr === todayStr;
        const isPast = new Date(dateStr) < new Date(todayStr);
        
        // Check if this date is available for the selected doctor
        const isAvailable = selectedDoctor?.availableDates.includes(dateStr) || false;
        
        days.push({
          day,
          dateStr,
          isAvailable,
          isPast,
          isToday
        });
      }
      
      months.push({
        year,
        month,
        monthName: monthDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
        days
      });
    }
    
    console.log('Generated months:', months.length, 'months');
    return months;
  };

  const renderAppointmentCard = (appointment: any) => (
    <div key={appointment.id} className="bg-white dark:bg-slate-700/50 rounded-xl p-6 border border-slate-200 dark:border-slate-600/30 hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{appointment.doctorName}</h3>
          <p className="text-slate-600 dark:text-slate-400">{appointment.specialty}</p>
        </div>
        <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(appointment.status)}`}>
          {appointment.status.charAt(0).toUpperCase() + appointment.status.slice(1)}
        </span>
      </div>
      
      <div className="space-y-2 mb-4">
        <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
          <Calendar className="h-4 w-4" />
          <span>{new Date(appointment.date).toLocaleDateString()}</span>
        </div>
        <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
          <Clock className="h-4 w-4" />
          <span>{appointment.time}</span>
        </div>
        <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
          <MapPin className="h-4 w-4" />
          <span>{appointment.location}</span>
        </div>
      </div>
      
      <div className="border-t border-slate-200 dark:border-slate-600/30 pt-4">
        <p className="text-sm text-slate-700 dark:text-slate-300">
          <span className="font-medium">Reason:</span> {appointment.reason}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
          <span className="font-medium">Type:</span> {appointment.type}
        </p>
      </div>
      
      <div className="flex space-x-2 mt-4">
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors text-sm">
          View Details
        </button>
        <button className="flex-1 bg-slate-200 hover:bg-slate-300 dark:bg-slate-600 dark:hover:bg-slate-500 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-lg transition-colors text-sm">
          Reschedule
        </button>
      </div>
    </div>
  );

  const renderDoctorCard = (doctor: Doctor) => (
    <div key={doctor.id} className="bg-white dark:bg-slate-700/50 rounded-xl p-6 border border-slate-200 dark:border-slate-600/30 hover:shadow-lg transition-all duration-300">
      <div className="flex items-center space-x-4 mb-4">
        <img 
          src={doctor.image} 
          alt={doctor.name}
          className="w-16 h-16 rounded-full object-cover"
        />
        <div>
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{doctor.name}</h3>
          <p className="text-slate-600 dark:text-slate-400">{doctor.specialty}</p>
          <div className="flex items-center space-x-1 mt-1">
            <span className="text-yellow-500">★</span>
            <span className="text-sm text-slate-600 dark:text-slate-400">{doctor.rating}</span>
          </div>
        </div>
      </div>
      
      <div className="space-y-2 mb-4">
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <span className="font-medium">Next Available:</span> {doctor.nextAvailable}
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400">
          <span className="font-medium">Appointments:</span> {appointments.filter(apt => apt.doctorId === doctor.id).length}
        </p>
      </div>
      
      <button 
        onClick={() => {
          setSelectedDoctor(doctor);
          setShowScheduleForm(true);
        }}
        className="w-full bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-colors"
      >
        Schedule Appointment
      </button>
    </div>
  );

  if (showScheduleForm) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {/* Header with Progress */}
          <div className="mb-8">
            <button
              onClick={resetScheduleForm}
              className="inline-flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors mb-6"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Appointments</span>
            </button>

            <div className="text-center mb-6">
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Schedule Your Appointment</h1>
              <p className="text-slate-600 dark:text-slate-400">
                Step {currentStep} of 3: {currentStep === 1 ? 'Select Doctor' : currentStep === 2 ? 'Choose Date & Time' : 'Reason for Visit'}
              </p>
            </div>

            {/* Progress Bar */}
            <div className="flex items-center justify-center space-x-4 mb-8">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= 1 ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-400'
              }`}>
                1
              </div>
              <div className={`w-16 h-1 ${currentStep >= 2 ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-600'}`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= 2 ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-400'
              }`}>
                2
              </div>
              <div className={`w-16 h-1 ${currentStep >= 3 ? 'bg-blue-600' : 'bg-slate-200 dark:bg-slate-600'}`}></div>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                currentStep >= 3 ? 'bg-blue-600 text-white' : 'bg-slate-200 dark:bg-slate-600 text-slate-600 dark:text-slate-400'
              }`}>
                3
              </div>
            </div>
          </div>

          {/* Step Content */}
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-2xl shadow-lg p-8">
            
            {/* Step 1: Doctor Selection */}
            {currentStep === 1 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                  Select Your Doctor
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {mockDoctors.map(doctor => (
                    <div
                      key={doctor.id}
                      onClick={() => setSelectedDoctor(doctor)}
                      className={`p-6 rounded-xl border-2 cursor-pointer transition-all duration-200 ${
                        selectedDoctor?.id === doctor.id
                          ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 shadow-lg'
                          : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500 hover:shadow-md'
                      }`}
                    >
                      <div className="text-center">
                        <img 
                          src={doctor.image} 
                          alt={doctor.name}
                          className="w-20 h-20 rounded-full object-cover mx-auto mb-4"
                        />
                        <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">{doctor.name}</h3>
                        <p className="text-slate-600 dark:text-slate-400 mb-2">{doctor.specialty}</p>
                        <div className="flex items-center justify-center space-x-1 mb-2">
                          <span className="text-yellow-500">★</span>
                          <span className="text-sm text-slate-600 dark:text-slate-400">{doctor.rating}</span>
                        </div>
                        <p className="text-sm text-slate-500 dark:text-slate-400">
                          Next available: {doctor.nextAvailable}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Step 2: Yearly Calendar */}
            {currentStep === 2 && selectedDoctor && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                  Choose Date & Time with {selectedDoctor.name}
                </h2>
                
                <div className="max-w-4xl mx-auto">
                  {/* Selected Date Display */}
                  {newAppointment.date && (
                    <div className="mb-6 text-center">
                      <div className="inline-flex items-center space-x-4 bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4">
                        <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                        <div>
                          <p className="text-lg font-semibold text-slate-900 dark:text-white">
                            {new Date(newAppointment.date).toLocaleDateString('en-US', { 
                              weekday: 'long', 
                              year: 'numeric', 
                              month: 'long', 
                              day: 'numeric' 
                            })}
                          </p>
                          <p className="text-sm text-slate-600 dark:text-slate-400">Selected appointment date</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Time Selection */}
                  {newAppointment.date && (
                    <div className="mb-6">
                      <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-3 text-center">Select Time</h3>
                      <div className="grid grid-cols-3 md:grid-cols-6 gap-3 max-w-2xl mx-auto">
                                                 {['9:00 AM', '10:00 AM', '11:00 AM', '2:00 PM', '3:00 PM', '4:00 PM'].map(time => (
                           <button
                             key={time}
                             onClick={() => {
                               console.log('Time selected:', time);
                               setNewAppointment({...newAppointment, time});
                             }}
                             className={`p-3 rounded-lg border-2 transition-all duration-200 text-sm font-medium ${
                               newAppointment.time === time
                                 ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300'
                                 : 'border-slate-200 dark:border-slate-600 hover:border-slate-300 dark:hover:border-slate-500'
                             }`}
                           >
                             {time}
                           </button>
                         ))}
                      </div>
                    </div>
                  )}

                  {/* Calendar Grid */}
                  <div className="max-h-96 overflow-y-auto space-y-6">
                    {generateYearlyCalendar().map((monthData, monthIndex) => (
                      <div key={`${monthData.year}-${monthData.month}`} className="bg-white dark:bg-slate-700 rounded-xl p-6 shadow-sm">
                        <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-4 text-center">
                          {monthData.monthName}
                        </h3>
                        
                        <div className="grid grid-cols-7 gap-1 mb-2">
                          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                            <div key={day} className="text-center text-sm font-medium text-slate-500 dark:text-slate-400 py-2">
                              {day}
                            </div>
                          ))}
                        </div>
                        
                        <div className="grid grid-cols-7 gap-1">
                          {monthData.days.map((day, index) => (
                            <div key={index} className="aspect-square">
                              {day && (
                                                                  <button
                                    onClick={() => {
                                      console.log('Date clicked:', day.dateStr, 'Available:', day.isAvailable, 'Past:', day.isPast);
                                      if (day.isAvailable && !day.isPast) {
                                        setNewAppointment({...newAppointment, date: day.dateStr, time: ''});
                                        console.log('Date selected:', day.dateStr);
                                      }
                                    }}
                                    disabled={!day.isAvailable || day.isPast}
                                    className={`w-full h-full rounded-lg text-sm font-medium transition-all duration-200 ${
                                      newAppointment.date === day.dateStr
                                        ? 'bg-blue-600 text-white shadow-lg'
                                        : day.isToday
                                        ? 'bg-cyan-100 dark:bg-cyan-900/30 text-cyan-800 dark:text-cyan-300 border-2 border-cyan-400'
                                        : day.isAvailable && !day.isPast
                                        ? 'bg-green-100 dark:bg-green-900/30 text-green-800 dark:text-green-300 hover:bg-green-200 dark:hover:bg-green-900/50 cursor-pointer'
                                        : day.isPast
                                        ? 'text-slate-300 dark:text-slate-600 cursor-not-allowed'
                                        : 'text-slate-400 dark:text-slate-500 cursor-not-allowed'
                                    }`}
                                  >
                                    {day.day}
                                  </button>
                              )}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  <div className="mt-6 text-center">
                    <div className="flex items-center justify-center space-x-6 text-sm">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-100 dark:bg-green-900/30 rounded"></div>
                        <span className="text-slate-600 dark:text-slate-400">Available</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-600 rounded"></div>
                        <span className="text-slate-600 dark:text-slate-400">Selected</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-cyan-100 dark:bg-cyan-900/30 rounded border-2 border-cyan-400"></div>
                        <span className="text-slate-600 dark:text-slate-400">Today</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Reason for Visit */}
            {currentStep === 3 && (
              <div>
                <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 text-center">
                  Reason for Visit
                </h2>
                
                <div className="max-w-md mx-auto space-y-6">
                  {/* Appointment Summary */}
                  <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6">
                    <h3 className="font-medium text-slate-900 dark:text-white mb-4 text-center">Appointment Summary</h3>
                    <div className="space-y-2 text-sm">
                      <p className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Doctor:</span>
                        <span className="font-medium text-slate-900 dark:text-white">{selectedDoctor?.name}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Date:</span>
                        <span className="font-medium text-slate-900 dark:text-white">{new Date(newAppointment.date).toLocaleDateString()}</span>
                      </p>
                      <p className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Time:</span>
                        <span className="font-medium text-slate-900 dark:text-white">{newAppointment.time}</span>
                      </p>
                    </div>
                  </div>

                  {/* Reason Input */}
                  <div>
                    <label className="block text-lg font-medium text-slate-700 dark:text-slate-300 mb-3">
                      Describe your symptoms or reason for the visit
                    </label>
                    <textarea
                      value={newAppointment.reason}
                      onChange={(e) => setNewAppointment({...newAppointment, reason: e.target.value})}
                      placeholder="Please provide details about your symptoms, concerns, or the reason for this appointment..."
                      className="w-full px-4 py-3 text-lg border border-slate-300 dark:border-slate-600 rounded-xl bg-white dark:bg-slate-700 text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
                      rows={6}
                      required
                    />
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">
                      This information helps your doctor prepare for your visit and provide better care.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between items-center mt-8">
              <button
                onClick={handlePrevStep}
                disabled={currentStep === 1}
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-200 ${
                  currentStep === 1
                    ? 'text-slate-400 dark:text-slate-500 cursor-not-allowed'
                    : 'text-slate-700 dark:text-slate-300 bg-slate-200 dark:bg-slate-600 hover:bg-slate-300 dark:hover:bg-slate-500'
                }`}
              >
                <ChevronLeft className="h-5 w-5" />
                <span>Previous</span>
              </button>

              {currentStep < 3 ? (
                              <button
                onClick={handleNextStep}
                disabled={
                  (currentStep === 1 && !selectedDoctor) ||
                  (currentStep === 2 && (!newAppointment.date || !newAppointment.time))
                }
                className={`flex items-center space-x-2 px-6 py-3 rounded-xl transition-all duration-200 font-medium ${
                  (currentStep === 1 && !selectedDoctor) || 
                  (currentStep === 2 && (!newAppointment.date || !newAppointment.time))
                    ? 'bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                    : 'bg-blue-600 hover:bg-blue-700 text-white shadow-lg hover:shadow-xl'
                }`}
              >
                <span>Next</span>
                <ChevronRight className="h-5 w-5" />
              </button>
              ) : (
                <button
                  onClick={handleScheduleAppointment}
                  disabled={!newAppointment.reason.trim()}
                  className={`px-8 py-3 rounded-xl transition-all duration-200 ${
                    !newAppointment.reason.trim()
                      ? 'bg-slate-300 dark:bg-slate-600 text-slate-500 dark:text-slate-400 cursor-not-allowed'
                      : 'bg-green-600 hover:bg-green-700 text-white shadow-lg hover:shadow-xl'
                  }`}
                >
                  Schedule Appointment
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/patient/dashboard')}
            className="inline-flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Appointments</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                Schedule and manage your healthcare appointments
              </p>
            </div>
          </div>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div 
            className={`bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg cursor-pointer transition-all duration-300 ${
              activeTab === 'upcoming' ? 'ring-2 ring-blue-500' : 'hover:shadow-xl'
            }`}
            onClick={() => setActiveTab('upcoming')}
          >
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <Calendar className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Upcoming</h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : upcomingAppointments.length}
                </p>
              </div>
            </div>
          </div>

          <div 
            className={`bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg cursor-pointer transition-all duration-300 ${
              activeTab === 'thisMonth' ? 'ring-2 ring-green-500' : 'hover:shadow-xl'
            }`}
            onClick={() => setActiveTab('thisMonth')}
          >
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <Clock className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">This Month</h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {loading ? <Loader2 className="h-6 w-6 animate-spin" /> : thisMonthAppointments.length}
                </p>
              </div>
            </div>
          </div>

          <div 
            className={`bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg cursor-pointer transition-all duration-300 ${
              activeTab === 'providers' ? 'ring-2 ring-purple-500' : 'hover:shadow-xl'
            }`}
            onClick={() => setActiveTab('providers')}
          >
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <User className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Providers</h3>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{mockDoctors.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Schedule Appointment Tile */}
        <div className="mb-8">
          <button
            onClick={() => setShowScheduleForm(true)}
            className="w-full bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 hover:bg-white/90 dark:hover:bg-slate-800/70 p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group"
          >
            <div className="flex items-center justify-center space-x-4">
              <div className="p-4 bg-blue-100 dark:bg-blue-900/30 rounded-full">
                <Plus className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              </div>
              <div className="text-left">
                <h2 className="text-2xl font-bold mb-2 text-slate-900 dark:text-white">Schedule New Appointment</h2>
                <p className="text-slate-600 dark:text-slate-400">Book your next visit with one of our healthcare providers</p>
              </div>
              <ChevronRight className="h-8 w-8 text-slate-600 dark:text-slate-400 group-hover:text-slate-700 dark:group-hover:text-slate-300 transition-colors" />
            </div>
          </button>
        </div>

        {/* Tab Content */}
        <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">
              {activeTab === 'upcoming' && 'Upcoming Appointments'}
              {activeTab === 'thisMonth' && 'This Month\'s Appointments'}
              {activeTab === 'providers' && 'Available Providers'}
            </h2>
            
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveTab('upcoming')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'upcoming'
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-500'
                }`}
              >
                Upcoming
              </button>
              <button
                onClick={() => setActiveTab('thisMonth')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'thisMonth'
                    ? 'bg-green-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-500'
                }`}
              >
                This Month
              </button>
              <button
                onClick={() => setActiveTab('providers')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeTab === 'providers'
                    ? 'bg-purple-600 text-white'
                    : 'bg-slate-200 dark:bg-slate-600 text-slate-700 dark:text-slate-200 hover:bg-slate-300 dark:hover:bg-slate-500'
                }`}
              >
                Providers
              </button>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="h-8 w-8 animate-spin text-blue-500" />
              <span className="ml-3 text-slate-600 dark:text-slate-400">Loading appointments...</span>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {activeTab === 'upcoming' && upcomingAppointments.map(renderAppointmentCard)}
              {activeTab === 'thisMonth' && thisMonthAppointments.map(renderAppointmentCard)}
              {activeTab === 'providers' && mockDoctors.map(renderDoctorCard)}
            </div>
          )}

          {!loading && ((activeTab === 'upcoming' && upcomingAppointments.length === 0) ||
            (activeTab === 'thisMonth' && thisMonthAppointments.length === 0)) && (
            <div className="text-center py-12">
              <Calendar className="h-16 w-16 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No appointments found</h3>
              <p className="text-slate-600 dark:text-slate-400 mb-4">
                {activeTab === 'upcoming' 
                  ? 'You have no upcoming appointments scheduled' 
                  : 'No appointments found for this month'
                }
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}; 