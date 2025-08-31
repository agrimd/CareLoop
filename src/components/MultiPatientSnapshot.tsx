import React, { useState } from 'react';
import { Users, AlertTriangle, Clock, CheckCircle, ChevronDown, ChevronUp, MapPin, User } from 'lucide-react';
import { Patient, Task, PatientSnapshot } from '../types';

interface MultiPatientSnapshotProps {
  patients: Patient[];
  tasks: Task[];
  onPatientClick: (patient: Patient) => void;
}

export const MultiPatientSnapshot: React.FC<MultiPatientSnapshotProps> = ({
  patients,
  tasks,
  onPatientClick
}) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [hoveredPatient, setHoveredPatient] = useState<string | null>(null);

  const generatePatientSnapshot = (patient: Patient): PatientSnapshot => {
    const patientTasks = tasks.filter(t => t.patientId === patient.id);
    const activeTasks = patientTasks.filter(t => t.status !== 'completed');
    const criticalTasks = activeTasks.filter(t => t.urgency === 'critical' || t.urgency === 'high');
    const overdueTasks = activeTasks.filter(t => t.dueDate && new Date() > t.dueDate);
    
    const criticalAlerts = [];
    if (criticalTasks.length > 0) criticalAlerts.push(`${criticalTasks.length} critical tasks`);
    if (overdueTasks.length > 0) criticalAlerts.push(`${overdueTasks.length} overdue`);
    if (patient.status === 'critical') criticalAlerts.push('Critical condition');

    const recentActivity = patientTasks
      .filter(t => t.completedAt && new Date().getTime() - t.completedAt.getTime() < 24 * 60 * 60 * 1000)
      .map(t => `Completed: ${t.title}`)
      .slice(0, 3);

    const nextSteps = activeTasks
      .sort((a, b) => (a.dueDate?.getTime() || 0) - (b.dueDate?.getTime() || 0))
      .slice(0, 3)
      .map(t => t.title);

    return {
      patient,
      activeTasks,
      criticalAlerts,
      recentActivity,
      nextSteps,
      estimatedDischarge: patient.dispositionPlan ? new Date(Date.now() + 2 * 24 * 60 * 60 * 1000) : undefined
    };
  };

  const snapshots = patients.map(generatePatientSnapshot);
  const criticalPatients = snapshots.filter(s => s.criticalAlerts.length > 0);

  return (
    <div className="bg-white/90 dark:bg-gradient-to-br dark:from-slate-800/50 dark:to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30">
      <div 
        className="flex items-center justify-between p-4 cursor-pointer hover:bg-slate-100 dark:hover:bg-slate-700/30 transition-all duration-200"
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gradient-to-br from-blue-500/20 to-cyan-600/20 rounded-lg">
            <Users className="h-5 w-5 text-blue-500 dark:text-blue-400" />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white">Patient Snapshot</h3>
            <p className="text-sm text-slate-700 dark:text-slate-200">
              {patients.length} patients • {criticalPatients.length} need attention
            </p>
          </div>
        </div>
        
        <div className="flex items-center space-x-3">
          {criticalPatients.length > 0 && (
            <div className="flex items-center space-x-1 text-red-500 dark:text-red-400">
              <AlertTriangle className="h-4 w-4" />
              <span className="text-sm font-medium">{criticalPatients.length}</span>
            </div>
          )}
          {isExpanded ? (
            <ChevronUp className="h-5 w-5 text-slate-600 dark:text-slate-300" />
          ) : (
            <ChevronDown className="h-5 w-5 text-slate-600 dark:text-slate-300" />
          )}
        </div>
      </div>

      {isExpanded && (
        <div className="border-t border-slate-200 dark:border-slate-600/30 p-4 space-y-3 max-h-96 overflow-y-auto">
          {snapshots.map(snapshot => (
            <div
              key={snapshot.patient.id}
              className="p-3 bg-slate-100 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-600/30 hover:bg-slate-200 dark:hover:bg-slate-700/50 transition-all duration-200 cursor-pointer"
              onClick={() => onPatientClick(snapshot.patient)}
              onMouseEnter={() => setHoveredPatient(snapshot.patient.id)}
              onMouseLeave={() => setHoveredPatient(null)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center space-x-3">
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white text-sm">{snapshot.patient.name}</h4>
                    <div className="flex items-center space-x-2 text-xs text-slate-600 dark:text-slate-200">
                      <MapPin className="h-3 w-3" />
                      <span>Room {snapshot.patient.room}</span>
                      <span>•</span>
                      <span>{snapshot.patient.primaryDiagnosis}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                    snapshot.patient.status === 'critical' ? 'bg-red-500/20 text-red-700 dark:text-red-300 border-red-500/30' :
                    snapshot.patient.status === 'monitoring' ? 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30' :
                    'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30'
                  }`}>
                    {snapshot.patient.status}
                  </span>
                  
                  {snapshot.activeTasks.length > 0 && (
                    <span className="px-2 py-1 bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-500/30 rounded-full text-xs font-medium">
                      {snapshot.activeTasks.length} tasks
                    </span>
                  )}
                </div>
              </div>

              {/* Critical Alerts */}
              {snapshot.criticalAlerts.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-2">
                  {snapshot.criticalAlerts.map((alert, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-red-500/20 text-red-700 dark:text-red-300 border border-red-500/30 rounded text-xs font-medium"
                    >
                      {alert}
                    </span>
                  ))}
                </div>
              )}

              {/* Key Info */}
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div>
                  <span className="text-slate-600 dark:text-slate-200">Code Status:</span>
                  <span className="text-slate-900 dark:text-white ml-1 font-medium">{snapshot.patient.codeStatus || 'Full'}</span>
                </div>
                <div>
                  <span className="text-slate-600 dark:text-slate-200">Disposition:</span>
                  <span className="text-slate-900 dark:text-white ml-1 font-medium">{snapshot.patient.dispositionPlan || 'TBD'}</span>
                </div>
              </div>

              {/* Expanded Details on Hover */}
              {hoveredPatient === snapshot.patient.id && (
                <div className="mt-3 pt-3 border-t border-slate-200 dark:border-slate-600/30 space-y-2">
                  {snapshot.nextSteps.length > 0 && (
                    <div>
                      <h5 className="text-xs font-medium text-slate-800 dark:text-slate-100 mb-1">Next Steps:</h5>
                      <ul className="text-xs text-slate-700 dark:text-slate-200 space-y-1">
                        {snapshot.nextSteps.map((step, index) => (
                          <li key={index} className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                  
                  {snapshot.recentActivity.length > 0 && (
                    <div>
                      <h5 className="text-xs font-medium text-slate-800 dark:text-slate-100 mb-1">Recent Activity:</h5>
                      <ul className="text-xs text-slate-700 dark:text-slate-200 space-y-1">
                        {snapshot.recentActivity.map((activity, index) => (
                          <li key={index} className="flex items-center space-x-1">
                            <CheckCircle className="h-3 w-3 text-green-500 dark:text-green-400" />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};