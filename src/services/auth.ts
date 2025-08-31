import { supabase } from '../lib/supabase';
import type { User, Session } from '@supabase/supabase-js';

export interface AuthUser {
  id: string;
  email: string;
  userType: 'patient' | 'clinical';
  firstName?: string;
  lastName?: string;
}

export interface SignInCredentials {
  email: string;
  password: string;
}

export interface SignUpCredentials extends SignInCredentials {
  firstName: string;
  lastName: string;
  userType: 'patient' | 'clinical';
}

export class AuthService {
  // Sign in with email and password
  static async signIn(credentials: SignInCredentials): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email: credentials.email,
        password: credentials.password,
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (!data.user) {
        return { user: null, error: 'No user returned from sign in' };
      }

      const authUser = await this.getUserProfile(data.user);
      return { user: authUser, error: null };
    } catch (error) {
      return { user: null, error: error instanceof Error ? error.message : 'An error occurred during sign in' };
    }
  }

  // Sign up new user
  static async signUp(credentials: SignUpCredentials): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.signUp({
        email: credentials.email,
        password: credentials.password,
        options: {
          data: {
            first_name: credentials.firstName,
            last_name: credentials.lastName,
            user_type: credentials.userType,
          }
        }
      });

      if (error) {
        return { user: null, error: error.message };
      }

      if (!data.user) {
        return { user: null, error: 'No user returned from sign up' };
      }

      // Create user profile
      await this.createUserProfile(data.user.id, credentials);

      const authUser = await this.getUserProfile(data.user);
      return { user: authUser, error: null };
    } catch (error) {
      return { user: null, error: error instanceof Error ? error.message : 'An error occurred during sign up' };
    }
  }

  // Sign out
  static async signOut(): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.signOut();
      return { error: error?.message || null };
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'An error occurred during sign out' };
    }
  }

  // Get current session
  static async getCurrentSession(): Promise<{ session: Session | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.getSession();
      return { session: data.session, error: error?.message || null };
    } catch (error) {
      return { session: null, error: error instanceof Error ? error.message : 'An error occurred getting session' };
    }
  }

  // Get current user
  static async getCurrentUser(): Promise<{ user: AuthUser | null; error: string | null }> {
    try {
      const { data, error } = await supabase.auth.getUser();
      
      if (error) {
        return { user: null, error: error.message };
      }

      if (!data.user) {
        return { user: null, error: null };
      }

      const authUser = await this.getUserProfile(data.user);
      return { user: authUser, error: null };
    } catch (error) {
      return { user: null, error: error instanceof Error ? error.message : 'An error occurred getting user' };
    }
  }

  // Get user profile from database
  private static async getUserProfile(user: User): Promise<AuthUser> {
    try {
      const { data, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('id', user.id)
        .single();

      if (error || !data) {
        // If no profile exists, create one from user metadata
        const userType = user.user_metadata?.user_type || 'patient';
        const firstName = user.user_metadata?.first_name || '';
        const lastName = user.user_metadata?.last_name || '';

        return {
          id: user.id,
          email: user.email || '',
          userType,
          firstName,
          lastName,
        };
      }

      return {
        id: data.id,
        email: data.email,
        userType: data.user_type,
        firstName: data.first_name,
        lastName: data.last_name,
      };
    } catch (error) {
      // Fallback to user metadata
      const userType = user.user_metadata?.user_type || 'patient';
      const firstName = user.user_metadata?.first_name || '';
      const lastName = user.user_metadata?.last_name || '';

      return {
        id: user.id,
        email: user.email || '',
        userType,
        firstName,
        lastName,
      };
    }
  }

  // Create user profile in database
  private static async createUserProfile(userId: string, credentials: SignUpCredentials): Promise<void> {
    try {
      const { error } = await supabase
        .from('user_profiles')
        .insert({
          id: userId,
          email: credentials.email,
          first_name: credentials.firstName,
          last_name: credentials.lastName,
          user_type: credentials.userType,
          created_at: new Date().toISOString(),
          updated_at: new Date().toISOString(),
        });

      if (error) {
        console.error('Error creating user profile:', error);
      }
    } catch (error) {
      console.error('Error creating user profile:', error);
    }
  }

  // Subscribe to auth state changes
  static onAuthStateChange(callback: (user: AuthUser | null) => void) {
    return supabase.auth.onAuthStateChange(async (event, session) => {
      if (session?.user) {
        const authUser = await this.getUserProfile(session.user);
        callback(authUser);
      } else {
        callback(null);
      }
    });
  }

  // Reset password
  static async resetPassword(email: string): Promise<{ error: string | null }> {
    try {
      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });
      return { error: error?.message || null };
    } catch (error) {
      return { error: error instanceof Error ? error.message : 'An error occurred during password reset' };
    }
  }
} 