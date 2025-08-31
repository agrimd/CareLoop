import React, { useState } from 'react';
import { Calendar, Clock, CheckCircle, AlertCircle, FileText, Pill, Activity, MapPin, ChevronDown, ChevronUp, Heart, Stethoscope, Shield } from 'lucide-react';

interface TimelineEvent {
  id: string;
  type: 'emergency' | 'treatment' | 'follow-up' | 'test' | 'result' | 'routine' | 'procedure';
  title: string;
  description: string;
  date: Date;
  status: 'completed' | 'scheduled' | 'pending';
  provider: string;
  location?: string;
  results?: string;
  nextSteps?: string[];
  priority?: 'high' | 'normal' | 'low';
}

export const PatientCareTimeline: React.FC = () => {
  const [expandedEvent, setExpandedEvent] = useState<string | null>(null);

  // Realistic timeline for patient with fractured wrist + routine care
  const mockTimelineEvents: TimelineEvent[] = [
    // Upcoming Events
    {
      id: 'upcoming-1',
      type: 'follow-up',
      title: 'Orthopedic Follow-up',
      description: 'Final wrist fracture healing assessment',
      date: new Date('2024-10-15T10:00:00'),
      status: 'scheduled',
      provider: 'Dr. Robert Chen, Orthopedist',
      location: 'Orthopedic Center - Room 301',
      priority: 'normal'
    },
    {
      id: 'upcoming-2',
      type: 'routine',
      title: 'Annual Physical Exam',
      description: 'Comprehensive health checkup and preventive care',
      date: new Date('2024-10-22T09:30:00'),
      status: 'scheduled',
      provider: 'Dr. Sarah Johnson, Primary Care',
      location: 'Main Clinic - Room 105',
      priority: 'normal'
    },
    {
      id: 'upcoming-3',
      type: 'test',
      title: 'Annual Blood Work',
      description: 'Complete metabolic panel and lipid screening',
      date: new Date('2024-10-20T08:00:00'),
      status: 'scheduled',
      provider: 'CareLoop Lab Services',
      location: 'Lab - Ground Floor',
      priority: 'normal'
    },

    // Recent Completed Events (Wrist Fracture Journey)
    {
      id: 'recent-1',
      type: 'result',
      title: 'X-Ray Results',
      description: 'Wrist fracture healing progress - 8 weeks post-surgery',
      date: new Date('2024-09-25T14:30:00'),
      status: 'completed',
      provider: 'Dr. Robert Chen, Orthopedist',
      results: 'Excellent healing progress. Bone shows good callus formation. Range of motion improving. Cast can be removed as scheduled.',
      nextSteps: ['Remove cast next week', 'Begin physical therapy', 'Gradually increase wrist activity'],
      priority: 'normal'
    },
    {
      id: 'recent-2',
      type: 'procedure',
      title: 'Cast Removal',
      description: 'Wrist cast removal after 8 weeks of healing',
      date: new Date('2024-09-30T11:00:00'),
      status: 'completed',
      provider: 'Dr. Robert Chen, Orthopedist',
      location: 'Orthopedic Center - Room 301',
      results: 'Cast successfully removed. Wrist shows excellent healing. Some stiffness expected.',
      nextSteps: ['Start physical therapy immediately', 'Wear wrist brace during activities', 'Follow-up in 2 weeks'],
      priority: 'normal'
    },
    {
      id: 'recent-3',
      type: 'treatment',
      title: 'Physical Therapy Session #3',
      description: 'Wrist mobility and strengthening exercises',
      date: new Date('2024-10-05T15:00:00'),
      status: 'completed',
      provider: 'Maria Rodriguez, Physical Therapist',
      location: 'Physical Therapy Center',
      results: 'Good progress with range of motion. Flexion improved to 70%. Grip strength increasing.',
      nextSteps: ['Continue exercises 3x daily', 'Add resistance band exercises', 'Next session in 3 days'],
      priority: 'normal'
    },

    // Historical Events (Injury & Initial Treatment)
    {
      id: 'history-1',
      type: 'emergency',
      title: 'Emergency Department Visit',
      description: 'Wrist injury from fall - initial assessment',
      date: new Date('2024-07-28T16:45:00'),
      status: 'completed',
      provider: 'Dr. Emily Watson, ER Physician',
      location: 'Emergency Department',
      results: 'Displaced fracture of distal radius confirmed. Pain management provided. Referred to orthopedics for urgent consultation.',
      nextSteps: ['Orthopedic consultation within 24 hours', 'Keep wrist immobilized', 'Ice and elevation'],
      priority: 'high'
    },
    {
      id: 'history-2',
      type: 'procedure',
      title: 'Wrist Fracture Surgery',
      description: 'Open reduction and internal fixation (ORIF) of radius fracture',
      date: new Date('2024-07-30T08:00:00'),
      status: 'completed',
      provider: 'Dr. Robert Chen, Orthopedist',
      location: 'Operating Room 3',
      results: 'Successful reduction and fixation with titanium plate and screws. No complications during surgery.',
      nextSteps: ['Cast immobilization for 6-8 weeks', 'Follow-up in 2 weeks', 'Pain management protocol'],
      priority: 'high'
    },
    {
      id: 'history-3',
      type: 'follow-up',
      title: 'Post-Surgery Check',
      description: '2-week post-operative assessment',
      date: new Date('2024-08-12T10:30:00'),
      status: 'completed',
      provider: 'Dr. Robert Chen, Orthopedist',
      location: 'Orthopedic Center - Room 301',
      results: 'Surgical site healing well. No signs of infection. Cast intact. Patient managing pain well.',
      nextSteps: ['Continue cast immobilization', 'Return to work with restrictions', 'Next follow-up in 4 weeks'],
      priority: 'normal'
    },

    // Routine Care History
    {
      id: 'routine-1',
      type: 'result',
      title: 'Annual Blood Work Results',
      description: 'Comprehensive metabolic panel from routine physical',
      date: new Date('2024-06-15T09:00:00'),
      status: 'completed',
      provider: 'Dr. Sarah Johnson, Primary Care',
      results: 'All values within normal limits. Cholesterol: 185 mg/dL, Blood glucose: 92 mg/dL, Kidney function normal.',
      nextSteps: ['Continue healthy lifestyle', 'Next routine labs in 1 year', 'Maintain current diet and exercise'],
      priority: 'low'
    },
    {
      id: 'routine-2',
      type: 'routine',
      title: 'Routine Physical Exam',
      description: 'Annual comprehensive health assessment',
      date: new Date('2024-06-10T10:00:00'),
      status: 'completed',
      provider: 'Dr. Sarah Johnson, Primary Care',
      location: 'Main Clinic - Room 105',
      results: 'Overall excellent health. Blood pressure: 118/75. Weight stable. No concerning findings.',
      nextSteps: ['Schedule routine blood work', 'Continue preventive care', 'Next physical in 1 year'],
      priority: 'low'
    }
  ];

  const getEventIcon = (type: string, status: string) => {
    const iconClass = status === 'completed' ? 'text-green-600 dark:text-green-400' : 
                     status === 'scheduled' ? 'text-blue-600 dark:text-blue-400' : 
                     status === 'pending' ? 'text-yellow-600 dark:text-yellow-400' : 'text-slate-600 dark:text-slate-400';

    switch (type) {
      case 'emergency':
        return <AlertCircle className={`h-5 w-5 ${iconClass}`} />;
      case 'treatment':
        return <Stethoscope className={`h-5 w-5 ${iconClass}`} />;
      case 'procedure':
        return <Activity className={`h-5 w-5 ${iconClass}`} />;
      case 'follow-up':
        return <Calendar className={`h-5 w-5 ${iconClass}`} />;
      case 'test':
        return <FileText className={`h-5 w-5 ${iconClass}`} />;
      case 'result':
        return <CheckCircle className={`h-5 w-5 ${iconClass}`} />;
      case 'routine':
        return <Heart className={`h-5 w-5 ${iconClass}`} />;
      default:
        return <Clock className={`h-5 w-5 ${iconClass}`} />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-100 text-green-800 border-green-300 dark:bg-green-500/20 dark:text-green-300 dark:border-green-500/30';
      case 'scheduled':
        return 'bg-blue-100 text-blue-800 border-blue-300 dark:bg-blue-500/20 dark:text-blue-300 dark:border-blue-500/30';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300 dark:bg-yellow-500/20 dark:text-yellow-300 dark:border-yellow-500/30';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300 dark:bg-slate-500/20 dark:text-slate-300 dark:border-slate-500/30';
    }
  };

  const getPriorityIndicator = (priority?: string) => {
    if (priority === 'high') {
      return <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>;
    }
    return null;
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'emergency':
        return 'text-red-600 dark:text-red-400';
      case 'treatment':
        return 'text-purple-600 dark:text-purple-400';
      case 'procedure':
        return 'text-indigo-600 dark:text-indigo-400';
      case 'follow-up':
        return 'text-blue-600 dark:text-blue-400';
      case 'test':
        return 'text-orange-600 dark:text-orange-400';
      case 'result':
        return 'text-green-600 dark:text-green-400';
      case 'routine':
        return 'text-cyan-600 dark:text-cyan-400';
      default:
        return 'text-slate-600 dark:text-slate-400';
    }
  };

  const sortedEvents = mockTimelineEvents.sort((a, b) => b.date.getTime() - a.date.getTime());
  const now = new Date();
  const upcomingEvents = sortedEvents.filter(event => event.date > now);
  const completedEvents = sortedEvents.filter(event => event.date <= now);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white">My Care Timeline</h2>
            <p className="text-slate-600 dark:text-slate-400 mt-2">Track your health journey and upcoming care</p>
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white/80 dark:bg-green-500/10 border border-green-200 dark:border-green-500/30 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-8 w-8 text-green-600 dark:text-green-400" />
              <div>
                <div className="text-2xl font-bold text-green-700 dark:text-green-300">
                  {completedEvents.length}
                </div>
                <div className="text-sm text-green-600 dark:text-green-400">Completed Events</div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 dark:bg-blue-500/10 border border-blue-200 dark:border-blue-500/30 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <Calendar className="h-8 w-8 text-blue-600 dark:text-blue-400" />
              <div>
                <div className="text-2xl font-bold text-blue-700 dark:text-blue-300">
                  {upcomingEvents.length}
                </div>
                <div className="text-sm text-blue-600 dark:text-blue-400">Upcoming Events</div>
              </div>
            </div>
          </div>

          <div className="bg-white/80 dark:bg-teal-500/10 border border-teal-200 dark:border-teal-500/30 rounded-2xl p-6 shadow-lg">
            <div className="flex items-center space-x-3">
              <Activity className="h-8 w-8 text-teal-600 dark:text-teal-400" />
              <div>
                <div className="text-2xl font-bold text-teal-700 dark:text-teal-300">
                  {sortedEvents.filter(e => e.date >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000)).length}
                </div>
                <div className="text-sm text-teal-600 dark:text-teal-400">This Month</div>
              </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-teal-500 to-cyan-600"></div>

          <div className="space-y-6">
            {sortedEvents.map((event, index) => {
              const isUpcoming = event.date > now;
              return (
                <div key={event.id} className="relative flex items-start space-x-6">
                  {/* Timeline Dot */}
                  <div className={`relative z-10 flex items-center justify-center w-16 h-16 rounded-full border-2 ${
                    isUpcoming 
                      ? 'bg-white dark:bg-slate-800 border-blue-300 dark:border-blue-500/30 shadow-lg' 
                      : 'bg-white dark:bg-slate-800 border-green-300 dark:border-teal-500/30 shadow-lg'
                  }`}>
                    {getEventIcon(event.type, event.status)}
                    {getPriorityIndicator(event.priority)}
                  </div>

                  {/* Event Content */}
                  <div className={`flex-1 rounded-2xl border p-6 shadow-lg ${
                    isUpcoming 
                      ? 'bg-white/90 dark:bg-slate-800/50 border-blue-200 dark:border-slate-600/30' 
                      : 'bg-white/90 dark:bg-slate-800/50 border-slate-200 dark:border-slate-600/30'
                  }`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center space-x-3 mb-2">
                          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{event.title}</h3>
                          {getPriorityIndicator(event.priority)}
                        </div>
                        <p className="text-slate-700 dark:text-slate-300 mb-3">{event.description}</p>
                        <div className="flex flex-wrap items-center gap-4 text-sm">
                          <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-400">
                            <Clock className="h-4 w-4" />
                            <span>{event.date.toLocaleDateString()} at {event.date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                          </div>
                          <div className={`font-medium ${getTypeColor(event.type)}`}>
                            {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                          </div>
                          {event.provider && (
                            <span className="text-slate-600 dark:text-slate-400">Provider: {event.provider}</span>
                          )}
                          {event.location && (
                            <div className="flex items-center space-x-1 text-slate-600 dark:text-slate-400">
                              <MapPin className="h-4 w-4" />
                              <span>{event.location}</span>
                            </div>
                          )}
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-3 ml-4">
                        <span className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(event.status)}`}>
                          {event.status}
                        </span>
                        
                        {(event.results || event.nextSteps) && (
                          <button
                            onClick={() => setExpandedEvent(expandedEvent === event.id ? null : event.id)}
                            className="p-2 bg-slate-100 dark:bg-slate-700/50 hover:bg-slate-200 dark:hover:bg-slate-600/50 text-slate-600 dark:text-slate-300 rounded-lg transition-colors"
                          >
                            {expandedEvent === event.id ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Expanded Details */}
                    {expandedEvent === event.id && (event.results || event.nextSteps) && (
                      <div className="border-t border-slate-200 dark:border-slate-600/30 pt-4 space-y-4">
                        {event.results && (
                          <div>
                            <h4 className="font-medium text-teal-700 dark:text-teal-300 mb-2">Results & Findings</h4>
                            <p className="text-sm text-slate-700 dark:text-slate-300 bg-slate-50 dark:bg-slate-700/30 p-3 rounded-lg border border-slate-200 dark:border-slate-600/30">
                              {event.results}
                            </p>
                          </div>
                        )}
                        
                        {event.nextSteps && event.nextSteps.length > 0 && (
                          <div>
                            <h4 className="font-medium text-cyan-700 dark:text-cyan-300 mb-2">Next Steps</h4>
                            <ul className="space-y-2">
                              {event.nextSteps.map((step, stepIndex) => (
                                <li key={stepIndex} className="flex items-center space-x-2 text-sm text-slate-700 dark:text-slate-300">
                                  <div className="w-2 h-2 bg-cyan-500 dark:bg-cyan-400 rounded-full"></div>
                                  <span>{step}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    )}

                    {/* Future Event Actions */}
                    {event.status === 'scheduled' && isUpcoming && (
                      <div className="border-t border-slate-200 dark:border-slate-600/30 pt-4 flex flex-wrap items-center gap-3">
                        <button className="bg-teal-600 hover:bg-teal-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                          View Details
                        </button>
                        <button className="bg-slate-200 dark:bg-slate-700/50 hover:bg-slate-300 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                          Reschedule
                        </button>
                        {event.location && (
                          <button className="bg-slate-200 dark:bg-slate-700/50 hover:bg-slate-300 dark:hover:bg-slate-600/50 text-slate-700 dark:text-slate-300 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center space-x-1">
                            <MapPin className="h-3 w-3" />
                            <span>Directions</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};