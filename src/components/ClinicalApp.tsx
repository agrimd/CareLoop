import React, { useState, useMemo } from 'react';
import { Routes, Route } from 'react-router-dom';
import { Header } from './Header';
import { TaskCard } from './TaskCard';
import { PatientCard } from './PatientCard';
import { TaskModal } from './TaskModal';
import { HandoffSummary } from './HandoffSummary';
import { PatientRecordsReview } from './PatientRecordsReview';
import { BillingInquiries } from './BillingInquiries';

import { AIHandoffBuilder } from './AIHandoffBuilder';
import { CommunicationThread } from './CommunicationThread';
import { RoundsMode } from './RoundsMode';
import { MultiPatientSnapshot } from './MultiPatientSnapshot';
import { TodaysAppointments } from './TodaysAppointments';
import { DocumentIngestion } from './DocumentIngestion';
import { AIScribe } from './AIScribe';
import { ClinicalDashboardSidebar } from './ClinicalDashboardSidebar';
import { PatientChart } from './PatientChart';
import { ThemeToggleFooter } from './ThemeToggleFooter';
import { 
  mockHospitalPatients, 
  mockClinicPatients, 
  mockHospitalTasks, 
  mockClinicTasks, 
  mockHospitalTeamMembers, 
  mockClinicTeamMembers 
} from '../data/mockData';
import { Task, Patient, CommunicationThread as ThreadType, TodaysAppointment, PreVisitSummary } from '../types';
import { Plus, Filter, Users, Clock, AlertTriangle, Calendar, Building2, Stethoscope, Brain, MessageSquare, Zap, UserCheck, Mic, FileText } from 'lucide-react';

interface ClinicalAppProps {
  onLogout: () => void;
}

