import React, { useState } from 'react';
import { Upload, FileText, Image, Calendar, Eye, Download, Plus, Camera } from 'lucide-react';

export const PatientRecords: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [isUploading, setIsUploading] = useState(false);

  const mockRecords = [
    {
      id: '1',
      title: 'Blood Work Results',
      category: 'lab-results',
      uploadedAt: new Date('2024-01-15'),
      status: 'reviewed',
      fileType: 'pdf'
    },
    {
      id: '2',
      title: 'Chest X-Ray',
      category: 'imaging',
      uploadedAt: new Date('2024-01-10'),
      status: 'reviewed',
      fileType: 'image'
    },
    {
      id: '3',
      title: 'Insurance Card - Front',
      category: 'insurance',
      uploadedAt: new Date('2024-01-08'),
      status: 'pending-review',
      fileType: 'image'
    }
  ];

  const categories = [
    { id: 'all', label: 'All Records' },
    { id: 'lab-results', label: 'Lab Results' },
    { id: 'imaging', label: 'Imaging' },
    { id: 'prescription', label: 'Prescriptions' },
    { id: 'insurance', label: 'Insurance' },
    { id: 'referral', label: 'Referrals' },
    { id: 'other', label: 'Other' }
  ];

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (files && files.length > 0) {
      setIsUploading(true);
      // Simulate upload
      setTimeout(() => {
        setIsUploading(false);
      }, 2000);
    }
  };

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

  const filteredRecords = selectedCategory === 'all' 
    ? mockRecords 
    : mockRecords.filter(record => record.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-white">My Medical Records</h2>
          <p className="text-slate-400 mt-1">Upload and manage your health documents</p>
        </div>
        
        <div className="flex items-center space-x-3">
          <label className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 cursor-pointer hover:shadow-lg hover:shadow-teal-500/25">
            <Camera className="h-4 w-4" />
            <span>Take Photo</span>
            <input
              type="file"
              accept="image/*"
              capture="environment"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
          
          <label className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 cursor-pointer hover:shadow-lg hover:shadow-cyan-500/25">
            <Upload className="h-4 w-4" />
            <span>Upload File</span>
            <input
              type="file"
              accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
              onChange={handleFileUpload}
              className="hidden"
            />
          </label>
        </div>
      </div>

      {/* Upload Progress */}
      {isUploading && (
        <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-xl">
          <div className="flex items-center space-x-3">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-400"></div>
            <span className="text-blue-300">Uploading your document...</span>
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="mb-6 flex flex-wrap gap-2">
        {categories.map(category => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              selectedCategory === category.id
                ? 'bg-gradient-to-r from-teal-500/20 to-cyan-500/20 text-teal-300 border border-teal-500/30'
                : 'bg-slate-700/50 text-slate-300 hover:bg-slate-600/50 border border-slate-600/50'
            }`}
          >
            {category.label}
          </button>
        ))}
      </div>

      {/* Records Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredRecords.map(record => (
          <div key={record.id} className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6 hover:border-slate-500/50 transition-all duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                {record.fileType === 'image' ? (
                  <Image className="h-8 w-8 text-teal-400" />
                ) : (
                  <FileText className="h-8 w-8 text-blue-400" />
                )}
                <div>
                  <h3 className="font-semibold text-white text-sm">{record.title}</h3>
                  <p className="text-xs text-slate-400 capitalize">{record.category.replace('-', ' ')}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(record.status)}`}>
                {record.status.replace('-', ' ')}
              </span>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 mb-4">
              <div className="flex items-center space-x-1">
                <Calendar className="h-3 w-3" />
                <span>{record.uploadedAt.toLocaleDateString()}</span>
              </div>
            </div>

            <div className="flex items-center space-x-2">
              <button className="flex-1 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1">
                <Eye className="h-3 w-3" />
                <span>View</span>
              </button>
              <button className="flex-1 bg-slate-700/50 hover:bg-slate-600/50 text-slate-300 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1">
                <Download className="h-3 w-3" />
                <span>Download</span>
              </button>
            </div>

            {record.status === 'reviewed' && (
              <div className="mt-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
                <p className="text-xs text-green-300 font-medium">✓ Reviewed by Dr. Martinez</p>
                <p className="text-xs text-slate-400 mt-1">Results look normal. Continue current treatment plan.</p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Upload Instructions */}
      <div className="mt-8 bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600/30 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">Upload Guidelines</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm text-slate-300">
          <div>
            <h4 className="font-medium text-white mb-2">Accepted File Types</h4>
            <ul className="space-y-1 text-slate-400">
              <li>• Images: JPG, PNG (photos of documents)</li>
              <li>• Documents: PDF, DOC, DOCX</li>
              <li>• Maximum file size: 10MB</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">Tips for Best Results</h4>
            <ul className="space-y-1 text-slate-400">
              <li>• Ensure documents are clearly readable</li>
              <li>• Use good lighting when taking photos</li>
              <li>• Include all relevant pages</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};