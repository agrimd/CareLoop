import React from 'react';
import { Task, Patient } from '../types';
import { Clock, AlertTriangle, User, Calendar, Phone, Timer } from 'lucide-react';

interface TaskCardProps {
  task: Task;
  patient: Patient;
  onClick: () => void;
}

const urgencyColors = {
  low: 'border-l-green-400 bg-gradient-to-br from-green-500/10 to-emerald-500/5 dark:from-green-500/10 dark:to-emerald-500/5',
  medium: 'border-l-yellow-400 bg-gradient-to-br from-yellow-500/10 to-orange-500/5 dark:from-yellow-500/10 dark:to-orange-500/5',
  high: 'border-l-orange-400 bg-gradient-to-br from-orange-500/10 to-red-500/5 dark:from-orange-500/10 dark:to-red-500/5',
  critical: 'border-l-red-400 bg-gradient-to-br from-red-500/10 to-pink-500/5 dark:from-red-500/10 dark:to-pink-500/5'
};

const statusColors = {
  ordered: 'bg-blue-500/20 text-blue-700 border-blue-500/30 dark:text-blue-300',
  'in-progress': 'bg-yellow-500/20 text-yellow-700 border-yellow-500/30 dark:text-yellow-300',
  pending: 'bg-orange-500/20 text-orange-700 border-orange-500/30 dark:text-orange-300',
  completed: 'bg-green-500/20 text-green-700 border-green-500/30 dark:text-green-300'
};

const categoryIcons = {
  lab: '🔬',
  imaging: '📷',
  medication: '💊',
  discharge: '🏠',
  consult: '👥',
  procedure: '⚕️',
  'follow-up': '📞',
  referral: '📋',
  insurance: '💳',
  other: '📋'
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, patient, onClick }) => {
  const isOverdue = task.dueDate && new Date() > task.dueDate && task.status !== 'completed';
  const isInpatient = patient.patientType === 'inpatient';
  
  return (
    <div 
      className={`bg-white/90 dark:bg-gradient-to-br dark:from-slate-800/50 dark:to-slate-700/30 backdrop-blur-sm rounded-2xl border-l-4 ${urgencyColors[task.urgency]} border border-slate-200 dark:border-slate-600/30 hover:border-slate-300 dark:hover:border-slate-500/50 shadow-lg hover:shadow-xl transition-all duration-300 cursor-pointer p-6 mb-3 group`}
      onClick={onClick}
    >
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center space-x-3">
          <span className="text-xl">{categoryIcons[task.category]}</span>
          <h3 className="font-semibold text-slate-900 dark:text-white text-sm group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">{task.title}</h3>
          {task.escalated && (
            <AlertTriangle className="h-4 w-4 text-red-500 dark:text-red-400 animate-pulse" />
          )}
          {task.followUpRequired && (
            <Phone className="h-4 w-4 text-blue-500 dark:text-blue-400" />
          )}
        </div>
        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${statusColors[task.status]}`}>
          {task.status.replace('-', ' ')}
        </span>
      </div>
      
      <div className="text-xs text-slate-600 dark:text-slate-200 mb-3">
        <span className="font-medium text-slate-900 dark:text-white">{patient.name}</span>
        {isInpatient ? (
          <span> • Room {patient.room} • MRN: {patient.mrn}</span>
        ) : (
          <span> • {patient.appointmentTime} • MRN: {patient.mrn}</span>
        )}
      </div>
      
      <p className="text-sm text-slate-700 dark:text-slate-100 mb-4 line-clamp-2">{task.description}</p>
      
      <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-200">
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-1">
            <User className="h-3 w-3" />
            <span>{task.assignedTo}</span>
          </div>
          {task.dueDate && (
            <div className={`flex items-center space-x-1 ${isOverdue ? 'text-red-500 dark:text-red-400 font-medium' : ''}`}>
              <Calendar className="h-3 w-3" />
              <span>{task.dueDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            </div>
          )}
          {task.estimatedDuration && (
            <div className="flex items-center space-x-1">
              <Timer className="h-3 w-3" />
              <span>{task.estimatedDuration}min</span>
            </div>
          )}
        </div>
        {isOverdue && (
          <div className="flex items-center space-x-1 text-red-500 dark:text-red-400 animate-pulse">
            <Clock className="h-3 w-3" />
            <span className="font-medium">OVERDUE</span>
          </div>
        )}
      </div>
      
      {task.notes && (
        <div className="mt-3 p-3 bg-slate-100 dark:bg-slate-700/30 backdrop-blur-sm rounded-lg text-xs text-slate-700 dark:text-slate-100 border border-slate-200 dark:border-slate-600/30">
          <strong className="text-slate-900 dark:text-white">Notes:</strong> {task.notes}
        </div>
      )}
    </div>
  );
};