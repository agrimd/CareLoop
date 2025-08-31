import React, { useState, useEffect, useRef } from 'react';
import { Video, Mic, MicOff, Settings, Phone, PhoneOff, Loader2, AlertCircle } from 'lucide-react';

interface TavusAIDoctorProps {
  className?: string;
}

interface ConversationResponse {
  conversation_id: string;
  conversation_name: string;
  status: string;
  conversation_url: string;
  replica_id: string;
  persona_id: string;
  created_at: string;
}

export const TavusAIDoctor: React.FC<TavusAIDoctorProps> = ({ className = "" }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [conversationUrl, setConversationUrl] = useState<string | null>(null);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const [isCallActive, setIsCallActive] = useState(false);
  const [personaId, setPersonaId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);

  const TAVUS_API_KEY = '18c5e809002447858ccf03bfd52b5018';
  const TAVUS_BASE_URL = '/tavus-api/v2';

  // Get existing persona (skip creation for now)
  const getExistingPersona = async (): Promise<string> => {
    try {
      console.log('Fetching existing personas...');
      
      const listResponse = await fetch(`${TAVUS_BASE_URL}/personas`, {
        method: 'GET',
        headers: {
          'x-api-key': TAVUS_API_KEY
        }
      });

      const responseText = await listResponse.text();
      console.log('Personas list response:', listResponse.status, responseText);

      if (!listResponse.ok) {
        throw new Error(`Failed to fetch personas: ${listResponse.status} - ${responseText}`);
      }

      const listData = JSON.parse(responseText);
      console.log('Available personas:', listData.data?.map((p: any) => ({ id: p.persona_id, name: p.persona_name })));

      if (!listData.data || listData.data.length === 0) {
        throw new Error('No personas available in your account');
      }

      // Look for a suitable persona (prefer medical/doctor related, or use any)
      let selectedPersona = listData.data.find((p: any) => 
        p.persona_name?.toLowerCase().includes('doctor') || 
        p.persona_name?.toLowerCase().includes('health') ||
        p.persona_name?.toLowerCase().includes('medical')
      );

      // If no medical persona found, use the first available
      if (!selectedPersona) {
        selectedPersona = listData.data[0];
      }

      console.log('Selected persona:', selectedPersona.persona_id, selectedPersona.persona_name);
      return selectedPersona.persona_id;

    } catch (error) {
      console.error('Error fetching persona:', error);
      throw error;
    }
  };

  // Create conversation with Tavus
  const startConversation = async () => {
    setIsLoading(true);
    setError(null);

    try {
      // Get existing persona
      let currentPersonaId = personaId;
      if (!currentPersonaId) {
        currentPersonaId = await getExistingPersona();
        setPersonaId(currentPersonaId);
      }

      // Create conversation
      const conversationPayload = {
        persona_id: currentPersonaId,
        conversation_name: `Medical Consultation - ${new Date().toLocaleString()}`,
        conversational_context: "You are speaking with a patient who needs medical guidance. Be thorough, empathetic, and helpful while maintaining professional standards.",
        custom_greeting: "Hello! I'm your AI assistant. I'm here to help you with any questions you might have. How can I assist you today?",
        properties: {
          max_call_duration: 1800, // 30 minutes
          participant_left_timeout: 60,
          participant_absent_timeout: 300,
          enable_recording: false,
          enable_closed_captions: true,
          language: "english"
        }
      };

      console.log('Creating conversation with payload:', conversationPayload);

      const response = await fetch(`${TAVUS_BASE_URL}/conversations`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': TAVUS_API_KEY
        },
        body: JSON.stringify(conversationPayload)
      });

      const responseText = await response.text();
      console.log('Conversation creation response:', response.status, responseText);

      if (!response.ok) {
        let errorMessage = `Failed to create conversation: ${response.status}`;
        try {
          const errorData = JSON.parse(responseText);
          errorMessage += ` - ${errorData.message || errorData.error || responseText}`;
        } catch {
          errorMessage += ` - ${responseText}`;
        }
        throw new Error(errorMessage);
      }

      const conversationData: ConversationResponse = JSON.parse(responseText);
      setConversationUrl(conversationData.conversation_url);
      setConversationId(conversationData.conversation_id);
      setIsCallActive(true);

    } catch (error) {
      console.error('Error starting conversation:', error);
      setError(error instanceof Error ? error.message : 'Failed to start conversation');
    } finally {
      setIsLoading(false);
    }
  };

  // End conversation
  const endConversation = async () => {
    if (!conversationId) return;

    try {
      await fetch(`${TAVUS_BASE_URL}/conversations/${conversationId}/end`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-api-key': TAVUS_API_KEY
        }
      });
    } catch (error) {
      console.error('Error ending conversation:', error);
    }

    setIsCallActive(false);
    setConversationUrl(null);
    setConversationId(null);
  };

  // Handle iframe load
  const handleIframeLoad = () => {
    // Conversation is ready
    console.log('Tavus conversation loaded');
  };

  return (
    <div className={`flex flex-col h-full ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between p-6 border-b border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
        <div className="flex items-center space-x-3">
          <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
            <Video className="h-6 w-6 text-white" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">Dr. Sarah - AI Medical Assistant</h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              {isCallActive ? 'In conversation' : 'Ready to help with your health concerns'}
            </p>
          </div>
        </div>

        <div className="flex items-center space-x-3">
          {/* Status Indicator */}
          <div className="flex items-center space-x-2">
            <div className={`w-3 h-3 rounded-full ${isCallActive ? 'bg-green-500 animate-pulse' : 'bg-slate-300'}`}></div>
            <span className="text-sm text-slate-600 dark:text-slate-400">
              {isCallActive ? 'Live' : 'Offline'}
            </span>
          </div>

          {/* Controls */}
          {isCallActive && (
            <button
              onClick={endConversation}
              className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
              title="End Conversation"
            >
              <PhoneOff className="h-4 w-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-gradient-to-br from-slate-50 to-slate-100 dark:from-slate-900 dark:to-slate-800 relative">
        {!isCallActive ? (
          /* Welcome Screen */
          <div className="flex items-center justify-center h-full p-8">
            <div className="text-center max-w-lg">
              {/* Avatar Preview */}
              <div className="w-32 h-32 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
                <Video className="h-16 w-16 text-white" />
              </div>

              <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-4">
                Meet Dr. Sarah
              </h3>
              
              <p className="text-slate-600 dark:text-slate-400 mb-6 leading-relaxed">
                Your personal AI medical assistant is ready to help. Dr. Sarah can discuss symptoms, 
                provide health information, and guide you on when to seek professional care.
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
                <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                  <Video className="h-5 w-5 text-blue-500 mb-2" />
                  <div className="font-medium text-slate-900 dark:text-white">Video Consultation</div>
                  <div className="text-slate-600 dark:text-slate-400">Face-to-face interaction</div>
                </div>
                <div className="bg-white dark:bg-slate-800 p-4 rounded-lg border border-slate-200 dark:border-slate-700">
                  <Mic className="h-5 w-5 text-green-500 mb-2" />
                  <div className="font-medium text-slate-900 dark:text-white">Natural Speech</div>
                  <div className="text-slate-600 dark:text-slate-400">Speak naturally</div>
                </div>
              </div>

              {error && (
                <div className="mb-4 p-3 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg flex items-center space-x-2">
                  <AlertCircle className="h-4 w-4 text-red-500" />
                  <span className="text-sm text-red-600 dark:text-red-400">{error}</span>
                </div>
              )}

              <button
                onClick={startConversation}
                disabled={isLoading}
                className="px-8 py-4 bg-gradient-to-r from-blue-500 to-cyan-500 text-white rounded-xl hover:from-blue-600 hover:to-cyan-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-3 mx-auto font-medium"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    <span>Starting consultation...</span>
                  </>
                ) : (
                  <>
                    <Phone className="h-5 w-5" />
                    <span>Start Video Consultation</span>
                  </>
                )}
              </button>

              <p className="text-xs text-slate-500 dark:text-slate-400 mt-4">
                Powered by Tavus AI • Natural conversation with realistic avatar
              </p>
            </div>
          </div>
        ) : (
          /* Video Call Interface */
          <div className="h-full relative">
            {conversationUrl && (
              <iframe
                ref={iframeRef}
                src={conversationUrl}
                className="w-full h-full border-0"
                onLoad={handleIframeLoad}
                allow="camera; microphone; autoplay; display-capture"
                title="AI Doctor Consultation"
              />
            )}
            
            {/* Overlay Controls */}
            <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/50 backdrop-blur-sm rounded-full px-4 py-2 flex items-center space-x-3">
              <div className="text-white text-sm">Dr. Sarah - AI Medical Assistant</div>
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
            </div>
          </div>
        )}
      </div>

      {/* Footer Info */}
      {!isCallActive && (
        <div className="p-4 bg-white dark:bg-slate-800 border-t border-slate-200 dark:border-slate-700">
          <div className="flex items-center justify-center space-x-6 text-sm text-slate-500 dark:text-slate-400">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              <span>Real-time AI responses</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span>Natural conversation</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
              <span>Medical knowledge base</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}; 