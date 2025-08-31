import React, { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { AuthService, AuthUser, SignInCredentials } from '../services/auth';

interface AuthContextType {
  user: AuthUser | null;
  loading: boolean;
  signIn: (credentials: SignInCredentials) => Promise<{ error: string | null }>;
  signOut: () => Promise<{ error: string | null }>;
  resetPassword: (email: string) => Promise<{ error: string | null }>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

interface AuthProviderProps {
  children: ReactNode;
}

// Temporary demo mode flag - set to true to bypass Supabase auth
const DEMO_MODE = true;

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (DEMO_MODE) {
      // Skip Supabase auth in demo mode
      setLoading(false);
      return;
    }

    // Check for existing session on mount
    const initializeAuth = async () => {
      try {
        const { user: currentUser } = await AuthService.getCurrentUser();
        setUser(currentUser);
      } catch (error) {
        console.error('Error initializing auth:', error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    initializeAuth();

    // Listen for auth state changes
    const { data: { subscription } } = AuthService.onAuthStateChange((user) => {
      setUser(user);
      setLoading(false);
    });

    return () => {
      subscription?.unsubscribe();
    };
  }, []);

  const signIn = async (credentials: SignInCredentials): Promise<{ error: string | null }> => {
    if (DEMO_MODE) {
      // Demo mode - simulate authentication
      setLoading(true);
      
      // Simulate network delay
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Check demo credentials
      if (credentials.email === 'patient@demo.com' && credentials.password === 'demo123') {
        const demoUser: AuthUser = {
          id: 'demo-patient-id',
          email: 'patient@demo.com',
          userType: 'patient',
          firstName: 'Sarah',
          lastName: 'Williams'
        };
        setUser(demoUser);
        setLoading(false);
        return { error: null };
      } else if (credentials.email === 'doctor@demo.com' && credentials.password === 'demo123') {
        const demoUser: AuthUser = {
          id: 'demo-doctor-id',
          email: 'doctor@demo.com',
          userType: 'clinical',
          firstName: 'Dr. Sarah',
          lastName: 'Johnson'
        };
        setUser(demoUser);
        setLoading(false);
        return { error: null };
      } else {
        setLoading(false);
        return { error: 'Invalid demo credentials. Use patient@demo.com or doctor@demo.com with password demo123' };
      }
    }

    // Regular Supabase authentication
    setLoading(true);
    try {
      const { user: signedInUser, error } = await AuthService.signIn(credentials);
      
      if (error) {
        return { error };
      }

      setUser(signedInUser);
      return { error: null };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred during sign in';
      return { error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const signOut = async (): Promise<{ error: string | null }> => {
    if (DEMO_MODE) {
      setUser(null);
      return { error: null };
    }

    setLoading(true);
    try {
      const { error } = await AuthService.signOut();
      
      if (!error) {
        setUser(null);
      }
      
      return { error };
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred during sign out';
      return { error: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  const resetPassword = async (email: string): Promise<{ error: string | null }> => {
    if (DEMO_MODE) {
      return { error: 'Password reset not available in demo mode' };
    }

    try {
      return await AuthService.resetPassword(email);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'An error occurred during password reset';
      return { error: errorMessage };
    }
  };

  const value: AuthContextType = {
    user,
    loading,
    signIn,
    signOut,
    resetPassword,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}; 