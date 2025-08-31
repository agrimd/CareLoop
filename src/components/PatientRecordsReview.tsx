import React, { useState } from 'react';
import { FileText, Image, Calendar, Eye, Download, MessageSquare, CheckCircle, Clock, AlertTriangle } from 'lucide-react';

export const PatientRecordsReview: React.FC = () => {
  const [selectedRecord, setSelectedRecord] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');

  const mockRecords = [
    {
      id: '1',
      patientName: 'Sarah Williams',
      patientMRN: 'MRN012345',
      title: 'Insurance Card - Updated',
      category: 'insurance',
      uploadedAt: new Date('2024-01-16'),
      status: 'pending-review',
      fileType: 'image',
      description: 'Patient uploaded new insurance card with updated policy information',
      urgency: 'medium'
    },
    {
      id: '2',
      patientName: 'Michael Brown',
      patientMRN: 'MRN067890',
      title: 'Lab Results from Outside Provider',
      category: 'lab-results',
      uploadedAt: new Date('2024-01-15'),
      status: 'reviewed',
      fileType: 'pdf',
      description: 'Recent cholesterol panel from Quest Diagnostics',
      reviewedBy: 'Dr. Martinez',
      reviewedAt: new Date('2024-01-15'),
      clinicNotes: 'Results reviewed. LDL slightly elevated, recommend dietary changes.',
      urgency: 'low'
    },
    {
      id: '3',
      patientName: 'Lisa Thompson',
      patientMRN: 'MRN054321',
      title: 'Prescription Bottle Photo',
      category: 'prescription',
      uploadedAt: new Date('2024-01-14'),
      status: 'requires-action',
      fileType: 'image',
      description: 'Patient asking about medication dosage discrepancy',
      urgency: 'high'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'reviewed':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'pending-review':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'requires-action':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  const getUrgencyIcon = (urgency: string) => {
    switch (urgency) {
      case 'high':
        return <AlertTriangle className="h-4 w-4 text-slate-500" />;
      case 'medium':
        return <Clock className="h-4 w-4 text-slate-500" />;
      case 'low':
        return <CheckCircle className="h-4 w-4 text-slate-500" />;
      default:
        return <Clock className="h-4 w-4 text-slate-500" />;
    }
  };

  const filteredRecords = filterStatus === 'all' 
    ? mockRecords 
    : mockRecords.filter(record => record.status === filterStatus);

  const selectedRecordData = mockRecords.find(r => r.id === selectedRecord);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Patient Records Review</h2>
          <p className="text-slate-700 mt-1">Review and manage patient-submitted documents</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
          >
            <option value="all">All Records</option>
            <option value="pending-review">Pending Review</option>
            <option value="requires-action">Requires Action</option>
            <option value="reviewed">Reviewed</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Records List */}
        <div className="lg:col-span-1 space-y-4">
          {filteredRecords.map(record => (
            <div
              key={record.id}
              onClick={() => setSelectedRecord(record.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedRecord === record.id
                  ? 'bg-cyan-500/10 border-cyan-500/30'
                  : 'bg-white/70 dark:bg-slate-800/50 border-slate-200 dark:border-slate-600/30 hover:bg-slate-100 dark:hover:bg-slate-700/30'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  {record.fileType === 'image' ? (
                    <Image className="h-5 w-5 text-cyan-400" />
                  ) : (
                    <FileText className="h-5 w-5 text-blue-400" />
                  )}
                  <div>
                    <h4 className="font-medium text-slate-900 dark:text-white text-sm">{record.title}</h4>
                    <p className="text-xs text-slate-700 dark:text-slate-200">{record.patientName}</p>
                  </div>
                </div>
                {getUrgencyIcon(record.urgency)}
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(record.status)}`}>
                  {record.status.replace('-', ' ')}
                </span>
                <span className="text-xs text-slate-600 dark:text-slate-400">{record.uploadedAt.toLocaleDateString()}</span>
              </div>
              
              <p className="text-xs text-slate-700 dark:text-slate-200 line-clamp-2">{record.description}</p>
            </div>
          ))}
        </div>

        {/* Record Detail */}
        <div className="lg:col-span-2">
          {selectedRecordData ? (
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{selectedRecordData.title}</h3>
                  <div className="flex items-center space-x-4 text-sm text-slate-700 dark:text-slate-200 mt-1">
                    <span>{selectedRecordData.patientName}</span>
                    <span>{selectedRecordData.patientMRN}</span>
                    <span>{selectedRecordData.uploadedAt.toLocaleDateString()}</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(selectedRecordData.status)}`}>
                    {selectedRecordData.status.replace('-', ' ')}
                  </span>
                  {getUrgencyIcon(selectedRecordData.urgency)}
                </div>
              </div>

              {/* Document Preview */}
              <div className="mb-6">
                <div className="bg-slate-100 dark:bg-slate-700/30 rounded-xl p-8 border border-slate-200 dark:border-slate-600/30 text-center">
                  {selectedRecordData.fileType === 'image' ? (
                    <Image className="h-16 w-16 text-slate-600 dark:text-slate-400 mx-auto mb-4" />
                  ) : (
                    <FileText className="h-16 w-16 text-slate-600 dark:text-slate-400 mx-auto mb-4" />
                  )}
                  <p className="text-slate-700 dark:text-slate-200 mb-4">{selectedRecordData.description}</p>
                  <div className="flex items-center justify-center space-x-3">
                    <button className="bg-cyan-500 hover:bg-cyan-400 text-slate-800 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2">
                      <Eye className="h-4 w-4" />
                      <span>View Document</span>
                    </button>
                    <button className="bg-slate-50 dark:bg-slate-700/50 hover:bg-slate-600/50 text-slate-700 dark:text-slate-200 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2">
                      <Download className="h-4 w-4" />
                      <span>Download</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Review Status */}
              {selectedRecordData.status === 'reviewed' && selectedRecordData.clinicNotes && (
                <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-xl">
                  <div className="flex items-center space-x-2 mb-2">
                    <CheckCircle className="h-5 w-5 text-green-400" />
                    <span className="font-medium text-green-300">Reviewed by {selectedRecordData.reviewedBy}</span>
                    <span className="text-xs text-slate-700 dark:text-slate-200">
                      on {selectedRecordData.reviewedAt?.toLocaleDateString()}
                    </span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-200">{selectedRecordData.clinicNotes}</p>
                </div>
              )}

              {/* Action Buttons */}
              {selectedRecordData.status === 'pending-review' && (
                <div className="flex items-center space-x-3 mb-6">
                  <button className="flex-1 bg-green-500 hover:bg-green-400 text-slate-800 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2">
                    <CheckCircle className="h-4 w-4" />
                    <span>Mark as Reviewed</span>
                  </button>
                  <button className="flex-1 bg-red-500 hover:bg-red-400 text-slate-800 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-center space-x-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span>Requires Action</span>
                  </button>
                </div>
              )}

              {/* Notes Section */}
              <div className="border-t border-slate-600/30 pt-6">
                <h4 className="text-sm font-medium text-slate-700 dark:text-slate-200 mb-3">Clinical Notes</h4>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 bg-slate-100 dark:bg-slate-700/30 border border-slate-200 dark:border-slate-600/30 rounded-xl text-slate-800 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50"
                  placeholder="Add clinical notes about this document..."
                  defaultValue={selectedRecordData.clinicNotes || ''}
                />
                
                <div className="flex items-center justify-between mt-3">
                  <button className="flex items-center space-x-2 text-slate-700 dark:text-slate-200 hover:text-slate-600 transition-colors">
                    <MessageSquare className="h-4 w-4" />
                    <span className="text-sm">Message Patient</span>
                  </button>
                  
                  <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-slate-800 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200">
                    Save Notes
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/70 dark:bg-slate-800/50 rounded-2xl border border-slate-200 dark:border-slate-600/30 p-12 text-center">
              <FileText className="h-12 w-12 text-slate-400 dark:text-slate-500 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900 dark:text-white">Select a Record</h3>
              <p className="text-slate-700 dark:text-slate-200">Choose a patient record from the list to review</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};