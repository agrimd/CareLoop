import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, Clock, AlertTriangle, User, MapPin, FileText } from 'lucide-react';
import { Patient, Task, RoundingChecklist } from '../types';

interface RoundsModeProps {
  patients: Patient[];
  tasks: Task[];
  onTaskUpdate: (taskId: string, updates: Partial<Task>) => void;
  onClose: () => void;
}

export const RoundsMode: React.FC<RoundsModeProps> = ({
  patients,
  tasks,
  onTaskUpdate,
  onClose
}) => {
  const [currentPatientIndex, setCurrentPatientIndex] = useState(0);
  const [roundingChecklists, setRoundingChecklists] = useState<Map<string, RoundingChecklist>>(new Map());

  const currentPatient = patients[currentPatientIndex];
  const patientTasks = tasks.filter(t => t.patientId === currentPatient?.id);
  const activeTasks = patientTasks.filter(t => t.status !== 'completed');

  const getDefaultRoundingItems = (patient: Patient) => [
    { id: '1', category: 'vitals' as const, description: 'Review vital signs', completed: false, priority: 'high' as const },
    { id: '2', category: 'assessment' as const, description: 'Physical examination', completed: false, priority: 'high' as const },
    { id: '3', category: 'labs' as const, description: 'Review lab results', completed: false, priority: 'medium' as const },
    { id: '4', category: 'imaging' as const, description: 'Review imaging studies', completed: false, priority: 'medium' as const },
    { id: '5', category: 'medications' as const, description: 'Medication reconciliation', completed: false, priority: 'high' as const },
    { id: '6', category: 'disposition' as const, description: 'Discharge planning', completed: false, priority: 'medium' as const },
    { id: '7', category: 'family' as const, description: 'Family communication', completed: false, priority: 'low' as const }
  ];

  const getCurrentChecklist = () => {
    const existing = roundingChecklists.get(currentPatient.id);
    if (existing) return existing;

    const newChecklist: RoundingChecklist = {
      id: `checklist-${currentPatient.id}`,
      patientId: currentPatient.id,
      date: new Date(),
      items: getDefaultRoundingItems(currentPatient)
    };

    setRoundingChecklists(prev => new Map(prev.set(currentPatient.id, newChecklist)));
    return newChecklist;
  };

  const updateChecklistItem = (itemId: string, completed: boolean, notes?: string) => {
    const checklist = getCurrentChecklist();
    const updatedItems = checklist.items.map(item =>
      item.id === itemId ? { ...item, completed, notes } : item
    );

    const updatedChecklist = { ...checklist, items: updatedItems };
    setRoundingChecklists(prev => new Map(prev.set(currentPatient.id, updatedChecklist)));
  };

  const nextPatient = () => {
    if (currentPatientIndex < patients.length - 1) {
      setCurrentPatientIndex(currentPatientIndex + 1);
    }
  };

  const previousPatient = () => {
    if (currentPatientIndex > 0) {
      setCurrentPatientIndex(currentPatientIndex - 1);
    }
  };

  const getCompletionPercentage = () => {
    const checklist = getCurrentChecklist();
    const completed = checklist.items.filter(item => item.completed).length;
    return Math.round((completed / checklist.items.length) * 100);
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'vitals':
        return '📊';
      case 'assessment':
        return '🩺';
      case 'labs':
        return '🔬';
      case 'imaging':
        return '📷';
      case 'medications':
        return '💊';
      case 'disposition':
        return '🏠';
      case 'family':
        return '👥';
      default:
        return '📋';
    }
  };

  if (!currentPatient) return null;

  const checklist = getCurrentChecklist();
  const completionPercentage = getCompletionPercentage();

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 z-50 overflow-y-auto">
      <div className="max-w-4xl mx-auto p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-4">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-slate-700/50 text-slate-300 border border-slate-600/50 rounded-xl hover:bg-slate-600/50 transition-all duration-200"
            >
              Exit Rounds
            </button>
            <div>
              <h1 className="text-2xl font-bold text-white">Rounds Mode</h1>
              <p className="text-slate-400">Patient {currentPatientIndex + 1} of {patients.length}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={previousPatient}
              disabled={currentPatientIndex === 0}
              className="p-2 bg-slate-700/50 text-slate-300 border border-slate-600/50 rounded-lg hover:bg-slate-600/50 transition-all duration-200 disabled:opacity-50"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              onClick={nextPatient}
              disabled={currentPatientIndex === patients.length - 1}
              className="p-2 bg-slate-700/50 text-slate-300 border border-slate-600/50 rounded-lg hover:bg-slate-600/50 transition-all duration-200 disabled:opacity-50"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Patient Header */}
        <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-xl font-semibold text-white">{currentPatient.name}</h2>
              <div className="flex items-center space-x-4 text-sm text-slate-400 mt-1">
                <div className="flex items-center space-x-1">
                  <MapPin className="h-4 w-4" />
                  <span>Room {currentPatient.room}</span>
                </div>
                <span>{currentPatient.mrn}</span>
                <span>{currentPatient.primaryDiagnosis}</span>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-cyan-400">{completionPercentage}%</div>
              <div className="text-sm text-slate-400">Complete</div>
            </div>
          </div>
          
          <div className="w-full bg-slate-700/50 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-cyan-500 to-blue-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Rounding Checklist */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <CheckCircle className="h-5 w-5 text-cyan-400" />
              <span>Rounding Checklist</span>
            </h3>
            
            <div className="space-y-3">
              {checklist.items.map(item => (
                <div
                  key={item.id}
                  className={`p-4 rounded-xl border transition-all duration-200 ${
                    item.completed
                      ? 'bg-green-500/10 border-green-500/30'
                      : 'bg-slate-700/30 border-slate-600/30 hover:bg-slate-700/50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <button
                      onClick={() => updateChecklistItem(item.id, !item.completed)}
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                        item.completed
                          ? 'bg-green-500 border-green-500'
                          : 'border-slate-400 hover:border-cyan-400'
                      }`}
                    >
                      {item.completed && <CheckCircle className="h-4 w-4 text-white" />}
                    </button>
                    <span className="text-xl">{getCategoryIcon(item.category)}</span>
                    <div className="flex-1">
                      <h4 className={`font-medium ${item.completed ? 'text-green-300 line-through' : 'text-white'}`}>
                        {item.description}
                      </h4>
                      <div className="flex items-center space-x-2 text-xs text-slate-400">
                        <span className="capitalize">{item.category}</span>
                        <span>•</span>
                        <span className={`px-2 py-1 rounded-full ${
                          item.priority === 'high' ? 'bg-red-500/20 text-red-300' :
                          item.priority === 'medium' ? 'bg-yellow-500/20 text-yellow-300' :
                          'bg-green-500/20 text-green-300'
                        }`}>
                          {item.priority}
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  {item.notes && (
                    <div className="mt-2 ml-9 text-sm text-slate-300 bg-slate-800/30 p-2 rounded">
                      {item.notes}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Active Tasks */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <Clock className="h-5 w-5 text-orange-400" />
              <span>Active Tasks ({activeTasks.length})</span>
            </h3>
            
            <div className="space-y-3">
              {activeTasks.map(task => (
                <div
                  key={task.id}
                  className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 hover:bg-slate-700/50 transition-all duration-200"
                >
                  <div className="flex items-start justify-between mb-2">
                    <h4 className="font-medium text-white text-sm">{task.title}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      task.urgency === 'critical' ? 'bg-red-500/20 text-red-300 border-red-500/30' :
                      task.urgency === 'high' ? 'bg-orange-500/20 text-orange-300 border-orange-500/30' :
                      task.urgency === 'medium' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30' :
                      'bg-green-500/20 text-green-300 border-green-500/30'
                    }`}>
                      {task.urgency}
                    </span>
                  </div>
                  
                  <p className="text-sm text-slate-300 mb-2">{task.description}</p>
                  
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <div className="flex items-center space-x-2">
                      <User className="h-3 w-3" />
                      <span>{task.assignedTo}</span>
                    </div>
                    {task.dueDate && (
                      <span className={new Date() > task.dueDate ? 'text-red-400 font-medium' : ''}>
                        Due: {task.dueDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex space-x-2 mt-3">
                    <button
                      onClick={() => onTaskUpdate(task.id, { status: 'in-progress' })}
                      className="flex-1 bg-yellow-500/20 hover:bg-yellow-500/30 text-yellow-300 px-3 py-1 rounded text-xs transition-colors"
                    >
                      In Progress
                    </button>
                    <button
                      onClick={() => onTaskUpdate(task.id, { status: 'completed', completedAt: new Date(), completedBy: 'Current User' })}
                      className="flex-1 bg-green-500/20 hover:bg-green-500/30 text-green-300 px-3 py-1 rounded text-xs transition-colors"
                    >
                      Complete
                    </button>
                  </div>
                </div>
              ))}
              
              {activeTasks.length === 0 && (
                <div className="text-center py-8 text-slate-400">
                  <CheckCircle className="h-8 w-8 mx-auto mb-2 text-green-400" />
                  <p>No active tasks for this patient</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};