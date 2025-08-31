import React, { useState } from 'react';
import { TrendingUp, TrendingDown, Activity, Calendar, Filter, Plus, Edit3 } from 'lucide-react';

interface MetricEntry {
  id: string;
  value: number;
  systolic?: number;
  diastolic?: number;
  timestamp: Date;
  notes?: string;
  status: 'normal' | 'borderline' | 'critical';
}

interface MetricData {
  type: 'weight' | 'blood-pressure' | 'heart-rate' | 'blood-glucose' | 'temperature';
  name: string;
  unit: string;
  normalRange: string;
  entries: MetricEntry[];
  color: string;
  icon: string;
}

export const HealthMetricsGraphs: React.FC = () => {
  const [selectedMetric, setSelectedMetric] = useState<string>('weight');
  const [timeframe, setTimeframe] = useState<'1week' | '1month' | '3months'>('1month');
  const [showAddEntry, setShowAddEntry] = useState(false);

  const mockMetricsData: MetricData[] = [
    {
      type: 'weight',
      name: 'Weight',
      unit: 'lbs',
      normalRange: '160-180 lbs',
      color: 'blue',
      icon: '⚖️',
      entries: [
        { id: '1', value: 185, timestamp: new Date('2024-01-16'), status: 'borderline', notes: 'Morning weight after breakfast' },
        { id: '2', value: 183, timestamp: new Date('2024-01-14'), status: 'normal' },
        { id: '3', value: 184, timestamp: new Date('2024-01-12'), status: 'normal' },
        { id: '4', value: 182, timestamp: new Date('2024-01-10'), status: 'normal' },
        { id: '5', value: 181, timestamp: new Date('2024-01-08'), status: 'normal' },
        { id: '6', value: 180, timestamp: new Date('2024-01-06'), status: 'normal' },
        { id: '7', value: 179, timestamp: new Date('2024-01-04'), status: 'normal' }
      ]
    },
    {
      type: 'blood-pressure',
      name: 'Blood Pressure',
      unit: 'mmHg',
      normalRange: '<120/80 mmHg',
      color: 'red',
      icon: '🩺',
      entries: [
        { id: '1', value: 142, systolic: 142, diastolic: 88, timestamp: new Date('2024-01-16'), status: 'critical', notes: 'Felt stressed this morning' },
        { id: '2', value: 138, systolic: 138, diastolic: 85, timestamp: new Date('2024-01-15'), status: 'borderline' },
        { id: '3', value: 140, systolic: 140, diastolic: 87, timestamp: new Date('2024-01-14'), status: 'borderline' },
        { id: '4', value: 135, systolic: 135, diastolic: 82, timestamp: new Date('2024-01-13'), status: 'borderline' },
        { id: '5', value: 132, systolic: 132, diastolic: 80, timestamp: new Date('2024-01-12'), status: 'borderline' },
        { id: '6', value: 128, systolic: 128, diastolic: 78, timestamp: new Date('2024-01-11'), status: 'normal' },
        { id: '7', value: 125, systolic: 125, diastolic: 75, timestamp: new Date('2024-01-10'), status: 'normal' }
      ]
    },
    {
      type: 'blood-glucose',
      name: 'Blood Glucose',
      unit: 'mg/dL',
      normalRange: '70-140 mg/dL',
      color: 'purple',
      icon: '🩸',
      entries: [
        { id: '1', value: 165, timestamp: new Date('2024-01-15'), status: 'critical', notes: 'After dinner reading' },
        { id: '2', value: 145, timestamp: new Date('2024-01-14'), status: 'borderline', notes: 'Fasting' },
        { id: '3', value: 158, timestamp: new Date('2024-01-13'), status: 'critical' },
        { id: '4', value: 142, timestamp: new Date('2024-01-12'), status: 'borderline' },
        { id: '5', value: 138, timestamp: new Date('2024-01-11'), status: 'normal' },
        { id: '6', value: 155, timestamp: new Date('2024-01-10'), status: 'critical' },
        { id: '7', value: 148, timestamp: new Date('2024-01-09'), status: 'borderline' }
      ]
    },
    {
      type: 'heart-rate',
      name: 'Heart Rate',
      unit: 'bpm',
      normalRange: '60-100 bpm',
      color: 'green',
      icon: '❤️',
      entries: [
        { id: '1', value: 78, timestamp: new Date('2024-01-15'), status: 'normal' },
        { id: '2', value: 82, timestamp: new Date('2024-01-14'), status: 'normal' },
        { id: '3', value: 75, timestamp: new Date('2024-01-13'), status: 'normal' },
        { id: '4', value: 80, timestamp: new Date('2024-01-12'), status: 'normal' },
        { id: '5', value: 76, timestamp: new Date('2024-01-11'), status: 'normal' },
        { id: '6', value: 79, timestamp: new Date('2024-01-10'), status: 'normal' },
        { id: '7', value: 77, timestamp: new Date('2024-01-09'), status: 'normal' }
      ]
    }
  ];

  const selectedMetricData = mockMetricsData.find(m => m.type === selectedMetric);

  const getFilteredEntries = () => {
    if (!selectedMetricData) return [];
    
    const now = new Date();
    const cutoffDate = new Date();
    
    switch (timeframe) {
      case '1week':
        cutoffDate.setDate(now.getDate() - 7);
        break;
      case '1month':
        cutoffDate.setMonth(now.getMonth() - 1);
        break;
      case '3months':
        cutoffDate.setMonth(now.getMonth() - 3);
        break;
    }
    
    return selectedMetricData.entries.filter(entry => entry.timestamp >= cutoffDate);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'normal':
        return 'text-green-600 dark:text-green-400 bg-green-500/10 border-green-500/30';
      case 'borderline':
        return 'text-yellow-600 dark:text-yellow-400 bg-yellow-500/10 border-yellow-500/30';
      case 'critical':
        return 'text-red-600 dark:text-red-400 bg-red-500/10 border-red-500/30';
      default:
        return 'text-slate-600 dark:text-slate-400 bg-slate-500/10 border-slate-500/30';
    }
  };

  const getMetricColor = (type: string) => {
    switch (type) {
      case 'weight':
        return 'from-blue-500 to-cyan-600';
      case 'blood-pressure':
        return 'from-red-500 to-pink-600';
      case 'blood-glucose':
        return 'from-purple-500 to-indigo-600';
      case 'heart-rate':
        return 'from-green-500 to-emerald-600';
      case 'temperature':
        return 'from-orange-500 to-red-600';
      default:
        return 'from-slate-500 to-slate-600';
    }
  };

  const getTrend = () => {
    const entries = getFilteredEntries();
    if (entries.length < 2) return 'stable';
    
    const latest = entries[0].value;
    const previous = entries[1].value;
    
    if (latest > previous) return 'increasing';
    if (latest < previous) return 'decreasing';
    return 'stable';
  };

  const getAverage = () => {
    const entries = getFilteredEntries();
    if (entries.length === 0) return 0;
    
    const sum = entries.reduce((acc, entry) => acc + entry.value, 0);
    return Math.round((sum / entries.length) * 10) / 10;
  };

  const filteredEntries = getFilteredEntries();
  const trend = getTrend();
  const average = getAverage();

  return (
    <div className="space-y-6">
      {/* Metric Selection */}
      <div className="flex flex-wrap gap-2">
        {mockMetricsData.map(metric => (
          <button
            key={metric.type}
            onClick={() => setSelectedMetric(metric.type)}
            className={`flex items-center space-x-2 px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
              selectedMetric === metric.type
                ? `bg-gradient-to-r ${getMetricColor(metric.type)} text-white shadow-lg`
                : 'bg-white dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-600/50 border border-slate-200 dark:border-slate-600/50'
            }`}
          >
            <span className="text-lg">{metric.icon}</span>
            <span>{metric.name}</span>
          </button>
        ))}
      </div>

      {selectedMetricData && (
        <div className="bg-white dark:bg-slate-800/50 backdrop-blur-sm rounded-2xl border border-slate-200 dark:border-slate-600/30 p-6 shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-slate-900 dark:text-white flex items-center space-x-2">
                <span className="text-2xl">{selectedMetricData.icon}</span>
                <span>{selectedMetricData.name} Trends</span>
              </h3>
              <p className="text-sm text-slate-600 dark:text-slate-400 mt-1">
                Normal range: {selectedMetricData.normalRange}
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <select
                value={timeframe}
                onChange={(e) => setTimeframe(e.target.value as any)}
                className="px-3 py-2 bg-slate-50 dark:bg-slate-700/50 border border-slate-200 dark:border-slate-600/50 rounded-lg text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-500/50"
              >
                <option value="1week">Past Week</option>
                <option value="1month">Past Month</option>
                <option value="3months">Past 3 Months</option>
              </select>
              
              <button
                onClick={() => setShowAddEntry(true)}
                className="bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 flex items-center space-x-2"
              >
                <Plus className="h-4 w-4" />
                <span>Add Entry</span>
              </button>
            </div>
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Latest Reading</span>
                {trend === 'increasing' && <TrendingUp className="h-4 w-4 text-red-500" />}
                {trend === 'decreasing' && <TrendingDown className="h-4 w-4 text-green-500" />}
                {trend === 'stable' && <Activity className="h-4 w-4 text-yellow-500" />}
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {filteredEntries[0]?.value || 0} {selectedMetricData.unit}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-500">
                {filteredEntries[0]?.timestamp.toLocaleDateString()}
              </div>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Average</span>
              </div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">
                {average} {selectedMetricData.unit}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-500">
                Over {timeframe.replace('1', '').replace('3', '3 ')}
              </div>
            </div>
            
            <div className="bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium text-slate-600 dark:text-slate-400">Status</span>
              </div>
              <div className={`inline-flex px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(filteredEntries[0]?.status || 'normal')}`}>
                {filteredEntries[0]?.status || 'Normal'}
              </div>
              <div className="text-xs text-slate-500 dark:text-slate-500 mt-1">
                Based on latest reading
              </div>
            </div>
          </div>

          {/* Simple Graph Visualization */}
          <div className="mb-6">
            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Trend Over Time</h4>
            <div className="relative h-32 bg-slate-50 dark:bg-slate-700/30 rounded-xl p-4">
              <div className="flex items-end justify-between h-full">
                {filteredEntries.slice().reverse().map((entry, index) => {
                  const maxValue = Math.max(...filteredEntries.map(e => e.value));
                  const minValue = Math.min(...filteredEntries.map(e => e.value));
                  const range = maxValue - minValue || 1;
                  const height = ((entry.value - minValue) / range) * 80 + 10;
                  
                  return (
                    <div key={entry.id} className="flex flex-col items-center space-y-2">
                      <div
                        className={`w-6 rounded-t transition-all duration-300 ${
                          entry.status === 'critical' ? 'bg-red-500' :
                          entry.status === 'borderline' ? 'bg-yellow-500' : 'bg-green-500'
                        }`}
                        style={{ height: `${height}px` }}
                        title={`${entry.value} ${selectedMetricData.unit} - ${entry.timestamp.toLocaleDateString()}`}
                      />
                      <div className="text-xs text-slate-500 dark:text-slate-500 transform -rotate-45">
                        {entry.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Recent Entries */}
          <div>
            <h4 className="text-sm font-medium text-slate-700 dark:text-slate-300 mb-3">Recent Entries</h4>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {filteredEntries.map(entry => (
                <div key={entry.id} className="flex items-center justify-between p-3 bg-slate-50 dark:bg-slate-700/30 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`w-3 h-3 rounded-full ${
                      entry.status === 'critical' ? 'bg-red-500' :
                      entry.status === 'borderline' ? 'bg-yellow-500' : 'bg-green-500'
                    }`} />
                    <div>
                      <div className="text-sm font-medium text-slate-900 dark:text-white">
                        {selectedMetricData.type === 'blood-pressure' && entry.systolic && entry.diastolic
                          ? `${entry.systolic}/${entry.diastolic} ${selectedMetricData.unit}`
                          : `${entry.value} ${selectedMetricData.unit}`
                        }
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-500">
                        {entry.timestamp.toLocaleDateString()} at {entry.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${getStatusColor(entry.status)}`}>
                      {entry.status}
                    </span>
                    {entry.notes && (
                      <button className="p-1 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 transition-colors">
                        <Edit3 className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};