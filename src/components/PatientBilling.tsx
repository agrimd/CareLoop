import React, { useState } from 'react';
import { CreditCard, MessageSquare, Calendar, DollarSign, FileText, Send, Plus, AlertCircle } from 'lucide-react';

export const PatientBilling: React.FC = () => {
  const [selectedInquiry, setSelectedInquiry] = useState<string | null>(null);
  const [newInquiry, setNewInquiry] = useState({
    subject: '',
    message: '',
    category: 'billing-question'
  });
  const [showNewInquiry, setShowNewInquiry] = useState(false);

  const mockBills = [
    {
      id: '1',
      date: new Date('2024-01-15'),
      description: 'Office Visit - Dr. Martinez',
      amount: 125.50,
      status: 'outstanding',
      dueDate: new Date('2024-02-15')
    },
    {
      id: '2',
      date: new Date('2024-01-10'),
      description: 'Lab Work - Blood Panel',
      amount: 89.00,
      status: 'paid',
      paidDate: new Date('2024-01-20')
    },
    {
      id: '3',
      date: new Date('2024-01-05'),
      description: 'Prescription - Metformin',
      amount: 15.75,
      status: 'paid',
      paidDate: new Date('2024-01-06')
    }
  ];

  const mockInquiries = [
    {
      id: '1',
      subject: 'Question about insurance coverage',
      category: 'insurance-claim',
      status: 'open',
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
      subject: 'Payment plan request',
      category: 'payment-plan',
      status: 'resolved',
      createdAt: new Date('2024-01-10'),
      lastResponse: new Date('2024-01-12'),
      responses: [
        {
          id: '2',
          message: 'I would like to set up a payment plan for my outstanding balance. What options are available?',
          isFromPatient: true,
          createdAt: new Date('2024-01-10'),
          createdBy: 'Sarah Williams'
        },
        {
          id: '3',
          message: 'Hi Sarah, we can set up a 3-month payment plan for your balance. I\'ll send you the paperwork to sign.',
          isFromPatient: false,
          createdAt: new Date('2024-01-12'),
          createdBy: 'Billing Department'
        }
      ]
    }
  ];

  const handleSubmitInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle inquiry submission
    setShowNewInquiry(false);
    setNewInquiry({ subject: '', message: '', category: 'billing-question' });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'outstanding':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'pending':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  const getInquiryStatusColor = (status: string) => {
    switch (status) {
      case 'resolved':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'open':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'in-progress':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">Billing & Payments</h2>
          <p className="text-slate-400 mt-1">Manage your bills and ask billing questions</p>
        </div>
        
        <button
          onClick={() => setShowNewInquiry(true)}
          className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 hover:shadow-lg hover:shadow-teal-500/25"
        >
          <MessageSquare className="h-4 w-4" />
          <span>Ask Question</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Bills Section */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <CreditCard className="h-5 w-5 text-teal-400" />
              <span>Recent Bills</span>
            </h3>
            
            <div className="space-y-4">
              {mockBills.map(bill => (
                <div key={bill.id} className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white text-sm">{bill.description}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(bill.status)}`}>
                      {bill.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-sm">
                    <div className="text-slate-400">
                      <div className="flex items-center space-x-1 mb-1">
                        <Calendar className="h-3 w-3" />
                        <span>{bill.date.toLocaleDateString()}</span>
                      </div>
                      {bill.status === 'outstanding' && bill.dueDate && (
                        <div className="text-red-400 text-xs">
                          Due: {bill.dueDate.toLocaleDateString()}
                        </div>
                      )}
                      {bill.status === 'paid' && bill.paidDate && (
                        <div className="text-green-400 text-xs">
                          Paid: {bill.paidDate.toLocaleDateString()}
                        </div>
                      )}
                    </div>
                    <div className="text-right">
                      <div className="text-lg font-bold text-white">${bill.amount.toFixed(2)}</div>
                      {bill.status === 'outstanding' && (
                        <button className="text-xs text-teal-400 hover:text-teal-300 transition-colors">
                          Pay Now →
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 p-4 bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-xl">
              <div className="flex items-center space-x-2 mb-2">
                <AlertCircle className="h-5 w-5 text-red-400" />
                <span className="font-medium text-red-300">Outstanding Balance</span>
              </div>
              <div className="text-2xl font-bold text-white mb-2">$125.50</div>
              <button className="bg-gradient-to-r from-red-500 to-pink-600 hover:from-red-400 hover:to-pink-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                Pay Now
              </button>
            </div>
          </div>
        </div>

        {/* Billing Inquiries Section */}
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-cyan-400" />
              <span>Billing Questions</span>
            </h3>
            
            <div className="space-y-4">
              {mockInquiries.map(inquiry => (
                <div 
                  key={inquiry.id} 
                  className="p-4 bg-slate-700/30 rounded-xl border border-slate-600/30 cursor-pointer hover:bg-slate-700/50 transition-all duration-200"
                  onClick={() => setSelectedInquiry(selectedInquiry === inquiry.id ? null : inquiry.id)}
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-white text-sm">{inquiry.subject}</h4>
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getInquiryStatusColor(inquiry.status)}`}>
                      {inquiry.status}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="capitalize">{inquiry.category.replace('-', ' ')}</span>
                    <span>{inquiry.createdAt.toLocaleDateString()}</span>
                  </div>

                  {selectedInquiry === inquiry.id && (
                    <div className="mt-4 pt-4 border-t border-slate-600/30">
                      <div className="space-y-3 max-h-60 overflow-y-auto">
                        {inquiry.responses.map(response => (
                          <div 
                            key={response.id}
                            className={`p-3 rounded-lg ${
                              response.isFromPatient 
                                ? 'bg-teal-500/10 border border-teal-500/30 ml-4' 
                                : 'bg-blue-500/10 border border-blue-500/30 mr-4'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1">
                              <span className="text-xs font-medium text-white">{response.createdBy}</span>
                              <span className="text-xs text-slate-400">{response.createdAt.toLocaleDateString()}</span>
                            </div>
                            <p className="text-sm text-slate-300">{response.message}</p>
                          </div>
                        ))}
                      </div>
                      
                      {inquiry.status === 'open' && (
                        <div className="mt-3 flex space-x-2">
                          <input
                            type="text"
                            placeholder="Type your response..."
                            className="flex-1 px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-sm text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                          />
                          <button className="bg-teal-500 hover:bg-teal-400 text-white px-3 py-2 rounded-lg text-sm transition-colors">
                            <Send className="h-4 w-4" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* New Inquiry Modal */}
      {showNewInquiry && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl shadow-2xl max-w-md w-full border border-slate-600/50">
            <div className="flex items-center justify-between p-6 border-b border-slate-600/50">
              <h3 className="text-lg font-semibold text-white">Ask a Billing Question</h3>
              <button
                onClick={() => setShowNewInquiry(false)}
                className="text-slate-400 hover:text-white transition-colors"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleSubmitInquiry} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Category</label>
                <select
                  value={newInquiry.category}
                  onChange={(e) => setNewInquiry(prev => ({ ...prev, category: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                >
                  <option value="billing-question">Billing Question</option>
                  <option value="insurance-claim">Insurance Claim</option>
                  <option value="payment-plan">Payment Plan</option>
                  <option value="dispute">Billing Dispute</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                <input
                  type="text"
                  value={newInquiry.subject}
                  onChange={(e) => setNewInquiry(prev => ({ ...prev, subject: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  placeholder="Brief description of your question"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea
                  value={newInquiry.message}
                  onChange={(e) => setNewInquiry(prev => ({ ...prev, message: e.target.value }))}
                  rows={4}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  placeholder="Please provide details about your billing question..."
                  required
                />
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowNewInquiry(false)}
                  className="px-4 py-2 text-slate-300 bg-slate-700/50 border border-slate-600/50 rounded-lg hover:bg-slate-600/50 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white rounded-lg transition-all duration-200 flex items-center space-x-2"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Question</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};