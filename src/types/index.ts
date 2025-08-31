export interface Patient {
  id: string;
  name: string;
  mrn: string;
  room?: string; // Optional for outpatient
  admissionDate?: Date; // Optional for outpatient
  appointmentDate?: Date; // For outpatient
  appointmentTime?: string; // For outpatient
  primaryDiagnosis: string;
  attendingPhysician: string;
  status: 'stable' | 'monitoring' | 'critical' | 'scheduled' | 'checked-in' | 'in-room' | 'completed';
  patientType: 'inpatient' | 'outpatient';
  insurance?: string; // More relevant for outpatient
  contactNumber?: string; // For outpatient follow-up
  email?: string;
  dateOfBirth?: Date;
  codeStatus?: 'full-code' | 'dnr' | 'dni' | 'comfort-care';
  dispositionPlan?: string;
  allergies?: string[];
  currentMedications?: string[];
}

export interface Task {
  id: string;
  patientId: string;
  title: string;
  description: string;
  urgency: 'low' | 'medium' | 'high' | 'critical';
  status: 'ordered' | 'in-progress' | 'pending' | 'completed';
  assignedTo: string;
  createdBy: string;
  createdAt: Date;
  dueDate?: Date;
  completedAt?: Date;
  completedBy?: string;
  category: 'lab' | 'imaging' | 'medication' | 'discharge' | 'consult' | 'procedure' | 'follow-up' | 'referral' | 'insurance' | 'other';
  notes: string;
  escalated: boolean;
  taskType: 'inpatient' | 'outpatient';
  followUpRequired?: boolean; // For outpatient
  estimatedDuration?: number; // Minutes, for clinic scheduling
  autoEscalated?: boolean;
  escalationReason?: string;
  suggestedTasks?: string[]; // AI-suggested related tasks
  isRepeatedPattern?: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: 'attending' | 'resident' | 'intern' | 'nurse' | 'pharmacist' | 'case-manager' | 'ma' | 'receptionist' | 'scheduler';
  department: string;
  active: boolean;
  worksSetting: 'hospital' | 'clinic' | 'both';
  onlineStatus?: 'online' | 'busy' | 'away' | 'offline';
  lastSeen?: Date;
}

export interface HandoffSummary {
  patientId: string;
  pendingTasks: Task[];
  criticalTasks: Task[];
  completedTasks: Task[];
  notes: string;
  aiGeneratedSummary?: string;
  sbarFormat?: {
    situation: string;
    background: string;
    assessment: string;
    recommendation: string;
  };
}

export interface CommunicationThread {
  id: string;
  patientId: string;
  participants: string[];
  messages: CommunicationMessage[];
  priority: 'routine' | 'urgent' | 'stat';
  status: 'active' | 'resolved' | 'archived';
  createdAt: Date;
  lastActivity: Date;
  sbarStructured?: boolean;
}

export interface CommunicationMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  senderRole: string;
  content: string;
  timestamp: Date;
  readBy: { userId: string; readAt: Date }[];
  priority: 'routine' | 'urgent' | 'stat';
  sbarComponent?: 'situation' | 'background' | 'assessment' | 'recommendation';
}

export interface RoundingChecklist {
  id: string;
  patientId: string;
  date: Date;
  items: RoundingItem[];
  completedBy?: string;
  completedAt?: Date;
  notes?: string;
}

export interface RoundingItem {
  id: string;
  category: 'vitals' | 'assessment' | 'labs' | 'imaging' | 'medications' | 'disposition' | 'family';
  description: string;
  completed: boolean;
  notes?: string;
  priority: 'high' | 'medium' | 'low';
}

export interface PatientSnapshot {
  patient: Patient;
  activeTasks: Task[];
  criticalAlerts: string[];
  recentActivity: string[];
  nextSteps: string[];
  estimatedDischarge?: Date;
}

// New Patient Portal Types
export interface PatientUser {
  id: string;
  name: string;
  email: string;
  mrn: string;
  dateOfBirth: Date;
  phone: string;
  address: string;
  emergencyContact: {
    name: string;
    phone: string;
    relationship: string;
  };
  insurance: {
    provider: string;
    policyNumber: string;
    groupNumber: string;
  };
  caregivers?: Caregiver[];
}

