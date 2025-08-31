import React, { useState } from 'react';
import { MessageSquare, Send, Paperclip, Search, Filter, Star, Archive, Bot, Sparkles } from 'lucide-react';
import { AIChat } from './AIChat';

export const PatientMessages: React.FC = () => {
  const [selectedMessage, setSelectedMessage] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAIAssistant, setShowAIAssistant] = useState(false);

  const mockMessages = [
    {
      id: '1',
      subject: 'Lab Results Available',
      preview: 'Your recent blood work results are now available for review...',
      from: 'Dr. Martinez',
      date: new Date('2024-01-16'),
      status: 'unread',
      priority: 'medium',
      category: 'test-results',
      content: 'Hi Sarah, your recent blood work results are now available. Your A1C levels have improved to 6.8%, which is great progress! Please continue with your current medication regimen and we\'ll recheck in 3 months.',
      attachments: ['lab-results-jan-2024.pdf']
    },
    {
      id: '2',
      subject: 'Appointment Reminder',
      preview: 'This is a reminder for your upcoming appointment on January 25th...',
      from: 'Clinic Staff',
      date: new Date('2024-01-15'),
      status: 'read',
      priority: 'low',
      category: 'appointment',
      content: 'This is a reminder for your upcoming appointment on January 25th at 10:00 AM with Dr. Martinez. Please arrive 15 minutes early and bring your insurance card and current medication list.',
      attachments: []
    },
    {
      id: '3',
      subject: 'Prescription Refill Approved',
      preview: 'Your prescription for Metformin has been approved and sent to your pharmacy...',
      from: 'Dr. Martinez',
      date: new Date('2024-01-14'),
      status: 'read',
      priority: 'medium',
      category: 'medication',
      content: 'Your prescription for Metformin has been approved and sent to CVS Pharmacy on Main Street. It should be ready for pickup within 2 hours. Please let us know if you have any questions.',
      attachments: []
    }
  ];

  const categories = [
    { id: 'all', label: 'All Messages' },
    { id: 'test-results', label: 'Test Results' },
    { id: 'appointment', label: 'Appointments' },
    { id: 'medication', label: 'Medications' },
    { id: 'billing', label: 'Billing' },
    { id: 'general', label: 'General' }
  ];

  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredMessages = mockMessages.filter(message => {
    const matchesSearch = message.subject.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         message.preview.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || message.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'text-red-400';
      case 'medium':
        return 'text-yellow-400';
      case 'low':
        return 'text-green-400';
      default:
        return 'text-slate-400';
    }
  };

  const selectedMessageData = mockMessages.find(m => m.id === selectedMessage);

  if (showAIAssistant) {
    return (
      <div>
        <div className="flex items-center justify-between mb-6 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => setShowAIAssistant(false)}
            className="text-teal-600 dark:text-teal-400 hover:text-teal-500 dark:hover:text-teal-300 text-sm transition-colors"
          >
            ← Back to Messages
          </button>
        </div>
        <AIChat />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Messages</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1">Communicate with your healthcare team</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button
            onClick={() => setShowAIAssistant(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
          >
            <Bot className="h-4 w-4" />
            <Sparkles className="h-3 w-3" />
            <span>AI Assistant</span>
          </button>
          
          <button className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 hover:shadow-lg hover:shadow-teal-500/25">
            <MessageSquare className="h-4 w-4" />
            <span>New Message</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-1 space-y-4">
          {/* Search and Filter */}
          <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-4 shadow-lg">
            <div className="relative mb-4">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search messages..."
                className="w-full pl-10 pr-4 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600/50 rounded-lg text-sm text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
              />
            </div>
            
            <div className="flex flex-wrap gap-1">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-2 py-1 rounded-lg text-xs font-medium transition-all duration-200 ${
                    selectedCategory === category.id
                      ? 'bg-teal-500/20 text-teal-600 dark:text-teal-300 border border-teal-500/30'
                      : 'bg-slate-100 dark:bg-slate-700/50 text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-600/50'
                  }`}
                >
                  {category.label}
                </button>
              ))}
            </div>
          </div>

          {/* Message List */}
          <div className="space-y-2">
            {filteredMessages.map(message => (
              <div
                key={message.id}
                onClick={() => setSelectedMessage(message.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                  selectedMessage === message.id
                    ? 'bg-teal-500/10 border-teal-500/30 shadow-lg'
                    : message.status === 'unread'
                    ? 'bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-600/30 hover:bg-slate-50 dark:hover:bg-slate-700/50 shadow-md'
                    : 'bg-slate-50 dark:bg-slate-800/30 border-slate-200 dark:border-slate-600/20 hover:bg-slate-100 dark:hover:bg-slate-700/30'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div className="flex items-center space-x-2">
                    {message.status === 'unread' && (
                      <div className="w-2 h-2 bg-teal-500 rounded-full"></div>
                    )}
                    <h4 className={`font-medium text-sm ${
                      message.status === 'unread' ? 'text-slate-900 dark:text-white' : 'text-slate-700 dark:text-slate-300'
                    }`}>
                      {message.subject}
                    </h4>
                  </div>
                  <Star className={`h-4 w-4 ${getPriorityColor(message.priority)}`} />
                </div>
                
                <p className="text-xs text-slate-500 dark:text-slate-400 mb-2">{message.from}</p>
                <p className="text-xs text-slate-600 dark:text-slate-500 line-clamp-2">{message.preview}</p>
                
                <div className="flex items-center justify-between mt-3">
                  <span className="text-xs text-slate-500 dark:text-slate-500">{message.date.toLocaleDateString()}</span>
                  {message.attachments.length > 0 && (
                    <Paperclip className="h-3 w-3 text-slate-400" />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Message Detail */}
        <div className="lg:col-span-2">
          {selectedMessageData ? (
            <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{selectedMessageData.subject}</h3>
                  <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400 mt-1">
                    <span>From: {selectedMessageData.from}</span>
                    <span>{selectedMessageData.date.toLocaleDateString()}</span>
                    <span className={`capitalize ${getPriorityColor(selectedMessageData.priority)}`}>
                      {selectedMessageData.priority} priority
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button className="p-2 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50 text-slate-600 dark:text-slate-300 rounded-lg transition-colors">
                    <Archive className="h-4 w-4" />
                  </button>
                  <button className="p-2 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50 text-slate-600 dark:text-slate-300 rounded-lg transition-colors">
                    <Star className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="mb-6">
                <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30">
                  <p className="text-slate-700 dark:text-slate-300 leading-relaxed">{selectedMessageData.content}</p>
                </div>
              </div>

              {selectedMessageData.attachments.length > 0 && (
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Attachments</h4>
                  <div className="space-y-2">
                    {selectedMessageData.attachments.map((attachment, index) => (
                      <div key={index} className="flex items-center space-x-3 p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg border border-slate-200 dark:border-slate-600/30">
                        <Paperclip className="h-4 w-4 text-slate-400" />
                        <span className="text-sm text-slate-700 dark:text-slate-300 flex-1">{attachment}</span>
                        <button className="text-xs text-teal-600 dark:text-teal-400 hover:text-teal-500 dark:hover:text-teal-300 transition-colors">
                          Download
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Reply Section */}
              <div className="border-t border-slate-200 dark:border-slate-600/30 pt-6">
                <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Reply</h4>
                <div className="space-y-3">
                  <textarea
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    rows={4}
                    className="w-full px-4 py-3 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600/50 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                    placeholder="Type your reply..."
                  />
                  
                  <div className="flex items-center justify-between">
                    <button className="flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300 transition-colors">
                      <Paperclip className="h-4 w-4" />
                      <span className="text-sm">Attach File</span>
                    </button>
                    
                    <button className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2">
                      <Send className="h-4 w-4" />
                      <span>Send Reply</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-12 text-center shadow-lg">
              <MessageSquare className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">Select a Message</h3>
              <p className="text-slate-500 dark:text-slate-400 mb-6">Choose a message from the list to view its contents</p>
              
              <button
                onClick={() => setShowAIAssistant(true)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 mx-auto shadow-lg"
              >
                <Bot className="h-5 w-5" />
                <Sparkles className="h-4 w-4" />
                <span>Try AI Health Assistant</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};