import React, { useState } from 'react';
import { User, Calendar, FileText, Pill, AlertTriangle, TrendingUp, Activity, Edit3, X, Download, Mic, MicOff, CheckCircle, Info, HeartPulse, Stethoscope } from 'lucide-react';
import { Patient, PreVisitSummary } from '../types';

interface PatientChartProps {
  patient: Patient;
  onClose: () => void;
  preVisitSummary?: PreVisitSummary;
}

export const PatientChart: React.FC<PatientChartProps> = ({ patient, onClose, preVisitSummary }) => {
  // --- State ---
  const [isEditing, setIsEditing] = useState(false);
  const initialSOAP = `SUBJECTIVE:\n\nOBJECTIVE:\n\nASSESSMENT:\n\nPLAN:\n`;
  const [doctorNotes, setDoctorNotes] = useState(initialSOAP);
  const [showDocumentsModal, setShowDocumentsModal] = useState(false);
  const [isDictating, setIsDictating] = useState(false);

  // --- Mock Data (replace with real data/props in production) ---
  const mockPatientData = {
    demographics: {
      name: patient.name,
      dateOfBirth: patient.dateOfBirth,
      sex: (patient as any).sex || 'Male',
      mrn: patient.mrn,
      phone: '(555) 123-4567',
      email: 'agrim.dogra@email.com',
      address: '123 Main St, City, State 12345',
      emergencyContact: {
        name: 'Jane Dogra',
        relationship: 'Spouse',
        phone: '(555) 987-6543'
      },
      insurance: {
        provider: 'Blue Cross Blue Shield',
        policyNumber: 'BC123456789',
        groupNumber: 'GRP001'
      }
    },
    allergies: [
      { id: '1', allergen: 'Penicillin', reaction: 'Rash', severity: 'Moderate' },
      { id: '2', allergen: 'Shellfish', reaction: 'Hives, swelling', severity: 'Severe' }
    ],
    diagnoses: [
      { id: '1', diagnosis: 'Type 2 Diabetes Mellitus', date: new Date('2020-01-15'), status: 'Active', source: 'Clinical visit' },
      { id: '2', diagnosis: 'Hypertension', date: new Date('2021-06-01'), status: 'Active', source: 'Clinical visit' },
      { id: '3', diagnosis: 'Diabetic retinopathy - mild', date: new Date('2024-01-12'), status: 'Active', source: 'Ophthalmology consult' }
    ],
    medications: [
      { id: '1', name: 'Metformin', dosage: '1000mg', frequency: 'BID', startDate: new Date('2020-01-15'), prescriber: 'Dr. Martinez', indication: 'Type 2 Diabetes', status: 'active' },
      { id: '2', name: 'Lisinopril', dosage: '10mg', frequency: 'Daily', startDate: new Date('2021-06-01'), prescriber: 'Dr. Martinez', indication: 'Hypertension', status: 'active' }
    ],
    vitals: [
      { date: new Date('2024-01-17'), bloodPressure: '142/88', heartRate: 78, weight: 185, bmi: 28.5, temperature: 98.6 },
      { date: new Date('2024-01-15'), bloodPressure: '138/85', heartRate: 82, weight: 183, bmi: 28.2, temperature: 98.4 }
    ],
    labResults: [
      { id: '1', testName: 'HbA1c', value: '8.2%', normalRange: '<7.0%', date: new Date('2024-01-15'), status: 'abnormal', trend: 'worsening' },
      { id: '2', testName: 'Fasting Glucose', value: '165 mg/dL', normalRange: '70-100 mg/dL', date: new Date('2024-01-15'), status: 'abnormal', trend: 'stable' },
      { id: '3', testName: 'Total Cholesterol', value: '195 mg/dL', normalRange: '<200 mg/dL', date: new Date('2024-01-15'), status: 'normal', trend: 'improving' }
    ],
    visitHistory: [
      { id: '1', date: new Date('2024-01-17'), provider: 'Dr. Martinez', reason: 'Diabetes follow-up', outcome: 'Medication adjustment, continue monitoring' },
      { id: '2', date: new Date('2023-10-15'), provider: 'Dr. Martinez', reason: 'Routine check-up', outcome: 'Stable condition, continue current treatment' }
    ],
    ongoingConcerns: [
      'Suboptimal glycemic control despite medication compliance',
      'Weight management challenges',
      'Mild diabetic retinopathy progression monitoring'
    ],
    preventionRecommendations: [
      { id: '1', recommendation: 'Annual eye exam', dueDate: new Date('2024-12-01'), status: 'due' },
      { id: '2', recommendation: 'Lipid panel', dueDate: new Date('2024-06-15'), status: 'upcoming' },
      { id: '3', recommendation: 'Diabetic foot exam', dueDate: new Date('2024-03-01'), status: 'overdue' }
    ]
  };

  const mockDocuments = [
    { id: '1', name: 'Discharge Summary.pdf', date: '2024-01-10', url: '#' },
    { id: '2', name: 'Lab Report - Jan.pdf', date: '2024-01-15', url: '#' },
    { id: '3', name: 'Imaging Results.pdf', date: '2024-01-12', url: '#' },
  ];

  // --- Helpers ---
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal': return 'text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/30';
      case 'abnormal': return 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/30';
      case 'critical': return 'text-red-600 dark:text-red-400 bg-red-500/20 border-red-500/40';
      case 'due': return 'text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'overdue': return 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/30';
      case 'upcoming': return 'text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/30';
      default: return 'text-slate-600 dark:text-slate-400 bg-slate-500/10 border-slate-500/30';
    }
  };
  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="h-4 w-4 text-green-600 dark:text-green-400 rotate-0" />;
      case 'worsening': return <TrendingUp className="h-4 w-4 text-red-600 dark:text-red-400 rotate-180" />;
      case 'stable': return <Activity className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      default: return <Activity className="h-4 w-4 text-slate-500 dark:text-slate-400" />;
    }
  };

  // --- Layout ---
  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-2 z-50 overflow-y-auto" onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <div className="relative bg-white dark:bg-slate-800 rounded-2xl shadow-2xl w-[98vw] max-h-[96vh] overflow-y-auto border border-slate-200 dark:border-slate-600/50">
        {/* Sticky Header */}
        <div className="sticky top-0 z-20 bg-gradient-to-r from-slate-50 to-slate-100 dark:from-slate-800 dark:to-slate-700 border-b border-slate-200 dark:border-slate-600/30 rounded-t-2xl flex items-center justify-between px-6 py-3 shadow-sm">
          <div>
            <h2 className="text-xl font-bold text-slate-800 dark:text-white">{mockPatientData.demographics.name}</h2>
            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-600 dark:text-slate-400 mt-1">
              <span className="font-medium">MRN: {mockPatientData.demographics.mrn}</span>
              <span>DOB: {mockPatientData.demographics.dateOfBirth ? new Date(mockPatientData.demographics.dateOfBirth).toLocaleDateString() : ''}</span>
              <span>Sex: {mockPatientData.demographics.sex}</span>
              <span>Age: {mockPatientData.demographics.dateOfBirth ? new Date().getFullYear() - new Date(mockPatientData.demographics.dateOfBirth).getFullYear() : ''}</span>
            </div>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-700 dark:hover:text-white bg-white/80 dark:bg-slate-800/80 rounded-full p-2 shadow border border-slate-200 dark:border-slate-600/50">
            <X className="h-6 w-6" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-6">
          {/* Doctor's Notes (SOAP) */}
          <div className="w-full bg-gradient-to-r from-blue-50 to-teal-50 dark:from-slate-800/50 dark:to-slate-700/50 rounded-xl p-6 border-2 border-blue-200 dark:border-teal-500/30 shadow-lg flex flex-col gap-3 max-h-72 overflow-hidden">
            <div className="flex items-center justify-between">
              <h4 className="text-2xl font-bold text-slate-800 dark:text-white flex items-center gap-2">
                <Edit3 className="h-7 w-7 text-teal-500" /> Doctor's Notes
              </h4>
              <div className="flex gap-2">
                <button onClick={() => setIsEditing(!isEditing)} className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-lg text-lg font-medium transition-all duration-200">
                  {isEditing ? 'Save' : 'Edit'}
                </button>
                <button onClick={() => setIsDictating(!isDictating)} className={`px-3 py-2 rounded-lg border ${isDictating ? 'bg-red-100 text-red-600 border-red-300' : 'bg-white text-slate-700 border-slate-300 dark:bg-slate-700 dark:text-white dark:border-slate-500'} transition-all`}>
                  {isDictating ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
                </button>
              </div>
            </div>
            <div className="flex-1 flex flex-col min-h-0 overflow-y-auto">
              {isEditing ? (
                <textarea
                  value={doctorNotes}
                  onChange={e => setDoctorNotes(e.target.value)}
                  className="flex-1 w-full h-full min-h-0 bg-white dark:bg-slate-700/50 border-none rounded-lg text-slate-800 dark:text-white text-xs font-mono resize-none focus:outline-none focus:ring-0 focus:border-none overflow-y-auto p-1"
                  style={{ boxSizing: 'border-box', lineHeight: 1 }}
                  placeholder="Enter notes..."
                  rows={6}
                />
              ) : (
                <div className="flex-1 w-full h-full min-h-0 text-slate-700 dark:text-slate-300 text-xs whitespace-pre-line overflow-y-auto p-1"
                  style={{ lineHeight: 1 }}>
                  {doctorNotes ? doctorNotes : <span className="text-slate-400 italic">No notes recorded yet...</span>}
                </div>
              )}
            </div>
          </div>

          {/* Clinical Summary Row */}
          {(preVisitSummary || mockPatientData.ongoingConcerns.length > 0 || mockPatientData.preventionRecommendations.length > 0) && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Since Last Visit */}
              {preVisitSummary && (
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30 shadow flex flex-col gap-2">
                  <div className="flex items-center gap-2 mb-1 text-cyan-700 dark:text-cyan-300 font-semibold">
                    <Calendar className="h-5 w-5" /> Since Last Visit
                  </div>
                  {/* New Diagnoses */}
                  {preVisitSummary.sinceLastVisit?.newDiagnoses?.length > 0 && (
                    <div>
                      <div className="font-bold text-xs mb-1">New Diagnoses</div>
                      <ul className="list-disc list-inside text-xs space-y-1">
                        {preVisitSummary.sinceLastVisit.newDiagnoses.map((d, i) => <li key={i}>{d}</li>)}
                      </ul>
                    </div>
                  )}
                  {/* Lab Results */}
                  {preVisitSummary.sinceLastVisit?.labResults?.length > 0 && (
                    <div>
                      <div className="font-bold text-xs mb-1">Recent Labs</div>
                      <ul className="text-xs space-y-1">
                        {preVisitSummary.sinceLastVisit.labResults.map(lab => (
                          <li key={lab.id} className="flex items-center gap-2">
                            <span>{lab.testName}:</span>
                            <span className={`font-semibold ${getStatusColor(lab.status)}`}>{lab.value}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {/* Medication Changes */}
                  {preVisitSummary.sinceLastVisit?.medicationChanges?.length > 0 && (
                    <div>
                      <div className="font-bold text-xs mb-1">Medication Changes</div>
                      <ul className="text-xs space-y-1">
                        {preVisitSummary.sinceLastVisit.medicationChanges.map(med => (
                          <li key={med.id}>
                            <span className="font-semibold">{med.medicationName}</span> {med.changeType.replace('-', ' ')}: {med.previousValue} → {med.newValue}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  {/* External Documents */}
                  {preVisitSummary.sinceLastVisit?.externalDocuments?.length > 0 && (
                    <div>
                      <div className="font-bold text-xs mb-1">External Documents</div>
                      <ul className="text-xs space-y-1">
                        {preVisitSummary.sinceLastVisit.externalDocuments.map(doc => (
                          <li key={doc.id}>
                            <span className="font-semibold">{doc.title}</span> ({doc.source})
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
              {/* Ongoing Concerns */}
              {mockPatientData.ongoingConcerns.length > 0 && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 rounded-xl p-4 border border-yellow-200 dark:border-yellow-500/30 shadow flex flex-col gap-2">
                  <div className="flex items-center gap-2 mb-1 text-yellow-700 dark:text-yellow-300 font-semibold">
                    <Info className="h-5 w-5" /> Ongoing Concerns
                  </div>
                  <ul className="list-disc list-inside text-xs space-y-1">
                    {mockPatientData.ongoingConcerns.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
              )}
              {/* Prevention/Recommendations */}
              {mockPatientData.preventionRecommendations.length > 0 && (
                <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-500/30 shadow flex flex-col gap-2">
                  <div className="flex items-center gap-2 mb-1 text-green-700 dark:text-green-300 font-semibold">
                    <CheckCircle className="h-5 w-5" /> Prevention & Recommendations
                  </div>
                  <ul className="list-disc list-inside text-xs space-y-1">
                    {mockPatientData.preventionRecommendations.map(rec => (
                      <li key={rec.id} className={getStatusColor(rec.status)}>
                        {rec.recommendation} <span className="ml-1">({rec.dueDate.toLocaleDateString()})</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* Info Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* Demographics */}
            <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30 shadow flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1 text-teal-700 dark:text-teal-300 font-semibold">
                <User className="h-5 w-5" /> Demographics
              </div>
              <div className="text-xs">
                <div><span className="font-medium">Phone:</span> {mockPatientData.demographics.phone}</div>
                <div><span className="font-medium">Email:</span> {mockPatientData.demographics.email}</div>
                <div><span className="font-medium">Address:</span> {mockPatientData.demographics.address}</div>
                <div className="mt-2 border-t border-slate-200 dark:border-slate-600/30 pt-2">
                  <div className="font-medium">Emergency Contact</div>
                  <div className="text-xs">{mockPatientData.demographics.emergencyContact.name} ({mockPatientData.demographics.emergencyContact.relationship})<br />{mockPatientData.demographics.emergencyContact.phone}</div>
                </div>
              </div>
            </div>
            {/* Allergies */}
            <div className="bg-red-50 dark:bg-red-900/20 rounded-xl p-4 border border-red-200 dark:border-red-500/30 shadow flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1 text-red-700 dark:text-red-300 font-semibold">
                <AlertTriangle className="h-5 w-5" /> Allergies
              </div>
              <ul className="text-xs space-y-1">
                {mockPatientData.allergies.map(allergy => (
                  <li key={allergy.id} className="bg-red-100 dark:bg-red-800/30 rounded px-2 py-1">
                    <span className="font-medium">{allergy.allergen}</span>: {allergy.reaction} <span className="ml-1">({allergy.severity})</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Diagnoses */}
            <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30 shadow flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1 text-slate-700 dark:text-slate-300 font-semibold">
                <Stethoscope className="h-5 w-5" /> Diagnoses
              </div>
              <ul className="text-xs space-y-1">
                {mockPatientData.diagnoses.filter(d => d.status === 'Active').map(diagnosis => (
                  <li key={diagnosis.id} className="bg-slate-100 dark:bg-slate-800/30 rounded px-2 py-1">
                    <span className="font-medium">{diagnosis.diagnosis}</span> <span className="ml-1">({diagnosis.date.toLocaleDateString()})</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Vitals */}
            <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-4 border border-blue-200 dark:border-blue-500/30 shadow flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1 text-blue-700 dark:text-blue-300 font-semibold">
                <HeartPulse className="h-5 w-5" /> Vitals
              </div>
              <ul className="text-xs space-y-1">
                {mockPatientData.vitals.map((vital, i) => (
                  <li key={i} className="bg-white dark:bg-slate-800/50 rounded px-2 py-1 border border-slate-200 dark:border-slate-600/30">
                    <span className="font-medium">{vital.date.toLocaleDateString()}</span>: BP {vital.bloodPressure}, HR {vital.heartRate}, Wt {vital.weight} lbs, BMI {vital.bmi}
                  </li>
                ))}
              </ul>
            </div>
            {/* Labs */}
            <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30 shadow flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1 text-teal-700 dark:text-teal-300 font-semibold">
                <FileText className="h-5 w-5" /> Labs
              </div>
              <ul className="text-xs space-y-1">
                {mockPatientData.labResults.map(lab => (
                  <li key={lab.id} className="bg-white dark:bg-slate-800/50 rounded px-2 py-1 border border-slate-200 dark:border-slate-600/30 flex items-center gap-2">
                    <span className="font-medium">{lab.testName}</span>: {lab.value} {getTrendIcon(lab.trend)}
                    <span className={`ml-2 px-1 rounded text-[10px] font-medium border ${getStatusColor(lab.status)}`}>{lab.status}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Medications */}
            <div className="bg-green-50 dark:bg-green-900/20 rounded-xl p-4 border border-green-200 dark:border-green-500/30 shadow flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1 text-green-700 dark:text-green-300 font-semibold">
                <Pill className="h-5 w-5" /> Medications
              </div>
              <ul className="text-xs space-y-1">
                {mockPatientData.medications.map(med => (
                  <li key={med.id} className="bg-green-100 dark:bg-green-800/30 rounded px-2 py-1 flex items-center gap-2 border border-green-200 dark:border-green-500/30">
                    <span className="font-medium">{med.name}</span> {med.dosage} {med.frequency} <span className="ml-1 px-1 rounded text-[10px] font-medium bg-green-500/20 text-green-600 dark:text-green-400 border border-green-500/30">{med.status}</span>
                  </li>
                ))}
              </ul>
            </div>
            {/* Visits */}
            <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30 shadow flex flex-col gap-2">
              <div className="flex items-center gap-2 mb-1 text-cyan-700 dark:text-cyan-300 font-semibold">
                <Calendar className="h-5 w-5" /> Visits
              </div>
              <ul className="text-xs space-y-1">
                {mockPatientData.visitHistory.map(visit => (
                  <li key={visit.id} className="bg-white dark:bg-slate-800/50 rounded px-2 py-1 border border-slate-200 dark:border-slate-600/30">
                    <span className="font-medium">{visit.date.toLocaleDateString()}</span>: {visit.reason} ({visit.provider})
                  </li>
                ))}
              </ul>
            </div>
            {/* Documents */}
            <div className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-400 hover:to-cyan-500 text-white rounded-xl p-4 shadow flex flex-col gap-2 items-center justify-center cursor-pointer border border-blue-200 dark:border-blue-500/30" onClick={() => setShowDocumentsModal(true)}>
              <FileText className="h-8 w-8 mb-2" />
              <span className="font-semibold text-lg">Documents</span>
              <span className="text-xs">View & Download</span>
            </div>
          </div>
        </div>

        {/* Documents Modal */}
        {showDocumentsModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-600/50">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                  <FileText className="h-5 w-5 text-blue-500" /> All Documents
                </h3>
                <button onClick={() => setShowDocumentsModal(false)} className="text-slate-400 hover:text-slate-700 dark:hover:text-white">
                  <X className="h-6 w-6" />
                </button>
              </div>
              <div className="space-y-2">
                {mockDocuments.map(doc => (
                  <div key={doc.id} className="flex items-center justify-between p-2 bg-slate-100 dark:bg-slate-700/30 rounded border border-slate-200 dark:border-slate-600/30">
                    <div>
                      <div className="font-medium text-slate-800 dark:text-white text-sm">{doc.name}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">{doc.date}</div>
                    </div>
                    <a href={doc.url} className="text-blue-500 hover:underline flex items-center gap-1 text-xs" download>
                      <Download className="h-4 w-4" /> Download
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};