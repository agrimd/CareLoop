import React from 'react';
import { AIChat } from './AIChat';

export const ChatTestPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-slate-100 to-slate-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">
              AI Doctor - Voice & Text Chat
            </h1>
            <p className="text-slate-600 dark:text-slate-400 mb-2">
              Connected to Llama-3.1-8B-Instruct model with ElevenLabs TTS
            </p>
            <div className="flex items-center justify-center space-x-6 text-sm text-slate-500 dark:text-slate-400 mb-4">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Voice Input & Output</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>Streaming Responses</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>Medical AI Assistant</span>
              </div>
            </div>
            
            {/* Navigation to Tavus */}
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border border-blue-200 dark:border-blue-700/50 rounded-lg p-4 mb-6">
              <p className="text-sm text-slate-700 dark:text-slate-300 mb-2">
                🆕 Want a more realistic experience? Try our new video avatar doctor!
              </p>
              <a 
                href="/doctor" 
                className="inline-flex items-center space-x-2 text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 font-medium text-sm"
              >
                <span>Meet Dr. Sarah - Video AI Doctor</span>
                <span>→</span>
              </a>
            </div>
          </div>
          
          <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-lg border border-slate-200 dark:border-slate-700 h-[600px]">
            <AIChat 
              systemPrompt="You are an AI Doctor. Provide helpful, accurate medical information while always advising patients to consult with healthcare professionals for serious concerns."
              placeholder="Ask me about your health..."
              className="h-full"
            />
          </div>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Powered by Llama-3.1-8B + ElevenLabs TTS + Web Speech API
            </p>
            <div className="mt-2 text-xs text-slate-400 dark:text-slate-500">
              🎤 Speak naturally • 🔊 Hear responses • 💬 Type messages • 🎯 Streaming AI
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}; 