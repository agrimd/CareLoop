import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Zap, Shield, Users, ArrowRight, Stethoscope, Building2, Clock, CheckCircle2, TrendingUp, Heart, UserCheck, FileText, Sun, Moon } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 via-blue-50 to-slate-50 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800 text-slate-800 dark:text-white overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-400/10 dark:bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-teal-400/10 dark:bg-teal-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-8">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="relative">
              <Activity className="h-10 w-10 text-cyan-600 dark:text-cyan-400" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 dark:bg-cyan-400 rounded-full animate-ping opacity-75"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
                CareLoop
              </h1>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-semibold">Clinical Task Management</p>
            </div>
          </div>
          <div className="flex items-center space-x-6">
            <button
              onClick={toggleTheme}
              className="p-2 bg-white/80 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600/50 rounded-lg hover:bg-white dark:hover:bg-slate-600/50 transition-all duration-200 shadow-sm"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
            <div className="hidden md:flex items-center space-x-6 text-sm text-slate-700 dark:text-slate-300">
              <span className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 dark:bg-green-400 rounded-full animate-pulse"></div>
                <span className="font-medium">System Online</span>
              </span>
              <span className="text-slate-500 dark:text-slate-500 font-medium">v2.1.0</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-6 py-12">
        <div className="max-w-7xl mx-auto">
          {/* Hero Section */}
          <div className="text-center mb-20">
            <div className="inline-flex items-center space-x-2 bg-white/80 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-300 dark:border-slate-700/50 rounded-full px-4 py-2 mb-8 shadow-sm">
              <Zap className="h-4 w-4 text-yellow-600 dark:text-yellow-400" />
              <span className="text-sm text-slate-800 dark:text-slate-300 font-semibold">Complete Healthcare Ecosystem</span>
            </div>
            
            <h2 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              <span className="bg-gradient-to-r from-slate-800 via-cyan-700 to-blue-800 dark:from-white dark:via-cyan-200 dark:to-blue-300 bg-clip-text text-transparent">
                Connected
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-600 via-blue-600 to-teal-600 dark:from-cyan-400 dark:via-blue-400 dark:to-teal-400 bg-clip-text text-transparent">
                Healthcare
              </span>
            </h2>
            
            <p className="text-xl text-slate-700 dark:text-slate-300 max-w-3xl mx-auto mb-12 leading-relaxed font-medium">
              Comprehensive platform connecting clinical teams and patients. 
              Streamline workflows, enhance communication, and improve outcomes 
              with our integrated healthcare management system.
            </p>

            {/* Access Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <button
                onClick={() => navigate('/login/clinical')}
                className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25 text-white"
              >
                <Building2 className="h-6 w-6" />
                <span>Clinical Access</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity -z-10"></div>
              </button>

              <button
                onClick={() => navigate('/login/patient')}
                className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 px-8 py-4 rounded-2xl text-lg font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/25 text-white"
              >
                <Heart className="h-6 w-6" />
                <span>Patient Portal</span>
                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity -z-10"></div>
              </button>
            </div>
          </div>

          {/* Features Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
            <div className="group bg-white/80 dark:bg-slate-800/30 backdrop-blur-sm border border-slate-300 dark:border-slate-700/50 rounded-2xl p-8 hover:bg-white dark:hover:bg-slate-800/50 transition-all duration-300 hover:border-cyan-400 dark:hover:border-cyan-500/30 hover:shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 rounded-xl shadow-sm">
                  <Building2 className="h-6 w-6 text-cyan-600 dark:text-cyan-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Clinical Workflow</h3>
              </div>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed font-medium">
                Advanced task management for hospital and clinic teams with 
                real-time updates, priority tracking, and handoff summaries.
              </p>
            </div>

            <div className="group bg-white/80 dark:bg-slate-800/30 backdrop-blur-sm border border-slate-300 dark:border-slate-700/50 rounded-2xl p-8 hover:bg-white dark:hover:bg-slate-800/50 transition-all duration-300 hover:border-teal-400 dark:hover:border-teal-500/30 hover:shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-teal-500/20 to-cyan-600/20 rounded-xl shadow-sm">
                  <Heart className="h-6 w-6 text-teal-600 dark:text-teal-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Patient Portal</h3>
              </div>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed font-medium">
                Secure patient access to records, appointment scheduling, 
                billing inquiries, and direct communication with care teams.
              </p>
            </div>

            <div className="group bg-white/80 dark:bg-slate-800/30 backdrop-blur-sm border border-slate-300 dark:border-slate-700/50 rounded-2xl p-8 hover:bg-white dark:hover:bg-slate-800/50 transition-all duration-300 hover:border-blue-400 dark:hover:border-blue-500/30 hover:shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-blue-500/20 to-indigo-600/20 rounded-xl shadow-sm">
                  <FileText className="h-6 w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Document Management</h3>
              </div>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed font-medium">
                Patients can upload records and photos for clinical review, 
                with secure storage and seamless integration into workflows.
              </p>
            </div>

            <div className="group bg-white/80 dark:bg-slate-800/30 backdrop-blur-sm border border-slate-300 dark:border-slate-700/50 rounded-2xl p-8 hover:bg-white dark:hover:bg-slate-800/50 transition-all duration-300 hover:border-green-400 dark:hover:border-green-500/30 hover:shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-green-500/20 to-emerald-600/20 rounded-xl shadow-sm">
                  <Shield className="h-6 w-6 text-green-600 dark:text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">HIPAA Compliant</h3>
              </div>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed font-medium">
                Enterprise-grade security with encrypted data transmission 
                and comprehensive audit trails for all interactions.
              </p>
            </div>

            <div className="group bg-white/80 dark:bg-slate-800/30 backdrop-blur-sm border border-slate-300 dark:border-slate-700/50 rounded-2xl p-8 hover:bg-white dark:hover:bg-slate-800/50 transition-all duration-300 hover:border-purple-400 dark:hover:border-purple-500/30 hover:shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-purple-500/20 to-pink-600/20 rounded-xl shadow-sm">
                  <Users className="h-6 w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Team Collaboration</h3>
              </div>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed font-medium">
                Seamless coordination between physicians, nurses, and support staff 
                with role-based access and real-time communication.
              </p>
            </div>

            <div className="group bg-white/80 dark:bg-slate-800/30 backdrop-blur-sm border border-slate-300 dark:border-slate-700/50 rounded-2xl p-8 hover:bg-white dark:hover:bg-slate-800/50 transition-all duration-300 hover:border-orange-400 dark:hover:border-orange-500/30 hover:shadow-lg">
              <div className="flex items-center space-x-3 mb-4">
                <div className="p-3 bg-gradient-to-br from-orange-500/20 to-red-600/20 rounded-xl shadow-sm">
                  <TrendingUp className="h-6 w-6 text-orange-600 dark:text-orange-400" />
                </div>
                <h3 className="text-xl font-bold text-slate-800 dark:text-white">Analytics Dashboard</h3>
              </div>
              <p className="text-slate-700 dark:text-slate-400 leading-relaxed font-medium">
                Advanced metrics and insights to optimize workflow efficiency 
                and improve patient care outcomes across all touchpoints.
              </p>
            </div>
          </div>

          {/* Stats Section */}
          <div className="bg-gradient-to-r from-white/80 to-slate-50/80 dark:from-slate-800/50 dark:to-slate-700/50 backdrop-blur-sm border border-slate-300 dark:border-slate-600/30 rounded-3xl p-12 mb-20 shadow-lg">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold mb-4 bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
                Trusted by Healthcare Professionals
              </h3>
              <p className="text-slate-700 dark:text-slate-400 text-lg font-medium">Improving patient care through intelligent workflow management</p>
            </div>
            
            <div className="grid md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-cyan-600 dark:text-cyan-400 mb-2">98%</div>
                <div className="text-slate-700 dark:text-slate-400 font-medium">Task Completion Rate</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-2">45min</div>
                <div className="text-slate-700 dark:text-slate-400 font-medium">Average Time Saved</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-teal-600 dark:text-teal-400 mb-2">24/7</div>
                <div className="text-slate-700 dark:text-slate-400 font-medium">System Availability</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-green-600 dark:text-green-400 mb-2">500+</div>
                <div className="text-slate-700 dark:text-slate-400 font-medium">Healthcare Teams</div>
              </div>
            </div>
          </div>

          {/* Access Options */}
          <div className="text-center">
            <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/40 rounded-full px-6 py-3 mb-8 shadow-sm">
              <CheckCircle2 className="h-5 w-5 text-green-600 dark:text-green-400" />
              <span className="text-green-700 dark:text-green-300 font-bold">Choose Your Access Level</span>
            </div>
            
            <h3 className="text-4xl font-bold mb-6">
              <span className="bg-gradient-to-r from-slate-800 to-slate-600 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
                Experience Connected Healthcare
              </span>
            </h3>
            
            <p className="text-xl text-slate-700 dark:text-slate-400 mb-10 max-w-2xl mx-auto font-medium">
              Whether you're a healthcare professional or patient, CareLoop provides 
              the tools you need for better health outcomes.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8">
              <div className="text-center">
                <button
                  onClick={() => navigate('/login/clinical')}
                  className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 px-10 py-5 rounded-2xl text-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-cyan-500/25 text-white"
                >
                  <UserCheck className="h-6 w-6 group-hover:scale-110 transition-transform" />
                  <span>Healthcare Professionals</span>
                  <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity -z-10"></div>
                </button>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-medium">Clinical workflow management</p>
              </div>

              <div className="text-center">
                <button
                  onClick={() => navigate('/login/patient')}
                  className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 px-10 py-5 rounded-2xl text-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/25 text-white"
                >
                  <Heart className="h-6 w-6 group-hover:scale-110 transition-transform" />
                  <span>Patients & Families</span>
                  <ArrowRight className="h-6 w-6 group-hover:translate-x-1 transition-transform" />
                  <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity -z-10"></div>
                </button>
                <p className="text-sm text-slate-600 dark:text-slate-400 mt-2 font-medium">Personal health management</p>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 px-6 py-8 mt-20 border-t border-slate-300 dark:border-slate-700/50">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <p className="text-slate-600 dark:text-slate-500 font-medium">&copy; 2024 CareLoop. Advanced Clinical Task Management Platform.</p>
          <button
            onClick={toggleTheme}
            className="flex items-center space-x-2 p-2 bg-white/70 dark:bg-slate-700/50 text-slate-700 dark:text-slate-300 border border-slate-300 dark:border-slate-600/50 rounded-lg hover:bg-white dark:hover:bg-slate-600/50 transition-all duration-200 shadow-sm"
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <>
                <Sun className="h-4 w-4" />
                <span className="text-sm font-medium">Light Mode</span>
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" />
                <span className="text-sm font-medium">Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </footer>
    </div>
  );
};