export const ClinicalApp: React.FC<ClinicalAppProps> = ({ onLogout }) => {
  const [currentMode, setCurrentMode] = useState<'hospital' | 'clinic'>('hospital');
  const [currentView, setCurrentView] = useState('dashboard');
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [isCreatingTask, setIsCreatingTask] = useState(false);
  const [filterStatus, setFilterStatus] = useState<string>('all');
  const [filterUrgency, setFilterUrgency] = useState<string>('all');
  const [showAIHandoff, setShowAIHandoff] = useState(false);
  const [showCommunication, setShowCommunication] = useState(false);
  const [showRoundsMode, setShowRoundsMode] = useState(false);
  const [showAIScribe, setShowAIScribe] = useState(false);
  const [showPatientOverview, setShowPatientOverview] = useState(false);
  const [showPatientChart, setShowPatientChart] = useState(false);
  const [selectedAppointment, setSelectedAppointment] = useState<TodaysAppointment | null>(null);
  const [communicationThread, setCommunicationThread] = useState<ThreadType | null>(null);

  // Dynamic data based on current mode
  const patients = currentMode === 'hospital' ? mockHospitalPatients : mockClinicPatients;
  const [hospitalTasks, setHospitalTasks] = useState(mockHospitalTasks);
  const [clinicTasks, setClinicTasks] = useState(mockClinicTasks);
  const tasks = currentMode === 'hospital' ? hospitalTasks : clinicTasks;
  const setTasks = currentMode === 'hospital' ? setHospitalTasks : setClinicTasks;
  const teamMembers = currentMode === 'hospital' ? mockHospitalTeamMembers : mockClinicTeamMembers;

  // Mock today's appointments data
  const mockTodaysAppointments: TodaysAppointment[] = [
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

  // Mock pre-visit summary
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
        }
      ],
      imagingResults: [],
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
      completedTasks: []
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
      }
    ]
  };

  const taskStats = useMemo(() => {
    const activeTasks = tasks.filter(task => task.status !== 'completed');
    const criticalTasks = activeTasks.filter(task => task.urgency === 'critical');
    const overdueTasks = activeTasks.filter(task => 
      task.dueDate && new Date() > task.dueDate
    );
    const completedTasks = tasks.filter(task => task.status === 'completed');

    return {
      total: activeTasks.length,
      critical: criticalTasks.length,
      overdue: overdueTasks.length,
      completed: completedTasks.length
    };
  }, [tasks]);

  const filteredTasks = useMemo(() => {
    return tasks.filter(task => {
      if (filterStatus !== 'all' && task.status !== filterStatus) return false;
      if (filterUrgency !== 'all' && task.urgency !== filterUrgency) return false;
      return true;
    });
  }, [tasks, filterStatus, filterUrgency]);

  const handleModeChange = (mode: 'hospital' | 'clinic') => {
    setCurrentMode(mode);
    setCurrentView('dashboard');
    setSelectedPatient(null);
    setFilterStatus('all');
    setFilterUrgency('all');
  };

  const handleNewTask = () => {
    setSelectedTask(null);
    setSelectedPatient(patients[0]);
    setIsCreatingTask(true);
    setIsTaskModalOpen(true);
  };

  const handleEditTask = (task: Task) => {
    const patient = patients.find(p => p.id === task.patientId);
    setSelectedTask(task);
    setSelectedPatient(patient || null);
    setIsCreatingTask(false);
    setIsTaskModalOpen(true);
  };

  const handleSaveTask = (taskData: Partial<Task>) => {
    if (isCreatingTask) {
      const newTask: Task = {
        id: Date.now().toString(),
        patientId: taskData.patientId || selectedPatient?.id || '',
        title: taskData.title || '',
        description: taskData.description || '',
        urgency: taskData.urgency || 'medium',
        status: taskData.status || 'ordered',
        assignedTo: taskData.assignedTo || '',
        createdBy: 'Current User',
        createdAt: new Date(),
        dueDate: taskData.dueDate,
        category: taskData.category || 'other',
        notes: taskData.notes || '',
        escalated: taskData.urgency === 'critical',
        taskType: taskData.taskType || currentMode === 'hospital' ? 'inpatient' : 'outpatient',
        followUpRequired: taskData.followUpRequired,
        estimatedDuration: taskData.estimatedDuration
      };
      setTasks(prev => [...prev, newTask]);
    } else if (selectedTask) {
      setTasks(prev => prev.map(task => 
        task.id === selectedTask.id 
          ? { 
              ...task, 
              ...taskData,
              completedAt: taskData.status === 'completed' && task.status !== 'completed' ? new Date() : task.completedAt,
              completedBy: taskData.status === 'completed' && task.status !== 'completed' ? 'Current User' : task.completedBy
            }
          : task
      ));
    }
    setIsTaskModalOpen(false);
  };

  const handlePatientClick = (patient: Patient) => {
    setSelectedPatient(patient);
    setCurrentView('patient-detail');
  };

  const handleTaskUpdate = (taskId: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, ...updates } : task
    ));
  };

  const handleAppointmentClick = (appointment: TodaysAppointment) => {
    setSelectedAppointment(appointment);
    setShowPatientOverview(true);
  };

  const handleStartCommunication = (patient: Patient) => {
    const thread: ThreadType = {
      id: `thread-${Date.now()}`,
      patientId: patient.id,
      participants: ['current-user', 'nurse-1'],
      messages: [],
      priority: 'routine',
      status: 'active',
      createdAt: new Date(),
      lastActivity: new Date(),
      sbarStructured: true
    };
    setCommunicationThread(thread);
    setShowCommunication(true);
  };

  const handleSendMessage = (content: string, priority: 'routine' | 'urgent' | 'stat', sbarComponent?: string) => {
    console.log('Sending message:', { content, priority, sbarComponent });
  };

  const renderDashboard = () => (
    <div className="flex h-[calc(100vh-80px)]">
      {/* Sidebar */}
      <ClinicalDashboardSidebar
        appointments={mockTodaysAppointments}
        onPatientClick={handleAppointmentClick}
        selectedPatientId={selectedAppointment?.patientId}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          {/* Mode-specific welcome message */}
          <div className="mb-6 p-6 bg-gradient-to-r from-white/90 to-slate-50/90 dark:from-slate-800/50 dark:to-slate-700/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 shadow-lg">
            <div className="flex items-center space-x-4">
              {currentMode === 'hospital' ? (
                <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl shadow-sm">
                  <Building2 className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                </div>
              ) : (
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-cyan-600/20 rounded-xl shadow-sm">
                  <Stethoscope className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                </div>
              )}
              <div>
                <h2 className="text-xl font-bold text-slate-800 dark:text-white">
                  {currentMode === 'hospital' ? 'Hospital Ward Management' : 'Clinic Appointment Management'}
                </h2>
                <p className="text-slate-700 dark:text-slate-400 mt-1 font-medium">
                  {currentMode === 'hospital' 
                    ? 'AI-enhanced inpatient care with smart escalations and predictive insights'
                    : 'Intelligent outpatient management with automated workflows and patient engagement'
                  }
                </p>
              </div>
            </div>
          </div>

          {/* Smart Features Bar */}
          <div className="mb-6 flex flex-wrap items-center gap-3">
            {currentMode === 'hospital' && (
              <button
                onClick={() => setShowRoundsMode(true)}
                className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/40 text-purple-700 dark:text-purple-300 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 hover:bg-purple-500/30 shadow-sm"
              >
                <UserCheck className="h-4 w-4" />
                <span>Rounds Mode</span>
              </button>
            )}
            
            <button
              onClick={() => selectedPatient && setShowAIHandoff(true)}
              disabled={!selectedPatient}
              className="bg-gradient-to-r from-blue-500/20 to-cyan-500/20 border border-blue-500/40 text-blue-700 dark:text-blue-300 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 hover:bg-blue-500/30 disabled:opacity-50 shadow-sm"
            >
              <Brain className="h-4 w-4" />
              <span>AI Handoff</span>
            </button>
            
            <button
              onClick={() => selectedPatient && setShowAIScribe(true)}
              disabled={!selectedPatient}
              className="bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border border-indigo-500/40 text-indigo-700 dark:text-indigo-300 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 hover:bg-indigo-500/30 disabled:opacity-50 shadow-sm"
            >
              <Mic className="h-4 w-4" />
              <span>AI Scribe</span>
            </button>
            
            <button
              onClick={() => selectedPatient && setShowPatientChart(true)}
              disabled={!selectedPatient}
              className="bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/40 text-emerald-700 dark:text-emerald-300 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 hover:bg-emerald-500/30 disabled:opacity-50 shadow-sm"
            >
              <FileText className="h-4 w-4" />
              <span>Patient Chart</span>
            </button>
            
            <button
              onClick={() => selectedPatient && handleStartCommunication(selectedPatient)}
              disabled={!selectedPatient}
              className="bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/40 text-green-700 dark:text-green-300 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 hover:bg-green-500/30 disabled:opacity-50 shadow-sm"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Team Chat</span>
            </button>
          </div>

          {/* Multi-Patient Snapshot */}
          <div className="mb-8">
            <MultiPatientSnapshot
              patients={patients}
              tasks={tasks}
              onPatientClick={handlePatientClick}
            />
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="p-3 bg-gradient-to-br from-blue-500/20 to-cyan-600/20 rounded-xl shadow-sm">
                    <Clock className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Active Tasks</p>
                  <p className="text-2xl font-bold text-slate-800 dark:text-white">{taskStats.total}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="p-3 bg-gradient-to-br from-red-500/20 to-pink-600/20 rounded-xl shadow-sm">
                    <AlertTriangle className="h-6 w-6 text-red-600 dark:text-red-400" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Critical</p>
                  <p className="text-2xl font-bold text-red-600 dark:text-red-400">{taskStats.critical}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="p-3 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-xl shadow-sm">
                    <Clock className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">Overdue</p>
                  <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{taskStats.overdue}</p>
                </div>
              </div>
            </div>

            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-200 dark:border-slate-600/30 shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-xl shadow-sm">
                    {currentMode === 'hospital' ? (
                      <Users className="h-6 w-6 text-green-600 dark:text-green-400" />
                    ) : (
                      <Calendar className="h-6 w-6 text-green-600 dark:text-green-400" />
                    )}
                  </div>
                </div>
                <div className="ml-4">
                  <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
                    {currentMode === 'hospital' ? 'Patients' : 'Appointments'}
                  </p>
                  <p className="text-2xl font-bold text-slate-800 dark:text-white">{patients.length}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap items-center space-x-4 mb-6 p-4 bg-white/80 dark:bg-slate-800/30 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-sm">
            <div className="flex items-center space-x-2">
              <Filter className="h-4 w-4 text-slate-800 dark:text-slate-200" />
              <span className="text-sm text-slate-800 dark:text-slate-100 font-medium">Filter:</span>
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="px-3 py-2 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 shadow-sm"
            >
              <option value="all">All Status</option>
              <option value="ordered">Ordered</option>
              <option value="in-progress">In Progress</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
            <select
              value={filterUrgency}
              onChange={(e) => setFilterUrgency(e.target.value)}
              className="px-3 py-2 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 shadow-sm"
            >
              <option value="all">All Urgency</option>
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
              <option value="critical">Critical</option>
            </select>
          </div>

          {/* Tasks Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredTasks.map(task => {
              const patient = patients.find(p => p.id === task.patientId);
              if (!patient) return null;
              return (
                <TaskCard
                  key={task.id}
                  task={task}
                  patient={patient}
                  onClick={() => handleEditTask(task)}
                />
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  const renderPatients = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          Patients
        </h2>
        <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          {patients.length} {currentMode === 'hospital' ? 'active patients' : 'patients'}
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {patients.map(patient => (
          <PatientCard
            key={patient.id}
            patient={patient}
            tasks={tasks.filter(task => task.patientId === patient.id)}
            onClick={() => handlePatientClick(patient)}
          />
        ))}
      </div>
    </div>
  );

  const renderTodaysAppointments = () => (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-slate-800 dark:text-white">
          {currentMode === 'hospital' ? 'Today\'s Schedule' : 'Today\'s Appointments'}
        </h2>
        <div className="text-sm text-slate-600 dark:text-slate-400 font-medium">
          {patients.length} scheduled {currentMode === 'hospital' ? 'patients' : 'appointments'}
        </div>
      </div>
      
      <TodaysAppointments />
    </div>
  );

  const renderPatientDetail = () => {
    if (!selectedPatient) return null;
    
    const patientTasks = tasks.filter(task => task.patientId === selectedPatient.id);
    
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <button
              onClick={() => setCurrentView('patients')}
              className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 text-sm mb-2 transition-colors font-medium"
            >
              ← Back to Patients
            </button>
            <h2 className="text-2xl font-bold text-slate-800 dark:text-white">{selectedPatient.name}</h2>
            <p className="text-slate-700 dark:text-slate-400 font-medium">
              {currentMode === 'hospital' ? (
                <>Room {selectedPatient.room} • {selectedPatient.mrn} • {selectedPatient.primaryDiagnosis}</>
              ) : (
                <>{selectedPatient.appointmentTime && `Next: ${selectedPatient.appointmentTime} • `}{selectedPatient.mrn} • {selectedPatient.primaryDiagnosis}</>
              )}
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowPatientChart(true)}
              className="bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg"
            >
              <FileText className="h-4 w-4" />
              <span>Patient Chart</span>
            </button>
            <button
              onClick={() => setShowAIScribe(true)}
              className="bg-gradient-to-r from-indigo-500 to-purple-600 hover:from-indigo-400 hover:to-purple-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg"
            >
              <Mic className="h-4 w-4" />
              <span>AI Scribe</span>
            </button>
            <button
              onClick={() => setShowAIHandoff(true)}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg"
            >
              <Brain className="h-4 w-4" />
              <span>AI Handoff</span>
            </button>
            <button
              onClick={() => handleStartCommunication(selectedPatient)}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg"
            >
              <MessageSquare className="h-4 w-4" />
              <span>Team Chat</span>
            </button>
            <button
              onClick={() => {
                setIsCreatingTask(true);
                setIsTaskModalOpen(true);
              }}
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 hover:shadow-lg hover:shadow-cyan-500/25"
            >
              <Plus className="h-4 w-4" />
              <span>Add Task</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {patientTasks.map(task => (
            <TaskCard
              key={task.id}
              task={task}
              patient={selectedPatient}
              onClick={() => handleEditTask(task)}
            />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100/80 via-slate-50/80 to-slate-100/80 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <Header
        currentView={currentView}
        currentMode={currentMode}
        onViewChange={setCurrentView}
        onModeChange={handleModeChange}
        onNewTask={handleNewTask}
        onLogout={onLogout}
        taskStats={taskStats}
      />

      <Routes>
        <Route path="/" element={
          <>
            {currentView === 'dashboard' && renderDashboard()}
            {currentView === 'patients' && renderPatients()}
            {currentView === 'patient-detail' && renderPatientDetail()}
            {currentView === 'todays-appointments' && renderTodaysAppointments()}
            {currentView === 'handoff' && currentMode === 'hospital' && (
              <HandoffSummary
                patients={patients}
                tasks={tasks}
                onClose={() => setCurrentView('dashboard')}
              />
            )}
          </>
        } />
        <Route path="/records" element={<PatientRecordsReview />} />
        <Route path="/billing" element={<BillingInquiries />} />
        <Route path="/document-ingestion" element={<DocumentIngestion />} />
      </Routes>

      <TaskModal
        task={selectedTask}
        patient={selectedPatient}
        teamMembers={teamMembers}
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        onSave={handleSaveTask}
        isCreating={isCreatingTask}
        currentMode={currentMode}
      />

      {/* Patient Chart */}
      {showPatientChart && selectedPatient && (
        <PatientChart
          patient={{
            id: selectedPatient.id || 'unknown',
            name: selectedPatient.name,
            mrn: selectedPatient.mrn,
            dateOfBirth: new Date('1985-03-15'), // fallback/mock, replace with real if available
            primaryDiagnosis: selectedPatient.primaryDiagnosis,
            attendingPhysician: selectedPatient.attendingPhysician || 'Unknown',
            status: selectedPatient.status || 'stable',
            patientType: selectedPatient.patientType || 'inpatient',
            // Add other Patient fields as needed
          }}
          preVisitSummary={mockPreVisitSummary}
          onClose={() => setShowPatientChart(false)}
        />
      )}

      {/* AI Handoff Builder */}
      {showAIHandoff && selectedPatient && (
        <AIHandoffBuilder
          patient={selectedPatient}
          tasks={tasks.filter(t => t.patientId === selectedPatient.id)}
          onClose={() => setShowAIHandoff(false)}
        />
      )}

      {/* AI Scribe */}
      {showAIScribe && selectedPatient && (
        <AIScribe
          patientId={selectedPatient.id}
          appointmentId={`apt-${selectedPatient.id}`}
          onClose={() => setShowAIScribe(false)}
        />
      )}

      {/* Communication Thread */}
      {showCommunication && communicationThread && (
        <CommunicationThread
          thread={communicationThread}
          teamMembers={teamMembers}
          currentUserId="current-user"
          onSendMessage={handleSendMessage}
          onClose={() => setShowCommunication(false)}
        />
      )}

      {/* Rounds Mode */}
      {showRoundsMode && (
        <RoundsMode
          patients={patients}
          tasks={tasks}
          onTaskUpdate={handleTaskUpdate}
          onClose={() => setShowRoundsMode(false)}
        />
      )}

      {/* Patient Overview Modal */}
      {showPatientOverview && selectedAppointment && (
        <PatientChart
          patient={{
            id: selectedAppointment.patientId || 'unknown',
            name: selectedAppointment.patientName,
            mrn: selectedAppointment.mrn,
            dateOfBirth: new Date('1985-03-15'), // fallback/mock, replace with real if available
            primaryDiagnosis: selectedAppointment.reasonForVisit,
            attendingPhysician: selectedAppointment.providerName || 'Unknown',
            status: 'scheduled',
            patientType: 'outpatient',
            // Add other Patient fields as needed
          }}
          preVisitSummary={mockPreVisitSummary}
          onClose={() => {
            setShowPatientOverview(false);
            setSelectedAppointment(null);
          }}
        />
      )}

      {/* Theme Toggle Footer */}
      <ThemeToggleFooter />

      {/* Floating Action Button for Mobile */}
      <button
        onClick={handleNewTask}
        className="fixed bottom-6 left-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white p-4 rounded-full shadow-2xl hover:shadow-cyan-500/25 transition-all duration-200 lg:hidden z-30"
      >
        <Plus className="h-6 w-6" />
      </button>
    </div>
  );
};