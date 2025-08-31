import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Activity, Lock, User, Mail, ArrowLeft, Shield, Heart, Sun, Moon, AlertCircle } from 'lucide-react';
import { useTheme } from '../hooks/useTheme';
import { useAuth } from '../contexts/AuthContext';

interface LoginPageProps {
  onLogin: (type: 'clinical' | 'patient') => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onLogin }) => {
  const { type } = useParams<{ type: 'clinical' | 'patient' }>();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  const { signIn, loading } = useAuth();
  const [credentials, setCredentials] = useState({ email: '', password: '' });
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!credentials.email || !credentials.password) {
      setError('Please enter both email and password');
      return;
    }

    try {
      const { error: signInError } = await signIn(credentials);
      
      if (signInError) {
        setError(signInError);
        return;
      }

      // Navigate based on login type
      if (type === 'clinical') {
        navigate('/clinical');
      } else {
        navigate('/patient');
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.');
    }
  };

  const isPatientLogin = type === 'patient';

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100 dark:from-slate-900 dark:via-blue-900 dark:to-slate-800 flex items-center justify-center p-4">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-cyan-400/10 dark:bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/2 -left-40 w-96 h-96 bg-blue-400/10 dark:bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-between mb-6">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center space-x-2 text-slate-500 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Home</span>
            </button>

            <button
              onClick={toggleTheme}
              className="p-2 bg-white/70 dark:bg-slate-700/50 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-600/50 rounded-lg hover:bg-white dark:hover:bg-slate-600/50 transition-all duration-200"
              title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
            >
              {theme === 'dark' ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>
          </div>

          <div className="flex items-center justify-center space-x-3 mb-6">
            <div className="relative">
              <Activity className="h-10 w-10 text-cyan-600 dark:text-cyan-400" />
              <div className="absolute -top-1 -right-1 w-4 h-4 bg-cyan-500 dark:bg-cyan-400 rounded-full animate-ping opacity-75"></div>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-600 to-blue-600 dark:from-cyan-400 dark:to-blue-400 bg-clip-text text-transparent">
                CareLoop
              </h1>
            </div>
          </div>

          <div className={`inline-flex items-center space-x-2 px-4 py-2 rounded-full border ${
            isPatientLogin 
              ? 'bg-teal-500/10 border-teal-500/30 text-teal-700 dark:text-teal-300'
              : 'bg-cyan-500/10 border-cyan-500/30 text-cyan-700 dark:text-cyan-300'
          }`}>
            {isPatientLogin ? <Heart className="h-4 w-4" /> : <Shield className="h-4 w-4" />}
            <span className="text-sm font-medium">
              {isPatientLogin ? 'Patient Portal' : 'Clinical Access'}
            </span>
          </div>

          <h2 className="text-3xl font-bold text-slate-900 dark:text-white mt-4 mb-2">
            {isPatientLogin ? 'Welcome Back' : 'Clinical Login'}
          </h2>
          <p className="text-slate-600 dark:text-slate-400">
            {isPatientLogin 
              ? 'Access your health records and communicate with your care team'
              : 'Secure access for healthcare professionals'
            }
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white/70 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-600/30 rounded-2xl p-8 shadow-2xl">
          {error && (
            <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800/50 rounded-xl">
              <div className="flex items-center space-x-2">
                <AlertCircle className="h-5 w-5 text-red-500 dark:text-red-400" />
                <p className="text-sm text-red-700 dark:text-red-300">{error}</p>
              </div>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500 dark:text-slate-400" />
                <input
                  type="email"
                  value={credentials.email}
                  onChange={(e) => setCredentials(prev => ({ ...prev, email: e.target.value }))}
                  className="w-full pl-10 pr-4 py-3 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                  placeholder={isPatientLogin ? "patient@demo.com" : "doctor@demo.com"}
                  required
                  disabled={loading}
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-slate-500 dark:text-slate-400" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={credentials.password}
                  onChange={(e) => setCredentials(prev => ({ ...prev, password: e.target.value }))}
                  className="w-full pl-10 pr-12 py-3 bg-white dark:bg-slate-700/50 border border-slate-300 dark:border-slate-600/50 rounded-xl text-slate-900 dark:text-white placeholder-slate-500 dark:placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 transition-all"
                  placeholder="Enter your password"
                  required
                  disabled={loading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-500 dark:text-slate-400 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  {showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2 text-slate-700 dark:text-slate-300">
                <input type="checkbox" className="rounded border-slate-400 dark:border-slate-600 bg-white dark:bg-slate-700" />
                <span>Remember me</span>
              </label>
              <button type="button" className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors">
                Forgot password?
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className={`w-full py-3 rounded-xl font-semibold transition-all duration-200 flex items-center justify-center space-x-2 ${
                loading 
                  ? 'bg-slate-400 dark:bg-slate-600 cursor-not-allowed' 
                  : isPatientLogin
                    ? 'bg-gradient-to-r from-teal-500 to-cyan-600 hover:from-teal-400 hover:to-cyan-500 text-white hover:shadow-lg hover:shadow-teal-500/25'
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white hover:shadow-lg hover:shadow-cyan-500/25'
              }`}
            >
              {loading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              ) : (
                <>
                  <User className="h-5 w-5" />
                  <span>Sign In</span>
                </>
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-6 p-4 bg-slate-100 dark:bg-slate-700/30 rounded-xl border border-slate-200 dark:border-slate-600/30">
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">Demo Credentials:</p>
            <div className="text-xs text-slate-700 dark:text-slate-300 space-y-1">
              <div>Email: {isPatientLogin ? 'patient@demo.com' : 'doctor@demo.com'}</div>
              <div>Password: demo123</div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-sm text-slate-600 dark:text-slate-400">
          <p>
            {isPatientLogin ? 'Need clinical access?' : 'Are you a patient?'}{' '}
            <button
              onClick={() => navigate(isPatientLogin ? '/login/clinical' : '/login/patient')}
              className="text-cyan-600 dark:text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 transition-colors"
            >
              {isPatientLogin ? 'Clinical Login' : 'Patient Portal'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};