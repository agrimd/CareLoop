import React, { useState } from 'react';
import { FileText, Zap, Copy, Download, RefreshCw, Brain } from 'lucide-react';
import { Patient, Task, HandoffSummary } from '../types';

interface AIHandoffBuilderProps {
  patient: Patient;
  tasks: Task[];
  onClose: () => void;
}

export const AIHandoffBuilder: React.FC<AIHandoffBuilderProps> = ({
  patient,
  tasks,
  onClose
}) => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [handoffSummary, setHandoffSummary] = useState<HandoffSummary | null>(null);
  const [format, setFormat] = useState<'standard' | 'sbar'>('sbar');

  const generateHandoffSummary = async () => {
    setIsGenerating(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const activeTasks = tasks.filter(t => t.status !== 'completed');
    const criticalTasks = activeTasks.filter(t => t.urgency === 'critical' || t.urgency === 'high');
    const completedTasks = tasks.filter(t => t.status === 'completed');

    // Generate AI summary based on patient data and tasks
    const aiSummary = generateAISummary(patient, activeTasks, completedTasks);
    const sbarFormat = generateSBARFormat(patient, activeTasks, completedTasks);

    setHandoffSummary({
      patientId: patient.id,
      pendingTasks: activeTasks,
      criticalTasks,
      completedTasks,
      notes: '',
      aiGeneratedSummary: aiSummary,
      sbarFormat
    });

    setIsGenerating(false);
  };

  const generateAISummary = (patient: Patient, activeTasks: Task[], completedTasks: Task[]): string => {
    const age = patient.dateOfBirth ? Math.floor((new Date().getTime() - patient.dateOfBirth.getTime()) / (1000 * 60 * 60 * 24 * 365)) : 'Unknown';
    
    return `${patient.name} is a ${age}-year-old patient admitted with ${patient.primaryDiagnosis}. 

Current Status: ${patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
Code Status: ${patient.codeStatus || 'Full code'}
Disposition: ${patient.dispositionPlan || 'Pending'}

Today's Progress:
- Completed ${completedTasks.length} tasks including ${completedTasks.map(t => t.title).slice(0, 3).join(', ')}
- ${activeTasks.length} pending tasks remain

Key Pending Items:
${activeTasks.slice(0, 5).map(task => `• ${task.title} (${task.urgency} priority, assigned to ${task.assignedTo})`).join('\n')}

Clinical Notes:
Patient has been ${patient.status} throughout the day. ${activeTasks.filter(t => t.urgency === 'critical').length > 0 ? 'Critical tasks require immediate attention.' : 'No critical issues at this time.'}

Recommendations for Night Team:
- Monitor for ${patient.status === 'critical' ? 'any changes in condition' : 'routine vital signs'}
- Follow up on pending ${activeTasks.filter(t => t.category === 'lab').length > 0 ? 'lab results' : 'tasks'}
- Consider discharge planning if condition remains stable`;
  };

  const generateSBARFormat = (patient: Patient, activeTasks: Task[], completedTasks: Task[]) => {
    return {
      situation: `${patient.name}, ${patient.room ? `Room ${patient.room}` : patient.appointmentTime}, admitted with ${patient.primaryDiagnosis}. Current status: ${patient.status}.`,
      
      background: `Patient admitted ${patient.admissionDate?.toLocaleDateString() || 'recently'} under Dr. ${patient.attendingPhysician}. ${patient.allergies?.length ? `Allergies: ${patient.allergies.join(', ')}.` : 'NKDA.'} Code status: ${patient.codeStatus || 'Full code'}.`,
      
      assessment: `Patient is currently ${patient.status}. Completed ${completedTasks.length} tasks today. ${activeTasks.filter(t => t.urgency === 'critical').length} critical tasks pending. ${activeTasks.filter(t => t.category === 'discharge').length > 0 ? 'Discharge planning in progress.' : ''}`,
      
      recommendation: `Continue current management. Priority tasks: ${activeTasks.slice(0, 3).map(t => t.title).join(', ')}. ${patient.dispositionPlan ? `Disposition: ${patient.dispositionPlan}` : 'Await further orders.'}`
    };
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
  };

  const formatSBARText = (sbar: any) => {
    return `SITUATION: ${sbar.situation}

BACKGROUND: ${sbar.background}

ASSESSMENT: ${sbar.assessment}

RECOMMENDATION: ${sbar.recommendation}`;
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-slate-600/50">
        <div className="flex items-center justify-between p-6 border-b border-slate-600/50">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
              <Brain className="h-6 w-6 text-purple-400" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">AI Handoff Builder</h2>
              <p className="text-sm text-slate-400">Generate intelligent handoff summary for {patient.name}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-700/50 rounded-lg"
          >
            ×
          </button>
        </div>

        <div className="p-6">
          {!handoffSummary ? (
            <div className="text-center py-12">
              <div className="p-4 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-2xl inline-block mb-6">
                <Brain className="h-12 w-12 text-purple-400 mx-auto" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Ready to Generate Handoff</h3>
              <p className="text-slate-400 mb-6 max-w-md mx-auto">
                AI will analyze {patient.name}'s current tasks, completed work, and clinical status to create a comprehensive handoff summary.
              </p>
              
              <div className="flex items-center justify-center space-x-4 mb-6">
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="format"
                    value="sbar"
                    checked={format === 'sbar'}
                    onChange={(e) => setFormat(e.target.value as 'standard' | 'sbar')}
                    className="text-purple-500"
                  />
                  <span className="text-slate-300">SBAR Format</span>
                </label>
                <label className="flex items-center space-x-2">
                  <input
                    type="radio"
                    name="format"
                    value="standard"
                    checked={format === 'standard'}
                    onChange={(e) => setFormat(e.target.value as 'standard' | 'sbar')}
                    className="text-purple-500"
                  />
                  <span className="text-slate-300">Standard Summary</span>
                </label>
              </div>

              <button
                onClick={generateHandoffSummary}
                disabled={isGenerating}
                className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white px-8 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 mx-auto disabled:opacity-50"
              >
                {isGenerating ? (
                  <>
                    <RefreshCw className="h-5 w-5 animate-spin" />
                    <span>Generating...</span>
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5" />
                    <span>Generate AI Handoff</span>
                  </>
                )}
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold text-white">Generated Handoff Summary</h3>
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setFormat(format === 'sbar' ? 'standard' : 'sbar')}
                    className="px-3 py-1 bg-slate-700/50 text-slate-300 border border-slate-600/50 rounded-lg hover:bg-slate-600/50 transition-all duration-200 text-sm"
                  >
                    Switch to {format === 'sbar' ? 'Standard' : 'SBAR'}
                  </button>
                  <button
                    onClick={() => copyToClipboard(format === 'sbar' ? formatSBARText(handoffSummary.sbarFormat!) : handoffSummary.aiGeneratedSummary!)}
                    className="px-3 py-1 bg-cyan-500 hover:bg-cyan-400 text-white rounded-lg transition-all duration-200 text-sm flex items-center space-x-1"
                  >
                    <Copy className="h-3 w-3" />
                    <span>Copy</span>
                  </button>
                </div>
              </div>

              <div className="bg-slate-700/30 rounded-xl p-6 border border-slate-600/30">
                {format === 'sbar' && handoffSummary.sbarFormat ? (
                  <div className="space-y-4">
                    <div>
                      <h4 className="font-semibold text-cyan-300 mb-2">SITUATION</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{handoffSummary.sbarFormat.situation}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-blue-300 mb-2">BACKGROUND</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{handoffSummary.sbarFormat.background}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-yellow-300 mb-2">ASSESSMENT</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{handoffSummary.sbarFormat.assessment}</p>
                    </div>
                    <div>
                      <h4 className="font-semibold text-green-300 mb-2">RECOMMENDATION</h4>
                      <p className="text-slate-300 text-sm leading-relaxed">{handoffSummary.sbarFormat.recommendation}</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-300 text-sm leading-relaxed whitespace-pre-line">
                    {handoffSummary.aiGeneratedSummary}
                  </div>
                )}
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-slate-600/30">
                <div className="flex items-center space-x-2 text-xs text-slate-400">
                  <Zap className="h-3 w-3" />
                  <span>Generated by AI • {new Date().toLocaleString()}</span>
                </div>
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => setHandoffSummary(null)}
                    className="px-4 py-2 text-slate-300 bg-slate-700/50 border border-slate-600/50 rounded-lg hover:bg-slate-600/50 transition-all duration-200"
                  >
                    Regenerate
                  </button>
                  <button
                    onClick={onClose}
                    className="px-4 py-2 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white rounded-lg transition-all duration-200"
                  >
                    Done
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};