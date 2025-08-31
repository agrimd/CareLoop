import React, { useState } from 'react';
import { Bot, Send, AlertTriangle, CheckCircle, Clock, User, Sparkles } from 'lucide-react';

interface AIMessage {
  id: string;
  content: string;
  isFromUser: boolean;
  timestamp: Date;
  riskLevel?: 'low' | 'medium' | 'high' | 'urgent';
  flaggedForReview?: boolean;
  suggestedActions?: string[];
}

export const AIHealthAssistant: React.FC = () => {
  const [messages, setMessages] = useState<AIMessage[]>([
    {
      id: '1',
      content: "Hello! I'm your AI Health Assistant. I can help answer questions about your medications, appointments, test results, and general health concerns. How can I assist you today?",
      isFromUser: false,
      timestamp: new Date(),
      riskLevel: 'low'
    }
  ]);
  const [newMessage, setNewMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const callAIAPI = async (
    userMessage: string, 
    conversationHistory: AIMessage[],
    onChunk: (chunk: string) => void
  ): Promise<void> => {
    try {
      // Convert conversation history to the format expected by the API
      const apiMessages = [
        { role: "system", content: "You are an AI Doctor. Provide helpful, accurate medical information while always advising patients to consult with healthcare professionals for serious concerns." }
      ];
      
      // Add conversation history
      conversationHistory.forEach(msg => {
        if (msg.isFromUser) {
          apiMessages.push({ role: "user", content: msg.content });
        } else {
          apiMessages.push({ role: "assistant", content: msg.content });
        }
      });
      
      // Add the current user message
      apiMessages.push({ role: "user", content: userMessage });

      const response = await fetch('/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: "modularai/Llama-3.1-8B-Instruct-GGUF",
          messages: apiMessages,
          max_tokens: 500,
          temperature: 0.7,
          stream: true
        })
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder();

      if (!reader) {
        throw new Error('No response body reader available');
      }

      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;

        const chunk = decoder.decode(value);
        const lines = chunk.split('\n');

        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            
            if (data === '[DONE]') {
              return;
            }

            try {
              const parsed = JSON.parse(data);
              const content = parsed.choices?.[0]?.delta?.content;
              
              if (content) {
                onChunk(content);
              }
            } catch (e) {
              // Skip invalid JSON chunks
              continue;
            }
          }
        }
      }
    } catch (error) {
      console.error('AI API Error:', error);
      throw error;
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const userMessage: AIMessage = {
      id: Date.now().toString(),
      content: newMessage,
      isFromUser: true,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setNewMessage('');
    setIsTyping(true);

    // Create AI message placeholder
    const aiMessageId = (Date.now() + 1).toString();
    const aiMessage: AIMessage = {
      id: aiMessageId,
      content: '',
      isFromUser: false,
      timestamp: new Date(),
      riskLevel: 'low'
    };
    setMessages(prev => [...prev, aiMessage]);

    try {
      await callAIAPI(
        newMessage, 
        messages,
        (chunk: string) => {
          // Update the AI message content with each chunk
          setMessages(prev => prev.map(msg => 
            msg.id === aiMessageId 
              ? { ...msg, content: msg.content + chunk }
              : msg
          ));
        }
      );
    } catch (error) {
      // Replace the empty AI message with fallback response
      const fallbackResponse = generateAIResponse(newMessage);
      setMessages(prev => prev.map(msg => 
        msg.id === aiMessageId 
          ? fallbackResponse
          : msg
      ));
    } finally {
      setIsTyping(false);
    }
  };

  const generateAIResponse = (input: string): AIMessage => {
    const inputLower = input.toLowerCase();
    
    // High-risk keywords that should be flagged
    const urgentKeywords = ['chest pain', 'difficulty breathing', 'severe pain', 'bleeding', 'suicide', 'emergency'];
    const mediumRiskKeywords = ['pain', 'fever', 'nausea', 'dizzy', 'headache', 'rash'];
    
    let response = '';
    let riskLevel: 'low' | 'medium' | 'high' | 'urgent' = 'low';
    let flaggedForReview = false;
    let suggestedActions: string[] = [];

    // If input is already an AI response, use it directly
    if (typeof input === 'string' && input.length > 100 && !inputLower.includes('medication') && !inputLower.includes('appointment')) {
      response = input;
    } else if (urgentKeywords.some(keyword => inputLower.includes(keyword))) {
      riskLevel = 'urgent';
      flaggedForReview = true;
      response = "⚠️ I understand you're experiencing concerning symptoms. For urgent medical issues like chest pain, difficulty breathing, or severe symptoms, please call 911 or go to the nearest emergency room immediately. I've flagged this conversation for immediate clinical review.";
      suggestedActions = ['Call 911', 'Go to Emergency Room', 'Contact Provider Immediately'];
    } else if (inputLower.includes('medication') || inputLower.includes('prescription')) {
      response = "I can help with medication questions! Based on your current prescriptions (Metformin 1000mg BID, Lisinopril 10mg daily), here's what I can tell you:\n\n• Take Metformin with meals to reduce stomach upset\n• Lisinopril can be taken with or without food\n• Monitor your blood pressure regularly\n\nFor specific dosing changes or side effects, please contact your healthcare provider.";
      suggestedActions = ['View Current Medications', 'Contact Pharmacist', 'Message Provider'];
    } else if (inputLower.includes('blood pressure') || inputLower.includes('bp')) {
      riskLevel = 'medium';
      response = "I see you've been tracking your blood pressure. Your recent readings show some elevation (average 142/88 over the past week). Here are some tips:\n\n• Take readings at the same time daily\n• Rest 5 minutes before measuring\n• Avoid caffeine 30 minutes prior\n• Keep taking your Lisinopril as prescribed\n\nYour next appointment is January 25th - this would be a good topic to discuss with Dr. Martinez.";
      suggestedActions = ['Log New BP Reading', 'View BP Trends', 'Schedule Earlier Appointment'];
    } else if (inputLower.includes('appointment') || inputLower.includes('schedule')) {
      response = "Your next appointment is scheduled for January 25th at 10:00 AM with Dr. Martinez for diabetes follow-up. You can:\n\n• View appointment details\n• Reschedule if needed\n• Add questions for your visit\n• Complete pre-visit questionnaire\n\nWould you like me to help with any of these?";
      suggestedActions = ['View Appointment Details', 'Reschedule Appointment', 'Add Visit Questions'];
    } else if (inputLower.includes('lab') || inputLower.includes('results')) {
      response = "Your most recent lab results from January 15th show:\n\n• A1C: 8.2% (target <7.0%) - slightly elevated\n• Fasting Glucose: 165 mg/dL (target 70-100) - elevated\n• Other values within normal limits\n\nThese results suggest your diabetes management could be optimized. Dr. Martinez will likely discuss medication adjustments at your upcoming visit.";
      suggestedActions = ['View Full Lab Results', 'Track Blood Glucose', 'Message Provider'];
    } else if (mediumRiskKeywords.some(keyword => inputLower.includes(keyword))) {
      riskLevel = 'medium';
      response = "I understand you're experiencing some discomfort. While I can provide general information, it's important to have symptoms evaluated by your healthcare provider, especially if they persist or worsen.\n\nFor non-urgent concerns, you can:\n• Message your provider through the portal\n• Schedule an appointment\n• Monitor symptoms and track them\n\nIf symptoms become severe, don't hesitate to seek immediate care.";
      suggestedActions = ['Message Provider', 'Schedule Appointment', 'Track Symptoms'];
    } else {
      response = "I'm here to help with your health questions! I can assist with:\n\n• Medication information and reminders\n• Appointment scheduling and preparation\n• Understanding your test results\n• General health education\n• Tracking your health metrics\n\nWhat specific topic would you like to explore?";
      suggestedActions = ['View Health Summary', 'Check Medications', 'Schedule Appointment'];
    }

    return {
      id: (Date.now() + 1).toString(),
      content: response,
      isFromUser: false,
      timestamp: new Date(),
      riskLevel,
      flaggedForReview,
      suggestedActions
    };
  };

  const getRiskColor = (riskLevel?: string) => {
    switch (riskLevel) {
      case 'urgent':
        return 'border-red-500/50 bg-red-500/10';
      case 'high':
        return 'border-orange-500/50 bg-orange-500/10';
      case 'medium':
        return 'border-yellow-500/50 bg-yellow-500/10';
      default:
        return 'border-slate-200 dark:border-slate-600/30 bg-white dark:bg-slate-800/50';
    }
  };

  const getRiskIcon = (riskLevel?: string) => {
    switch (riskLevel) {
      case 'urgent':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-orange-500" />;
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      default:
        return <CheckCircle className="h-4 w-4 text-green-500" />;
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">AI Health Assistant</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Get instant answers to your health questions</p>
        </div>
        
        <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-500/10 to-purple-500/10 border border-blue-500/30 px-3 py-1 rounded-lg">
          <Sparkles className="h-4 w-4 text-blue-600 dark:text-blue-400" />
          <span className="text-xs text-blue-700 dark:text-blue-300 font-medium">AI Powered</span>
        </div>
      </div>

      <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 shadow-lg">
        {/* Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {messages.map(message => (
            <div
              key={message.id}
              className={`flex ${message.isFromUser ? 'justify-end' : 'justify-start'}`}
            >
              <div className={`max-w-xs lg:max-w-md ${message.isFromUser ? 'order-2' : 'order-1'}`}>
                <div className={`px-4 py-3 rounded-xl border ${
                  message.isFromUser
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-600 text-white'
                    : getRiskColor(message.riskLevel)
                }`}>
                  <div className="flex items-start space-x-2 mb-2">
                    {!message.isFromUser && (
                      <div className="flex items-center space-x-2">
                        <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                        <span className="text-xs font-medium text-slate-600 dark:text-slate-400">AI Assistant</span>
                        {getRiskIcon(message.riskLevel)}
                      </div>
                    )}
                    {message.isFromUser && (
                      <User className="h-4 w-4 text-white" />
                    )}
                  </div>
                  
                  <p className={`text-sm leading-relaxed ${
                    message.isFromUser ? 'text-white' : 'text-slate-700 dark:text-slate-300'
                  }`}>
                    {message.content}
                  </p>
                  
                  <div className="flex items-center justify-between mt-2">
                    <span className={`text-xs ${
                      message.isFromUser ? 'text-white/70' : 'text-slate-500 dark:text-slate-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    
                    {message.flaggedForReview && (
                      <span className="px-2 py-1 bg-red-500/20 text-red-600 dark:text-red-400 border border-red-500/30 rounded text-xs font-medium">
                        Flagged for Review
                      </span>
                    )}
                  </div>
                </div>
                
                {/* Suggested Actions */}
                {message.suggestedActions && message.suggestedActions.length > 0 && (
                  <div className="mt-2 space-y-1">
                    {message.suggestedActions.map((action, index) => (
                      <button
                        key={index}
                        className="block w-full text-left px-3 py-2 bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-600/50 rounded-lg text-xs transition-colors"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="max-w-xs lg:max-w-md">
                <div className="px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600/30 bg-white dark:bg-slate-800/50">
                  <div className="flex items-center space-x-2">
                    <Bot className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                    <span className="text-xs font-medium text-slate-600 dark:text-slate-400">AI Assistant is typing</span>
                    <div className="flex space-x-1">
                      <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce"></div>
                      <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce delay-100"></div>
                      <div className="w-1 h-1 bg-blue-500 rounded-full animate-bounce delay-200"></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Message Input */}
        <div className="border-t border-slate-200 dark:border-slate-600/30 p-6">
          <form onSubmit={handleSendMessage} className="flex space-x-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Ask about your medications, symptoms, appointments, or health concerns..."
              className="flex-1 px-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600/50 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
              disabled={isTyping}
            />
            <button
              type="submit"
              disabled={isTyping || !newMessage.trim()}
              className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 disabled:opacity-50 text-white px-6 py-3 rounded-xl transition-all duration-200 flex items-center space-x-2"
            >
              <Send className="h-4 w-4" />
              <span>Send</span>
            </button>
          </form>
          
          <div className="mt-3 text-xs text-slate-500 dark:text-slate-500">
            💡 <strong>Tip:</strong> For urgent medical concerns, call 911 or contact your provider directly. This AI assistant is for informational purposes only.
          </div>
        </div>
      </div>
    </div>
  );
};