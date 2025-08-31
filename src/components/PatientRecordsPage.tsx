import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  FileText, 
  Download, 
  Eye, 
  Calendar,
  Filter,
  Search,
  CheckCircle,
  AlertTriangle,
  Clock,
  FileDown
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export const PatientRecordsPage: React.FC = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const [filter, setFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);

  // Mock data - in real app, this would come from your Supabase hooks
  const records = [
    {
      id: '1',
      title: 'Complete Blood Count (CBC)',
      category: 'lab-results',
      date: '2024-01-15',
      status: 'reviewed',
      provider: 'Dr. Sarah Johnson',
      description: 'Annual blood work panel',
      fileUrl: '#',
      results: {
        'White Blood Cells': { value: '6.2', unit: 'K/μL', normal: '4.0-11.0', status: 'normal' },
        'Red Blood Cells': { value: '4.5', unit: 'M/μL', normal: '4.2-5.4', status: 'normal' },
        'Hemoglobin': { value: '14.2', unit: 'g/dL', normal: '12.0-16.0', status: 'normal' },
        'Platelets': { value: '275', unit: 'K/μL', normal: '150-450', status: 'normal' }
      }
    },
    {
      id: '2',
      title: 'Chest X-Ray',
      category: 'imaging',
      date: '2024-01-10',
      status: 'pending-review',
      provider: 'Dr. Michael Brown',
      description: 'Routine chest imaging',
      fileUrl: '#',
      results: null
    },
    {
      id: '3',
      title: 'Lipid Panel',
      category: 'lab-results',
      date: '2024-01-08',
      status: 'reviewed',
      provider: 'Dr. Sarah Johnson',
      description: 'Cholesterol and lipid screening',
      fileUrl: '#',
      results: {
        'Total Cholesterol': { value: '195', unit: 'mg/dL', normal: '<200', status: 'normal' },
        'HDL Cholesterol': { value: '52', unit: 'mg/dL', normal: '>40', status: 'normal' },
        'LDL Cholesterol': { value: '118', unit: 'mg/dL', normal: '<100', status: 'borderline' },
        'Triglycerides': { value: '125', unit: 'mg/dL', normal: '<150', status: 'normal' }
      }
    },
    {
      id: '4',
      title: 'Prescription: Metformin',
      category: 'prescription',
      date: '2024-01-05',
      status: 'reviewed',
      provider: 'Dr. Sarah Johnson',
      description: 'Diabetes medication renewal',
      fileUrl: '#',
      results: null
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'reviewed':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'pending-review':
        return <Clock className="h-4 w-4 text-yellow-500" />;
      case 'requires-action':
        return <AlertTriangle className="h-4 w-4 text-red-500" />;
      default:
        return <FileText className="h-4 w-4 text-slate-500" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reviewed':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300';
      case 'pending-review':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300';
      case 'requires-action':
        return 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300';
      default:
        return 'bg-slate-100 text-slate-800 dark:bg-slate-700 dark:text-slate-300';
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'lab-results':
        return 'bg-blue-500';
      case 'imaging':
        return 'bg-purple-500';
      case 'prescription':
        return 'bg-green-500';
      case 'insurance':
        return 'bg-yellow-500';
      default:
        return 'bg-slate-500';
    }
  };

  const filteredRecords = records.filter(record => {
    const matchesFilter = filter === 'all' || record.category === filter;
    const matchesSearch = record.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         record.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Download functionality for different record types
  const downloadRecord = (record: any) => {
    setDownloadStatus(`Downloading ${record.title}...`);
    
    switch (record.category) {
      case 'lab-results':
        downloadLabResults(record);
        break;
      case 'imaging':
        downloadImagingReport(record);
        break;
      case 'prescription':
        downloadPrescription(record);
        break;
      default:
        downloadGenericRecord(record);
        break;
    }
    
    // Clear status after a delay
    setTimeout(() => setDownloadStatus(null), 2000);
  };

  const downloadLabResults = (record: any) => {
    const labReport = generateLabReport(record);
    const blob = new Blob([labReport], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${record.title.replace(/\s+/g, '_')}_${record.date}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadImagingReport = (record: any) => {
    const imagingReport = generateImagingReport(record);
    const blob = new Blob([imagingReport], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${record.title.replace(/\s+/g, '_')}_${record.date}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadPrescription = (record: any) => {
    const prescription = generatePrescription(record);
    const blob = new Blob([prescription], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${record.title.replace(/\s+/g, '_')}_${record.date}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadGenericRecord = (record: any) => {
    const report = generateGenericReport(record);
    const blob = new Blob([report], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `${record.title.replace(/\s+/g, '_')}_${record.date}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const downloadAllRecords = () => {
    setDownloadStatus('Preparing complete medical records...');
    
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString().replace(/\//g, '-');
    
    // Create a comprehensive report with all records
    let allRecordsReport = `
═══════════════════════════════════════════════════════════
                    COMPLETE MEDICAL RECORDS
═══════════════════════════════════════════════════════════

PATIENT: ${patientName}
REPORT GENERATED: ${new Date().toLocaleDateString()}
TOTAL RECORDS: ${records.length}

═══════════════════════════════════════════════════════════
                         RECORDS SUMMARY
═══════════════════════════════════════════════════════════

`;

    // Add summary by category
    const categories = [...new Set(records.map(r => r.category))];
    categories.forEach(category => {
      const categoryRecords = records.filter(r => r.category === category);
      allRecordsReport += `${category.replace('-', ' ').toUpperCase()}: ${categoryRecords.length} records\n`;
    });

    allRecordsReport += `
═══════════════════════════════════════════════════════════
                       DETAILED RECORDS
═══════════════════════════════════════════════════════════

`;

    // Add each record's details
    records.forEach((record, index) => {
      allRecordsReport += `
RECORD ${index + 1}: ${record.title}
─────────────────────────────────────────────────────────
Date: ${new Date(record.date).toLocaleDateString()}
Provider: ${record.provider}
Category: ${record.category.replace('-', ' ').toUpperCase()}
Status: ${record.status.toUpperCase()}
Description: ${record.description}

`;

      // Add lab results if available
      if (record.results) {
        allRecordsReport += `RESULTS:\n`;
        Object.entries(record.results).forEach(([test, result]: [string, any]) => {
          allRecordsReport += `  ${test}: ${result.value} ${result.unit} (Normal: ${result.normal}) - ${result.status.toUpperCase()}\n`;
        });
        allRecordsReport += `\n`;
      }
    });

    allRecordsReport += `
═══════════════════════════════════════════════════════════
                         IMPORTANT NOTES
═══════════════════════════════════════════════════════════

• This comprehensive report contains all your medical records on file
• Please review with your healthcare provider
• Individual detailed reports can be downloaded for each record separately
• Contact your healthcare provider with any questions or concerns
• Keep this report for your personal medical records

Generated on: ${new Date().toLocaleDateString()}
Healthcare Portal - Complete Medical Records
`;

    // Download the comprehensive report
    const blob = new Blob([allRecordsReport], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Complete_Medical_Records_${patientName.replace(/\s+/g, '_')}_${currentDate}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    
    // Clear status after download
    setTimeout(() => setDownloadStatus(null), 2000);
  };

  // Report generation functions
  const generateLabReport = (record: any) => {
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString();
    
    let report = `
═══════════════════════════════════════════════════════════
                    LABORATORY RESULTS REPORT
═══════════════════════════════════════════════════════════

PATIENT INFORMATION:
  Name: ${patientName}
  Date of Service: ${new Date(record.date).toLocaleDateString()}
  Provider: ${record.provider}
  
TEST INFORMATION:
  Test Name: ${record.title}
  Description: ${record.description}
  Status: ${record.status.toUpperCase()}
  Report Date: ${currentDate}

═══════════════════════════════════════════════════════════
                         TEST RESULTS
═══════════════════════════════════════════════════════════

`;

    if (record.results) {
      Object.entries(record.results).forEach(([test, result]: [string, any]) => {
        const status = result.status === 'normal' ? '✓ NORMAL' : 
                      result.status === 'borderline' ? '⚠ BORDERLINE' : '❌ ABNORMAL';
        
        report += `${test}:
  Result: ${result.value} ${result.unit}
  Reference Range: ${result.normal}
  Status: ${status}
  
`;
      });
    }

    report += `
═══════════════════════════════════════════════════════════
                    CLINICAL INTERPRETATION
═══════════════════════════════════════════════════════════

`;

    if (record.title.includes('CBC')) {
      report += `Your Complete Blood Count (CBC) results show:
- White Blood Cell count is within normal range, indicating no signs of infection
- Red Blood Cell count and Hemoglobin levels are normal, suggesting good oxygen-carrying capacity
- Platelet count is adequate for proper blood clotting

Overall Assessment: Your blood work appears normal and healthy.`;
    } else if (record.title.includes('Lipid')) {
      report += `Your Lipid Panel results indicate:
- Total Cholesterol is within recommended range
- HDL (Good) Cholesterol levels are healthy
- LDL (Bad) Cholesterol is slightly elevated - consider dietary modifications
- Triglycerides are within normal range

Recommendation: Continue current lifestyle and consider discussing dietary changes with your healthcare provider.`;
    }

    report += `

═══════════════════════════════════════════════════════════
                        IMPORTANT NOTES
═══════════════════════════════════════════════════════════

• This report is for informational purposes and should be reviewed with your healthcare provider
• Results may vary based on individual health conditions and medications
• Contact your healthcare provider if you have any questions or concerns
• Keep this report for your medical records

Generated on: ${currentDate}
Healthcare Portal - Patient Records System
`;

    return report;
  };

  const generateImagingReport = (record: any) => {
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString();
    
    return `
═══════════════════════════════════════════════════════════
                      IMAGING REPORT
═══════════════════════════════════════════════════════════

PATIENT INFORMATION:
  Name: ${patientName}
  Date of Service: ${new Date(record.date).toLocaleDateString()}
  Provider: ${record.provider}
  
IMAGING STUDY:
  Exam Type: ${record.title}
  Description: ${record.description}
  Status: ${record.status.toUpperCase()}
  Report Date: ${currentDate}

═══════════════════════════════════════════════════════════
                      IMAGING FINDINGS
═══════════════════════════════════════════════════════════

TECHNIQUE:
Standard ${record.title.toLowerCase()} was performed.

FINDINGS:
${record.title.includes('Chest X-Ray') ? 
`• Heart size and configuration appear normal
• Lungs are clear bilaterally with no evidence of acute disease
• No pneumothorax or pleural effusion identified
• Bony structures appear intact
• No acute abnormalities detected` :
`• Imaging study completed successfully
• Structures appear within normal limits
• No acute abnormalities identified
• Further evaluation may be recommended by your healthcare provider`}

IMPRESSION:
${record.status === 'reviewed' ? 'Normal study with no acute findings.' : 'Study pending final review by radiologist.'}

═══════════════════════════════════════════════════════════
                     RECOMMENDATIONS
═══════════════════════════════════════════════════════════

• Results should be correlated with clinical findings
• Follow up with your healthcare provider as needed
• Contact your provider if you experience any concerning symptoms

Generated on: ${currentDate}
Healthcare Portal - Imaging Department
`;
  };

  const generatePrescription = (record: any) => {
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString();
    
    return `
═══════════════════════════════════════════════════════════
                    PRESCRIPTION RECORD
═══════════════════════════════════════════════════════════

PATIENT INFORMATION:
  Name: ${patientName}
  Date Prescribed: ${new Date(record.date).toLocaleDateString()}
  Prescribing Provider: ${record.provider}
  
PRESCRIPTION DETAILS:
  Medication: ${record.title.replace('Prescription: ', '')}
  Description: ${record.description}
  Status: ${record.status.toUpperCase()}
  Record Date: ${currentDate}

═══════════════════════════════════════════════════════════
                    MEDICATION INFORMATION
═══════════════════════════════════════════════════════════

${record.title.includes('Metformin') ? 
`METFORMIN (Generic for Glucophage)
  Strength: 500mg
  Dosage Form: Tablet
  Quantity: 90 tablets
  Directions: Take 1 tablet twice daily with meals
  Refills: 5 refills remaining
  
INDICATION:
  Type 2 Diabetes Mellitus - Blood glucose control
  
IMPORTANT INFORMATION:
• Take with food to reduce stomach upset
• Monitor blood glucose levels regularly
• Report any unusual muscle pain or weakness
• Avoid excessive alcohol consumption
• Continue taking even if feeling well` :
`MEDICATION DETAILS:
  Medication: ${record.title.replace('Prescription: ', '')}
  Prescribed for: ${record.description}
  
INSTRUCTIONS:
• Follow dosage instructions provided by your healthcare provider
• Complete the full course of medication as prescribed
• Contact your provider if you experience side effects
• Do not stop taking medication without consulting your provider`}

═══════════════════════════════════════════════════════════
                      SAFETY INFORMATION
═══════════════════════════════════════════════════════════

• Keep all medications out of reach of children
• Store in a cool, dry place unless otherwise directed
• Do not share medications with others
• Dispose of unused medications properly
• Contact your healthcare provider with questions or concerns

Generated on: ${currentDate}
Healthcare Portal - Pharmacy Services
`;
  };

  const generateGenericReport = (record: any) => {
    const patientName = user?.firstName + ' ' + user?.lastName || 'Patient';
    const currentDate = new Date().toLocaleDateString();
    
    return `
═══════════════════════════════════════════════════════════
                    MEDICAL RECORD SUMMARY
═══════════════════════════════════════════════════════════

PATIENT INFORMATION:
  Name: ${patientName}
  Date of Service: ${new Date(record.date).toLocaleDateString()}
  Provider: ${record.provider}
  
RECORD DETAILS:
  Title: ${record.title}
  Category: ${record.category.replace('-', ' ').toUpperCase()}
  Description: ${record.description}
  Status: ${record.status.toUpperCase()}
  Report Date: ${currentDate}

═══════════════════════════════════════════════════════════
                         SUMMARY
═══════════════════════════════════════════════════════════

This medical record contains important information about your healthcare.
Please review this document and discuss any questions with your healthcare provider.

Record Type: ${record.category.replace('-', ' ')}
Service Date: ${new Date(record.date).toLocaleDateString()}
Current Status: ${record.status.replace('-', ' ')}

═══════════════════════════════════════════════════════════
                        NEXT STEPS
═══════════════════════════════════════════════════════════

• Review this information with your healthcare provider
• Keep this record for your personal medical files
• Contact your provider if you have questions or concerns
• Follow any specific instructions provided during your visit

Generated on: ${currentDate}
Healthcare Portal - Patient Records System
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
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white">My Medical Records</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-2">
                View your test results, imaging, and health documents
              </p>
            </div>
            <button
              onClick={() => downloadAllRecords()}
              className="inline-flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-105"
              title="Download complete medical records summary"
            >
              <FileDown className="h-4 w-4" />
              <span>Download All ({records.length})</span>
            </button>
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

        {/* Filters and Search */}
        <div className="mb-6 flex flex-col sm:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="text"
                placeholder="Search records..."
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
              <option value="all">All Records</option>
              <option value="lab-results">Lab Results</option>
              <option value="imaging">Imaging</option>
              <option value="prescription">Prescriptions</option>
              <option value="insurance">Insurance</option>
            </select>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Total Records</h3>
                <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{records.length}</p>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-green-100 dark:bg-green-900/30 rounded-lg">
                <CheckCircle className="h-6 w-6 text-green-600 dark:text-green-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Reviewed</h3>
                <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {records.filter(r => r.status === 'reviewed').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-yellow-100 dark:bg-yellow-900/30 rounded-lg">
                <Clock className="h-6 w-6 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Pending</h3>
                <p className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {records.filter(r => r.status === 'pending-review').length}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <div className="p-3 bg-purple-100 dark:bg-purple-900/30 rounded-lg">
                <Calendar className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white">This Month</h3>
                <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {records.filter(r => new Date(r.date).getMonth() === new Date().getMonth()).length}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Records List */}
        <div className="space-y-4">
          {filteredRecords.map((record) => (
            <div key={record.id} className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-200">
              <div className="flex items-start justify-between">
                <div className="flex items-start space-x-4">
                  <div className={`${getCategoryColor(record.category)} p-3 rounded-lg text-white`}>
                    <FileText className="h-6 w-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{record.title}</h3>
                      <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(record.status)}`}>
                        {getStatusIcon(record.status)}
                        <span className="ml-1">{record.status.replace('-', ' ')}</span>
                      </span>
                    </div>
                    <p className="text-slate-600 dark:text-slate-400 mb-2">{record.description}</p>
                    <div className="flex items-center space-x-4 text-sm text-slate-500 dark:text-slate-400">
                      <span>📅 {new Date(record.date).toLocaleDateString()}</span>
                      <span>👨‍⚕️ {record.provider}</span>
                      <span className="capitalize">📋 {record.category.replace('-', ' ')}</span>
                    </div>
                    
                    {/* Lab Results */}
                    {record.results && (
                      <div className="mt-4 p-4 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                        <h4 className="font-medium text-slate-900 dark:text-white mb-3">Results Summary</h4>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                          {Object.entries(record.results).map(([test, result]: [string, any]) => (
                            <div key={test} className="flex items-center justify-between p-2 bg-white dark:bg-slate-600/30 rounded">
                              <span className="text-sm font-medium text-slate-700 dark:text-slate-300">{test}</span>
                              <div className="text-right">
                                <span className="text-sm font-semibold text-slate-900 dark:text-white">
                                  {result.value} {result.unit}
                                </span>
                                <div className="text-xs text-slate-500 dark:text-slate-400">
                                  Normal: {result.normal}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button 
                    className="p-2 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-colors"
                    title="View details"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  <button 
                    onClick={() => downloadRecord(record)}
                    className="group p-2 text-blue-500 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-200 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-all duration-200 hover:scale-110"
                    title={`Download ${record.category.replace('-', ' ')} report (.txt file)`}
                  >
                    <Download className="h-4 w-4 group-hover:animate-pulse" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredRecords.length === 0 && (
          <div className="text-center py-12">
            <FileText className="h-12 w-12 mx-auto text-slate-400 mb-4" />
            <h3 className="text-lg font-medium text-slate-900 dark:text-white mb-2">No records found</h3>
            <p className="text-slate-600 dark:text-slate-400">
              {searchTerm ? 'Try adjusting your search or filter criteria.' : 'Your medical records will appear here.'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}; 