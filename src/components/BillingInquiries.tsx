import React, { useState } from 'react';
import { MessageSquare, Send, Calendar, User, AlertCircle, CheckCircle, Clock, Filter } from 'lucide-react';

export const BillingInquiries: React.FC = () => {
  const [selectedInquiry, setSelectedInquiry] = useState<string | null>(null);
  const [newResponse, setNewResponse] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');

  const mockInquiries = [
    {
      id: '1',
      patientName: 'Sarah Williams',
      patientMRN: 'MRN012345',
      subject: 'Insurance coverage question',
      category: 'insurance-claim',
      status: 'open',
      priority: 'medium',
      createdAt: new Date('2024-01-16'),
      lastResponse: new Date('2024-01-16'),
      responses: [
        {
          id: '1',
          message: 'Hi, I have a question about my recent lab work bill. My insurance should have covered 80% but I was charged the full amount. Can you help me understand why?',
          isFromPatient: true,
          createdAt: new Date('2024-01-16'),
          createdBy: 'Sarah Williams'
        }
      ]
    },
    {
      id: '2',
      patientName: 'Michael Brown',
      patientMRN: 'MRN067890',
      subject: 'Payment plan request',
      category: 'payment-plan',
      status: 'in-progress',
      priority: 'low',
      createdAt: new Date('2024-01-15'),
      lastResponse: new Date('2024-01-15'),
      responses: [
        {
          id: '2',
          message: 'I would like to set up a payment plan for my outstanding balance of $450. What options are available?',
          isFromPatient: true,
          createdAt: new Date('2024-01-15'),
          createdBy: 'Michael Brown'
        },
        {
          id: '3',
          message: 'Hi Michael, we can offer you a 6-month payment plan with no interest. I\'ll send you the paperwork to review and sign.',
          isFromPatient: false,
          createdAt: new Date('2024-01-15'),
          create: 'Billing Department'
        }
      ]
    },
    {
      id: '3',
      patientName: 'Lisa Thompson',
      patientMRN: 'MRN054321',
      subject: 'Billing dispute - duplicate charge',
      category: 'dispute',
      status: 'resolved',
      priority: 'high',
      createdAt: new Date('2024-01-14'),
      lastResponse: new Date('2024-01-14'),
      responses: [
        {
          id: '4',
          message: 'I was charged twice for the same office visit on January 10th. Please review and correct this error.',
          isFromPatient: true,
          createdAt: new Date('2024-01-14'),
          createdBy: 'Lisa Thompson'
        },
        {
          id: '5',
          message: 'Thank you for bringing this to our attention. I\'ve reviewed your account and found the duplicate charge. It has been removed and you should see a credit on your next statement.',
          isFromPatient: false,
          createdAt: new Date('2024-01-14'),
          createdBy: 'Billing Manager'
        }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'open':
        return 'bg-blue-500/20 text-blue-700 dark:text-blue-300 border-blue-500/30';
      case 'in-progress':
        return 'bg-yellow-500/20 text-yellow-700 dark:text-yellow-300 border-yellow-500/30';
      case 'resolved':
        return 'bg-green-500/20 text-green-700 dark:text-green-300 border-green-500/30';
      case 'closed':
        return 'bg-slate-500/20 text-slate-700 dark:text-slate-300 border-slate-500/30';
      default:
        return 'bg-slate-500/20 text-slate-700 dark:text-slate-300 border-slate-500/30';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <AlertCircle className="h-4 w-4 text-red-600 dark:text-red-400" />;
      case 'medium':
        return <Clock className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />;
      case 'low':
        return <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />;
      default:
        return <Clock className="h-4 w-4 text-slate-600 dark:text-slate-400" />;
    }
  };

  const filteredInquiries = filterStatus === 'all' 
    ? mockInquiries 
    : mockInquiries.filter(inquiry => inquiry.status === filterStatus);

  const selectedInquiryData = mockInquiries.find(i => i.id === selectedInquiry);

  const handleSendResponse = (e: React.FormEvent) => {
    e.preventDefault();
    if (newResponse.trim()) {
      // Handle sending response
      setNewResponse('');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">Billing Inquiries</h2>
          <p className="text-slate-700 dark:text-slate-200 mt-1">Manage patient billing questions and requests</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          >
            <option value="all">All Inquiries</option>
            <option value="open">Open</option>
            <option value="in-progress">In Progress</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Inquiries List */}
        <div className="lg:col-span-1 space-y-4">
          {filteredInquiries.map(inquiry => (
            <div
              key={inquiry.id}
              onClick={() => setSelectedInquiry(inquiry.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedInquiry === inquiry.id
                  ? 'bg-cyan-500/10 border-cyan-500/30 shadow-lg'
                  : 'bg-white/90 dark:bg-slate-800/50 border-slate-200 dark:border-slate-600/30 hover:bg-slate-100 dark:hover:bg-slate-700/50 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <MessageSquare className="h-5 w-5 text-cyan-600 dark:text-cyan-400" />
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white text-sm">{inquiry.subject}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400">{inquiry.patientName}</p>
                  </div>
                </div>
                {getPriorityIcon(inquiry.priority)}
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(inquiry.status)}`}>
                  {inquiry.status.replace('-', ' ')}
                </span>
                <span className="text-xs text-slate-600 dark:text-slate-400">{inquiry.createdAt.toLocaleDateString()}</span>
              </div>
              
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
                <span className="capitalize">{inquiry.category.replace('-', ' ')}</span>
                <span>{inquiry.responses.length} messages</span>
              </div>
            </div>
          ))}
        </div>

        {/* Inquiry Detail */}
        <div className="lg:col-span-2">
          {selectedInquiryData ? (
            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{selectedInquiryData.subject}</h3>
                  <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400 mt-1">
                    <span>{selectedInquiryData.patientName}</span>
                    <span>{selectedInquiryData.patientMRN}</span>
                    <span>{selectedInquiryData.createdAt.toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(selectedInquiryData.status)}`}>
                    {selectedInquiryData.status.replace('-', ' ')}
                  </span>
                  {getPriorityIcon(selectedInquiryData.priority)}
                </div>
              </div>

              {/* Messages */}
              <div className="mb-6">
                <div className="space-y-4 max-h-96 overflow-y-auto">
                  {selectedInquiryData.responses.map(response => (
                    <div 
                      key={response.id}
                      className={`p-4 rounded-xl ${
                        response.isFromPatient 
                          ? 'bg-blue-500/10 border border-blue-500/30 ml-8' 
                          : 'bg-cyan-500/10 border border-cyan-500/30 mr-8'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <User className="h-4 w-4 text-slate-600 dark:text-slate-400" />
                          <span className="text-sm font-medium text-slate-900 dark:text-white">{response.createdBy}</span>
                        </div>
                        <span className="text-xs text-slate-600 dark:text-slate-400">{response.createdAt.toLocaleDateString()}</span>
                      </div>
                      <p className="text-sm text-slate-700 dark:text-slate-300">{response.message}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Response Form */}
              {selectedInquiryData.status !== 'resolved' && selectedInquiryData.status !== 'closed' && (
                <form onSubmit={handleSendResponse} className="border-t border-slate-200 dark:border-slate-600/30 pt-6">
                  <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Send Response</h4>
                  <div className="space-y-3">
                    <textarea
                      value={newResponse}
                      onChange={(e) => setNewResponse(e.target.value)}
                      rows={4}
                      className="w-full px-4 py-3 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                      placeholder="Type your response to the patient..."
                      required
                    />
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <select className="px-3 py-2 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500/50">
                        <option value="in-progress">Mark as In Progress</option>
                        <option value="resolved">Mark as Resolved</option>
                        <option value="open">Keep Open</option>
                      </select>
                    </div>
                    
                    <button
                      type="submit"
                      className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2"
                    >
                      <Send className="h-4 w-4" />
                      <span>Send Response</span>
                    </button>
                  </div>
                </div>
              </form>
              )}

              {/* Resolved Status */}
              {selectedInquiryData.status === 'resolved' && (
                <div className="border-t border-slate-200 dark:border-slate-600/30 pt-6">
                  <div className="flex items-center space-x-2 text-green-600 dark:text-green-400">
                    <CheckCircle className="h-5 w-5" />
                    <span className="font-medium">This inquiry has been resolved</span>
                  </div>
                  <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                    Last updated on {selectedInquiryData.lastResponse.toLocaleDateString()}
                  </p>
                </div>
              )}
            </div>
          ) : (
            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-12 text-center">
              <MessageSquare className="h-12 w-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-700 dark:text-slate-300 mb-2">Select an Inquiry</h3>
              <p className="text-slate-600 dark:text-slate-400">Choose a billing inquiry from the list to view and respond</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};