import React, { useState } from 'react';
import { MessageSquare, Send, Phone, AlertTriangle, CheckCircle, Clock, Users } from 'lucide-react';
import { CommunicationThread as ThreadType, CommunicationMessage, TeamMember } from '../types';

interface CommunicationThreadProps {
  thread: ThreadType;
  teamMembers: TeamMember[];
  currentUserId: string;
  onSendMessage: (content: string, priority: 'routine' | 'urgent' | 'stat', sbarComponent?: string) => void;
  onClose: () => void;
}

export const CommunicationThread: React.FC<CommunicationThreadProps> = ({
  thread,
  teamMembers,
  currentUserId,
  onSendMessage,
  onClose
}) => {
  const [newMessage, setNewMessage] = useState('');
  const [priority, setPriority] = useState<'routine' | 'urgent' | 'stat'>('routine');
  const [sbarMode, setSbarMode] = useState(false);
  const [sbarComponent, setSbarComponent] = useState<'situation' | 'background' | 'assessment' | 'recommendation'>('situation');

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (newMessage.trim()) {
      onSendMessage(newMessage, priority, sbarMode ? sbarComponent : undefined);
      setNewMessage('');
      setPriority('routine');
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'stat':
        return 'text-red-400 bg-red-500/20 border-red-500/30';
      case 'urgent':
        return 'text-orange-400 bg-orange-500/20 border-orange-500/30';
      case 'routine':
        return 'text-green-400 bg-green-500/20 border-green-500/30';
      default:
        return 'text-slate-400 bg-slate-500/20 border-slate-500/30';
    }
  };

  const getSbarColor = (component: string) => {
    switch (component) {
      case 'situation':
        return 'bg-cyan-500/20 border-cyan-500/30 text-cyan-300';
      case 'background':
        return 'bg-blue-500/20 border-blue-500/30 text-blue-300';
      case 'assessment':
        return 'bg-yellow-500/20 border-yellow-500/30 text-yellow-300';
      case 'recommendation':
        return 'bg-green-500/20 border-green-500/30 text-green-300';
      default:
        return 'bg-slate-500/20 border-slate-500/30 text-slate-300';
    }
  };

  const getOnlineStatus = (userId: string) => {
    const member = teamMembers.find(m => m.id === userId);
    return member?.onlineStatus || 'offline';
  };

  return (
    <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden border border-slate-600/50">
        <div className="flex items-center justify-between p-6 border-b border-slate-600/50">
          <div className="flex items-center space-x-3">
            <div className={`p-2 rounded-lg ${getPriorityColor(thread.priority)}`}>
              <MessageSquare className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Team Communication</h2>
              <div className="flex items-center space-x-2 text-sm text-slate-400">
                <Users className="h-3 w-3" />
                <span>{thread.participants.length} participants</span>
                <span>•</span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(thread.priority)}`}>
                  {thread.priority}
                </span>
              </div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white transition-colors p-2 hover:bg-slate-700/50 rounded-lg"
          >
            ×
          </button>
        </div>

        {/* Messages */}
        <div className="h-96 overflow-y-auto p-6 space-y-4">
          {thread.messages.map(message => {
            const isCurrentUser = message.senderId === currentUserId;
            const onlineStatus = getOnlineStatus(message.senderId);
            
            return (
              <div
                key={message.id}
                className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`max-w-xs lg:max-w-md px-4 py-3 rounded-xl ${
                  isCurrentUser
                    ? 'bg-cyan-500/20 border border-cyan-500/30'
                    : 'bg-slate-700/50 border border-slate-600/30'
                }`}>
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="text-sm font-medium text-white">{message.senderName}</span>
                      <span className="text-xs text-slate-400">({message.senderRole})</span>
                      <div className={`w-2 h-2 rounded-full ${
                        onlineStatus === 'online' ? 'bg-green-400' :
                        onlineStatus === 'busy' ? 'bg-yellow-400' :
                        onlineStatus === 'away' ? 'bg-orange-400' : 'bg-slate-400'
                      }`} />
                    </div>
                    {message.priority !== 'routine' && (
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getPriorityColor(message.priority)}`}>
                        {message.priority}
                      </span>
                    )}
                  </div>
                  
                  {message.sbarComponent && (
                    <div className={`px-2 py-1 rounded text-xs font-medium mb-2 border ${getSbarColor(message.sbarComponent)}`}>
                      {message.sbarComponent.toUpperCase()}
                    </div>
                  )}
                  
                  <p className="text-sm text-slate-300">{message.content}</p>
                  
                  <div className="flex items-center justify-between mt-2">
                    <span className="text-xs text-slate-500">{message.timestamp.toLocaleTimeString()}</span>
                    <div className="flex items-center space-x-1">
                      {message.readBy.length > 0 && (
                        <span className="text-xs text-slate-500">
                          Read by {message.readBy.length}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Message Input */}
        <div className="border-t border-slate-600/30 p-6">
          <div className="flex items-center space-x-2 mb-3">
            <button
              onClick={() => setSbarMode(!sbarMode)}
              className={`px-3 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                sbarMode
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                  : 'bg-slate-700/50 text-slate-400 border border-slate-600/50'
              }`}
            >
              SBAR Mode
            </button>
            
            {sbarMode && (
              <select
                value={sbarComponent}
                onChange={(e) => setSbarComponent(e.target.value as any)}
                className="px-2 py-1 bg-slate-700/50 border border-slate-600/50 rounded text-xs text-white"
              >
                <option value="situation">Situation</option>
                <option value="background">Background</option>
                <option value="assessment">Assessment</option>
                <option value="recommendation">Recommendation</option>
              </select>
            )}
            
            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value as any)}
              className="px-2 py-1 bg-slate-700/50 border border-slate-600/50 rounded text-xs text-white"
            >
              <option value="routine">Routine</option>
              <option value="urgent">Urgent</option>
              <option value="stat">STAT</option>
            </select>
          </div>

          <form onSubmit={handleSendMessage} className="flex space-x-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder={sbarMode ? `Enter ${sbarComponent} information...` : "Type your message..."}
              className="flex-1 px-4 py-2 bg-slate-700/50 border border-slate-600/50 rounded-xl text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
              required
            />
            <button
              type="submit"
              className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-xl transition-all duration-200 flex items-center space-x-2"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};