export interface Caregiver {
  id: string;
  name: string;
  email: string;
  phone: string;
  relationship: string;
  accessLevel: 'view-only' | 'limited' | 'full';
  permissions: {
    viewResults: boolean;
    viewAppointments: boolean;
    receiveNotifications: boolean;
    messageProviders: boolean;
  };
  addedAt: Date;
  status: 'pending' | 'active' | 'suspended';
}

export interface CareTimelineEvent {
  id: string;
  patientId: string;
  type: 'test' | 'diagnosis' | 'procedure' | 'appointment' | 'medication' | 'result';
  title: string;
  description: string;
  date: Date;
  status: 'completed' | 'scheduled' | 'pending' | 'cancelled';
  provider?: string;
  location?: string;
  results?: string;
  nextSteps?: string[];
}

export interface PreVisitQuestionnaire {
  id: string;
  patientId: string;
  appointmentId: string;
  questions: QuestionnaireQuestion[];
  completedAt?: Date;
  responses: QuestionnaireResponse[];
  chiefComplaint?: string;
  symptoms?: string[];
  medications?: string[];
  allergies?: string[];
}

export interface QuestionnaireQuestion {
  id: string;
  type: 'text' | 'multiple-choice' | 'scale' | 'yes-no' | 'date';
  question: string;
  options?: string[];
  required: boolean;
  category: 'symptoms' | 'history' | 'medications' | 'social' | 'review-of-systems';
}

export interface QuestionnaireResponse {
  questionId: string;
  answer: string | string[] | number;
  notes?: string;
}

export interface MedicalExplainer {
  id: string;
  term: string;
  category: 'test' | 'procedure' | 'medication' | 'condition' | 'anatomy';
  simpleDefinition: string;
  detailedExplanation: string;
  preparation?: string[];
  whatToExpected?: string[];
  risks?: string[];
  alternatives?: string[];
  imageUrl?: string;
  videoUrl?: string;
}

export interface WaitTimeInfo {
  appointmentId: string;
  estimatedWaitTime: number; // minutes
  currentPosition: number;
  lastUpdated: Date;
  delayReason?: string;
  providersRunningLate?: string[];
}

export interface VisitPrep {
  appointmentId: string;
  checklist: PrepItem[];
  specialInstructions?: string[];
  parkingInfo?: string;
  officeLocation?: string;
  contactNumber?: string;
}

export interface PrepItem {
  id: string;
  description: string;
  required: boolean;
  completed: boolean;
  category: 'documents' | 'medications' | 'preparation' | 'forms';
}

export interface MedicalRecord {
  id: string;
  patientId: string;
  title: string;
  description: string;
  uploadedAt: Date;
  fileUrl: string;
  fileType: 'image' | 'pdf' | 'document';
  category: 'lab-results' | 'imaging' | 'prescription' | 'insurance' | 'referral' | 'other';
  status: 'pending-review' | 'reviewed' | 'requires-action';
  reviewedBy?: string;
  reviewedAt?: Date;
  clinicNotes?: string;
}

export interface BillingInquiry {
  id: string;
  patientId: string;
  subject: string;
  message: string;
  category: 'billing-question' | 'insurance-claim' | 'payment-plan' | 'dispute' | 'other';
  status: 'open' | 'in-progress' | 'resolved' | 'closed';
  priority: 'low' | 'medium' | 'high';
  createdAt: Date;
  updatedAt: Date;
  responses: BillingResponse[];
}

export interface BillingResponse {
  id: string;
  inquiryId: string;
  message: string;
  isFromPatient: boolean;
  createdAt: Date;
  createdBy: string;
  attachments?: string[];
}

export interface Appointment {
  id: string;
  patientId: string;
  providerId: string;
  providerName: string;
  date: Date;
  time: string;
  duration: number;
  type: 'routine' | 'follow-up' | 'urgent' | 'consultation';
  status: 'scheduled' | 'confirmed' | 'cancelled' | 'completed' | 'no-show';
  reason: string;
  notes?: string;
  location: string;
  waitTimeInfo?: WaitTimeInfo;
  visitPrep?: VisitPrep;
  preVisitQuestionnaire?: PreVisitQuestionnaire;
}

