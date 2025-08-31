import React from 'react';
import { TavusAIDoctor } from './TavusAIDoctor';

export const TavusDoctorPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8 h-screen flex flex-col">
        <div className="flex-1 max-w-6xl mx-auto w-full">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">
              AI Doctor - Video Consultation
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-4">
              Meet Dr. Sarah, your realistic AI medical assistant powered by Tavus
            </p>
            <div className="flex items-center justify-center space-x-8 text-sm text-slate-500 dark:text-slate-400">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Real-time Video Avatar</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Natural Voice Conversation</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Medical AI Knowledge</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                <span>Visual Context Awareness</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 h-[calc(100vh-240px)] overflow-hidden">
            <TavusAIDoctor className="h-full" />
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400 mb-2">
              Powered by Tavus AI • Llama-3.1-8B • Advanced Video Generation
            </p>
            <div className="text-xs text-slate-400 dark:text-slate-500">
              🎭 Realistic Avatar • 🗣️ Natural Speech • 👁️ Visual Recognition • 🩺 Medical Expert System
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 