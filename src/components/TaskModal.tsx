import React, { useState } from 'react';
import { Task, Patient, TeamMember } from '../types';
import { X, Clock, User, Calendar, AlertTriangle, CheckCircle, Save, Phone, Timer } from 'lucide-react';

interface TaskModalProps {
  task: Task | null;
  patient: Patient | null;
  teamMembers: TeamMember[];
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => void;
  isCreating: boolean;
  currentMode: 'hospital' | 'clinic';
}

export const TaskModal: React.FC<TaskModalProps> = ({
  task,
  patient,
  teamMembers,
  isOpen,
  onClose,
  onSave,
  isCreating,
  currentMode
}) => {
  const [formData, setFormData] = useState({
    title: task?.title || '',
    description: task?.description || '',
    urgency: task?.urgency || 'medium' as const,
    status: task?.status || 'ordered' as const,
    assignedTo: task?.assignedTo || '',
    category: task?.category || 'other' as const,
    notes: task?.notes || '',
    dueDate: task?.dueDate ? task.dueDate.toISOString().slice(0, 16) : '',
    followUpRequired: task?.followUpRequired || false,
    estimatedDuration: task?.estimatedDuration || 15
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...formData,
      dueDate: formData.dueDate ? new Date(formData.dueDate) : undefined,
      patientId: patient?.id,
      taskType: currentMode === 'hospital' ? 'inpatient' : 'outpatient'
    });
  };

  const handleStatusChange = (newStatus: Task['status']) => {
    setFormData(prev => ({
      ...prev,
      status: newStatus
    }));
  };

  const getCategoryOptions = () => {
    const baseOptions = ['lab', 'imaging', 'medication', 'consult', 'procedure', 'other'];
    
    if (currentMode === 'hospital') {
      return [...baseOptions, 'discharge'];
    } else {
      return [...baseOptions, 'follow-up', 'referral', 'insurance'];
    }
  };

  const filteredTeamMembers = teamMembers.filter(member => 
    member.worksSetting === currentMode || member.worksSetting === 'both'
  );

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto border border-slate-600/50">
        <div className="flex items-center justify-between p-6 border-b border-slate-600/50">
          <div>
            <h2 className="text-xl font-semibold text-white">
              {isCreating ? 'Create New Task' : 'Edit Task'}
            </h2>
            {patient && (
              <p className="text-sm text-slate-400 mt-1">
                {currentMode === 'hospital' ? (
                  <>Patient: {patient.name} • Room {patient.room}</>
                ) : (
                  <>Patient: {patient.name} • {patient.appointmentTime}</>
                )}
              </p>
            )}
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-700/50 rounded-lg"
          >
            <X className="h-6 w-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Title</label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => setFormData(prev => ({ ...prev, title: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
              <select
                value={formData.category}
                onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value as Task['category'] }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
              >
                {getCategoryOptions().map(option => (
                  <option key={option} value={option}>
                    {option.charAt(0).toUpperCase() + option.slice(1).replace('-', ' ')}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Description</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
              required
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Urgency</label>
              <select
                value={formData.urgency}
                onChange={(e) => setFormData(prev => ({ ...prev, urgency: e.target.value as Task['urgency'] }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
                <option value="critical">Critical</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Assigned To</label>
              <select
                value={formData.assignedTo}
                onChange={(e) => setFormData(prev => ({ ...prev, assignedTo: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                required
              >
                <option value="">Select team member</option>
                {filteredTeamMembers.map(member => (
                  <option key={member.id} value={member.name}>
                    {member.name} ({member.role.replace('-', ' ')})
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-300 mb-2">Due Date/Time</label>
              <input
                type="datetime-local"
                value={formData.dueDate}
                onChange={(e) => setFormData(prev => ({ ...prev, dueDate: e.target.value }))}
                className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
              />
            </div>
          </div>

          {currentMode === 'clinic' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Estimated Duration (minutes)</label>
                <input
                  type="number"
                  value={formData.estimatedDuration}
                  onChange={(e) => setFormData(prev => ({ ...prev, estimatedDuration: parseInt(e.target.value) || 15 }))}
                  className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                  min="5"
                  max="120"
                />
              </div>

              <div className="flex items-center pt-8">
                <input
                  type="checkbox"
                  id="followUpRequired"
                  checked={formData.followUpRequired}
                  onChange={(e) => setFormData(prev => ({ ...prev, followUpRequired: e.target.checked }))}
                  className="h-4 w-4 text-cyan-500 focus:ring-cyan-500/50 border-slate-600 rounded bg-slate-700"
                />
                <label htmlFor="followUpRequired" className="ml-3 block text-sm text-slate-300">
                  Follow-up required
                </label>
              </div>
            </div>
          )}

          {!isCreating && (
            <div>
              <label className="block text-sm font-medium text-slate-300 mb-3">Status</label>
              <div className="flex flex-wrap gap-2">
                {['ordered', 'in-progress', 'pending', 'completed'].map((status) => (
                  <button
                    key={status}
                    type="button"
                    onClick={() => handleStatusChange(status as Task['status'])}
                    className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                      formData.status === status
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg'
                        : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50'
                    }`}
                  >
                    {status.replace('-', ' ')}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">Notes</label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData(prev => ({ ...prev, notes: e.target.value }))}
              rows={3}
              className="w-full px-4 py-3 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
              placeholder={currentMode === 'hospital' ? 
                "Additional clinical notes or updates..." : 
                "Patient communication notes, insurance details, etc..."
              }
            />
          </div>

          <div className="flex justify-end space-x-3 pt-6 border-t border-slate-600/50">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3 text-slate-300 bg-slate-700/50 border border-slate-600/50 rounded-xl hover:bg-slate-600/50 transition-all duration-200"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-xl transition-all duration-200 flex items-center space-x-2 hover:shadow-lg hover:shadow-cyan-500/25"
            >
              <Save className="h-4 w-4" />
              <span>{isCreating ? 'Create Task' : 'Save Changes'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};