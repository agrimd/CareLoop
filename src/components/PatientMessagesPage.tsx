import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  MessageCircle,
  Send,
  Paperclip,
  Search,
  Filter,
  Plus,
  User,
  Clock,
  AlertCircle,
  Video,
  Phone,
  Bot,
  Sparkles
} from 'lucide-react';
import { AIChat } from './AIChat';
import { TavusAIDoctor } from './TavusAIDoctor';

interface ConversationMessage {
  id: string;
  content: string;
  timestamp: string;
  isProvider: boolean;
}

export const PatientMessagesPage: React.FC = () => {
  const navigate = useNavigate();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedConversation, setSelectedConversation] = useState<string | null>(null);
  const [newMessage, setNewMessage] = useState('');
  const [showNewMessageModal, setShowNewMessageModal] = useState(false);
  const [currentConversationIndex, setCurrentConversationIndex] = useState(0);
  const [activeTab, setActiveTab] = useState<'messages' | 'ai-chat' | 'video-call'>('messages');

  // Mock data - in real app, this would come from your Supabase hooks
  const conversations = [
    {
      id: '1',
      with: 'Dr. Sarah Johnson',
      role: 'Primary Care Physician',
      lastMessage: 'Your lab results look great! Everything is within normal range.',
      timestamp: '2024-01-15T14:30:00',
      unread: true,
      priority: 'normal',
      subject: 'Lab Results - Annual Physical',
      avatar: '👩‍⚕️'
    },
    {
      id: '2',
      with: 'Nurse Lisa Thompson',
      role: 'Care Coordinator',
      lastMessage: 'Please remember to take your medication with food.',
      timestamp: '2024-01-14T10:15:00',
      unread: true,
      priority: 'high',
      subject: 'Medication Reminder',
      avatar: '👩‍⚕️'
    },
    {
      id: '3',
      with: 'Dr. Michael Brown',
      role: 'Cardiologist',
      lastMessage: 'Thank you for the follow-up information.',
      timestamp: '2024-01-12T16:45:00',
      unread: false,
      priority: 'normal',
      subject: 'Heart Health Consultation',
      avatar: '👨‍⚕️'
    },
    {
      id: '4',
      with: 'Billing Department',
      role: 'CareLoop Billing',
      lastMessage: 'Your payment has been processed successfully.',
      timestamp: '2024-01-10T09:20:00',
      unread: false,
      priority: 'low',
      subject: 'Payment Confirmation',
      avatar: '💳'
    },
    {
      id: '5',
      with: 'Dr. Emily Rodriguez',
      role: 'Internal Medicine',
      lastMessage: 'Your diabetes management plan is working well. Keep up the good work!',
      timestamp: '2024-01-09T11:30:00',
      unread: false,
      priority: 'normal',
      subject: 'Diabetes Follow-up',
      avatar: '👩‍⚕️'
    },
    {
      id: '6',
      with: 'Pharmacist Tom Wilson',
      role: 'Clinical Pharmacist',
      lastMessage: 'Your prescription is ready for pickup. It will be held for 10 days.',
      timestamp: '2024-01-08T15:45:00',
      unread: true,
      priority: 'normal',
      subject: 'Prescription Ready',
      avatar: '💊'
    },
    {
      id: '7',
      with: 'Dr. Jennifer Chen',
      role: 'Dermatologist',
      lastMessage: 'The mole biopsy results came back negative. All clear!',
      timestamp: '2024-01-07T13:20:00',
      unread: false,
      priority: 'high',
      subject: 'Biopsy Results',
      avatar: '👩‍⚕️'
    }
  ];

  // Mock messages for conversations
  const messages: Record<string, ConversationMessage[]> = {
    '1': [
      {
        id: '1',
        content: 'Hi Sarah, your lab results are in and everything looks great!',
        timestamp: '2024-01-15T14:30:00',
        isProvider: true
      },
      {
        id: '2',
        content: 'Thank you for the update! I was a bit worried about my cholesterol levels.',
        timestamp: '2024-01-15T14:35:00',
        isProvider: false
      },
      {
        id: '3',
        content: 'Your cholesterol is actually within normal range now. The dietary changes you made are working well.',
        timestamp: '2024-01-15T14:40:00',
        isProvider: true
      }
    ],
    '2': [
      {
        id: '1',
        content: 'Don\'t forget to take your morning medication with breakfast!',
        timestamp: '2024-01-14T10:15:00',
        isProvider: true
      }
    ]
  };

  const filteredConversations = conversations.filter(conv => {
    const matchesSearch = conv.with.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         conv.subject.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filter === 'all' || 
                         (filter === 'unread' && conv.unread) ||
                         (filter === 'providers' && conv.role !== 'CareLoop Billing') ||
                         (filter === 'billing' && conv.role === 'CareLoop Billing');
    return matchesSearch && matchesFilter;
  });

  const selectedMessages = selectedConversation ? messages[selectedConversation] || [] : [];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high':
        return 'border-red-500';
      case 'medium':
        return 'border-yellow-500';
      case 'low':
        return 'border-green-500';
      default:
        return 'border-slate-300';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="h-3 w-3 text-red-500" />;
      case 'medium':
        return <Clock className="h-3 w-3 text-yellow-500" />;
      case 'low':
        return <div className="h-3 w-3 rounded-full bg-green-500" />;
      default:
        return null;
    }
  };

  const handleSendMessage = () => {
    if (newMessage.trim()) {
      // In real app, send message to backend
      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  // Keyboard navigation
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.altKey) && filteredConversations.length > 0) {
        if (e.key === 'ArrowUp' && currentConversationIndex > 0) {
          e.preventDefault();
          const newIndex = currentConversationIndex - 1;
          setCurrentConversationIndex(newIndex);
          setSelectedConversation(filteredConversations[newIndex]?.id || null);
        } else if (e.key === 'ArrowDown' && currentConversationIndex < filteredConversations.length - 1) {
          e.preventDefault();
          const newIndex = currentConversationIndex + 1;
          setCurrentConversationIndex(newIndex);
          setSelectedConversation(filteredConversations[newIndex]?.id || null);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentConversationIndex, filteredConversations]);

  // Update index when conversation selection changes
  React.useEffect(() => {
    if (selectedConversation) {
      const index = filteredConversations.findIndex(conv => conv.id === selectedConversation);
      if (index !== -1) {
        setCurrentConversationIndex(index);
      }
    }
  }, [selectedConversation, filteredConversations]);

  const selectConversation = (conversationId: string) => {
    setSelectedConversation(conversationId);
    const index = filteredConversations.findIndex(conv => conv.id === conversationId);
    if (index !== -1) {
      setCurrentConversationIndex(index);
    }
  };

  const formatTimeAgo = (timestamp: string) => {
    const now = new Date();
    const messageTime = new Date(timestamp);
    const diffInMinutes = Math.floor((now.getTime() - messageTime.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
    if (diffInMinutes < 10080) return `${Math.floor(diffInMinutes / 1440)}d ago`;
    return messageTime.toLocaleDateString();
  };

  // If showing video call, render the Tavus component
  if (activeTab === 'video-call') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header with back button */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setActiveTab('messages')}
            className="text-teal-600 dark:text-teal-400 hover:text-teal-500 dark:hover:text-teal-300 text-sm transition-colors flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Messages</span>
          </button>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">AI Video Consultation</h2>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Talk with Dr. Sarah - Your AI Medical Assistant</p>
          </div>
          <div></div>
        </div>
        
        {/* Video Call Interface */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 h-[calc(100vh-200px)] overflow-hidden">
          <TavusAIDoctor className="h-full" />
        </div>
      </div>
    );
  }

  // If showing AI assistant, render the chat interface
  if (activeTab === 'ai-chat') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Header with back button */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={() => setActiveTab('messages')}
            className="text-teal-600 dark:text-teal-400 hover:text-teal-500 dark:hover:text-teal-300 text-sm transition-colors flex items-center space-x-2"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Messages</span>
          </button>
          <div className="text-center">
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">AI Health Assistant</h2>
            <p className="text-slate-600 dark:text-slate-400 mt-1">Chat with our AI assistant for health questions</p>
          </div>
          <button
            onClick={() => setActiveTab('video-call')}
            className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
          >
            <Video className="h-4 w-4" />
            <span>Video Call</span>
          </button>
        </div>
        
        {/* AI Chat Interface */}
        <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 h-[calc(100vh-200px)] overflow-hidden">
          <AIChat 
            systemPrompt="You are an AI medical assistant helping a patient with their health questions. You have access to their medical history, appointments, medications, and recent test results. Be helpful, empathetic, and always recommend contacting their healthcare provider for serious concerns."
            placeholder="Ask me about your health, medications, test results, or upcoming appointments..."
            className="h-full"
          />
        </div>
      </div>
    );
  }

  // Default messages view
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/patient/dashboard')}
            className="inline-flex items-center space-x-2 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 transition-colors mb-4"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to Dashboard</span>
          </button>
          
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Messages</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                Secure communication with your healthcare team
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => setActiveTab('ai-chat')}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-400 hover:to-purple-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
              >
                <Bot className="h-4 w-4" />
                <Sparkles className="h-3 w-3" />
                <span>AI Assistant</span>
              </button>
              
              <button
                onClick={() => setActiveTab('video-call')}
                className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-400 hover:to-pink-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
              >
                <Video className="h-4 w-4" />
                <Phone className="h-3 w-3" />
                <span>Video Call</span>
              </button>
              
              <button
                onClick={() => setShowNewMessageModal(true)}
                className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
              >
                <Plus className="h-4 w-4" />
                <span>New Message</span>
              </button>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <MessageCircle className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Total</h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{conversations.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Unread</h3>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">
                  {conversations.filter(c => c.unread).length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <User className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Providers</h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {conversations.filter(c => c.role !== 'CareLoop Billing').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Clock className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent</h3>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {conversations.filter(c => 
                    new Date(c.timestamp).getTime() > Date.now() - 7 * 24 * 60 * 60 * 1000
                  ).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Messages Interface */}
        <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12 h-[600px]">
            {/* Conversations List */}
            <div className="lg:col-span-4 border-r border-slate-200 dark:border-slate-600/30">
              <div className="p-4 border-b border-slate-200 dark:border-slate-600/30">
                <div className="flex flex-col sm:flex-row gap-3 mb-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        placeholder="Search conversations..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                      />
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Filter className="h-4 w-4 text-slate-500" />
                    <select
                      value={filter}
                      onChange={(e) => setFilter(e.target.value)}
                      className="bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    >
                      <option value="all">All Messages</option>
                      <option value="unread">Unread</option>
                      <option value="providers">Providers</option>
                      <option value="billing">Billing</option>
                    </select>
                  </div>
                </div>
                
                {/* Keyboard navigation hint */}
                <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400 bg-slate-50 dark:bg-slate-800/50 px-3 py-2 rounded-lg">
                  <span>💡 Navigate conversations</span>
                  <div className="flex items-center space-x-2">
                    <kbd className="px-2 py-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-xs">⌘/Alt</kbd>
                    <span>+</span>
                    <kbd className="px-2 py-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-xs">↑↓</kbd>
                  </div>
                </div>
              </div>

              <div className="overflow-y-auto h-full scrollbar-thin scrollbar-thumb-slate-300 dark:scrollbar-thumb-slate-600 scrollbar-track-transparent">
                <div className="space-y-1 p-2">
                  {filteredConversations.map((conversation) => (
                    <div
                      key={conversation.id}
                      onClick={() => selectConversation(conversation.id)}
                      className={`group relative p-3 rounded-lg cursor-pointer transition-all duration-200 border-l-4 ${getPriorityColor(conversation.priority)} ${
                        selectedConversation === conversation.id 
                          ? 'bg-blue-50 dark:bg-blue-900/30 shadow-md scale-[1.02]' 
                          : 'hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:shadow-sm'
                      }`}
                    >
                      {/* Unread indicator */}
                      {conversation.unread && (
                        <div className="absolute top-2 right-2 w-3 h-3 bg-blue-500 rounded-full flex items-center justify-center">
                          <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                        </div>
                      )}

                      <div className="flex items-start space-x-3">
                        {/* Avatar */}
                        <div className="flex-shrink-0 w-10 h-10 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-full flex items-center justify-center text-lg">
                          {conversation.avatar}
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <div className="flex items-center space-x-1">
                              <h4 className={`font-semibold text-sm truncate ${
                                conversation.unread 
                                  ? 'text-slate-900 dark:text-white' 
                                  : 'text-slate-700 dark:text-slate-300'
                              }`}>
                                {conversation.with}
                              </h4>
                              {getPriorityIcon(conversation.priority)}
                            </div>
                            <span className="text-xs text-slate-500 dark:text-slate-400 flex-shrink-0">
                              {formatTimeAgo(conversation.timestamp)}
                            </span>
                          </div>

                          <p className="text-xs text-slate-500 dark:text-slate-400 mb-1 truncate">
                            {conversation.role}
                          </p>

                          <p className={`text-sm mb-1 truncate ${
                            conversation.unread 
                              ? 'text-slate-800 dark:text-slate-200 font-medium' 
                              : 'text-slate-600 dark:text-slate-400'
                          }`}>
                            {conversation.subject}
                          </p>

                          <p className="text-xs text-slate-500 dark:text-slate-400 line-clamp-2 leading-relaxed">
                            {conversation.lastMessage}
                          </p>
                        </div>
                      </div>

                      {/* Keyboard navigation hint */}
                      {selectedConversation === conversation.id && (
                        <div className="absolute -right-1 top-1/2 transform -translate-y-1/2 w-1 h-8 bg-blue-500 rounded-full opacity-70"></div>
                      )}
                    </div>
                  ))}
                </div>

                {filteredConversations.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-64 text-center p-6">
                    <MessageCircle className="h-12 w-12 text-slate-300 dark:text-slate-600 mb-4" />
                    <h3 className="text-lg font-medium text-slate-600 dark:text-slate-400 mb-2">
                      No conversations found
                    </h3>
                    <p className="text-sm text-slate-500 dark:text-slate-500">
                      Try adjusting your search or filter settings
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Message View */}
            <div className="lg:col-span-8 flex flex-col">
              {selectedConversation ? (
                <>
                  {/* Message Header */}
                  <div className="p-4 border-b border-slate-200 dark:border-slate-600/30">
                    <div className="flex items-center justify-between">
                      <div>
                        <h3 className="font-semibold text-slate-900 dark:text-white">
                          {conversations.find(c => c.id === selectedConversation)?.with}
                        </h3>
                        <p className="text-sm text-slate-600 dark:text-slate-400">
                          {conversations.find(c => c.id === selectedConversation)?.subject}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Messages */}
                  <div className="flex-1 overflow-y-auto p-4 space-y-4">
                    {selectedMessages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.isProvider ? 'justify-start' : 'justify-end'}`}
                      >
                        <div
                          className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                            message.isProvider
                              ? 'bg-slate-100 dark:bg-slate-700 text-slate-900 dark:text-white'
                              : 'bg-blue-600 text-white'
                          }`}
                        >
                          <p className="text-sm">{message.content}</p>
                          <p className={`text-xs mt-1 ${
                            message.isProvider ? 'text-slate-500 dark:text-slate-400' : 'text-blue-100'
                          }`}>
                            {new Date(message.timestamp).toLocaleTimeString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Message Input */}
                  <div className="p-4 border-t border-slate-200 dark:border-slate-600/30">
                    <div className="flex items-end space-x-2">
                      <button className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300">
                        <Paperclip className="h-5 w-5" />
                      </button>
                      <div className="flex-1">
                        <textarea
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          placeholder="Type your message..."
                          rows={3}
                          className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 resize-none"
                        />
                      </div>
                      <button
                        onClick={handleSendMessage}
                        disabled={!newMessage.trim()}
                        className="p-3 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                      >
                        <Send className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex items-center justify-center">
                  <div className="text-center">
                    <MessageCircle className="h-12 w-12 mx-auto text-slate-400 mb-4" />
                    <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">
                      Select a conversation
                    </h3>
                    <p className="text-slate-600 dark:text-slate-400">
                      Choose a conversation from the left to view messages
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* New Message Modal */}
        {showNewMessageModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">New Message</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    To
                  </label>
                  <select className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700">
                    <option value="">Select recipient</option>
                    <option value="dr-johnson">Dr. Sarah Johnson</option>
                    <option value="nurse-lisa">Nurse Lisa Thompson</option>
                    <option value="dr-brown">Dr. Michael Brown</option>
                    <option value="billing">Billing Department</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Message subject"
                    className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Message
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Type your message..."
                    className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700 resize-none"
                  />
                </div>
              </div>
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowNewMessageModal(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg">
                  Send Message
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}; 