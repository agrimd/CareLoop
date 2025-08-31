import React from 'react';
import { Patient, Task } from '../types';
import { User, MapPin, Calendar, Activity, Clock, Phone, CreditCard } from 'lucide-react';

interface PatientCardProps {
  patient: Patient;
  tasks: Task[];
  onClick: () => void;
}

const statusColors = {
  stable: 'bg-green-500/20 text-green-700 border-green-500/30 dark:text-green-300',
  monitoring: 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30 dark:text-yellow-300',
  critical: 'bg-red-500/20 text-red-700 border-red-500/30 dark:text-red-300',
  scheduled: 'bg-blue-500/20 text-blue-700 border-blue-500/30 dark:text-blue-300',
  'checked-in': 'bg-purple-500/20 text-purple-700 border-purple-500/30 dark:text-purple-300',
  'in-room': 'bg-orange-500/20 text-orange-700 border-orange-500/30 dark:text-orange-300',
  completed: 'bg-green-500/20 text-green-700 border-green-500/30 dark:text-green-300'
};

export const PatientCard: React.FC<PatientCardProps> = ({ patient, tasks, onClick }) => {
  const activeTasks = tasks.filter(task => task.status !== 'completed');
  const criticalTasks = tasks.filter(task => task.urgency === 'critical' && task.status !== 'completed');
  const overdueTasks = tasks.filter(task => 
    task.dueDate && new Date() > task.dueDate && task.status !== 'completed'
  );

  const isInpatient = patient.patientType === 'inpatient';

  return (
    <div 
      className="bg-white/90 dark:bg-gradient-to-br dark:from-slate-800/50 dark:to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 hover:border-slate-300 dark:hover:border-slate-500/50 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer p-6 group"
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-slate-900 dark:text-white text-lg group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">{patient.name}</h3>
          <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400 mt-2">
            {isInpatient ? (
              <>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>Room {patient.room}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{patient.mrn}</span>
                </div>
              </>
            ) : (
              <>
                <div className="flex items-center space-x-1">
                  <Clock className="h-4 w-4" />
                  <span>{patient.appointmentTime}</span>
                </div>
                <div className="flex items-center space-x-1">
                  <User className="h-4 w-4" />
                  <span>{patient.mrn}</span>
                </div>
              </>
            )}
          </div>
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[patient.status]}`}>
          {patient.status.replace('-', ' ')}
        </span>
      </div>

      <div className="mb-4">
        <p className="text-sm text-slate-800 dark:text-slate-200 font-medium">{patient.primaryDiagnosis}</p>
        <p className="text-xs text-slate-600 dark:text-slate-400">Provider: {patient.attendingPhysician}</p>
      </div>

      {!isInpatient && patient.insurance && (
        <div className="flex items-center space-x-1 text-xs text-slate-600 dark:text-slate-400 mb-3">
          <CreditCard className="h-3 w-3" />
          <span>{patient.insurance}</span>
          {patient.contactNumber && (
            <>
              <span>•</span>
              <Phone className="h-3 w-3" />
              <span>{patient.contactNumber}</span>
            </>
          )}
        </div>
      )}

      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 mb-4">
        <div className="flex items-center space-x-1">
          <Calendar className="h-3 w-3" />
          <span>
            {isInpatient 
              ? `Admitted ${patient.admissionDate?.toLocaleDateString()}` 
              : `Appt ${patient.appointmentDate?.toLocaleDateString()}`
            }
          </span>
        </div>
        <div className="flex items-center space-x-1">
          <Activity className="h-3 w-3" />
          <span>{activeTasks.length} active tasks</span>
        </div>
      </div>

      {(criticalTasks.length > 0 || overdueTasks.length > 0) && (
        <div className="flex space-x-2">
          {criticalTasks.length > 0 && (
            <span className="px-3 py-1 bg-red-500/20 text-red-700 dark:text-red-300 border border-red-500/30 rounded-full text-xs font-medium">
              {criticalTasks.length} critical
            </span>
          )}
          {overdueTasks.length > 0 && (
            <span className="px-3 py-1 bg-orange-500/20 text-orange-700 dark:text-orange-300 border border-orange-500/30 rounded-full text-xs font-medium">
              {overdueTasks.length} overdue
            </span>
          )}
        </div>
      )}
    </div>
  );
};