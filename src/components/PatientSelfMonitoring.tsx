import React, { useState } from 'react';
import { Plus, TrendingUp, TrendingDown, Activity, Calendar, Filter, Eye, EyeOff, Edit3, MessageSquare, ArrowLeft, Save, X, Scale, Droplets } from 'lucide-react';

interface VitalEntry {
  id: string;
  type: 'weight' | 'blood-pressure' | 'heart-rate' | 'hba1c' | 'temperature';
  value: string;
  systolic?: number;
  diastolic?: number;
  timestamp: Date;
  notes?: string;
  status: 'normal' | 'borderline' | 'abnormal';
}

interface WeightEntry {
  id: string;
  value: number;
  timestamp: Date;
  notes?: string;
  status: 'normal' | 'borderline' | 'abnormal';
}

interface HbA1cEntry {
  id: string;
  value: number;
  timestamp: Date;
  notes?: string;
  status: 'normal' | 'borderline' | 'abnormal';
}

export const PatientSelfMonitoring: React.FC = () => {
  const [selectedView, setSelectedView] = useState<'overview' | 'weight-detail' | 'hba1c-detail'>('overview');
  const [selectedMetric, setSelectedMetric] = useState<string>('all');
  const [showAddEntry, setShowAddEntry] = useState(false);
  const [editingEntry, setEditingEntry] = useState<string | null>(null);
  const [editForm, setEditForm] = useState({ value: '', notes: '' });
  const [weightTimeframe] = useState<'1year'>('1year');
  const [newWeightEntry, setNewWeightEntry] = useState({ value: '', notes: '' });

  // Initial weight data showing downward trend (healthier progression)
  const [weightEntries, setWeightEntries] = useState<WeightEntry[]>([
    // Recent entries showing weight loss progress
    { id: '1', value: 175.2, timestamp: new Date('2024-10-08T08:00:00'), notes: 'Great progress this week!', status: 'normal' },
    { id: '2', value: 175.8, timestamp: new Date('2024-10-07T08:00:00'), notes: 'Morning weigh-in', status: 'normal' },
    { id: '3', value: 176.1, timestamp: new Date('2024-10-06T08:00:00'), status: 'normal' },
    { id: '4', value: 176.5, timestamp: new Date('2024-10-05T08:00:00'), notes: 'Post-workout', status: 'normal' },
    { id: '5', value: 177.0, timestamp: new Date('2024-10-04T08:00:00'), status: 'normal' },
    { id: '6', value: 177.3, timestamp: new Date('2024-10-03T08:00:00'), status: 'normal' },
    { id: '7', value: 177.8, timestamp: new Date('2024-10-02T08:00:00'), notes: 'Started new routine', status: 'normal' },
    { id: '8', value: 178.2, timestamp: new Date('2024-10-01T08:00:00'), status: 'normal' },
    
    // September entries
    { id: '9', value: 178.5, timestamp: new Date('2024-09-30T08:00:00'), status: 'normal' },
    { id: '10', value: 179.1, timestamp: new Date('2024-09-29T08:00:00'), status: 'normal' },
    { id: '11', value: 179.4, timestamp: new Date('2024-09-28T08:00:00'), notes: 'End of month check', status: 'normal' },
    { id: '12', value: 179.8, timestamp: new Date('2024-09-27T08:00:00'), status: 'normal' },
    { id: '13', value: 180.2, timestamp: new Date('2024-09-26T08:00:00'), status: 'normal' },
    { id: '14', value: 180.5, timestamp: new Date('2024-09-25T08:00:00'), notes: 'Weekly check-in', status: 'normal' },
    { id: '15', value: 181.1, timestamp: new Date('2024-09-24T08:00:00'), status: 'normal' },
    { id: '16', value: 181.3, timestamp: new Date('2024-09-23T08:00:00'), status: 'normal' },
    { id: '17', value: 181.7, timestamp: new Date('2024-09-22T08:00:00'), status: 'normal' },
    { id: '18', value: 182.0, timestamp: new Date('2024-09-21T08:00:00'), status: 'normal' },
    { id: '19', value: 182.4, timestamp: new Date('2024-09-20T08:00:00'), status: 'normal' },
    { id: '20', value: 182.8, timestamp: new Date('2024-09-19T08:00:00'), notes: 'Mid-month progress', status: 'normal' },
    
    // August entries for 3-month view
    { id: '21', value: 185.2, timestamp: new Date('2024-08-15T08:00:00'), notes: 'Starting weight loss journey', status: 'borderline' },
    { id: '22', value: 186.1, timestamp: new Date('2024-08-01T08:00:00'), notes: 'Baseline measurement', status: 'borderline' },
    
    // Historical data for yearly view
    { id: '23', value: 190.5, timestamp: new Date('2024-01-15T08:00:00'), notes: 'New Year resolution start', status: 'abnormal' },
    { id: '24', value: 188.2, timestamp: new Date('2023-12-15T08:00:00'), status: 'abnormal' },
    { id: '25', value: 192.1, timestamp: new Date('2023-10-15T08:00:00'), notes: 'Highest recorded weight', status: 'abnormal' }
  ]);

  // Mock HbA1c data 
  const mockHbA1cEntries: HbA1cEntry[] = [
    { id: '1', value: 8.2, timestamp: new Date('2024-09-15T10:00:00'), notes: 'Quarterly lab check', status: 'abnormal' },
    { id: '2', value: 7.8, timestamp: new Date('2024-06-15T10:00:00'), notes: 'Improvement noted', status: 'borderline' },
    { id: '3', value: 8.5, timestamp: new Date('2024-03-15T10:00:00'), notes: 'Baseline measurement', status: 'abnormal' },
    { id: '4', value: 8.1, timestamp: new Date('2023-12-15T10:00:00'), status: 'abnormal' },
    { id: '5', value: 7.9, timestamp: new Date('2023-09-15T10:00:00'), status: 'borderline' }
  ];

  const mockEntries: VitalEntry[] = [
    {
      id: '1',
      type: 'weight',
      value: '185',
      timestamp: new Date('2024-09-28T08:00:00'),
      notes: 'Morning weight after breakfast',
      status: 'borderline'
    },
    {
      id: '2',
      type: 'blood-pressure',
      value: '142/88',
      systolic: 142,
      diastolic: 88,
      timestamp: new Date('2024-09-27T09:30:00'),
      notes: 'Felt a bit stressed this morning',
      status: 'abnormal'
    },
    {
      id: '3',
      type: 'hba1c',
      value: '8.2',
      timestamp: new Date('2024-09-15T19:00:00'),
      notes: 'Quarterly lab check',
      status: 'abnormal'
    },
    {
      id: '4',
      type: 'heart-rate',
      value: '78',
      timestamp: new Date('2024-09-27T07:00:00'),
      status: 'normal'
    }
  ];

  const metrics = [
    { id: 'all', label: 'All Metrics', icon: Activity },
    { id: 'weight', label: 'Weight', icon: Scale, unit: 'lbs', normalRange: '170-180', emoji: '⚖️' },
    { id: 'blood-pressure', label: 'Blood Pressure', icon: Activity, unit: 'mmHg', normalRange: '<120/80', emoji: '🩺' },
    { id: 'heart-rate', label: 'Heart Rate', icon: Activity, unit: 'bpm', normalRange: '60-100', emoji: '❤️' },
    { id: 'hba1c', label: 'HbA1C', icon: Droplets, unit: '%', normalRange: '<7.0', emoji: '🩸' },
    { id: 'temperature', label: 'Temperature', icon: TrendingUp, unit: '°F', normalRange: '97-99', emoji: '🌡️' }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'bg-green-100 text-green-800 border-green-300 dark:bg-green-500/20 dark:text-green-400 dark:border-green-500/30';
      case 'borderline':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-500/20 dark:text-yellow-400 dark:border-yellow-500/30';
      case 'abnormal':
        return 'bg-red-100 text-red-800 border-red-300 dark:bg-red-500/20 dark:text-red-400 dark:border-red-500/30';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-500/20 dark:text-slate-400 dark:border-slate-500/30';
    }
  };

  const handleEditEntry = (entry: WeightEntry | HbA1cEntry) => {
    setEditingEntry(entry.id);
    setEditForm({ value: entry.value.toString(), notes: entry.notes || '' });
  };

  const handleSaveEdit = (id: string) => {
    // Update the weight entry in state
    setWeightEntries(prev => prev.map(entry => {
      if (entry.id === id) {
        const newValue = parseFloat(editForm.value);
        const newStatus = newValue < 170 ? 'normal' : newValue < 180 ? 'normal' : newValue < 190 ? 'borderline' : 'abnormal';
        return {
          ...entry,
          value: newValue,
          notes: editForm.notes,
          status: newStatus
        };
      }
      return entry;
    }));
    setEditingEntry(null);
    setEditForm({ value: '', notes: '' });
  };

  const handleAddWeight = () => {
    if (!newWeightEntry.value) return;
    
    const newValue = parseFloat(newWeightEntry.value);
    const newStatus = newValue < 170 ? 'normal' : newValue < 180 ? 'normal' : newValue < 190 ? 'borderline' : 'abnormal';
    
    const newEntry: WeightEntry = {
      id: Date.now().toString(),
      value: newValue,
      timestamp: new Date(),
      notes: newWeightEntry.notes,
      status: newStatus
    };
    
    setWeightEntries(prev => [newEntry, ...prev]);
    setNewWeightEntry({ value: '', notes: '' });
    setShowAddEntry(false);
  };

  const getFilteredWeightEntries = () => {
    const now = new Date();
    const cutoffDate = new Date();
    cutoffDate.setFullYear(now.getFullYear() - 1);
    
    return weightEntries.filter(entry => entry.timestamp >= cutoffDate).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime());
  };

  const renderWeightGraph = () => {
    const entries = getFilteredWeightEntries();
    const maxValue = Math.max(...entries.map((e: WeightEntry) => e.value));
    const minValue = Math.min(...entries.map((e: WeightEntry) => e.value));
    const range = maxValue - minValue || 1;

    return (
      <div className="bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20 rounded-2xl p-6 border border-blue-200 dark:border-blue-500/30">
        <div className="mb-4">
          <h4 className="text-lg font-semibold text-blue-800 dark:text-blue-300">Weight Trend (1 Year)</h4>
        </div>
        <div className="relative h-64">
          <svg className="w-full h-full" viewBox="0 0 800 200">
            {/* Grid lines */}
            <defs>
              <pattern id="grid" width="80" height="40" patternUnits="userSpaceOnUse">
                <path d="M 80 0 L 0 0 0 40" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
            
            {/* Data line */}
            <path
              d={entries.map((entry: WeightEntry, index: number) => {
                const x = (index / (entries.length - 1)) * 720 + 40;
                const y = 180 - ((entry.value - minValue) / range) * 140;
                return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke="url(#weightGradient)"
              strokeWidth="3"
              className="drop-shadow-sm"
            />
            
            <defs>
              <linearGradient id="weightGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#3b82f6" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
            
            {/* Data points */}
            {entries.map((entry: WeightEntry, index: number) => {
              const x = (index / (entries.length - 1)) * 720 + 40;
              const y = 180 - ((entry.value - minValue) / range) * 140;
              return (
                <circle
                  key={entry.id}
                  cx={x}
                  cy={y}
                  r="6"
                  fill={entry.status === 'normal' ? '#10b981' : entry.status === 'borderline' ? '#f59e0b' : '#ef4444'}
                  className="drop-shadow-sm cursor-pointer hover:r-8 transition-all"
                />
              );
            })}
            
            {/* Y-axis labels */}
            <text x="10" y="25" className="text-xs fill-slate-600 dark:fill-slate-400">{maxValue.toFixed(1)}</text>
            <text x="10" y="105" className="text-xs fill-slate-600 dark:fill-slate-400">{((maxValue + minValue) / 2).toFixed(1)}</text>
            <text x="10" y="185" className="text-xs fill-slate-600 dark:fill-slate-400">{minValue.toFixed(1)}</text>
          </svg>
        </div>
        <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mt-2">
          <span>{entries[0]?.timestamp.toLocaleDateString()}</span>
          <span>{entries[entries.length - 1]?.timestamp.toLocaleDateString()}</span>
        </div>
      </div>
    );
  };

  const renderHbA1cGraph = () => {
    const entries = mockHbA1cEntries.slice().reverse();
    const maxValue = Math.max(...entries.map(e => e.value));
    const minValue = Math.min(...entries.map(e => e.value));
    const range = maxValue - minValue || 1;

    return (
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-2xl p-6 border border-purple-200 dark:border-purple-500/30">
        <h4 className="text-lg font-semibold text-purple-800 dark:text-purple-300 mb-4">HbA1C Trend (12 Months)</h4>
        <div className="relative h-64">
          <svg className="w-full h-full" viewBox="0 0 800 200">
            {/* Target line at 7.0% */}
            <line x1="40" y1="120" x2="760" y2="120" stroke="#10b981" strokeWidth="2" strokeDasharray="5,5" />
            <text x="765" y="125" className="text-xs fill-green-600">Target: 7.0%</text>
            
            {/* Grid */}
            <rect width="100%" height="100%" fill="url(#grid)" />
            
            {/* Data line */}
            <path
              d={entries.map((entry, index) => {
                const x = (index / (entries.length - 1)) * 720 + 40;
                const y = 180 - ((entry.value - minValue) / range) * 140;
                return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
              }).join(' ')}
              fill="none"
              stroke="url(#hba1cGradient)"
              strokeWidth="3"
              className="drop-shadow-sm"
            />
            
            <defs>
              <linearGradient id="hba1cGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#ec4899" />
              </linearGradient>
            </defs>
            
            {/* Data points */}
            {entries.map((entry, index) => {
              const x = (index / (entries.length - 1)) * 720 + 40;
              const y = 180 - ((entry.value - minValue) / range) * 140;
              return (
                <circle
                  key={entry.id}
                  cx={x}
                  cy={y}
                  r="6"
                  fill={entry.status === 'normal' ? '#10b981' : entry.status === 'borderline' ? '#f59e0b' : '#ef4444'}
                  className="drop-shadow-sm cursor-pointer hover:r-8 transition-all"
                />
              );
            })}
          </svg>
        </div>
        <div className="flex justify-between text-xs text-slate-600 dark:text-slate-400 mt-2">
          <span>{entries[0]?.timestamp.toLocaleDateString()}</span>
          <span>{entries[entries.length - 1]?.timestamp.toLocaleDateString()}</span>
        </div>
      </div>
    );
  };

  if (selectedView === 'weight-detail') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSelectedView('overview')}
                className="p-2 bg-white dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-600/50 text-slate-600 dark:text-slate-300 rounded-xl transition-colors border border-slate-200 dark:border-slate-600/50"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">Weight Tracking</h2>
                <p className="text-slate-600 dark:text-slate-400 mt-1">Monitor your weight progress over time</p>
              </div>
            </div>
            <button
              onClick={() => setShowAddEntry(true)}
              className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-400 hover:to-cyan-500 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span>Add Weight</span>
            </button>
          </div>

          {/* Current Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <Scale className="h-8 w-8 text-blue-600 dark:text-blue-400" />
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {weightEntries[0]?.value} lbs
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Current Weight</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {(() => {
                      const filteredEntries = getFilteredWeightEntries();
                      return filteredEntries.length > 0 ? 
                        (filteredEntries.reduce((sum: number, entry: WeightEntry) => sum + entry.value, 0) / filteredEntries.length).toFixed(1) : 
                        '0.0';
                    })()} lbs
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Yearly Average
                  </div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <Activity className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {(() => {
                      const filteredEntries = getFilteredWeightEntries();
                      if (filteredEntries.length < 2) return '0.0';
                      const change = filteredEntries[filteredEntries.length - 1]?.value - filteredEntries[0]?.value;
                      return (change > 0 ? '+' : '') + change.toFixed(1);
                    })()} lbs
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">
                    Change (1 year)
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Weight Graph */}
          {renderWeightGraph()}

          {/* Recent Readings */}
          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Recent Readings</h3>
            <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 space-y-4">
                {weightEntries.slice(0, 8).map((entry: WeightEntry) => (
                  <div key={entry.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-600/30">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${
                        entry.status === 'normal' ? 'bg-green-500' :
                        entry.status === 'borderline' ? 'bg-yellow-500' : 'bg-red-500'
                      }`} />
                      <div>
                        {editingEntry === entry.id ? (
                          <div className="flex items-center space-x-2">
                            <input
                              type="number"
                              value={editForm.value}
                              onChange={(e) => setEditForm(prev => ({ ...prev, value: e.target.value }))}
                              className="w-20 px-2 py-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-sm"
                              step="0.1"
                            />
                            <span className="text-sm text-slate-600 dark:text-slate-400">lbs</span>
                          </div>
                        ) : (
                          <div className="text-lg font-semibold text-slate-900 dark:text-white">
                            {entry.value} lbs
                          </div>
                        )}
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {entry.timestamp.toLocaleDateString()} at {entry.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </div>
                        {entry.notes && (
                          <div className="text-sm text-slate-500 dark:text-slate-500 mt-1">
                            {editingEntry === entry.id ? (
                              <input
                                type="text"
                                value={editForm.notes}
                                onChange={(e) => setEditForm(prev => ({ ...prev, notes: e.target.value }))}
                                className="w-full px-2 py-1 bg-white dark:bg-slate-700 border border-slate-300 dark:border-slate-600 rounded text-sm"
                                placeholder="Add notes..."
                              />
                            ) : (
                              entry.notes
                            )}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(entry.status)}`}>
                        {entry.status}
                      </span>
                      {editingEntry === entry.id ? (
                        <div className="flex items-center space-x-1">
                          <button
                            onClick={() => handleSaveEdit(entry.id)}
                            className="p-2 bg-green-100 dark:bg-green-500/20 hover:bg-green-200 dark:hover:bg-green-500/30 text-green-600 dark:text-green-400 rounded-lg transition-colors"
                          >
                            <Save className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => setEditingEntry(null)}
                            className="p-2 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50 text-slate-600 dark:text-slate-300 rounded-lg transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <button
                          onClick={() => handleEditEntry(entry)}
                          className="p-2 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50 text-slate-600 dark:text-slate-300 rounded-lg transition-colors"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Add Weight Modal */}
        {showAddEntry && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <div className="bg-white dark:bg-slate-800 rounded-2xl p-6 w-full max-w-md border border-slate-200 dark:border-slate-600/30">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Add Weight Entry</h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Weight (lbs)</label>
                  <input
                    type="number"
                    step="0.1"
                    value={newWeightEntry.value}
                    onChange={(e) => setNewWeightEntry(prev => ({ ...prev, value: e.target.value }))}
                    placeholder="Enter weight..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Notes (optional)</label>
                  <input
                    type="text"
                    value={newWeightEntry.notes}
                    onChange={(e) => setNewWeightEntry(prev => ({ ...prev, notes: e.target.value }))}
                    placeholder="Add notes..."
                    className="w-full px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
              
              <div className="flex items-center justify-end space-x-3 mt-6">
                <button
                  onClick={() => {
                    setShowAddEntry(false);
                    setNewWeightEntry({ value: '', notes: '' });
                  }}
                  className="px-4 py-2 bg-slate-200 dark:bg-slate-700 hover:bg-slate-300 dark:hover:bg-slate-600 text-slate-700 dark:text-slate-300 rounded-lg transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleAddWeight}
                  disabled={!newWeightEntry.value}
                  className="px-4 py-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white rounded-lg transition-colors"
                >
                  Add Weight
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  if (selectedView === 'hba1c-detail') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-purple-50 to-slate-100 dark:from-slate-900 dark:via-purple-900 dark:to-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSelectedView('overview')}
                className="p-2 bg-white dark:bg-slate-700/50 hover:bg-slate-100 dark:hover:bg-slate-600/50 text-slate-600 dark:text-slate-300 rounded-xl transition-colors border border-slate-200 dark:border-slate-600/50"
              >
                <ArrowLeft className="h-5 w-5" />
              </button>
              <div>
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white">HbA1C Tracking</h2>
                <p className="text-slate-600 dark:text-slate-400 mt-1">Monitor your long-term blood sugar control</p>
              </div>
            </div>
          </div>

          {/* Current Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <Droplets className="h-8 w-8 text-purple-600 dark:text-purple-400" />
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {mockHbA1cEntries[0]?.value}%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Latest HbA1C</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <TrendingUp className="h-8 w-8 text-green-600 dark:text-green-400" />
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    7.0%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Target Goal</div>
                </div>
              </div>
            </div>
            
            <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl p-6 shadow-lg">
              <div className="flex items-center space-x-3">
                <Activity className="h-8 w-8 text-orange-600 dark:text-orange-400" />
                <div>
                  <div className="text-2xl font-bold text-slate-900 dark:text-white">
                    {(mockHbA1cEntries[0]?.value - mockHbA1cEntries[2]?.value).toFixed(1)}%
                  </div>
                  <div className="text-sm text-slate-600 dark:text-slate-400">Change (6 months)</div>
                </div>
              </div>
            </div>
          </div>

          {/* HbA1C Graph */}
          {renderHbA1cGraph()}

          {/* Recent Readings */}
          <div className="mt-8">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Recent Readings</h3>
            <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl shadow-lg overflow-hidden">
              <div className="p-6 space-y-4">
                {mockHbA1cEntries.map(entry => (
                  <div key={entry.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-600/30">
                    <div className="flex items-center space-x-4">
                      <div className={`w-4 h-4 rounded-full ${
                        entry.status === 'normal' ? 'bg-green-500' :
                        entry.status === 'borderline' ? 'bg-yellow-500' : 'bg-red-500'
                      }`} />
                      <div>
                        <div className="text-lg font-semibold text-slate-900 dark:text-white">
                          {entry.value}%
                        </div>
                        <div className="text-sm text-slate-600 dark:text-slate-400">
                          {entry.timestamp.toLocaleDateString()}
                        </div>
                        {entry.notes && (
                          <div className="text-sm text-slate-500 dark:text-slate-500 mt-1">
                            {entry.notes}
                          </div>
                        )}
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(entry.status)}`}>
                        {entry.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredEntries = selectedMetric === 'all' 
    ? mockEntries 
    : mockEntries.filter(entry => entry.type === selectedMetric);

  const sortedEntries = filteredEntries.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">My Health Tracking</h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Monitor your vitals and health metrics at home</p>
          </div>
          
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setShowAddEntry(true)}
              className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-6 py-3 rounded-xl font-medium transition-all duration-200 flex items-center space-x-2 shadow-lg"
            >
              <Plus className="h-5 w-5" />
              <span>Add Reading</span>
            </button>
          </div>
        </div>
        
        {/* Metric Cards - Clickable */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.slice(1).map(metric => {
            const latestEntry = mockEntries.filter(e => e.type === metric.id).sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())[0];
            const isClickable = metric.id === 'weight' || metric.id === 'hba1c';
            
            return (
              <div
                key={metric.id}
                onClick={() => {
                  if (metric.id === 'weight') setSelectedView('weight-detail');
                  if (metric.id === 'hba1c') setSelectedView('hba1c-detail');
                }}
                className={`bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-6 shadow-lg transition-all duration-200 ${
                  isClickable ? 'cursor-pointer hover:scale-105 hover:shadow-xl hover:border-teal-300 dark:hover:border-teal-500/50' : ''
                }`}
              >
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl">{metric.emoji}</span>
                    <span className="font-medium text-slate-900 dark:text-white">{metric.label}</span>
                  </div>
                  {isClickable && (
                    <div className="bg-teal-100 dark:bg-teal-500/20 text-teal-600 dark:text-teal-400 px-2 py-1 rounded-full text-xs font-medium">
                      Click to view
                    </div>
                  )}
                </div>
                
                {latestEntry ? (
                  <div>
                    <div className="text-2xl font-bold text-slate-900 dark:text-white mb-1">
                      {latestEntry.value} {metric.unit}
                    </div>
                    <div className="flex items-center justify-between">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getStatusColor(latestEntry.status)}`}>
                        {latestEntry.status}
                      </span>
                      <span className="text-xs text-slate-500 dark:text-slate-400">
                        {latestEntry.timestamp.toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-500 dark:text-slate-400 text-sm">No readings yet</div>
                )}
              </div>
            );
          })}
        </div>

        {/* Recent Activity */}
        <div className="bg-white/80 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-600/30 rounded-2xl p-6 shadow-lg">
          <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Recent Activity</h3>
        <div className="space-y-4">
            {sortedEntries.slice(0, 6).map(entry => (
              <div key={entry.id} className="flex items-center justify-between p-4 bg-slate-50 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-600/30">
                <div className="flex items-center space-x-4">
                  <div className="text-2xl">
                    {metrics.find(m => m.id === entry.type)?.emoji}
                  </div>
                  <div>
                    <div className="font-medium text-slate-900 dark:text-white">
                      {metrics.find(m => m.id === entry.type)?.label}
                    </div>
                    <div className="text-sm text-slate-600 dark:text-slate-400">
                      {entry.timestamp.toLocaleDateString()} • {entry.value} {metrics.find(m => m.id === entry.type)?.unit}
                  </div>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(entry.status)}`}>
                  {entry.status}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};