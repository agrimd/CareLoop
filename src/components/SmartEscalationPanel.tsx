import React, { useState, useEffect } from 'react';
import { AlertTriangle, Clock, TrendingUp, Users, FileText, Phone, Zap } from 'lucide-react';
import { Task, Patient } from '../types';

interface SmartEscalationPanelProps {
  tasks: Task[];
  patients: Patient[];
  onTaskClick: (task: Task) => void;
}

export const SmartEscalationPanel: React.FC<SmartEscalationPanelProps> = ({
  tasks,
  patients,
  onTaskClick
}) => {
  const [escalatedTasks, setEscalatedTasks] = useState<Task[]>([]);

  useEffect(() => {
    // Smart escalation logic
    const now = new Date();
    const escalated = tasks.filter(task => {
      if (task.status === 'completed') return false;

      // Auto-escalate overdue tasks
      if (task.dueDate && now > task.dueDate) {
        return true;
      }

      // Escalate critical labs pending > 2 hours
      if (task.category === 'lab' && task.urgency === 'critical') {
        const hoursSinceCreated = (now.getTime() - task.createdAt.getTime()) / (1000 * 60 * 60);
        if (hoursSinceCreated > 2) return true;
      }

      // Escalate discharge planning delays
      if (task.category === 'discharge' && task.status === 'pending') {
        const hoursSinceCreated = (now.getTime() - task.createdAt.getTime()) / (1000 * 60 * 60);
        if (hoursSinceCreated > 24) return true;
      }

      // Escalate consults without response > 4 hours
      if (task.category === 'consult' && task.status === 'ordered') {
        const hoursSinceCreated = (now.getTime() - task.createdAt.getTime()) / (1000 * 60 * 60);
        if (hoursSinceCreated > 4) return true;
      }

      return false;
    });

    // Mark tasks as auto-escalated
    const updatedEscalated = escalated.map(task => ({
      ...task,
      autoEscalated: true,
      escalationReason: getEscalationReason(task, now)
    }));

    setEscalatedTasks(updatedEscalated);
  }, [tasks]);

  const getEscalationReason = (task: Task, now: Date): string => {
    if (task.dueDate && now > task.dueDate) {
      const hoursOverdue = Math.floor((now.getTime() - task.dueDate.getTime()) / (1000 * 60 * 60));
      return `Overdue by ${hoursOverdue} hours`;
    }

    if (task.category === 'lab' && task.urgency === 'critical') {
      return 'Critical lab pending > 2 hours';
    }

    if (task.category === 'discharge') {
      return 'Discharge planning delayed > 24 hours';
    }

    if (task.category === 'consult') {
      return 'Consult without response > 4 hours';
    }

    return 'Auto-escalated by system';
  };

  const getPatternTasks = () => {
    // Detect repeated task patterns across patients
    const taskPatterns = new Map<string, Task[]>();
    
    tasks.forEach(task => {
      const key = `${task.category}-${task.urgency}`;
      if (!taskPatterns.has(key)) {
        taskPatterns.set(key, []);
      }
      taskPatterns.get(key)!.push(task);
    });

    return Array.from(taskPatterns.entries())
      .filter(([_, tasks]) => tasks.length >= 3)
      .map(([pattern, tasks]) => ({
        pattern,
        count: tasks.length,
        tasks: tasks.slice(0, 3) // Show first 3
      }));
  };

  const patternTasks = getPatternTasks();

  if (escalatedTasks.length === 0 && patternTasks.length === 0) {
    return (
      <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 border border-green-500/30 rounded-2xl p-6">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-green-500/20 rounded-lg">
            <Zap className="h-5 w-5 text-green-400" />
          </div>
          <div>
            <h3 className="font-semibold text-green-300">All Clear!</h3>
            <p className="text-sm text-green-400/80">No escalated tasks detected</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Escalated Tasks */}
      {escalatedTasks.length > 0 && (
        <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-red-500/20 rounded-lg">
              <AlertTriangle className="h-5 w-5 text-red-400 animate-pulse" />
            </div>
            <div>
              <h3 className="font-semibold text-red-300">Smart Escalations</h3>
              <p className="text-sm text-red-400/80">{escalatedTasks.length} tasks require immediate attention</p>
            </div>
          </div>

          <div className="space-y-3">
            {escalatedTasks.map(task => {
              const patient = patients.find(p => p.id === task.patientId);
              return (
                <div
                  key={task.id}
                  onClick={() => onTaskClick(task)}
                  className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl cursor-pointer hover:bg-red-500/10 transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h4 className="font-medium text-white text-sm">{task.title}</h4>
                      <p className="text-xs text-slate-400">{patient?.name} • {patient?.room || patient?.appointmentTime}</p>
                    </div>
                    <span className="px-2 py-1 bg-red-500/20 text-red-300 border border-red-500/30 rounded-full text-xs font-medium">
                      {task.urgency}
                    </span>
                  </div>
                  <div className="flex items-center space-x-2 text-xs">
                    <Clock className="h-3 w-3 text-red-400" />
                    <span className="text-red-300 font-medium">{task.escalationReason}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Pattern Detection */}
      {patternTasks.length > 0 && (
        <div className="bg-gradient-to-br from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-2xl p-6">
          <div className="flex items-center space-x-3 mb-4">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <TrendingUp className="h-5 w-5 text-yellow-400" />
            </div>
            <div>
              <h3 className="font-semibold text-yellow-300">Pattern Detection</h3>
              <p className="text-sm text-yellow-400/80">Repeated tasks across multiple patients</p>
            </div>
          </div>

          <div className="space-y-3">
            {patternTasks.map(({ pattern, count, tasks }) => (
              <div key={pattern} className="p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium text-white text-sm">
                    {pattern.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')} Tasks
                  </h4>
                  <span className="px-2 py-1 bg-yellow-500/20 text-yellow-300 border border-yellow-500/30 rounded-full text-xs font-medium">
                    {count} patients
                  </span>
                </div>
                <div className="text-xs text-slate-400">
                  Similar tasks detected across {count} patients - consider batch processing or protocol review
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};