export interface Message {
  id: string;
  patientId: string;
  subject: string;
  content: string;
  isFromPatient: boolean;
  createdAt: Date;
  createdBy: string;
  status: 'unread' | 'read' | 'replied';
  priority: 'low' | 'medium' | 'high';
  category: 'general' | 'appointment' | 'medication' | 'test-results' | 'billing';
  estimatedResponseTime?: number; // hours
}

export interface ClinicSettings {
  mode: 'hospital' | 'clinic';
  clinicName?: string;
  hospitalName?: string;
  workingHours: {
    start: string;
    end: string;
  };
  appointmentSlots: number; // minutes per slot
  escalationRules: {
    overdueThreshold: number; // hours
    criticalLabDelay: number; // hours
    consultResponseTime: number; // hours
    dischargeDelayThreshold: number; // hours
  };
  aiFeatures: {
    taskSuggestions: boolean;
    autoSummaries: boolean;
    predictiveEscalation: boolean;
  };
}

// New AI Features Types

export interface TodaysAppointment {
  id: string;
  patientId: string;
  patientName: string;
  mrn: string;
  appointmentTime: string;
  status: 'scheduled' | 'checked-in' | 'in-room' | 'completed' | 'no-show';
  roomNumber?: string;
  reasonForVisit: string;
  duration: number;
  providerId: string;
  providerName: string;
  urgentFlags: AppointmentFlag[];
  lastVisitDate?: Date;
  preVisitSummary?: PreVisitSummary;
}

export interface AppointmentFlag {
  id: string;
  type: 'urgent-task' | 'pending-document' | 'overdue-lab' | 'medication-change' | 'critical-result';
  message: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  createdAt: Date;
}

export interface PreVisitSummary {
  patientId: string;
  lastVisitDate: Date;
  sinceLastVisit: {
    newDiagnoses: string[];
    labResults: LabResult[];
    imagingResults: ImagingResult[];
    medicationChanges: MedicationChange[];
    externalDocuments: ExternalDocument[];
    completedTasks: Task[];
  };
  currentVisitReason: string;
  currentVitals: VitalSigns;
  currentMedications: Medication[];
  pendingDocuments: MedicalRecord[];
  activeTasks: Task[];
  trendingMetrics: TrendingMetric[];
}

export interface LabResult {
  id: string;
  testName: string;
  value: string;
  normalRange: string;
  date: Date;
  status: 'normal' | 'abnormal' | 'critical';
  trend?: 'improving' | 'worsening' | 'stable';
}

export interface ImagingResult {
  id: string;
  studyType: string;
  findings: string;
  date: Date;
  radiologist: string;
  status: 'normal' | 'abnormal' | 'critical';
}

export interface MedicationChange {
  id: string;
  medicationName: string;
  changeType: 'started' | 'stopped' | 'dose-changed' | 'frequency-changed';
  previousValue?: string;
  newValue?: string;
  date: Date;
  prescriber: string;
  reason?: string;
}

export interface ExternalDocument {
  id: string;
  title: string;
  source: string;
  type: 'specialist-note' | 'discharge-summary' | 'lab-report' | 'imaging-report' | 'therapy-note';
  receivedDate: Date;
  keyFindings: string[];
  recommendations: string[];
  status: 'reviewed' | 'pending-review';
}

export interface VitalSigns {
  bloodPressure?: string;
  heartRate?: number;
  temperature?: number;
  weight?: number;
  height?: number;
  bmi?: number;
  oxygenSaturation?: number;
  recordedAt: Date;
}

export interface Medication {
  id: string;
  name: string;
  dosage: string;
  frequency: string;
  startDate: Date;
  endDate?: Date;
  prescriber: string;
  indication: string;
  status: 'active' | 'discontinued' | 'on-hold';
}

export interface TrendingMetric {
  id: string;
  name: string;
  currentValue: number;
  previousValue: number;
  unit: string;
  trend: 'improving' | 'worsening' | 'stable';
  targetRange?: string;
  lastUpdated: Date;
}

// Document Ingestion Types

export interface DocumentIngestion {
  id: string;
  documentId: string;
  patientId: string;
  originalFileName: string;
  uploadedAt: Date;
  processedAt?: Date;
  status: 'processing' | 'completed' | 'failed' | 'pending-review';
  extractedData: ExtractedDocumentData;
  suggestedUpdates: SuggestedUpdate[];
  confidence: number; // 0-100
  reviewedBy?: string;
  reviewedAt?: Date;
  approved: boolean;
}

