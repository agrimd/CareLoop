import React, { useState } from 'react';
import { Users, Plus, Mail, Phone, Shield, Eye, MessageSquare, Settings, UserCheck, UserX } from 'lucide-react';
import { Caregiver } from '../types';

export const CaregiverManagement: React.FC = () => {
  const [showAddCaregiver, setShowAddCaregiver] = useState(false);
  const [newCaregiver, setNewCaregiver] = useState({
    name: '',
    email: '',
    phone: '',
    relationship: '',
    accessLevel: 'limited' as const
  });

  const mockCaregivers: Caregiver[] = [
    {
      id: '1',
      name: 'John Williams',
      email: 'john.williams@email.com',
      phone: '(555) 123-4567',
      relationship: 'Spouse',
      accessLevel: 'full',
      permissions: {
        viewResults: true,
        viewAppointments: true,
        receiveNotifications: true,
        messageProviders: true
      },
      addedAt: new Date('2024-01-01'),
      status: 'active'
    },
    {
      id: '2',
      name: 'Emily Williams',
      email: 'emily.williams@email.com',
      phone: '(555) 987-6543',
      relationship: 'Daughter',
      accessLevel: 'limited',
      permissions: {
        viewResults: false,
        viewAppointments: true,
        receiveNotifications: true,
        messageProviders: false
      },
      addedAt: new Date('2024-01-10'),
      status: 'active'
    }
  ];

  const handleAddCaregiver = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle adding caregiver
    setShowAddCaregiver(false);
    setNewCaregiver({
      name: '',
      email: '',
      phone: '',
      relationship: '',
      accessLevel: 'limited'
    });
  };

  const getAccessLevelColor = (level: string) => {
    switch (level) {
      case 'full':
        return 'bg-green-500/30 text-green-100 border-green-400/50 shadow-sm';
      case 'limited':
        return 'bg-yellow-500/30 text-yellow-100 border-yellow-400/50 shadow-sm';
      case 'view-only':
        return 'bg-blue-500/30 text-blue-100 border-blue-400/50 shadow-sm';
      default:
        return 'bg-slate-500/30 text-slate-100 border-slate-400/50 shadow-sm';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-500/30 text-green-100 border-green-400/50 shadow-sm';
      case 'pending':
        return 'bg-yellow-500/30 text-yellow-100 border-yellow-400/50 shadow-sm';
      case 'suspended':
        return 'bg-red-500/30 text-red-100 border-red-400/50 shadow-sm';
      default:
        return 'bg-slate-500/30 text-slate-100 border-slate-400/50 shadow-sm';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">Caregiver Access</h2>
          <p className="text-slate-700 dark:text-slate-300 mt-1 font-medium">Manage who can access your health information</p>
        </div>
        
        <button
          onClick={() => setShowAddCaregiver(true)}
          className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 flex items-center space-x-2 hover:shadow-lg hover:shadow-teal-500/25"
        >
          <Plus className="h-4 w-4" />
          <span>Add Caregiver</span>
        </button>
      </div>

      {/* Caregivers List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {mockCaregivers.map(caregiver => (
          <div key={caregiver.id} className="bg-gradient-to-br from-slate-800/50 to-slate-700/30 backdrop-blur-sm rounded-2xl border border-slate-600/30 p-6">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-cyan-600/20 rounded-xl">
                  <Users className="h-6 w-6 text-teal-300" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{caregiver.name}</h3>
                  <p className="text-sm text-slate-200">{caregiver.relationship}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getAccessLevelColor(caregiver.accessLevel)}`}>
                  {caregiver.accessLevel.replace('-', ' ')}
                </span>
                <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(caregiver.status)}`}>
                  {caregiver.status}
                </span>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 text-sm text-slate-100">
                <Mail className="h-4 w-4 text-slate-300" />
                <span>{caregiver.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-slate-100">
                <Phone className="h-4 w-4 text-slate-300" />
                <span>{caregiver.phone}</span>
              </div>
            </div>

            {/* Permissions */}
            <div className="mb-4">
              <h4 className="text-sm font-medium text-slate-100 mb-2">Permissions</h4>
              <div className="grid grid-cols-2 gap-2">
                <div className={`flex items-center space-x-2 text-xs p-2 rounded ${
                  caregiver.permissions.viewResults ? 'bg-green-500/20 text-green-100 border border-green-400/30' : 'bg-slate-700/50 text-slate-200 border border-slate-600/50'
                }`}>
                  <Eye className="h-3 w-3" />
                  <span>View Results</span>
                </div>
                <div className={`flex items-center space-x-2 text-xs p-2 rounded ${
                  caregiver.permissions.viewAppointments ? 'bg-green-500/20 text-green-100 border border-green-400/30' : 'bg-slate-700/50 text-slate-200 border border-slate-600/50'
                }`}>
                  <Eye className="h-3 w-3" />
                  <span>View Appointments</span>
                </div>
                <div className={`flex items-center space-x-2 text-xs p-2 rounded ${
                  caregiver.permissions.receiveNotifications ? 'bg-green-500/20 text-green-100 border border-green-400/30' : 'bg-slate-700/50 text-slate-200 border border-slate-600/50'
                }`}>
                  <Shield className="h-3 w-3" />
                  <span>Notifications</span>
                </div>
                <div className={`flex items-center space-x-2 text-xs p-2 rounded ${
                  caregiver.permissions.messageProviders ? 'bg-green-500/20 text-green-100 border border-green-400/30' : 'bg-slate-700/50 text-slate-200 border border-slate-600/50'
                }`}>
                  <MessageSquare className="h-3 w-3" />
                  <span>Message Providers</span>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-200 mb-4">
              <span>Added {caregiver.addedAt.toLocaleDateString()}</span>
            </div>

            <div className="flex items-center space-x-2">
              <button className="flex-1 bg-slate-700/70 hover:bg-slate-600/70 text-slate-100 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1 border border-slate-600/50 hover:border-slate-500/50">
                <Settings className="h-3 w-3" />
                <span>Edit</span>
              </button>
              {caregiver.status === 'active' ? (
                <button className="flex-1 bg-red-500/30 hover:bg-red-500/40 text-red-100 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1 border border-red-400/50 hover:border-red-400/70">
                  <UserX className="h-3 w-3" />
                  <span>Suspend</span>
                </button>
              ) : (
                <button className="flex-1 bg-green-500/30 hover:bg-green-500/40 text-green-100 px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 flex items-center justify-center space-x-1 border border-green-400/50 hover:border-green-400/70">
                  <UserCheck className="h-3 w-3" />
                  <span>Activate</span>
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Information Panel */}
      <div className="bg-gradient-to-r from-slate-800/50 to-slate-700/50 backdrop-blur-sm border border-slate-600/30 rounded-2xl p-6">
        <h3 className="text-lg font-semibold text-white mb-4">About Caregiver Access</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-sm text-slate-100">
          <div>
            <h4 className="font-medium text-white mb-2">Access Levels</h4>
            <ul className="space-y-1 text-slate-200">
              <li>• <strong className="text-slate-100">View Only:</strong> Basic information access</li>
              <li>• <strong className="text-slate-100">Limited:</strong> Appointments and notifications</li>
              <li>• <strong className="text-slate-100">Full:</strong> Complete access including results</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">Security</h4>
            <ul className="space-y-1 text-slate-200">
              <li>• All access is logged and monitored</li>
              <li>• Caregivers receive email invitations</li>
              <li>• You can revoke access anytime</li>
            </ul>
          </div>
          <div>
            <h4 className="font-medium text-white mb-2">Privacy</h4>
            <ul className="space-y-1 text-slate-200">
              <li>• HIPAA compliant sharing</li>
              <li>• Granular permission controls</li>
              <li>• Audit trail of all activities</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Add Caregiver Modal */}
      {showAddCaregiver && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-gradient-to-br from-slate-800 to-slate-700 rounded-2xl shadow-2xl max-w-md w-full border border-slate-600/50">
            <div className="flex items-center justify-between p-6 border-b border-slate-600/50">
              <h3 className="text-lg font-semibold text-white">Add Caregiver</h3>
              <button
                onClick={() => setShowAddCaregiver(false)}
                className="text-slate-200 hover:text-white transition-colors"
              >
                ×
              </button>
            </div>
            
            <form onSubmit={handleAddCaregiver} className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Full Name</label>
                <input
                  type="text"
                  value={newCaregiver.name}
                  onChange={(e) => setNewCaregiver(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  placeholder="Enter full name"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                <input
                  type="email"
                  value={newCaregiver.email}
                  onChange={(e) => setNewCaregiver(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  placeholder="Enter email address"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={newCaregiver.phone}
                  onChange={(e) => setNewCaregiver(prev => ({ ...prev, phone: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  placeholder="Enter phone number"
                  required
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Relationship</label>
                <select
                  value={newCaregiver.relationship}
                  onChange={(e) => setNewCaregiver(prev => ({ ...prev, relationship: e.target.value }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                  required
                >
                  <option value="">Select relationship</option>
                  <option value="Spouse">Spouse</option>
                  <option value="Parent">Parent</option>
                  <option value="Child">Child</option>
                  <option value="Sibling">Sibling</option>
                  <option value="Friend">Friend</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Access Level</label>
                <select
                  value={newCaregiver.accessLevel}
                  onChange={(e) => setNewCaregiver(prev => ({ ...prev, accessLevel: e.target.value as any }))}
                  className="w-full px-3 py-2 bg-slate-700/50 border border-slate-600/50 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
                >
                  <option value="view-only">View Only</option>
                  <option value="limited">Limited Access</option>
                  <option value="full">Full Access</option>
                </select>
              </div>
              
              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowAddCaregiver(false)}
                  className="px-4 py-2 text-slate-300 bg-slate-700/50 border border-slate-600/50 rounded-lg hover:bg-slate-600/50 transition-all duration-200"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white rounded-lg transition-all duration-200"
                >
                  Send Invitation
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};