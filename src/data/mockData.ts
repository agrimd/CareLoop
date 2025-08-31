import { Patient, Task, TeamMember } from '../types';

export const mockHospitalPatients: Patient[] = [
  {
    id: '1',
    name: 'John Smith',
    mrn: 'MRN001234',
    room: '302A',
    admissionDate: new Date('2024-01-15'),
    primaryDiagnosis: 'Pneumonia',
    attendingPhysician: 'Dr. Johnson',
    status: 'stable',
    patientType: 'inpatient'
  },
  {
    id: '2',
    name: 'Maria Garcia',
    mrn: 'MRN005678',
    room: '304B',
    admissionDate: new Date('2024-01-16'),
    primaryDiagnosis: 'CHF Exacerbation',
    attendingPhysician: 'Dr. Wilson',
    status: 'monitoring',
    patientType: 'inpatient'
  },
  {
    id: '3',
    name: 'Robert Chen',
    mrn: 'MRN009012',
    room: '301C',
    admissionDate: new Date('2024-01-14'),
    primaryDiagnosis: 'Post-op complications',
    attendingPhysician: 'Dr. Anderson',
    status: 'critical',
    patientType: 'inpatient'
  }
];

export const mockClinicPatients: Patient[] = [
  {
    id: '4',
    name: 'Sarah Williams',
    mrn: 'MRN012345',
    appointmentDate: new Date('2024-01-17'),
    appointmentTime: '09:00 AM',
    primaryDiagnosis: 'Diabetes Follow-up',
    attendingPhysician: 'Dr. Martinez',
    status: 'scheduled',
    patientType: 'outpatient',
    insurance: 'Blue Cross',
    contactNumber: '(555) 123-4567'
  },
  {
    id: '5',
    name: 'Michael Brown',
    mrn: 'MRN067890',
    appointmentDate: new Date('2024-01-17'),
    appointmentTime: '10:30 AM',
    primaryDiagnosis: 'Hypertension Management',
    attendingPhysician: 'Dr. Martinez',
    status: 'checked-in',
    patientType: 'outpatient',
    insurance: 'Aetna',
    contactNumber: '(555) 987-6543'
  },
  {
    id: '6',
    name: 'Lisa Thompson',
    mrn: 'MRN054321',
    appointmentDate: new Date('2024-01-17'),
    appointmentTime: '02:00 PM',
    primaryDiagnosis: 'Annual Physical',
    attendingPhysician: 'Dr. Martinez',
    status: 'in-room',
    patientType: 'outpatient',
    insurance: 'Medicare',
    contactNumber: '(555) 456-7890'
  }
];

export const mockHospitalTasks: Task[] = [
  {
    id: '1',
    patientId: '1',
    title: 'CBC with differential',
    description: 'Monitor WBC count for infection response',
    urgency: 'medium',
    status: 'ordered',
    assignedTo: 'Dr. Smith',
    createdBy: 'Dr. Johnson',
    createdAt: new Date('2024-01-17T08:00:00'),
    dueDate: new Date('2024-01-17T12:00:00'),
    category: 'lab',
    notes: 'Trending downward, follow up in 4 hours',
    escalated: false,
    taskType: 'inpatient'
  },
  {
    id: '2',
    patientId: '1',
    title: 'Chest X-ray',
    description: 'Follow-up imaging for pneumonia resolution',
    urgency: 'low',
    status: 'completed',
    assignedTo: 'Radiology',
    createdBy: 'Dr. Johnson',
    createdAt: new Date('2024-01-17T07:30:00'),
    completedAt: new Date('2024-01-17T10:15:00'),
    completedBy: 'Tech Martinez',
    category: 'imaging',
    notes: 'Improved aeration, consolidation resolving',
    escalated: false,
    taskType: 'inpatient'
  },
  {
    id: '3',
    patientId: '2',
    title: 'Discharge planning',
    description: 'Coordinate with case management for home care',
    urgency: 'high',
    status: 'pending',
    assignedTo: 'Sarah Johnson',
    createdBy: 'Dr. Wilson',
    createdAt: new Date('2024-01-16T14:00:00'),
    dueDate: new Date('2024-01-17T16:00:00'),
    category: 'discharge',
    notes: 'Patient ready for discharge, awaiting home health setup',
    escalated: true,
    taskType: 'inpatient'
  }
];

export const mockClinicTasks: Task[] = [
  {
    id: '4',
    patientId: '4',
    title: 'A1C Lab Order',
    description: 'Quarterly diabetes monitoring',
    urgency: 'medium',
    status: 'ordered',
    assignedTo: 'MA Jennifer',
    createdBy: 'Dr. Martinez',
    createdAt: new Date('2024-01-17T09:00:00'),
    dueDate: new Date('2024-01-17T09:30:00'),
    category: 'lab',
    notes: 'Patient fasting, draw before appointment',
    escalated: false,
    taskType: 'outpatient',
    followUpRequired: true,
    estimatedDuration: 15
  },
  {
    id: '5',
    patientId: '5',
    title: 'Insurance Authorization',
    description: 'Prior auth for new BP medication',
    urgency: 'high',
    status: 'pending',
    assignedTo: 'Receptionist Amy',
    createdBy: 'Dr. Martinez',
    createdAt: new Date('2024-01-17T10:45:00'),
    dueDate: new Date('2024-01-17T16:00:00'),
    category: 'insurance',
    notes: 'Patient needs medication today, expedite if possible',
    escalated: false,
    taskType: 'outpatient',
    followUpRequired: true,
    estimatedDuration: 30
  },
  {
    id: '6',
    patientId: '6',
    title: 'Mammography Referral',
    description: 'Annual screening mammogram',
    urgency: 'low',
    status: 'completed',
    assignedTo: 'MA Jennifer',
    createdBy: 'Dr. Martinez',
    createdAt: new Date('2024-01-17T14:15:00'),
    completedAt: new Date('2024-01-17T14:30:00'),
    completedBy: 'MA Jennifer',
    category: 'referral',
    notes: 'Scheduled for next week, patient prefers morning',
    escalated: false,
    taskType: 'outpatient',
    followUpRequired: true,
    estimatedDuration: 10
  }
];

export const mockHospitalTeamMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Dr. Johnson',
    role: 'attending',
    department: 'Internal Medicine',
    active: true,
    worksSetting: 'hospital'
  },
  {
    id: '2',
    name: 'Dr. Smith',
    role: 'resident',
    department: 'Internal Medicine',
    active: true,
    worksSetting: 'hospital'
  },
  {
    id: '3',
    name: 'Sarah Johnson',
    role: 'case-manager',
    department: 'Discharge Planning',
    active: true,
    worksSetting: 'hospital'
  },
  {
    id: '4',
    name: 'Nurse Patricia',
    role: 'nurse',
    department: 'Medical Floor',
    active: true,
    worksSetting: 'hospital'
  }
];

export const mockClinicTeamMembers: TeamMember[] = [
  {
    id: '5',
    name: 'Dr. Martinez',
    role: 'attending',
    department: 'Family Medicine',
    active: true,
    worksSetting: 'clinic'
  },
  {
    id: '6',
    name: 'MA Jennifer',
    role: 'ma',
    department: 'Clinical Support',
    active: true,
    worksSetting: 'clinic'
  },
  {
    id: '7',
    name: 'Receptionist Amy',
    role: 'receptionist',
    department: 'Front Office',
    active: true,
    worksSetting: 'clinic'
  },
  {
    id: '8',
    name: 'Scheduler Mike',
    role: 'scheduler',
    department: 'Front Office',
    active: true,
    worksSetting: 'clinic'
  }
];