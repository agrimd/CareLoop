import React, { useState } from 'react';
import { Calendar, Clock, MapPin, User, AlertTriangle, FileText, MessageSquare, Plus, Eye, TrendingUp, Activity } from 'lucide-react';
import { TodaysAppointment, PreVisitSummary, AppointmentFlag } from '../types';

export const TodaysAppointments: React.FC = () => {
  const [selectedAppointment, setSelectedAppointment] = useState<string | null>(null);
  const [showPreVisitSummary, setShowPreVisitSummary] = useState(false);

  const mockAppointments: TodaysAppointment[] = [
    {
      id: '1',
      patientId: 'patient-1',
      patientName: 'Sarah Williams',
      mrn: 'MRN012345',
      appointmentTime: '09:00 AM',
      status: 'checked-in',
      roomNumber: 'Room 3',
      reasonForVisit: 'Diabetes follow-up',
      duration: 30,
      providerId: 'dr-martinez',
      providerName: 'Dr. Martinez',
      lastVisitDate: new Date('2023-10-15'),
      urgentFlags: [
        {
          id: '1',
          type: 'critical-result',
          message: 'A1C result: 8.2% (elevated)',
          severity: 'high',
          createdAt: new Date('2024-01-15')
        },
        {
          id: '2',
          type: 'pending-document',
          message: 'Patient uploaded BP readings - 3 elevated readings',
          severity: 'medium',
          createdAt: new Date('2024-01-16')
        }
      ]
    },
    {
      id: '2',
      patientId: 'patient-2',
      patientName: 'Michael Brown',
      mrn: 'MRN067890',
      appointmentTime: '09:30 AM',
      status: 'scheduled',
      reasonForVisit: 'Hypertension management',
      duration: 20,
      providerId: 'dr-martinez',
      providerName: 'Dr. Martinez',
      lastVisitDate: new Date('2023-12-01'),
      urgentFlags: [
        {
          id: '2',
          type: 'pending-document',
          message: 'Cardiology consult note pending review',
          severity: 'medium',
          createdAt: new Date('2024-01-16')
        }
      ]
    },
    {
      id: '3',
      patientId: 'patient-3',
      patientName: 'Lisa Thompson',
      mrn: 'MRN054321',
      appointmentTime: '10:00 AM',
      status: 'in-room',
      roomNumber: 'Room 1',
      reasonForVisit: 'Annual physical',
      duration: 45,
      providerId: 'dr-martinez',
      providerName: 'Dr. Martinez',
      lastVisitDate: new Date('2023-01-20'),
      urgentFlags: []
    }
  ];

  const mockPreVisitSummary: PreVisitSummary = {
    patientId: 'patient-1',
    lastVisitDate: new Date('2023-10-15'),
    sinceLastVisit: {
      newDiagnoses: ['Diabetic retinopathy - mild'],
      labResults: [
        {
          id: '1',
          testName: 'HbA1c',
          value: '8.2%',
          normalRange: '<7.0%',
          date: new Date('2024-01-15'),
          status: 'abnormal',
          trend: 'worsening'
        },
        {
          id: '2',
          testName: 'Fasting Glucose',
          value: '165 mg/dL',
          normalRange: '70-100 mg/dL',
          date: new Date('2024-01-15'),
          status: 'abnormal',
          trend: 'stable'
        }
      ],
      imagingResults: [
        {
          id: '1',
          studyType: 'Retinal Photography',
          findings: 'Mild diabetic retinopathy, no macular edema',
          date: new Date('2024-01-10'),
          radiologist: 'Dr. Eye Specialist',
          status: 'abnormal'
        }
      ],
      medicationChanges: [
        {
          id: '1',
          medicationName: 'Metformin',
          changeType: 'dose-changed',
          previousValue: '500mg BID',
          newValue: '1000mg BID',
          date: new Date('2023-11-01'),
          prescriber: 'Dr. Martinez',
          reason: 'Poor glycemic control'
        }
      ],
      externalDocuments: [
        {
          id: '1',
          title: 'Ophthalmology Consultation',
          source: 'Eye Care Associates',
          type: 'specialist-note',
          receivedDate: new Date('2024-01-12'),
          keyFindings: ['Mild diabetic retinopathy', 'No immediate intervention needed'],
          recommendations: ['Annual follow-up', 'Optimize diabetes control'],
          status: 'reviewed'
        }
      ],
      completedTasks: [
        {
          id: 'task-1',
          patientId: 'patient-1',
          title: 'Schedule ophthalmology follow-up',
          description: 'Annual diabetic eye exam',
          urgency: 'medium',
          status: 'completed',
          assignedTo: 'MA Jennifer',
          createdBy: 'Dr. Martinez',
          createdAt: new Date('2023-10-15'),
          completedAt: new Date('2024-01-10'),
          category: 'referral',
          notes: 'Scheduled for January 2025',
          escalated: false,
          taskType: 'outpatient'
        }
      ]
    },
    currentVisitReason: 'Diabetes follow-up - review recent labs and adjust medications',
    currentVitals: {
      bloodPressure: '142/88',
      heartRate: 78,
      weight: 185,
      bmi: 28.5,
      recordedAt: new Date()
    },
    currentMedications: [
      {
        id: '1',
        name: 'Metformin',
        dosage: '1000mg',
        frequency: 'BID',
        startDate: new Date('2020-01-01'),
        prescriber: 'Dr. Martinez',
        indication: 'Type 2 Diabetes',
        status: 'active'
      },
      {
        id: '2',
        name: 'Lisinopril',
        dosage: '10mg',
        frequency: 'Daily',
        startDate: new Date('2021-06-01'),
        prescriber: 'Dr. Martinez',
        indication: 'Hypertension',
        status: 'active'
      }
    ],
    pendingDocuments: [],
    activeTasks: [],
    trendingMetrics: [
      {
        id: '1',
        name: 'HbA1c',
        currentValue: 8.2,
        previousValue: 7.8,
        unit: '%',
        trend: 'worsening',
        targetRange: '<7.0%',
        lastUpdated: new Date('2024-01-15')
      },
      {
        id: '2',
        name: 'Weight',
        currentValue: 185,
        previousValue: 182,
        unit: 'lbs',
        trend: 'worsening',
        targetRange: '160-170 lbs',
        lastUpdated: new Date()
      },
      {
        id: '3',
        name: 'Blood Pressure (Systolic)',
        currentValue: 142,
        previousValue: 138,
        unit: 'mmHg',
        trend: 'worsening',
        targetRange: '<120 mmHg',
        lastUpdated: new Date()
      }
    ]
  };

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

  const getFlagColor = (severity: string) => {
    switch (severity) {
      case 'critical':
        return 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30';
      case 'high':
        return 'bg-orange-500/20 text-orange-700 dark:text-orange-300 border-orange-500/30';
      case 'medium':
        return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30';
      case 'low':
        return 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30';
      default:
        return 'bg-slate-500/20 text-slate-700 dark:text-slate-300 border-slate-500/30';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving':
        return <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400 rotate-0" />;
      case 'worsening':
        return <TrendingUp className="h-4 w-4 text-red-600 dark:text-red-400 rotate-180" />;
      case 'stable':
        return <Activity className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      default:
        return <Activity className="h-4 w-4 text-slate-500 dark:text-slate-400" />;
    }
  };

  const selectedAppointmentData = mockAppointments.find(apt => apt.id === selectedAppointment);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Today's Appointments</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">
            {new Date().toLocaleDateString('en-US', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}
          </p>
        </div>
        
        <div className="text-sm text-slate-500 dark:text-slate-400">
          {mockAppointments.length} appointments scheduled
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Appointments List */}
        <div className="lg:col-span-1 space-y-4">
          {mockAppointments.map(appointment => (
            <div
              key={appointment.id}
              onClick={() => {
                setSelectedAppointment(appointment.id);
                setShowPreVisitSummary(false);
              }}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedAppointment === appointment.id
                  ? 'bg-cyan-500/10 border-cyan-500/30 shadow-lg'
                  : 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-600/30 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-medium text-slate-900 dark:text-white">{appointment.patientName}</h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{appointment.mrn}</p>
                </div>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(appointment.status)}`}>
                  {appointment.status.replace('-', ' ')}
                </span>
              </div>
              
              <div className="space-y-2 text-sm">
                <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                  <Clock className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                  <span>{appointment.appointmentTime}</span>
                  <span className="text-slate-500 dark:text-slate-500">({appointment.duration}min)</span>
                </div>
                
                {appointment.roomNumber && (
                  <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                    <MapPin className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                    <span>{appointment.roomNumber}</span>
                  </div>
                )}
                
                <div className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                  <FileText className="h-4 w-4 text-slate-500 dark:text-slate-400" />
                  <span className="text-xs">{appointment.reasonForVisit}</span>
                </div>
              </div>

              {/* Urgent Flags */}
              {appointment.urgentFlags.length > 0 && (
                <div className="mt-3 space-y-1">
                  {appointment.urgentFlags.map(flag => (
                    <div
                      key={flag.id}
                      className={`px-2 py-1 rounded text-xs font-medium border ${getFlagColor(flag.severity)} flex items-center space-x-1`}
                    >
                      <AlertTriangle className="h-3 w-3" />
                      <span>{flag.message}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Appointment Detail */}
        <div className="lg:col-span-2">
          {selectedAppointmentData ? (
            <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{selectedAppointmentData.patientName}</h3>
                  <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400 mt-1">
                    <span>{selectedAppointmentData.mrn}</span>
                    <span>{selectedAppointmentData.appointmentTime}</span>
                    <span>{selectedAppointmentData.reasonForVisit}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setShowPreVisitSummary(!showPreVisitSummary)}
                    className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
                  >
                    <Eye className="h-4 w-4" />
                    <span>Pre-Visit Summary</span>
                  </button>
                  <button className="bg-white dark:bg-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 border border-slate-200 dark:border-slate-600/50">
                    <FileText className="h-4 w-4" />
                    <span>View Chart</span>
                  </button>
                  <button className="bg-white dark:bg-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 border border-slate-200 dark:border-slate-600/50">
                    <Plus className="h-4 w-4" />
                    <span>Add Task</span>
                  </button>
                  <button className="bg-white dark:bg-slate-700/50 hover:bg-slate-50 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 border border-slate-200 dark:border-slate-600/50">
                    <MessageSquare className="h-4 w-4" />
                    <span>Message Nurse</span>
                  </button>
                </div>
              </div>

              {showPreVisitSummary ? (
                <div className="space-y-6">
                  {/* Patient Self-Monitoring Data */}
                  <div className="bg-gradient-to-r from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-xl p-4 border border-teal-200 dark:border-teal-500/30">
                    <h4 className="font-medium text-teal-800 dark:text-teal-300 mb-3 flex items-center space-x-2">
                      <Activity className="h-4 w-4" />
                      <span>Patient Self-Monitoring (Since Last Visit)</span>
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white dark:bg-slate-800/50 p-3 rounded-lg border border-teal-200 dark:border-teal-500/30">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Weight</span>
                          <TrendingUp className="h-4 w-4 text-red-600 dark:text-red-400 rotate-180" />
                        </div>
                        <div className="text-lg font-bold text-slate-900 dark:text-white">185 lbs</div>
                        <div className="text-xs text-red-600 dark:text-red-400">↑ 3.5 lbs since 03/15</div>
                      </div>
                      
                      <div className="bg-white dark:bg-slate-800/50 p-3 rounded-lg border border-teal-200 dark:border-teal-500/30">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Blood Pressure</span>
                          <TrendingUp className="h-4 w-4 text-red-600 dark:text-red-400 rotate-180" />
                        </div>
                        <div className="text-lg font-bold text-slate-900 dark:text-white">142/88</div>
                        <div className="text-xs text-red-600 dark:text-red-400">Elevated average over past 10 days</div>
                      </div>
                      
                      <div className="bg-white dark:bg-slate-800/50 p-3 rounded-lg border border-teal-200 dark:border-teal-500/30">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-sm font-medium text-slate-700 dark:text-slate-300">Blood Glucose</span>
                          <Activity className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
                        </div>
                        <div className="text-lg font-bold text-slate-900 dark:text-white">165 mg/dL</div>
                        <div className="text-xs text-yellow-600 dark:text-yellow-400">Fluctuating, peaked at 165 on 06/24</div>
                      </div>
                    </div>
                  </div>

                  {/* Since Last Visit */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30">
                    <h4 className="font-medium text-cyan-700 dark:text-cyan-300 mb-3 flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Since Last Visit ({mockPreVisitSummary.lastVisitDate.toLocaleDateString()})</span>
                    </h4>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* New Diagnoses */}
                      {mockPreVisitSummary.sinceLastVisit.newDiagnoses.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">New Diagnoses</h5>
                          <ul className="space-y-1">
                            {mockPreVisitSummary.sinceLastVisit.newDiagnoses.map((diagnosis, index) => (
                              <li key={index} className="text-sm text-slate-700 dark:text-slate-300 bg-red-500/10 px-2 py-1 rounded border border-red-500/20">
                                {diagnosis}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Lab Results */}
                      {mockPreVisitSummary.sinceLastVisit.labResults.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">Recent Lab Results</h5>
                          <div className="space-y-2">
                            {mockPreVisitSummary.sinceLastVisit.labResults.map(lab => (
                              <div key={lab.id} className="text-sm bg-white dark:bg-slate-800/50 p-2 rounded border border-slate-200 dark:border-slate-600/30">
                                <div className="flex items-center justify-between">
                                  <span className="text-slate-700 dark:text-slate-300">{lab.testName}</span>
                                  <div className="flex items-center space-x-1">
                                    {getTrendIcon(lab.trend || 'stable')}
                                    <span className={`font-medium ${
                                      lab.status === 'critical' ? 'text-red-600 dark:text-red-400' :
                                      lab.status === 'abnormal' ? 'text-yellow-600 dark:text-yellow-400' : 'text-green-600 dark:text-green-400'
                                    }`}>
                                      {lab.value}
                                    </span>
                                  </div>
                                </div>
                                <div className="text-xs text-slate-500 dark:text-slate-500">Normal: {lab.normalRange}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Medication Changes */}
                      {mockPreVisitSummary.sinceLastVisit.medicationChanges.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">Medication Changes</h5>
                          <div className="space-y-2">
                            {mockPreVisitSummary.sinceLastVisit.medicationChanges.map(med => (
                              <div key={med.id} className="text-sm bg-white dark:bg-slate-800/50 p-2 rounded border border-slate-200 dark:border-slate-600/30">
                                <div className="text-slate-700 dark:text-slate-300 font-medium">{med.medicationName}</div>
                                <div className="text-xs text-slate-600 dark:text-slate-400">
                                  {med.changeType.replace('-', ' ')}: {med.previousValue} → {med.newValue}
                                </div>
                                {med.reason && (
                                  <div className="text-xs text-slate-500 dark:text-slate-500">Reason: {med.reason}</div>
                                )}
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* External Documents */}
                      {mockPreVisitSummary.sinceLastVisit.externalDocuments.length > 0 && (
                        <div>
                          <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">External Documents</h5>
                          <div className="space-y-2">
                            {mockPreVisitSummary.sinceLastVisit.externalDocuments.map(doc => (
                              <div key={doc.id} className="text-sm bg-white dark:bg-slate-800/50 p-2 rounded border border-slate-200 dark:border-slate-600/30">
                                <div className="text-slate-700 dark:text-slate-300 font-medium">{doc.title}</div>
                                <div className="text-xs text-slate-600 dark:text-slate-400">{doc.source} • {doc.receivedDate.toLocaleDateString()}</div>
                                <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                                  Key findings: {doc.keyFindings.join(', ')}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Current Visit Info */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30">
                    <h4 className="font-medium text-green-700 dark:text-green-300 mb-3">Today's Visit</h4>
                    <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">{mockPreVisitSummary.currentVisitReason}</p>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {/* Current Vitals */}
                      <div>
                        <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">Current Vitals</h5>
                        <div className="space-y-1 text-sm">
                          <div className="flex justify-between">
                            <span className="text-slate-600 dark:text-slate-400">BP:</span>
                            <span className="text-slate-700 dark:text-slate-300">{mockPreVisitSummary.currentVitals.bloodPressure}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600 dark:text-slate-400">HR:</span>
                            <span className="text-slate-700 dark:text-slate-300">{mockPreVisitSummary.currentVitals.heartRate} bpm</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600 dark:text-slate-400">Weight:</span>
                            <span className="text-slate-700 dark:text-slate-300">{mockPreVisitSummary.currentVitals.weight} lbs</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-slate-600 dark:text-slate-400">BMI:</span>
                            <span className="text-slate-700 dark:text-slate-300">{mockPreVisitSummary.currentVitals.bmi}</span>
                          </div>
                        </div>
                      </div>

                      {/* Trending Metrics */}
                      <div>
                        <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">Trending Metrics</h5>
                        <div className="space-y-2">
                          {mockPreVisitSummary.trendingMetrics.map(metric => (
                            <div key={metric.id} className="flex items-center justify-between text-sm">
                              <span className="text-slate-600 dark:text-slate-400">{metric.name}:</span>
                              <div className="flex items-center space-x-2">
                                {getTrendIcon(metric.trend)}
                                <span className={`font-medium ${
                                  metric.trend === 'improving' ? 'text-green-600 dark:text-green-400' :
                                  metric.trend === 'worsening' ? 'text-red-600 dark:text-red-400' : 'text-yellow-600 dark:text-yellow-400'
                                }`}>
                                  {metric.currentValue}{metric.unit}
                                </span>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Current Medications */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30">
                    <h4 className="font-medium text-blue-700 dark:text-blue-300 mb-3">Current Medications</h4>
                    <div className="space-y-2">
                      {mockPreVisitSummary.currentMedications.map(med => (
                        <div key={med.id} className="flex items-center justify-between text-sm bg-white dark:bg-slate-800/50 p-2 rounded border border-slate-200 dark:border-slate-600/30">
                          <div>
                            <span className="text-slate-700 dark:text-slate-300 font-medium">{med.name}</span>
                            <span className="text-slate-600 dark:text-slate-400 ml-2">{med.dosage} {med.frequency}</span>
                          </div>
                          <span className="text-xs text-slate-500 dark:text-slate-500">{med.indication}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <User className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                  <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">Patient Overview</h3>
                  <p className="text-slate-500 dark:text-slate-400 mb-6">Click "Pre-Visit Summary" to see detailed patient information</p>
                  
                  {/* Quick Actions */}
                  <div className="flex items-center justify-center space-x-3">
                    <button
                      onClick={() => setShowPreVisitSummary(true)}
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 shadow-lg"
                    >
                      View Pre-Visit Summary
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-12 text-center shadow-lg">
              <Calendar className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">Select an Appointment</h3>
              <p className="text-slate-500 dark:text-slate-400">Choose an appointment from the list to view patient details and pre-visit summary</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};