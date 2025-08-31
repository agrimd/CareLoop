import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft,
  DollarSign,
  CreditCard,
  Download,
  Calendar,
  AlertCircle,
  CheckCircle,
  Clock,
  Filter,
  Search,
  Plus,
  FileDown,
  Receipt
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const PatientBillingPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);

  // Mock data - in real app, this would come from your Supabase hooks
  const bills = [
    {
      id: '1',
      date: '2024-01-15',
      description: 'Annual Physical Exam',
      provider: 'Dr. Sarah Johnson',
      amount: 250.00,
      insurance_paid: 187.50,
      patient_balance: 62.50,
      status: 'pending',
      due_date: '2024-02-15'
    },
    {
      id: '2',
      date: '2024-01-08',
      description: 'Lab Work - Blood Panel',
      provider: 'Quest Diagnostics',
      amount: 180.00,
      insurance_paid: 144.00,
      patient_balance: 36.00,
      status: 'pending',
      due_date: '2024-02-08'
    },
    {
      id: '3',
      date: '2023-12-20',
      description: 'Prescription Refill',
      provider: 'CareLoop Pharmacy',
      amount: 45.00,
      insurance_paid: 35.00,
      patient_balance: 10.00,
      status: 'paid',
      due_date: '2024-01-20'
    },
    {
      id: '4',
      date: '2023-12-15',
      description: 'Follow-up Consultation',
      provider: 'Dr. Michael Brown',
      amount: 150.00,
      insurance_paid: 120.00,
      patient_balance: 30.00,
      status: 'paid',
      due_date: '2024-01-15'
    }
  ];

  const paymentHistory = [
    {
      id: '1',
      date: '2023-12-22',
      amount: 10.00,
      method: 'Credit Card ****1234',
      bill_id: '3',
      status: 'completed'
    },
    {
      id: '2',
      date: '2023-12-18',
      amount: 30.00,
      method: 'Bank Transfer',
      bill_id: '4',
      status: 'completed'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'paid':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'overdue':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      case 'processing':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'paid':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'overdue':
        return <AlertCircle className="h-4 w-4 text-red-500" />;
      case 'processing':
        return <Clock className="h-4 w-4 text-blue-500" />;
      default:
        return <DollarSign className="h-4 w-4 text-slate-500" />;
    }
  };

  const filteredBills = bills.filter(bill => {
    const matchesFilter = filter === 'all' || bill.status === filter;
    const matchesSearch = bill.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bill.provider.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const totalOutstanding = bills
    .filter(bill => bill.status === 'pending')
    .reduce((sum, bill) => sum + bill.patient_balance, 0);

  const totalPaid = bills
    .filter(bill => bill.status === 'paid')
    .reduce((sum, bill) => sum + bill.patient_balance, 0);

  // Download functionality for bills and receipts
  const downloadBill = (bill: any) => {
    setDownloadStatus(`Downloading bill for ${bill.description}...`);
    
    const invoice = generateInvoice(bill);
    const blob = new Blob([invoice], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Invoice_${bill.id}_${bill.date.replace(/-/g, '')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setTimeout(() => setDownloadStatus(null), 2000);
  };

  const downloadPaymentReceipt = (payment: any) => {
    setDownloadStatus(`Downloading payment receipt...`);
    
    const receipt = generatePaymentReceipt(payment);
    const blob = new Blob([receipt], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Payment_Receipt_${payment.id}_${payment.date.replace(/-/g, '')}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setTimeout(() => setDownloadStatus(null), 2000);
  };

  const downloadAllBillingRecords = () => {
    setDownloadStatus('Preparing complete billing summary...');
    
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString().replace(/\//g, '-');
    const summary = generateBillingSummary();
    
    const blob = new Blob([summary], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Complete_Billing_Summary_${patientName.replace(/\s+/g, '_')}_${currentDate}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    setTimeout(() => setDownloadStatus(null), 2000);
  };

  // Report generation functions
  const generateInvoice = (bill: any) => {
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString();
    
    return `
═══════════════════════════════════════════════════════════
                         MEDICAL INVOICE
═══════════════════════════════════════════════════════════

INVOICE #: ${bill.id.padStart(6, '0')}
DATE ISSUED: ${new Date(bill.date).toLocaleDateString()}
DUE DATE: ${new Date(bill.due_date).toLocaleDateString()}
PATIENT ID: ${user?.id || 'PAT001'}

BILL TO:
  ${patientName}
  Patient Portal User
  Healthcare Management System

SERVICE PROVIDER:
  ${bill.provider}
  Healthcare Services Division

═══════════════════════════════════════════════════════════
                        SERVICE DETAILS
═══════════════════════════════════════════════════════════

Service Description: ${bill.description}
Service Date: ${new Date(bill.date).toLocaleDateString()}
Provider: ${bill.provider}

CHARGES BREAKDOWN:
─────────────────────────────────────────────────────────
Total Service Amount:                     $${bill.amount.toFixed(2)}
Insurance Coverage:                      -$${bill.insurance_paid.toFixed(2)}
                                        ─────────────
PATIENT RESPONSIBILITY:                   $${bill.patient_balance.toFixed(2)}

═══════════════════════════════════════════════════════════
                      PAYMENT INFORMATION
═══════════════════════════════════════════════════════════

Payment Status: ${bill.status.toUpperCase()}
${bill.status === 'paid' ? 
`Payment Date: ${new Date(bill.date).toLocaleDateString()}
Payment Method: On File
Thank you for your prompt payment!` :
`Amount Due: $${bill.patient_balance.toFixed(2)}
Due Date: ${new Date(bill.due_date).toLocaleDateString()}

PAYMENT OPTIONS:
• Online at Patient Portal
• Phone: 1-800-PAY-BILL
• Mail: Healthcare Billing, PO Box 12345`}

═══════════════════════════════════════════════════════════
                       IMPORTANT NOTES
═══════════════════════════════════════════════════════════

• This invoice reflects services rendered and insurance processing
• Questions about insurance coverage? Contact your insurance provider
• Payment plans available - contact our billing department
• Keep this invoice for your records and tax purposes
• Late fees may apply to overdue balances

For billing questions, contact:
Phone: 1-800-BILLING
Email: billing@healthcare.com
Website: patientportal.healthcare.com

Generated on: ${currentDate}
Healthcare Management System - Billing Department
`;
  };

  const generatePaymentReceipt = (payment: any) => {
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString();
    const relatedBill = bills.find(b => b.id === payment.bill_id);
    
    return `
═══════════════════════════════════════════════════════════
                       PAYMENT RECEIPT
═══════════════════════════════════════════════════════════

RECEIPT #: RCP${payment.id.padStart(6, '0')}
PAYMENT DATE: ${new Date(payment.date).toLocaleDateString()}
TRANSACTION ID: TXN${payment.id}${payment.date.replace(/-/g, '')}

PAID BY:
  ${patientName}
  Patient Portal User

═══════════════════════════════════════════════════════════
                      PAYMENT DETAILS
═══════════════════════════════════════════════════════════

Payment Amount:                           $${payment.amount.toFixed(2)}
Payment Method:                           ${payment.method}
Payment Status:                           ${payment.status.toUpperCase()}
Processing Date:                          ${new Date(payment.date).toLocaleDateString()}

${relatedBill ? `
APPLIED TO INVOICE:
Invoice #: ${relatedBill.id.padStart(6, '0')}
Service: ${relatedBill.description}
Service Date: ${new Date(relatedBill.date).toLocaleDateString()}
Provider: ${relatedBill.provider}` : ''}

═══════════════════════════════════════════════════════════
                    TRANSACTION SUMMARY
═══════════════════════════════════════════════════════════

✓ Payment Successfully Processed
✓ Funds Applied to Account
✓ Receipt Generated and Sent
✓ Account Balance Updated

CONFIRMATION:
Your payment of $${payment.amount.toFixed(2)} has been successfully 
processed and applied to your account. Thank you for your payment!

═══════════════════════════════════════════════════════════
                      IMPORTANT NOTES
═══════════════════════════════════════════════════════════

• Keep this receipt for your records and tax purposes
• Payment processing typically takes 1-2 business days
• Refunds, if applicable, are processed within 5-7 business days
• For payment questions, contact our billing department

Customer Service:
Phone: 1-800-PAY-HELP
Email: payments@healthcare.com
Hours: Monday-Friday, 8 AM - 6 PM EST

Generated on: ${currentDate}
Healthcare Management System - Payment Processing
`;
  };

  const generateBillingSummary = () => {
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString();
    const currentYear = new Date().getFullYear();
    
    return `
═══════════════════════════════════════════════════════════
                    COMPLETE BILLING SUMMARY
═══════════════════════════════════════════════════════════

PATIENT: ${patientName}
REPORT PERIOD: ${currentYear}
GENERATED: ${currentDate}

═══════════════════════════════════════════════════════════
                      ACCOUNT OVERVIEW
═══════════════════════════════════════════════════════════

Total Bills This Year:                   ${bills.length}
Outstanding Balance:                      $${totalOutstanding.toFixed(2)}
Total Paid This Year:                     $${totalPaid.toFixed(2)}
Total Billed Amount:                      $${bills.reduce((sum, bill) => sum + bill.amount, 0).toFixed(2)}
Insurance Coverage:                       $${bills.reduce((sum, bill) => sum + bill.insurance_paid, 0).toFixed(2)}

BILL STATUS BREAKDOWN:
• Paid Bills: ${bills.filter(b => b.status === 'paid').length}
• Pending Bills: ${bills.filter(b => b.status === 'pending').length}
• Overdue Bills: ${bills.filter(b => b.status === 'overdue').length}

═══════════════════════════════════════════════════════════
                       DETAILED BILLS
═══════════════════════════════════════════════════════════

${bills.map((bill, index) => `
BILL ${index + 1}: ${bill.description}
─────────────────────────────────────────────────────────
Invoice #: ${bill.id.padStart(6, '0')}
Service Date: ${new Date(bill.date).toLocaleDateString()}
Provider: ${bill.provider}
Total Amount: $${bill.amount.toFixed(2)}
Insurance Paid: $${bill.insurance_paid.toFixed(2)}
Patient Balance: $${bill.patient_balance.toFixed(2)}
Status: ${bill.status.toUpperCase()}
${bill.status === 'pending' ? `Due Date: ${new Date(bill.due_date).toLocaleDateString()}` : ''}
`).join('')}

═══════════════════════════════════════════════════════════
                      PAYMENT HISTORY
═══════════════════════════════════════════════════════════

Total Payments Made: ${paymentHistory.length}
Total Amount Paid: $${paymentHistory.reduce((sum, payment) => sum + payment.amount, 0).toFixed(2)}

${paymentHistory.map((payment, index) => `
PAYMENT ${index + 1}:
Payment Date: ${new Date(payment.date).toLocaleDateString()}
Amount: $${payment.amount.toFixed(2)}
Method: ${payment.method}
Status: ${payment.status.toUpperCase()}
Receipt #: RCP${payment.id.padStart(6, '0')}
`).join('')}

═══════════════════════════════════════════════════════════
                     ANNUAL TAX SUMMARY
═══════════════════════════════════════════════════════════

For tax year ${currentYear}:

Total Medical Expenses Paid:              $${paymentHistory.reduce((sum, p) => sum + p.amount, 0).toFixed(2)}
Insurance Reimbursements:                 $${bills.reduce((sum, bill) => sum + bill.insurance_paid, 0).toFixed(2)}
Out-of-Pocket Medical Expenses:          $${bills.reduce((sum, bill) => sum + bill.patient_balance, 0).toFixed(2)}

Note: Consult with your tax advisor for deductibility of medical expenses.

═══════════════════════════════════════════════════════════
                        IMPORTANT NOTES
═══════════════════════════════════════════════════════════

• This summary includes all billing activity for the specified period
• Individual invoices and receipts are available for download separately
• Keep all medical receipts and invoices for tax and insurance purposes
• Contact billing department with any questions or discrepancies

CONTACT INFORMATION:
Billing Department: 1-800-BILLING
Patient Services: 1-800-PATIENT
Online Portal: patientportal.healthcare.com

Generated on: ${currentDate}
Healthcare Management System - Complete Billing Summary
`;
  };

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
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Billing & Payments</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                Manage your healthcare bills and payment history
              </p>
            </div>
            <div className="flex items-center space-x-3">
              <button
                onClick={() => downloadAllBillingRecords()}
                className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
                title="Download complete billing summary"
              >
                <FileDown className="h-4 w-4" />
                <span>Download All ({bills.length + paymentHistory.length})</span>
              </button>
              <button
                onClick={() => setShowPaymentModal(true)}
                className="inline-flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors"
              >
                <Plus className="h-4 w-4" />
                <span>Make Payment</span>
              </button>
            </div>
          </div>
        </div>

        {/* Download Status Notification */}
        {downloadStatus && (
          <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <Download className="h-5 w-5 text-blue-600 dark:text-blue-400 animate-bounce" />
              </div>
              <p className="text-blue-800 dark:text-blue-200 font-medium">{downloadStatus}</p>
            </div>
          </div>
        )}

        {/* Financial Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-red-100 dark:bg-red-900/30 rounded-lg">
                <AlertCircle className="h-6 w-6 text-red-600 dark:text-red-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Outstanding</h3>
                <p className="text-2xl font-bold text-red-600 dark:text-red-400">${totalOutstanding.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Paid This Year</h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">${totalPaid.toFixed(2)}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <DollarSign className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Total Bills</h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{bills.length}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Filters and Search */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search bills..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-slate-500" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              <option value="all">All Bills</option>
              <option value="pending">Pending</option>
              <option value="paid">Paid</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>

        {/* Bills List */}
        <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl shadow-lg overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-600/30">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Bills</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-slate-50 dark:bg-slate-700/30">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Service</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Amount</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Your Balance</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-600">
                {filteredBills.map((bill) => (
                  <tr key={bill.id} className="hover:bg-slate-50 dark:hover:bg-slate-700/20">
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-sm font-medium text-slate-900 dark:text-white">{bill.description}</div>
                        <div className="text-sm text-slate-500 dark:text-slate-400">{bill.provider}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900 dark:text-white">{new Date(bill.date).toLocaleDateString()}</div>
                      {bill.status === 'pending' && (
                        <div className="text-xs text-slate-500 dark:text-slate-400">Due: {new Date(bill.due_date).toLocaleDateString()}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900 dark:text-white">${bill.amount.toFixed(2)}</div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">Insurance: ${bill.insurance_paid.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900 dark:text-white">${bill.patient_balance.toFixed(2)}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(bill.status)}`}>
                        {getStatusIcon(bill.status)}
                        <span className="ml-1 capitalize">{bill.status}</span>
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex items-center space-x-2">
                        {bill.status === 'pending' && (
                          <button className="text-blue-600 hover:text-blue-900 dark:text-blue-400 dark:hover:text-blue-300">
                            Pay Now
                          </button>
                        )}
                        <button 
                          onClick={() => downloadBill(bill)}
                          className="group text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-200 transition-all duration-200"
                          title={`Download ${bill.status === 'paid' ? 'receipt' : 'invoice'} (.txt file)`}
                        >
                          <Download className="h-4 w-4 group-hover:animate-pulse" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Payment History */}
        <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl shadow-lg overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 dark:border-slate-600/30">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Payment History</h3>
          </div>
          
          <div className="p-6">
            <div className="space-y-4">
              {paymentHistory.map((payment) => (
                <div key={payment.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg">
                      <CheckCircle className="h-4 w-4 text-green-600 dark:text-green-400" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900 dark:text-white">
                        Payment of ${payment.amount.toFixed(2)}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">
                        {new Date(payment.date).toLocaleDateString()} • {payment.method}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300">
                      Completed
                    </span>
                    <button 
                      onClick={() => downloadPaymentReceipt(payment)}
                      className="group p-2 text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-200 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200 hover:scale-110"
                      title="Download payment receipt (.txt file)"
                    >
                      <Receipt className="h-4 w-4 group-hover:animate-pulse" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white dark:bg-slate-800 rounded-xl max-w-md w-full p-6">
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4">Make a Payment</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Outstanding Balance
                  </label>
                  <div className="text-2xl font-bold text-green-600 dark:text-green-400">
                    ${totalOutstanding.toFixed(2)}
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Payment Amount
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    max={totalOutstanding}
                    placeholder="0.00"
                    className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">
                    Payment Method
                  </label>
                  <select className="w-full p-3 border border-slate-300 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-slate-700">
                    <option value="">Select payment method</option>
                    <option value="card">Credit/Debit Card</option>
                    <option value="bank">Bank Transfer</option>
                    <option value="ach">ACH Payment</option>
                  </select>
                </div>
              </div>
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="px-4 py-2 text-slate-600 dark:text-slate-400 hover:text-slate-800 dark:hover:text-slate-200"
                >
                  Cancel
                </button>
                <button className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg">
                  Continue to Payment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}; 