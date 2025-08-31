import React, { useState } from 'react';
import { X, Calendar, MapPin, User, Activity, TrendingUp, TrendingDown, AlertTriangle, FileText, Pill, Eye, MessageSquare, Plus, Clipboard, Phone, Edit3, Send } from 'lucide-react';
import { TodaysAppointment, PreVisitSummary } from '../types';

interface PatientOverviewModalProps {
  appointment: TodaysAppointment;
  preVisitSummary: PreVisitSummary;
  onClose: () => void;
  onAddTask?: () => void;
  onMessageTeam?: () => void;
}

export const PatientOverviewModal: React.FC<PatientOverviewModalProps> = ({
  appointment,
  preVisitSummary,
  onClose,
  onAddTask,
  onMessageTeam
}) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'chart' | 'vitals' | 'medications' | 'documents'>('overview');
  const [isEditing, setIsEditing] = useState(false);
  const [doctorNotes, setDoctorNotes] = useState('');
  const [showConsultForm, setShowConsultForm] = useState(false);

  // Mock comprehensive patient data for the chart view
  const mockPatientData = {
    demographics: {
      name: appointment.patientName,
      dateOfBirth: new Date('1985-03-15'),
      sex: 'Female',
      mrn: appointment.mrn,
      phone: '(555) 123-4567',
      email: 'sarah.williams@email.com',
      address: '123 Main St, City, State 12345',
      emergencyContact: {
        name: 'John Williams',
        relationship: 'Spouse',
        phone: '(555) 987-6543'
      }
    },
    socialHistory: {
      maritalStatus: 'Married',
      occupation: 'Teacher',
      tobacco: 'Never',
      alcohol: 'Occasional social drinking'
    },
    allergies: [
      { id: '1', allergen: 'Penicillin', reaction: 'Rash', severity: 'Moderate' },
      { id: '2', allergen: 'Shellfish', reaction: 'Hives', severity: 'Mild' }
    ],
    diagnoses: [
      { id: '1', diagnosis: 'Type 2 Diabetes Mellitus', date: new Date('2020-01-15'), status: 'Active', source: 'Clinical visit' },
      { id: '2', diagnosis: 'Hypertension', date: new Date('2021-06-01'), status: 'Active', source: 'Clinical visit' }
    ],
    medications: [
      {
        id: '1',
        name: 'Metformin',
        dosage: '1000mg',
        frequency: 'BID',
        startDate: new Date('2020-01-15'),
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
    vitals: [
      { date: new Date('2024-01-17'), bloodPressure: '142/88', heartRate: 78, weight: 185, bmi: 28.5 },
      { date: new Date('2024-01-15'), bloodPressure: '138/85', heartRate: 82, weight: 183, bmi: 28.2 },
      { date: new Date('2024-01-10'), bloodPressure: '135/82', heartRate: 76, weight: 182, bmi: 28.1 }
    ],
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
    visitHistory: [
      {
        id: '1',
        date: new Date('2024-01-17'),
        provider: 'Dr. Martinez',
        reason: 'Diabetes follow-up',
        outcome: 'Medication adjustment, continue monitoring'
      }
    ]
  };

  const handleConsultSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowConsultForm(false);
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

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/30';
      case 'abnormal':
        return 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/30';
      case 'critical':
        return 'text-red-600 dark:text-red-400 bg-red-500/20 border-red-500/40';
      case 'due':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'overdue':
        return 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/30';
      case 'upcoming':
        return 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/30';
      default:
        return 'text-slate-600 dark:text-slate-400 bg-slate-500/10 border-slate-500/30';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 z-50">
      <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-[98vw] h-[96vh] overflow-hidden border border-slate-200 dark:border-slate-600/50">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-600/30">
          <div>
            <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{appointment.patientName}</h2>
            <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400 mt-1">
              <span>{appointment.mrn}</span>
              <span>{appointment.appointmentTime}</span>
              <span>{appointment.reasonForVisit}</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {onAddTask && (
              <button
                onClick={onAddTask}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Task</span>
              </button>
            )}
            
            {onMessageTeam && (
              <button
                onClick={onMessageTeam}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2"
              >
                <MessageSquare className="h-4 w-4" />
                <span>Message Team</span>
              </button>
            )}
            
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors p-2 hover:bg-slate-100 dark:hover:bg-slate-700/50 rounded-lg"
            >
              <X className="h-6 w-6" />
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-200 dark:border-slate-600/30 overflow-x-auto">
          {[
            { id: 'overview', label: 'Overview', icon: User },
            { id: 'chart', label: 'Chart', icon: Clipboard },
            { id: 'vitals', label: 'Vitals & Trends', icon: Activity },
            { id: 'medications', label: 'Medications', icon: Pill },
            { id: 'documents', label: 'Documents', icon: FileText }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center space-x-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors ${
                  activeTab === tab.id
                    ? 'border-cyan-500 text-cyan-600 dark:text-cyan-400 bg-cyan-50/50 dark:bg-cyan-900/20'
                    : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-slate-700/30'
                }`}
              >
                <Icon className="h-4 w-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Content */}
        <div className="p-4 h-[calc(96vh-140px)] overflow-hidden">
          {activeTab === 'chart' && (
            <div className="h-full flex flex-col space-y-3">
              {/* Top Row - Demographics, Allergies, and Active Diagnoses */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
                {/* Demographics */}
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-3 border border-slate-200 dark:border-slate-600/30">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                    <User className="h-4 w-4 text-teal-500" />
                    <span>Demographics</span>
                  </h4>
                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Phone:</span>
                      <span className="text-slate-800 dark:text-slate-200">{mockPatientData.demographics.phone}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-600 dark:text-slate-400">Email:</span>
                      <span className="text-slate-800 dark:text-slate-200">{mockPatientData.demographics.email}</span>
                    </div>
                    <div className="pt-1 border-t border-slate-200 dark:border-slate-600/30">
                      <h5 className="font-medium text-slate-700 dark:text-slate-300 mb-1 text-xs">Emergency Contact</h5>
                      <div className="text-xs space-y-0.5">
                        <div>{mockPatientData.demographics.emergencyContact.name}</div>
                        <div>{mockPatientData.demographics.emergencyContact.relationship}</div>
                        <div>{mockPatientData.demographics.emergencyContact.phone}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Allergies */}
                <div className="bg-red-50 dark:bg-red-900/20 rounded-lg p-3 border border-red-200 dark:border-red-500/30">
                  <h4 className="text-sm font-bold text-red-800 dark:text-red-300 mb-2 flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4 text-red-500" />
                    <span>Allergies</span>
                  </h4>
                  <div className="space-y-1">
                    {mockPatientData.allergies.map(allergy => (
                      <div key={allergy.id} className="p-1.5 bg-red-100 dark:bg-red-800/30 rounded text-xs">
                        <div className="font-medium text-red-800 dark:text-red-300">{allergy.allergen}</div>
                        <div className="text-xs text-red-600 dark:text-red-400">{allergy.reaction} • {allergy.severity}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Active Diagnoses */}
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-3 border border-slate-200 dark:border-slate-600/30">
                  <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-2">Active Diagnoses</h4>
                  <div className="space-y-1">
                    {mockPatientData.diagnoses.map(diagnosis => (
                      <div key={diagnosis.id} className="p-1.5 bg-white dark:bg-slate-800/50 rounded text-xs">
                        <div className="font-medium text-slate-800 dark:text-white">{diagnosis.diagnosis}</div>
                        <div className="text-xs text-slate-600 dark:text-slate-400">Since {diagnosis.date.toLocaleDateString()}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Second Row - Current Medications */}
              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-lg p-3 border border-blue-200 dark:border-blue-500/30">
                <h4 className="text-sm font-bold text-blue-800 dark:text-blue-300 mb-2 flex items-center space-x-2">
                  <Pill className="h-4 w-4 text-blue-500" />
                  <span>Current Medications</span>
                </h4>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-2">
                  {mockPatientData.medications.map(med => (
                    <div key={med.id} className="flex items-center justify-between p-2 bg-blue-100 dark:bg-blue-800/30 rounded border border-blue-200 dark:border-blue-500/30">
                      <div>
                        <div className="text-xs font-semibold text-blue-800 dark:text-blue-300">{med.name}</div>
                        <div className="text-xs text-blue-600 dark:text-blue-400">{med.dosage} {med.frequency} • {med.indication}</div>
                      </div>
                      <span className="px-1.5 py-0.5 rounded text-xs font-medium bg-green-500/20 text-green-600 dark:text-green-400 border border-green-500/30">
                        {med.status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Main Content - Doctor's Notes in Center with Surrounding Information */}
              <div className="flex-1 grid grid-cols-5 gap-3 min-h-0">
                {/* Left Column - Vitals & Labs */}
                <div className="col-span-1 space-y-3 overflow-y-auto">
                  {/* Recent Vitals */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-3 border border-slate-200 dark:border-slate-600/30">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                      <Activity className="h-4 w-4 text-teal-500" />
                      <span>Recent Vitals</span>
                    </h4>
                    <div className="space-y-2">
                      {mockPatientData.vitals.slice(0, 2).map((vital, index) => (
                        <div key={index} className="bg-white dark:bg-slate-800/50 rounded p-2 border border-slate-200 dark:border-slate-600/30">
                          <div className="text-xs font-medium text-slate-600 dark:text-slate-400 mb-1">
                            {vital.date.toLocaleDateString()}
                          </div>
                          <div className="space-y-1">
                            <div className="flex justify-between text-xs">
                              <span className="text-slate-700 dark:text-slate-300">BP:</span>
                              <span className="text-slate-800 dark:text-slate-200 font-medium">{vital.bloodPressure}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-slate-700 dark:text-slate-300">HR:</span>
                              <span className="text-slate-800 dark:text-slate-200 font-medium">{vital.heartRate}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-slate-700 dark:text-slate-300">Weight:</span>
                              <span className="text-slate-800 dark:text-slate-200 font-medium">{vital.weight} lbs</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-slate-700 dark:text-slate-300">BMI:</span>
                              <span className="text-slate-800 dark:text-slate-200 font-medium">{vital.bmi}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Lab Results */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-3 border border-slate-200 dark:border-slate-600/30">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-teal-500" />
                      <span>Recent Labs</span>
                    </h4>
                    <div className="space-y-2">
                      {mockPatientData.labResults.map(lab => (
                        <div key={lab.id} className="bg-white dark:bg-slate-800/50 rounded p-2 border border-slate-200 dark:border-slate-600/30">
                          <div className="flex items-start justify-between mb-1">
                            <div className="text-xs font-semibold text-slate-800 dark:text-white">{lab.testName}</div>
                            {getTrendIcon(lab.trend)}
                          </div>
                          <div className="text-sm font-bold text-slate-900 dark:text-white mb-1">{lab.value}</div>
                          <div className="text-xs text-slate-500 dark:text-slate-500 mb-1">Normal: {lab.normalRange}</div>
                          <div className="flex items-center justify-between">
                            <span className="text-xs text-slate-600 dark:text-slate-400">{lab.date.toLocaleDateString()}</span>
                            <span className={`px-1 py-0.5 rounded text-xs font-medium border ${getStatusColor(lab.status)}`}>
                              {lab.status}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Center Column - Doctor's Notes */}
                <div className="col-span-3 bg-gradient-to-r from-blue-50 to-teal-50 dark:from-slate-800/50 dark:to-slate-700/50 rounded-xl p-4 border-2 border-blue-200 dark:border-teal-500/30">
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-lg font-bold text-slate-800 dark:text-white flex items-center space-x-2">
                      <Edit3 className="h-5 w-5 text-teal-500" />
                      <span>Doctor's Notes</span>
                    </h4>
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-all duration-200"
                    >
                      {isEditing ? 'Save Notes' : 'Edit Notes'}
                    </button>
                  </div>
                  
                  <div className="h-full">
                    {isEditing ? (
                      <textarea
                        value={doctorNotes}
                        onChange={(e) => setDoctorNotes(e.target.value)}
                        className="w-full h-[calc(100%-60px)] px-3 py-2 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-slate-800 dark:text-white text-sm resize-none focus:outline-none focus:ring-2 focus:ring-teal-500/50 focus:border-teal-500/50"
                        placeholder="Enter notes about the patient visit, observations, treatment plan..."
                      />
                    ) : (
                      <div className="w-full h-[calc(100%-60px)] bg-white dark:bg-slate-700/30 rounded-lg p-3 border border-slate-200 dark:border-slate-600/30 overflow-y-auto">
                        {doctorNotes ? (
                          <div className="text-slate-800 dark:text-slate-200 text-sm leading-relaxed whitespace-pre-wrap">{doctorNotes}</div>
                        ) : (
                          <div className="text-slate-500 dark:text-slate-400 italic text-sm">Click "Edit Notes" to add notes about this patient encounter...</div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Right Column - Visit History & Actions */}
                <div className="col-span-1 space-y-3 overflow-y-auto">
                  {/* Visit History */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-3 border border-slate-200 dark:border-slate-600/30">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-2 flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-teal-500" />
                      <span>Recent Visits</span>
                    </h4>
                    <div className="space-y-2">
                      {mockPatientData.visitHistory.map(visit => (
                        <div key={visit.id} className="p-2 bg-white dark:bg-slate-800/50 rounded border border-slate-200 dark:border-slate-600/30">
                          <div className="flex items-start justify-between mb-1">
                            <div className="text-xs font-semibold text-slate-800 dark:text-white">{visit.reason}</div>
                            <div className="text-xs text-slate-500 dark:text-slate-500">{visit.date.toLocaleDateString()}</div>
                          </div>
                          <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">Provider: {visit.provider}</div>
                          <div className="text-xs text-slate-700 dark:text-slate-300">{visit.outcome}</div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="bg-slate-50 dark:bg-slate-700/30 rounded-lg p-3 border border-slate-200 dark:border-slate-600/30">
                    <h4 className="text-sm font-bold text-slate-800 dark:text-white mb-2">Quick Actions</h4>
                    <div className="space-y-2">
                      <button
                        onClick={() => setShowConsultForm(!showConsultForm)}
                        className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1"
                      >
                        <Send className="h-3 w-3" />
                        <span>{showConsultForm ? 'Cancel' : 'Consult'}</span>
                      </button>
                    </div>

                    {showConsultForm && (
                      <div className="mt-3 p-3 bg-slate-100 dark:bg-slate-600/30 rounded-lg border border-slate-200 dark:border-slate-600/30">
                        <h5 className="font-semibold text-slate-800 dark:text-white mb-2 text-xs">Quick Consultation Request</h5>
                        <form onSubmit={handleConsultSubmit} className="space-y-2">
                          <select className="w-full px-2 py-1 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded text-slate-800 dark:text-white text-xs">
                            <option>Endocrinology</option>
                            <option>Cardiology</option>
                            <option>Ophthalmology</option>
                          </select>
                          <select className="w-full px-2 py-1 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded text-slate-800 dark:text-white text-xs">
                            <option>Routine</option>
                            <option>Urgent</option>
                          </select>
                          <textarea
                            rows={2}
                            className="w-full px-2 py-1 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded text-slate-800 dark:text-white text-xs"
                            placeholder="Consultation reason..."
                          />
                          <div className="flex justify-end space-x-1">
                            <button
                              type="button"
                              onClick={() => setShowConsultForm(false)}
                              className="px-2 py-1 text-slate-600 dark:text-slate-400 bg-slate-200 dark:bg-slate-700/50 rounded text-xs"
                            >
                              Cancel
                            </button>
                            <button
                              type="submit"
                              className="px-2 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-xs"
                            >
                              Send
                            </button>
                          </div>
                        </form>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Since Last Visit */}
              <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
                <h4 className="font-medium text-cyan-700 dark:text-cyan-300 mb-3 flex items-center space-x-2">
                  <Calendar className="h-4 w-4" />
                  <span>Since Last Visit ({preVisitSummary.lastVisitDate.toLocaleDateString()})</span>
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* New Diagnoses */}
                  {preVisitSummary.sinceLastVisit.newDiagnoses.length > 0 && (
                    <div>
                      <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">New Diagnoses</h5>
                      <ul className="space-y-1">
                        {preVisitSummary.sinceLastVisit.newDiagnoses.map((diagnosis, index) => (
                          <li key={index} className="text-sm text-slate-700 dark:text-slate-300 bg-red-500/10 px-2 py-1 rounded border border-red-500/20">
                            {diagnosis}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {/* Lab Results */}
                  {preVisitSummary.sinceLastVisit.labResults.length > 0 && (
                    <div>
                      <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">Recent Lab Results</h5>
                      <div className="space-y-2">
                        {preVisitSummary.sinceLastVisit.labResults.map(lab => (
                          <div key={lab.id} className="text-sm bg-white dark:bg-slate-800/50 p-2 rounded border border-slate-200 dark:border-slate-600/30">
                            <div className="flex items-center justify-between">
                              <span className="text-slate-700 dark:text-slate-300">{lab.testName}</span>
                              <div className="flex items-center space-x-1">
                                {getTrendIcon(lab.trend || 'stable')}
                                <span className={`font-medium ${getStatusColor(lab.status).split(' ')[0]}`}>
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
                </div>
              </div>

              {/* Urgent Flags */}
              {appointment.urgentFlags.length > 0 && (
                <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-500/30 rounded-xl p-4">
                  <h4 className="font-medium text-red-800 dark:text-red-300 mb-3 flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Urgent Flags ({appointment.urgentFlags.length})</span>
                  </h4>
                  <div className="space-y-2">
                    {appointment.urgentFlags.map(flag => (
                      <div key={flag.id} className="text-sm text-red-700 dark:text-red-300 bg-red-100 dark:bg-red-800/30 p-2 rounded">
                        {flag.message}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Current Visit */}
              <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
                <h4 className="font-medium text-green-700 dark:text-green-300 mb-3">Today's Visit</h4>
                <p className="text-sm text-slate-700 dark:text-slate-300 mb-4">{preVisitSummary.currentVisitReason}</p>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Current Vitals */}
                  <div>
                    <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">Current Vitals</h5>
                    <div className="space-y-1 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">BP:</span>
                        <span className="text-slate-700 dark:text-slate-300">{preVisitSummary.currentVitals.bloodPressure}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">HR:</span>
                        <span className="text-slate-700 dark:text-slate-300">{preVisitSummary.currentVitals.heartRate} bpm</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">Weight:</span>
                        <span className="text-slate-700 dark:text-slate-300">{preVisitSummary.currentVitals.weight} lbs</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-slate-600 dark:text-slate-400">BMI:</span>
                        <span className="text-slate-700 dark:text-slate-300">{preVisitSummary.currentVitals.bmi}</span>
                      </div>
                    </div>
                  </div>

                  {/* Patient Self-Monitoring */}
                  <div>
                    <h5 className="text-sm font-medium text-slate-900 dark:text-white mb-2">Patient Self-Monitoring</h5>
                    <div className="space-y-2">
                      <div className="bg-white dark:bg-slate-800/50 p-2 rounded border border-slate-200 dark:border-slate-600/30">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">Weight Trend:</span>
                          <div className="flex items-center space-x-1">
                            <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />
                            <span className="text-red-600 dark:text-red-400">↑ 3.5 lbs</span>
                          </div>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-500">Since last visit</div>
                      </div>
                      
                      <div className="bg-white dark:bg-slate-800/50 p-2 rounded border border-slate-200 dark:border-slate-600/30">
                        <div className="flex items-center justify-between text-sm">
                          <span className="text-slate-600 dark:text-slate-400">BP Average:</span>
                          <div className="flex items-center space-x-1">
                            <TrendingUp className="h-3 w-3 text-red-500 rotate-180" />
                            <span className="text-red-600 dark:text-red-400">142/88</span>
                          </div>
                        </div>
                        <div className="text-xs text-slate-500 dark:text-slate-500">Elevated over past 10 days</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'vitals' && (
            <div className="space-y-6">
              <h4 className="font-medium text-slate-900 dark:text-white">Trending Metrics</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {preVisitSummary.trendingMetrics.map(metric => (
                  <div key={metric.id} className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{metric.name}</span>
                      {getTrendIcon(metric.trend)}
                    </div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {metric.currentValue}{metric.unit}
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-500">
                      Previous: {metric.previousValue}{metric.unit}
                    </div>
                    {metric.targetRange && (
                      <div className="text-xs text-slate-600 dark:text-slate-400 mt-1">
                        Target: {metric.targetRange}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'medications' && (
            <div className="space-y-6">
              <h4 className="font-medium text-slate-900 dark:text-white">Current Medications</h4>
              <div className="space-y-3">
                {preVisitSummary.currentMedications.map(med => (
                  <div key={med.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-200 dark:border-slate-600/30">
                    <div>
                      <span className="text-sm font-medium text-slate-900 dark:text-white">{med.name}</span>
                      <span className="text-sm text-slate-600 dark:text-slate-400 ml-2">{med.dosage} {med.frequency}</span>
                      <div className="text-xs text-slate-500 dark:text-slate-500">{med.indication}</div>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-medium ${
                      med.status === 'active' ? 'bg-green-500/20 text-green-600 dark:text-green-400' : 'bg-slate-500/20 text-slate-600 dark:text-slate-400'
                    }`}>
                      {med.status}
                    </span>
                  </div>
                ))}
              </div>

              {/* Recent Changes */}
              {preVisitSummary.sinceLastVisit.medicationChanges.length > 0 && (
                <div>
                  <h5 className="font-medium text-slate-900 dark:text-white mb-3">Recent Changes</h5>
                  <div className="space-y-2">
                    {preVisitSummary.sinceLastVisit.medicationChanges.map(change => (
                      <div key={change.id} className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg border border-blue-200 dark:border-blue-500/30">
                        <div className="text-sm font-medium text-blue-900 dark:text-blue-300">{change.medicationName}</div>
                        <div className="text-xs text-blue-700 dark:text-blue-400">
                          {change.changeType.replace('-', ' ')}: {change.previousValue} → {change.newValue}
                        </div>
                        {change.reason && (
                          <div className="text-xs text-blue-600 dark:text-blue-500 mt-1">Reason: {change.reason}</div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'documents' && (
            <div className="space-y-6">
              <h4 className="font-medium text-slate-900 dark:text-white">Recent Documents</h4>
              <div className="text-center py-12">
                <FileText className="h-12 w-12 text-slate-400 mx-auto mb-4" />
                <p className="text-slate-600 dark:text-slate-400">No recent documents available</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};