export interface ExtractedDocumentData {
  documentType: 'lab-report' | 'imaging-report' | 'specialist-note' | 'discharge-summary' | 'prescription' | 'therapy-note' | 'dental-note' | 'other';
  provider: {
    name?: string;
    specialty?: string;
    facility?: string;
    contact?: string;
  };
  visitDate?: Date;
  diagnoses: string[];
  medications: ExtractedMedication[];
  labValues: ExtractedLabValue[];
  procedures: string[];
  recommendations: string[];
  followUpInstructions: string[];
  keyFindings: string[];
}

export interface ExtractedMedication {
  name: string;
  dosage?: string;
  frequency?: string;
  action: 'started' | 'stopped' | 'changed' | 'continued';
  confidence: number;
}

export interface ExtractedLabValue {
  testName: string;
  value: string;
  unit?: string;
  normalRange?: string;
  status?: 'normal' | 'abnormal' | 'critical';
  confidence: number;
}

export interface SuggestedUpdate {
  id: string;
  category: 'diagnosis' | 'medication' | 'lab-value' | 'procedure' | 'follow-up' | 'provider-info';
  action: 'add' | 'update' | 'flag-duplicate' | 'flag-conflict';
  description: string;
  currentValue?: string;
  suggestedValue: string;
  confidence: number;
  reasoning: string;
  approved: boolean;
}

// AI Scribe Types

export interface AIScribeSession {
  id: string;
  patientId: string;
  appointmentId: string;
  providerId: string;
  startTime: Date;
  endTime?: Date;
  status: 'active' | 'paused' | 'completed' | 'cancelled';
  noteFormat: 'soap' | 'apso' | 'custom';
  transcription: ScribeTranscription[];
  generatedNote: ClinicalNote;
  preVisitContext: PreVisitContext;
}

export interface ScribeTranscription {
  id: string;
  timestamp: Date;
  speaker: 'provider' | 'patient' | 'other';
  content: string;
  confidence: number;
  noteSection?: 'subjective' | 'objective' | 'assessment' | 'plan' | 'other';
  autoTagged: boolean;
}

export interface ClinicalNote {
  id: string;
  patientId: string;
  appointmentId: string;
  providerId: string;
  createdAt: Date;
  lastModified: Date;
  status: 'draft' | 'final' | 'amended';
  format: 'soap' | 'apso' | 'custom';
  sections: NoteSection[];
  autoInsertedData: AutoInsertedData[];
  billingLevel?: string;
  version: number;
  previousVersionId?: string;
}

export interface NoteSection {
  id: string;
  type: 'subjective' | 'objective' | 'assessment' | 'plan' | 'chief-complaint' | 'hpi' | 'ros' | 'physical-exam' | 'custom';
  title: string;
  content: string;
  autoGenerated: boolean;
  lastModified: Date;
  modifiedBy: string;
}

export interface AutoInsertedData {
  id: string;
  type: 'lab-value' | 'medication' | 'vital-sign' | 'prior-note' | 'allergy' | 'problem-list';
  content: string;
  source: string;
  insertedAt: Date;
  highlighted: boolean;
}

export interface PreVisitContext {
  patientId: string;
  reasonForVisit: string;
  lastVisitDate?: Date;
  lastVisitNote?: string;
  currentMedications: Medication[];
  recentLabValues: LabResult[];
  activeProblems: string[];
  allergies: string[];
  unresolvedIssues: string[];
  flaggedFollowUps: string[];
}

export interface ScribeSettings {
  autoTranscription: boolean;
  realTimeProcessing: boolean;
  noteFormat: 'soap' | 'apso' | 'custom';
  autoInsertHistoricalData: boolean;
  highlightAutoInserted: boolean;
  confidenceThreshold: number;
  customTemplates: NoteTemplate[];
}

export interface NoteTemplate {
  id: string;
  name: string;
  specialty: string;
  visitType: string;
  sections: TemplateSection[];
  autoFillRules: AutoFillRule[];
}

export interface TemplateSection {
  id: string;
  type: string;
  title: string;
  defaultContent?: string;
  required: boolean;
  autoFill: boolean;
}

export interface AutoFillRule {
  id: string;
  trigger: string;
  action: 'insert-text' | 'insert-data' | 'highlight-section';
  content: string;
  dataSource?: string;
}