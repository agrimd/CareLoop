import React from 'react';
import { Task, Patient } from '../types';
import { AlertTriangle, Clock, CheckCircle, FileText, X } from 'lucide-react';

interface HandoffSummaryProps {
  patients: Patient[];
  tasks: Task[];
  onClose: () => void;
}

export const HandoffSummary: React.FC<HandoffSummaryProps> = ({ patients, tasks, onClose }) => {
  const getPatientTasks = (patientId: string) => {
    return tasks.filter(task => task.patientId === patientId && task.status !== 'completed');
  };

  const criticalTasks = tasks.filter(task => task.urgency === 'critical' && task.status !== 'completed');
  const overdueTasks = tasks.filter(task => 
    task.dueDate && new Date() > task.dueDate && task.status !== 'completed'
  );

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-3xl font-bold text-white">Evening Handoff Summary</h1>
            <p className="text-slate-400 mt-1">Generated at {new Date().toLocaleString()}</p>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 bg-slate-700/50 text-slate-300 border border-slate-600/50 rounded-xl hover:bg-slate-600/50 transition-all duration-200 flex items-center space-x-2"
          >
            <X className="h-4 w-4" />
            <span>Close</span>
          </button>
        </div>

        {/* Critical Alert Section */}
        {(criticalTasks.length > 0 || overdueTasks.length > 0) && (
          <div className="bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/30 rounded-2xl p-6 mb-6 backdrop-blur-sm">
            <div className="flex items-center space-x-3 mb-4">
              <AlertTriangle className="h-6 w-6 text-red-400 animate-pulse" />
              <h2 className="text-xl font-semibold text-red-300">Immediate Attention Required</h2>
            </div>
            
            {criticalTasks.length > 0 && (
              <div className="mb-4">
                <h3 className="font-medium text-red-200 mb-3">Critical Tasks ({criticalTasks.length})</h3>
                <ul className="space-y-2">
                  {criticalTasks.map(task => {
                    const patient = patients.find(p => p.id === task.patientId);
                    return (
                      <li key={task.id} className="text-sm text-red-100 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                        <strong>{patient?.name}</strong> (Room {patient?.room}): {task.title}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}

            {overdueTasks.length > 0 && (
              <div>
                <h3 className="font-medium text-red-200 mb-3">Overdue Tasks ({overdueTasks.length})</h3>
                <ul className="space-y-2">
                  {overdueTasks.map(task => {
                    const patient = patients.find(p => p.id === task.patientId);
                    return (
                      <li key={task.id} className="text-sm text-red-100 bg-red-500/10 p-3 rounded-lg border border-red-500/20">
                        <strong>{patient?.name}</strong> (Room {patient?.room}): {task.title} - Due {task.dueDate?.toLocaleString()}
                      </li>
                    );
                  })}
                </ul>
              </div>
            )}
          </div>
        )}

        {/* Patient-by-Patient Summary */}
        <div className="space-y-6">
          {patients.map(patient => {
            const patientTasks = getPatientTasks(patient.id);
            if (patientTasks.length === 0) return null;

            return (
              <div key={patient.id} className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm border border-slate-600/30 rounded-2xl p-6">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-white">{patient.name}</h3>
                    <p className="text-sm text-slate-400">
                      Room {patient.room} • {patient.mrn} • {patient.primaryDiagnosis}
                    </p>
                    <p className="text-xs text-slate-500">Attending: {patient.attendingPhysician}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium border ${
                    patient.status === 'critical' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                    patient.status === 'monitoring' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' :
                    'bg-green-500/20 text-green-300 border-green-500/30'
                  }`}>
                    {patient.status}
                  </span>
                </div>

                <div className="space-y-3">
                  {patientTasks.map(task => (
                    <div key={task.id} className="border-l-4 border-cyan-500/50 pl-4 py-3 bg-slate-700/20 rounded-r-lg">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center space-x-2 mb-2">
                            <span className={`px-2 py-1 rounded text-xs font-medium border ${
                              task.urgency === 'critical' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                              task.urgency === 'high' ? 'bg-orange-500/20 text-orange-300 border-orange-500/30' :
                              task.urgency === 'medium' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' :
                              'bg-green-500/20 text-green-300 border-green-500/30'
                            }`}>
                              {task.urgency}
                            </span>
                            <span className="text-sm font-medium text-white">{task.title}</span>
                          </div>
                          <p className="text-sm text-slate-300 mb-2">{task.description}</p>
                          <div className="flex items-center space-x-4 text-xs text-slate-400">
                            <span>Assigned: {task.assignedTo}</span>
                            <span>Status: {task.status.replace('-', ' ')}</span>
                            {task.dueDate && (
                              <span>Due: {task.dueDate.toLocaleString()}</span>
                            )}
                          </div>
                          {task.notes && (
                            <p className="text-xs text-slate-400 mt-2 italic bg-slate-800/30 p-2 rounded">Notes: {task.notes}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Summary Statistics */}
        <div className="mt-8 bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600/30 rounded-2xl p-6">
          <h3 className="text-lg font-semibold text-white mb-4">Handoff Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-cyan-400">{patients.length}</div>
              <div className="text-sm text-slate-400">Active Patients</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">{tasks.filter(t => t.status !== 'completed').length}</div>
              <div className="text-sm text-slate-400">Pending Tasks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{criticalTasks.length}</div>
              <div className="text-sm text-slate-400">Critical Tasks</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-400">{tasks.filter(t => t.status === 'completed').length}</div>
              <div className="text-sm text-slate-400">Completed Today</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};