import React, { useState } from 'react';
import { FileText, Brain, CheckCircle, AlertTriangle, Clock, Eye, Download, User, Calendar, Zap, Upload, Filter, Search } from 'lucide-react';
import { DocumentIngestion as DocumentIngestionType, SuggestedUpdate, ExtractedDocumentData } from '../types';

export const DocumentIngestion: React.FC = () => {
  const [selectedDocument, setSelectedDocument] = useState<string | null>(null);
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterConfidence, setFilterConfidence] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const mockDocuments: DocumentIngestionType[] = [
    {
      id: '1',
      documentId: 'doc-001',
      patientId: 'patient-1',
      originalFileName: 'cardiology_consult_agrim_dogra.pdf',
      uploadedAt: new Date('2024-01-16T10:30:00'),
      processedAt: new Date('2024-01-16T10:32:00'),
      status: 'pending-review',
      confidence: 92,
      approved: false,
      extractedData: {
        documentType: 'specialist-note',
        provider: {
          name: 'Dr. Robert Chen',
          specialty: 'Cardiology',
          facility: 'Heart Center Medical Group',
          contact: '(555) 123-4567'
        },
        visitDate: new Date('2024-01-15'),
        diagnoses: ['Hypertensive heart disease', 'Left ventricular hypertrophy'],
        medications: [
          {
            name: 'Lisinopril',
            dosage: '20mg',
            frequency: 'daily',
            action: 'changed',
            confidence: 95
          },
          {
            name: 'Metoprolol',
            dosage: '50mg',
            frequency: 'twice daily',
            action: 'started',
            confidence: 88
          }
        ],
        labValues: [
          {
            testName: 'BNP',
            value: '450',
            unit: 'pg/mL',
            normalRange: '<100',
            status: 'abnormal',
            confidence: 96
          }
        ],
        procedures: ['Echocardiogram', 'EKG'],
        recommendations: [
          'Increase Lisinopril to 20mg daily',
          'Start Metoprolol 50mg BID',
          'Follow-up in 3 months',
          'Consider cardiac catheterization if symptoms worsen'
        ],
        followUpInstructions: [
          'Return to clinic in 3 months',
          'Monitor blood pressure daily',
          'Call if chest pain or shortness of breath'
        ],
        keyFindings: [
          'Mild left ventricular hypertrophy on echo',
          'Blood pressure remains elevated despite current therapy',
          'Patient reports occasional chest tightness with exertion'
        ]
      },
      suggestedUpdates: [
        {
          id: '1',
          category: 'diagnosis',
          action: 'add',
          description: 'Add new diagnosis: Hypertensive heart disease',
          suggestedValue: 'Hypertensive heart disease',
          confidence: 92,
          reasoning: 'New diagnosis documented in cardiology consult note',
          approved: false
        },
        {
          id: '2',
          category: 'medication',
          action: 'update',
          description: 'Update Lisinopril dosage',
          currentValue: '10mg daily',
          suggestedValue: '20mg daily',
          confidence: 95,
          reasoning: 'Cardiologist increased dose for better BP control',
          approved: false
        },
        {
          id: '3',
          category: 'medication',
          action: 'add',
          description: 'Add new medication: Metoprolol',
          suggestedValue: 'Metoprolol 50mg twice daily',
          confidence: 88,
          reasoning: 'New beta-blocker prescribed by cardiologist',
          approved: false
        }
      ]
    },
    {
      id: '2',
      documentId: 'doc-002',
      patientId: 'patient-2',
      originalFileName: 'dental_exam_michael_brown.pdf',
      uploadedAt: new Date('2024-01-15T14:20:00'),
      processedAt: new Date('2024-01-15T14:22:00'),
      status: 'completed',
      confidence: 78,
      approved: true,
      reviewedBy: 'Dr. Martinez',
      reviewedAt: new Date('2024-01-15T15:00:00'),
      extractedData: {
        documentType: 'dental-note',
        provider: {
          name: 'Dr. Lisa Dental',
          specialty: 'General Dentistry',
          facility: 'Smile Care Dental',
          contact: '(555) 987-6543'
        },
        visitDate: new Date('2024-01-14'),
        diagnoses: ['Gingivitis', 'Dental caries - tooth #18'],
        medications: [
          {
            name: 'Amoxicillin',
            dosage: '500mg',
            frequency: 'three times daily',
            action: 'started',
            confidence: 85
          }
        ],
        labValues: [],
        procedures: ['Dental cleaning', 'Filling - tooth #18'],
        recommendations: [
          'Improve oral hygiene',
          'Use fluoride toothpaste',
          'Return in 6 months for cleaning'
        ],
        followUpInstructions: [
          'Take antibiotics as prescribed',
          'Avoid hard foods for 24 hours',
          'Call if severe pain or swelling'
        ],
        keyFindings: [
          'Moderate gingivitis throughout',
          'Cavity filled in tooth #18',
          'Patient needs to improve oral hygiene'
        ]
      },
      suggestedUpdates: [
        {
          id: '4',
          category: 'medication',
          action: 'add',
          description: 'Add short-term antibiotic: Amoxicillin',
          suggestedValue: 'Amoxicillin 500mg TID x 7 days',
          confidence: 85,
          reasoning: 'Prescribed by dentist for post-procedure prophylaxis',
          approved: true
        }
      ]
    },
    {
      id: '3',
      documentId: 'doc-003',
      patientId: 'patient-1',
      originalFileName: 'ophthalmology_report_agrim_dogra.pdf',
      uploadedAt: new Date('2024-01-14T09:15:00'),
      processedAt: new Date('2024-01-14T09:18:00'),
      status: 'completed',
      confidence: 94,
      approved: true,
      reviewedBy: 'Dr. Martinez',
      reviewedAt: new Date('2024-01-14T11:30:00'),
      extractedData: {
        documentType: 'specialist-note',
        provider: {
          name: 'Dr. Sarah Eye',
          specialty: 'Ophthalmology',
          facility: 'Vision Care Center',
          contact: '(555) 456-7890'
        },
        visitDate: new Date('2024-01-12'),
        diagnoses: ['Diabetic retinopathy - mild'],
        medications: [],
        labValues: [],
        procedures: ['Dilated fundus exam', 'Retinal photography'],
        recommendations: [
          'Annual follow-up recommended',
          'Optimize diabetes control',
          'Monitor blood pressure'
        ],
        followUpInstructions: [
          'Return in 12 months for routine screening',
          'Call immediately if vision changes'
        ],
        keyFindings: [
          'Mild diabetic retinopathy present',
          'No macular edema',
          'Visual acuity 20/20 both eyes'
        ]
      },
      suggestedUpdates: [
        {
          id: '5',
          category: 'diagnosis',
          action: 'add',
          description: 'Add new diagnosis: Diabetic retinopathy - mild',
          suggestedValue: 'Diabetic retinopathy - mild',
          confidence: 94,
          reasoning: 'New diagnosis from ophthalmology examination',
          approved: true
        }
      ]
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'processing':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'pending-review':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'completed':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'failed':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  const getConfidenceColor = (confidence: number) => {
    if (confidence >= 90) return 'text-green-400';
    if (confidence >= 75) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getActionColor = (action: string) => {
    switch (action) {
      case 'add':
        return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'update':
        return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'flag-duplicate':
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      case 'flag-conflict':
        return 'bg-red-500/20 text-red-300 border-red-500/30';
      default:
        return 'bg-slate-500/20 text-slate-300 border-slate-500/30';
    }
  };

  const filteredDocuments = mockDocuments.filter(doc => {
    const matchesStatus = filterStatus === 'all' || doc.status === filterStatus;
    const matchesConfidence = filterConfidence === 'all' || 
      (filterConfidence === 'high' && doc.confidence >= 90) ||
      (filterConfidence === 'medium' && doc.confidence >= 75 && doc.confidence < 90) ||
      (filterConfidence === 'low' && doc.confidence < 75);
    const matchesSearch = searchTerm === '' || 
      doc.originalFileName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doc.extractedData.provider.name?.toLowerCase().includes(searchTerm.toLowerCase());
    
    return matchesStatus && matchesConfidence && matchesSearch;
  });

  const selectedDocumentData = mockDocuments.find(doc => doc.id === selectedDocument);

  const handleApproveUpdate = (documentId: string, updateId: string) => {
    console.log('Approving update:', { documentId, updateId });
  };

  const handleApproveAll = (documentId: string) => {
    console.log('Approving all updates for document:', documentId);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-slate-800 dark:text-white">Intelligent Document Ingestion</h2>
          <p className="text-slate-600 dark:text-slate-400 mt-1 font-medium">AI-powered document processing and chart updates</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 flex items-center space-x-2 hover:shadow-lg hover:shadow-teal-500/25">
            <Upload className="h-4 w-4" />
            <span>Upload Document</span>
          </button>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="mb-6 p-4 bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-xl border border-slate-200 dark:border-slate-600/30 shadow-sm">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-slate-600 dark:text-slate-400" />
            <span className="text-sm text-slate-700 dark:text-slate-300 font-medium">Filters:</span>
          </div>
          
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search documents..."
              className="pl-10 pr-4 py-2 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-sm text-slate-800 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
            />
          </div>
          
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
          >
            <option value="all">All Status</option>
            <option value="processing">Processing</option>
            <option value="pending-review">Pending Review</option>
            <option value="completed">Completed</option>
            <option value="failed">Failed</option>
          </select>
          
          <select
            value={filterConfidence}
            onChange={(e) => setFilterConfidence(e.target.value)}
            className="px-3 py-2 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-sm text-slate-800 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
          >
            <option value="all">All Confidence</option>
            <option value="high">High (90%+)</option>
            <option value="medium">Medium (75-89%)</option>
            <option value="low">Low {'(<75%)'}</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Documents List */}
        <div className="lg:col-span-1 space-y-4">
          {filteredDocuments.map(document => (
            <div
              key={document.id}
              onClick={() => setSelectedDocument(document.id)}
              className={`p-4 rounded-xl border cursor-pointer transition-all duration-200 ${
                selectedDocument === document.id
                  ? 'bg-teal-500/10 border-teal-500/30 shadow-lg'
                  : 'bg-white/90 dark:bg-slate-800/50 border-slate-200 dark:border-slate-600/30 hover:bg-slate-50 dark:hover:bg-slate-700/50 hover:shadow-md'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-lg">
                    <Brain className="h-5 w-5 text-purple-400" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-slate-800 dark:text-white text-sm">{document.originalFileName}</h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400">Patient ID: {document.patientId}</p>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center justify-between mb-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(document.status)}`}>
                  {document.status.replace('-', ' ')}
                </span>
                <span className={`text-xs font-medium ${getConfidenceColor(document.confidence)}`}>
                  {document.confidence}% confidence
                </span>
              </div>
              
              <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
                <span>{document.uploadedAt.toLocaleDateString()}</span>
                <span>{document.suggestedUpdates.length} updates</span>
              </div>
            </div>
          ))}
        </div>

        {/* Document Detail */}
        <div className="lg:col-span-2">
          {selectedDocumentData ? (
            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-6 shadow-lg">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-800 dark:text-white">{selectedDocumentData.originalFileName}</h3>
                  <div className="flex items-center space-x-4 text-sm text-slate-600 dark:text-slate-400 mt-1">
                    <span className="font-medium">Patient: {selectedDocumentData.patientId}</span>
                    <span>Uploaded: {selectedDocumentData.uploadedAt.toLocaleDateString()}</span>
                    <span className={getConfidenceColor(selectedDocumentData.confidence)}>
                      {selectedDocumentData.confidence}% confidence
                    </span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(selectedDocumentData.status)}`}>
                    {selectedDocumentData.status.replace('-', ' ')}
                  </span>
                </div>
              </div>

              {/* Extracted Data Summary */}
              <div className="mb-6 bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4 border border-slate-200 dark:border-slate-600/30">
                <h4 className="font-semibold text-purple-700 dark:text-purple-300 mb-3 flex items-center space-x-2">
                  <Brain className="h-4 w-4" />
                  <span>AI Extracted Information</span>
                </h4>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <h5 className="text-slate-800 dark:text-white font-semibold mb-2">Document Details</h5>
                    <div className="space-y-1 text-slate-700 dark:text-slate-300">
                      <div><strong>Type:</strong> {selectedDocumentData.extractedData.documentType.replace('-', ' ')}</div>
                      <div><strong>Provider:</strong> {selectedDocumentData.extractedData.provider.name}</div>
                      <div><strong>Specialty:</strong> {selectedDocumentData.extractedData.provider.specialty}</div>
                      <div><strong>Visit Date:</strong> {selectedDocumentData.extractedData.visitDate?.toLocaleDateString()}</div>
                    </div>
                  </div>
                  
                  <div>
                    <h5 className="text-slate-800 dark:text-white font-semibold mb-2">Key Findings</h5>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300">
                      {selectedDocumentData.extractedData.keyFindings.slice(0, 3).map((finding, index) => (
                        <li key={index} className="text-xs">• {finding}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              {/* Suggested Updates */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h4 className="font-semibold text-cyan-700 dark:text-cyan-300">Suggested Chart Updates</h4>
                  {selectedDocumentData.status === 'pending-review' && (
                    <button
                      onClick={() => handleApproveAll(selectedDocumentData.id)}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-400 hover:to-emerald-500 text-white px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center space-x-2 shadow-lg"
                    >
                      <CheckCircle className="h-4 w-4" />
                      <span>Approve All</span>
                    </button>
                  )}
                </div>
                
                <div className="space-y-3">
                  {selectedDocumentData.suggestedUpdates.map(update => (
                    <div
                      key={update.id}
                      className={`p-4 rounded-xl border ${
                        update.approved 
                          ? 'bg-green-500/10 border-green-500/30' 
                          : 'bg-slate-50 dark:bg-slate-700/30 border-slate-200 dark:border-slate-600/30'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className={`px-2 py-1 rounded text-xs font-medium border ${getActionColor(update.action)}`}>
                            {update.action.replace('-', ' ')}
                          </span>
                          <span className="text-sm font-semibold text-slate-800 dark:text-white">{update.category}</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <span className={`text-xs ${getConfidenceColor(update.confidence)}`}>
                            {update.confidence}%
                          </span>
                          {update.approved ? (
                            <CheckCircle className="h-4 w-4 text-green-400" />
                          ) : selectedDocumentData.status === 'pending-review' && (
                            <button
                              onClick={() => handleApproveUpdate(selectedDocumentData.id, update.id)}
                              className="bg-green-500 hover:bg-green-400 text-white px-2 py-1 rounded text-xs transition-colors font-medium"
                            >
                              Approve
                            </button>
                          )}
                        </div>
                      </div>
                      
                      <p className="text-sm text-slate-700 dark:text-slate-300 mb-2 font-medium">{update.description}</p>
                      
                      {update.currentValue && (
                        <div className="text-xs text-slate-600 dark:text-slate-400 mb-1">
                          <strong>Current:</strong> {update.currentValue}
                        </div>
                      )}
                      <div className="text-xs text-slate-600 dark:text-slate-400 mb-2">
                        <strong>Suggested:</strong> {update.suggestedValue}
                      </div>
                      
                      <div className="text-xs text-slate-500 dark:text-slate-500 italic">
                        {update.reasoning}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Document Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-slate-200 dark:border-slate-600/30">
                <div className="flex items-center space-x-2 text-xs text-slate-500 dark:text-slate-400">
                  {selectedDocumentData.reviewedBy && (
                    <>
                      <User className="h-3 w-3" />
                      <span>Reviewed by {selectedDocumentData.reviewedBy}</span>
                      <span>•</span>
                      <Calendar className="h-3 w-3" />
                      <span>{selectedDocumentData.reviewedAt?.toLocaleDateString()}</span>
                    </>
                  )}
                </div>
                
                <div className="flex items-center space-x-3">
                  <button className="bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 border border-slate-200 dark:border-slate-600/50">
                    <Eye className="h-4 w-4" />
                    <span>View Original</span>
                  </button>
                  <button className="bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2 border border-slate-200 dark:border-slate-600/50">
                    <Download className="h-4 w-4" />
                    <span>Download</span>
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white/90 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-12 text-center shadow-lg">
              <Brain className="h-12 w-12 text-slate-400 mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-slate-700 dark:text-slate-300 mb-2">Select a Document</h3>
              <p className="text-slate-500 dark:text-slate-400">Choose a document from the list to view AI-extracted information and suggested updates</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};