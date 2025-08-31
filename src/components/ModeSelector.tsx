import React from 'react';
import { Building2, Stethoscope } from 'lucide-react';

interface ModeSelectorProps {
  currentMode: 'hospital' | 'clinic';
  onModeChange: (mode: 'hospital' | 'clinic') => void;
}

export const ModeSelector: React.FC<ModeSelectorProps> = ({ currentMode, onModeChange }) => {
  return (
    <div className="flex items-center space-x-1 bg-slate-800/50 backdrop-blur-sm border border-slate-700/50 rounded-xl p-1">
      <button
        onClick={() => onModeChange('hospital')}
        className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          currentMode === 'hospital'
            ? 'bg-gradient-to-r from-cyan-500/20 to-blue-500/20 text-cyan-300 border border-cyan-500/30 shadow-lg'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
        }`}
      >
        <Building2 className="h-4 w-4" />
        <span>Hospital</span>
      </button>
      <button
        onClick={() => onModeChange('clinic')}
        className={`flex items-center space-x-2 px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          currentMode === 'clinic'
            ? 'bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-300 border border-teal-500/30 shadow-lg'
            : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700/50'
        }`}
      >
        <Stethoscope className="h-4 w-4" />
        <span>Clinic</span>
      </button>
    </div>
  );
};