import React, { useState, useEffect, useRef } from 'react';
import { Calendar, FileText, CreditCard, User, Clock, Heart, Bot, Video, Phone, MessageSquare, Upload, Download, Stethoscope, ClipboardList, CalendarCheck, DollarSign, Activity } from 'lucide-react';

interface PatientData {
  personalInfo: {
    name: string;
    age: number;
    dateOfBirth: string;
    insurance: string;
    emergencyContact: string;
  };
  appointments: Array<{
    id: string;
    date: Date;
    time: string;
    provider: string;
    type: string;
    status: string;
    location: string;
  }>;
  healthRecords: Array<{
    id: string;
    title: string;
    category: string;
    date: Date;
    results: string;
  }>;
  medications: Array<{
    name: string;
    dosage: string;
    frequency: string;
    prescribedBy: string;
  }>;
  billing: {
    outstandingBalance: number;
    recentCharges: Array<{
      date: Date;
      description: string;
      amount: number;
      status: string;
    }>;
  };
  careTimeline: Array<{
    date: Date;
    event: string;
    provider: string;
    notes: string;
  }>;
}

export const AIMedicalOfficeAssistant: React.FC = () => {
  const [isConnecting, setIsConnecting] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPatientData, setShowPatientData] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const conversationRef = useRef<any>(null);

  // Mock patient data - in real app, this would come from API
  const patientData: PatientData = {
    personalInfo: {
      name: "Sarah Johnson",
      age: 34,
      dateOfBirth: "1990-03-15",
      insurance: "Blue Cross Blue Shield",
      emergencyContact: "John Johnson (555) 123-4567"
    },
    appointments: [
      {
        id: '1',
        date: new Date('2024-01-25'),
        time: '10:00 AM',
        provider: 'Dr. Martinez',
        type: 'Follow-up',
        status: 'confirmed',
        location: 'Main Clinic - Room 203'
      },
      {
        id: '2',
        date: new Date('2024-02-15'),
        time: '2:30 PM',
        provider: 'Dr. Johnson',
        type: 'Annual Physical',
        status: 'scheduled',
        location: 'Main Clinic - Room 105'
      }
    ],
    healthRecords: [
      {
        id: '1',
        title: 'Blood Work Results',
        category: 'lab-results',
        date: new Date('2024-01-15'),
        results: 'A1C: 6.8% (improved), Glucose: 125 mg/dL, Cholesterol: 180 mg/dL'
      },
      {
        id: '2',
        title: 'Blood Pressure Monitoring',
        category: 'vitals',
        date: new Date('2024-01-10'),
        results: 'Average: 128/82 mmHg - slightly elevated, continue monitoring'
      }
    ],
    medications: [
      {
        name: 'Metformin',
        dosage: '500mg',
        frequency: 'Twice daily',
        prescribedBy: 'Dr. Martinez'
      },
      {
        name: 'Lisinopril',
        dosage: '5mg',
        frequency: 'Once daily',
        prescribedBy: 'Dr. Martinez'
      }
    ],
    billing: {
      outstandingBalance: 125.50,
      recentCharges: [
        {
          date: new Date('2024-01-15'),
          description: 'Lab Work - Comprehensive Metabolic Panel',
          amount: 85.00,
          status: 'pending'
        },
        {
          date: new Date('2024-01-10'),
          description: 'Office Visit - Follow-up',
          amount: 40.50,
          status: 'pending'
        }
      ]
    },
    careTimeline: [
      {
        date: new Date('2024-01-15'),
        event: 'Lab Results Reviewed',
        provider: 'Dr. Martinez',
        notes: 'A1C improved to 6.8%. Continue current medication regimen.'
      },
      {
        date: new Date('2024-01-10'),
        event: 'Follow-up Visit',
        provider: 'Dr. Martinez',
        notes: 'Patient reports better glucose control. BP slightly elevated.'
      }
    ]
  };

  const generatePatientContext = () => {
    return `Patient Information for AI Medical Office Assistant:

PERSONAL INFORMATION:
- Name: ${patientData.personalInfo.name}
- Age: ${patientData.personalInfo.age}
- Date of Birth: ${patientData.personalInfo.dateOfBirth}
- Insurance: ${patientData.personalInfo.insurance}
- Emergency Contact: ${patientData.personalInfo.emergencyContact}

UPCOMING APPOINTMENTS:
${patientData.appointments.map(apt => 
  `- ${apt.date.toLocaleDateString()} at ${apt.time} with ${apt.provider} for ${apt.type} (${apt.status})`
).join('\n')}

RECENT HEALTH RECORDS:
${patientData.healthRecords.map(record => 
  `- ${record.title} (${record.date.toLocaleDateString()}): ${record.results}`
).join('\n')}

CURRENT MEDICATIONS:
${patientData.medications.map(med => 
  `- ${med.name} ${med.dosage} ${med.frequency} (prescribed by ${med.prescribedBy})`
).join('\n')}

BILLING INFORMATION:
- Outstanding Balance: $${patientData.billing.outstandingBalance}
- Recent Charges: ${patientData.billing.recentCharges.map(charge => 
  `$${charge.amount} for ${charge.description} on ${charge.date.toLocaleDateString()} (${charge.status})`
).join(', ')}

RECENT CARE TIMELINE:
${patientData.careTimeline.map(event => 
  `- ${event.date.toLocaleDateString()}: ${event.event} with ${event.provider} - ${event.notes}`
).join('\n')}`;
  };

  const initializeTavusConversation = async () => {
    try {
      setIsConnecting(true);
      setError(null);

      const patientContext = generatePatientContext();
      const systemPrompt = `You are an AI Medical Office Assistant (MOA) for ${patientData.personalInfo.name}. Your main tasks are:

1. Booking Appointments:
   - Schedule new appointments for the patient
   - Reschedule or cancel existing appointments
   - Provide appointment details and reminders

2. Form Intakes:
   - Help the patient complete medical intake forms
   - Collect symptoms, concerns, and pre-visit information
   - Explain procedures and preparations

You should be professional, empathetic, and informative. Always prioritize patient safety and direct urgent medical concerns to immediate care. Use the patient data provided to give personalized, relevant assistance. Only answer questions related to appointments and form intakes.

Current Patient Context:
${patientContext}`;

      // Create Tavus conversation
      const response = await fetch('/api/tavus/conversations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          replica_id: "r79e4645b8", // Using existing replica
          persona_id: "p9d90d75e2", // Using existing persona
          conversational_context: systemPrompt,
          callback_url: null,
          participant_name: patientData.personalInfo.name,
          participant_phone_number: null,
          enable_recording: false
        })
      });

      if (!response.ok) {
        const errorData = await response.text();
        console.error('Tavus API Error:', errorData);
        throw new Error(`Failed to create conversation: ${response.status}`);
      }

      const data = await response.json();
      console.log('Tavus conversation created:', data);
      conversationRef.current = data;
      setIsConnected(true);

      // Initialize video stream if conversation_url is provided
      if (data.conversation_url && videoRef.current && videoRef.current.parentNode) {
        const iframe = document.createElement('iframe');
        iframe.src = data.conversation_url;
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = 'none';
        iframe.style.borderRadius = '12px';
        videoRef.current.parentNode.replaceChild(iframe, videoRef.current);
      }
    } catch (error) {
      console.error('Error initializing Tavus conversation:', error);
      setError(error instanceof Error ? error.message : 'Failed to connect to AI MOA');
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectConversation = () => {
    if (conversationRef.current) {
      // Clean up conversation if needed
      conversationRef.current = null;
    }
    setIsConnected(false);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      {/* Header */}
      <div className="mb-6">
        <div className="flex items-center space-x-3 mb-2">
          <div className="p-3 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-xl shadow-lg">
            <Stethoscope className="h-6 w-6 text-blue-600 dark:text-blue-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">AI Medical Office Assistant</h2>
            <p className="text-slate-600 dark:text-slate-400">Your personal healthcare assistant with access to all your medical information</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowPatientData(!showPatientData)}
            className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2"
          >
            <FileText className="h-4 w-4" />
            <span>{showPatientData ? 'Hide' : 'Show'} My Data</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* AI MOA Video Interface */}
        <div className="lg:col-span-2">
          <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-6 shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center space-x-2">
                <Video className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                <span>AI Medical Office Assistant</span>
              </h3>
              
              <div className="flex items-center space-x-2">
                {isConnected && (
                  <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-sm font-medium">Connected</span>
                  </div>
                )}
              </div>
            </div>

            {/* Video Container */}
            <div className="relative aspect-video bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-xl overflow-hidden mb-4">
              {!isConnected && !isConnecting && (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <div className="p-4 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full mb-4">
                    <Bot className="h-12 w-12 text-blue-600 dark:text-blue-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">
                    AI Medical Office Assistant
                  </h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-6 max-w-md">
                    Connect with your AI MOA to get help with appointments, health records, billing, and more. I have access to all your healthcare information.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-3 mb-6 text-xs">
                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                      <CalendarCheck className="h-4 w-4" />
                      <span>Schedule Appointments</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                      <Activity className="h-4 w-4" />
                      <span>Review Health Records</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                      <DollarSign className="h-4 w-4" />
                      <span>Billing Support</span>
                    </div>
                    <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                      <ClipboardList className="h-4 w-4" />
                      <span>Intake Forms</span>
                    </div>
                  </div>

                  <button
                    onClick={initializeTavusConversation}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
                  >
                    <Video className="h-5 w-5" />
                    <span>Start Video Consultation</span>
                  </button>
                </div>
              )}

              {isConnecting && (
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mb-4"></div>
                  <p className="text-slate-600 dark:text-slate-400">Connecting to AI MOA...</p>
                </div>
              )}

              {error && (
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                  <div className="p-3 bg-red-500/20 rounded-full mb-4">
                    <MessageSquare className="h-8 w-8 text-red-500" />
                  </div>
                  <h4 className="text-lg font-semibold text-slate-800 dark:text-white mb-2">Connection Error</h4>
                  <p className="text-slate-600 dark:text-slate-400 text-sm mb-4">{error}</p>
                  <button
                    onClick={initializeTavusConversation}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200"
                  >
                    Try Again
                  </button>
                </div>
              )}

              <video
                ref={videoRef}
                className="w-full h-full object-cover"
                autoPlay
                playsInline
                muted={false}
              />
            </div>

            {/* Controls */}
            {isConnected && (
              <div className="flex items-center justify-center space-x-3">
                <button
                  onClick={disconnectConversation}
                  className="bg-red-500 hover:bg-red-400 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2"
                >
                  <Phone className="h-4 w-4" />
                  <span>End Session</span>
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Patient Data Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-6 shadow-lg">
            <div className="flex items-center space-x-2 mb-4">
              <User className="h-5 w-5 text-teal-600 dark:text-teal-400" />
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Available Data</h3>
            </div>

            {showPatientData ? (
              <div className="space-y-4 text-sm">
                {/* Personal Info */}
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-white mb-2">Personal Information</h4>
                  <div className="space-y-1 text-slate-600 dark:text-slate-400">
                    <p>Name: {patientData.personalInfo.name}</p>
                    <p>Age: {patientData.personalInfo.age}</p>
                    <p>Insurance: {patientData.personalInfo.insurance}</p>
                  </div>
                </div>

                {/* Appointments */}
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-white mb-2 flex items-center space-x-1">
                    <Calendar className="h-4 w-4" />
                    <span>Upcoming Appointments</span>
                  </h4>
                  <div className="space-y-2">
                    {patientData.appointments.slice(0, 2).map(apt => (
                      <div key={apt.id} className="p-2 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                        <p className="font-medium text-slate-800 dark:text-white text-xs">{apt.type}</p>
                        <p className="text-slate-600 dark:text-slate-400 text-xs">{apt.date.toLocaleDateString()} at {apt.time}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Health Records */}
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-white mb-2 flex items-center space-x-1">
                    <Activity className="h-4 w-4" />
                    <span>Recent Results</span>
                  </h4>
                  <div className="space-y-2">
                    {patientData.healthRecords.slice(0, 2).map(record => (
                      <div key={record.id} className="p-2 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                        <p className="font-medium text-slate-800 dark:text-white text-xs">{record.title}</p>
                        <p className="text-slate-600 dark:text-slate-400 text-xs">{record.date.toLocaleDateString()}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Billing */}
                <div>
                  <h4 className="font-medium text-slate-800 dark:text-white mb-2 flex items-center space-x-1">
                    <CreditCard className="h-4 w-4" />
                    <span>Billing</span>
                  </h4>
                  <div className="p-2 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                    <p className="font-medium text-slate-800 dark:text-white text-xs">Outstanding Balance</p>
                    <p className="text-slate-600 dark:text-slate-400 text-xs">${patientData.billing.outstandingBalance}</p>
                  </div>
                </div>
              </div>
            ) : (
              <div className="text-center py-8">
                <FileText className="h-12 w-12 text-slate-400 mx-auto mb-3" />
                <p className="text-slate-600 dark:text-slate-400 text-sm">
                  Click "Show My Data" to view the information available to your AI MOA
                </p>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="mt-6 bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-4 shadow-lg">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-3">What I Can Help With</h3>
            <div className="grid grid-cols-1 gap-2 text-sm">
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                <CalendarCheck className="h-4 w-4 text-teal-500" />
                <span>Schedule & manage appointments</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                <Activity className="h-4 w-4 text-blue-500" />
                <span>Explain test results</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                <DollarSign className="h-4 w-4 text-green-500" />
                <span>Billing & payment support</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                <ClipboardList className="h-4 w-4 text-purple-500" />
                <span>Complete intake forms</span>
              </div>
              <div className="flex items-center space-x-2 text-slate-600 dark:text-slate-400">
                <Heart className="h-4 w-4 text-red-500" />
                <span>Review care timeline</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 