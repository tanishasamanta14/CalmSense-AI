import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { supabase } from '../lib/supabaseClient';

const AuthContext = createContext(null);

const DEFAULT_AVATAR = 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250';

/**
 * Normalizes Supabase Auth User + public.profiles record into a unified user object
 * that cleanly satisfies both camelCase (legacy/UI) and snake_case (DB/RLS) usages.
 */
function normalizeUser(authUser, dbProfile) {
  if (!authUser) return null;

  const email = dbProfile?.email || authUser.email || '';
  const fullName =
    dbProfile?.full_name ||
    authUser.user_metadata?.full_name ||
    authUser.user_metadata?.name ||
    email.split('@')[0] ||
    'CalmSense Member';

  const avatarUrl =
    dbProfile?.avatar_url ||
    authUser.user_metadata?.avatar_url ||
    DEFAULT_AVATAR;

  const role = dbProfile?.role || 'member';
  const currentStreakDays = dbProfile?.current_streak_days ?? 0;
  const emergencyContacts = Array.isArray(dbProfile?.emergency_contacts)
    ? dbProfile.emergency_contacts
    : [];
  const preferences = dbProfile?.preferences || {
    camera_analysis: true,
    voice_analysis: true,
    email_notifications: false,
    reminders: true,
    daily_checkin_reminder: true,
    audio_guidance_voice: 'Serene Wave',
  };

  return {
    id: authUser.id,
    email,
    name: fullName,
    full_name: fullName,
    avatarUrl,
    avatar_url: avatarUrl,
    role,
    currentStreakDays,
    current_streak_days: currentStreakDays,
    emergencyContacts,
    emergency_contacts: emergencyContacts,
    preferences,
    createdAt: dbProfile?.created_at || authUser.created_at,
  };
}

export function AuthProvider({ children }) {
  const [session, setSession] = useState(null);
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch the public.profiles record for a specific user ID
  const fetchProfile = useCallback(async (userId) => {
    if (!userId) {
      setProfile(null);
      return null;
    }

    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .eq('id', userId)
        .maybeSingle();

      if (error) {
        console.error('[CalmSense Auth] Error fetching profile from public.profiles:', error.message);
        return null;
      }

      setProfile(data);
      return data;
    } catch (err) {
      console.error('[CalmSense Auth] Unexpected error fetching profile:', err);
      return null;
    }
  }, []);

  // Initialize session and set up real-time auth state listener
  useEffect(() => {
    let isMounted = true;

    async function initializeAuth() {
      try {
        const { data: { session: initialSession }, error } = await supabase.auth.getSession();
        if (error) {
          console.error('[CalmSense Auth] Error getting initial session:', error.message);
        }

        if (isMounted) {
          setSession(initialSession);
          setUser(initialSession?.user || null);

          if (initialSession?.user) {
            await fetchProfile(initialSession.user.id);
          }
        }
      } catch (err) {
        console.error('[CalmSense Auth] Unexpected auth init error:', err);
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    }

    initializeAuth();

    // Listen for auth state changes (SIGN_IN, SIGN_OUT, TOKEN_REFRESHED, USER_UPDATED)
    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      async (event, currentSession) => {
        if (!isMounted) return;

        setSession(currentSession);
        setUser(currentSession?.user || null);

        if (currentSession?.user) {
          // Allow trigger a moment if signup event
          await fetchProfile(currentSession.user.id);
        } else {
          setProfile(null);
        }

        setIsLoading(false);
      }
    );

    return () => {
      isMounted = false;
      subscription?.unsubscribe();
    };
  }, [fetchProfile]);

  // Real Supabase Sign Up
  const signUp = useCallback(async (email, password, fullName) => {
    const trimmedEmail = email.trim().toLowerCase();
    const { data, error } = await supabase.auth.signUp({
      email: trimmedEmail,
      password,
      options: {
        data: {
          full_name: fullName?.trim() || '',
        },
      },
    });

    if (error) throw error;

    // If session was returned immediately (email confirmation disabled or auto-confirmed)
    if (data?.user) {
      setUser(data.user);
      if (data.session) {
        setSession(data.session);
      }
      // Wait briefly for Postgres handle_new_user() trigger then fetch
      setTimeout(() => {
        fetchProfile(data.user.id);
      }, 500);
    }

    return data;
  }, [fetchProfile]);

  // Real Supabase Sign In (Password)
  const login = useCallback(async (email, password) => {
    const trimmedEmail = email.trim().toLowerCase();
    const { data, error } = await supabase.auth.signInWithPassword({
      email: trimmedEmail,
      password,
    });

    if (error) throw error;

    setSession(data.session);
    setUser(data.user);
    if (data.user) {
      await fetchProfile(data.user.id);
    }

    return data;
  }, [fetchProfile]);

  // Real Supabase Sign Out
  const logout = useCallback(async () => {
    try {
      const { error } = await supabase.auth.signOut();
      if (error) {
        console.error('[CalmSense Auth] Error signing out:', error.message);
      }
    } finally {
      setSession(null);
      setUser(null);
      setProfile(null);
      // Clean up any residual demo keys from localStorage
      localStorage.removeItem('calmsense_auth');
      localStorage.removeItem('calmsense_user');
    }
  }, []);

  // Real Password Reset Request
  const resetPassword = useCallback(async (email) => {
    const trimmedEmail = email.trim().toLowerCase();
    const { data, error } = await supabase.auth.resetPasswordForEmail(trimmedEmail, {
      redirectTo: `${window.location.origin}/login`,
    });

    if (error) throw error;
    return data;
  }, []);

  // Real Profile Update (updates full_name, preferences, emergency_contacts in public.profiles)
  const updateProfile = useCallback(async (updates) => {
    if (!user?.id) throw new Error('Cannot update profile: No active user session.');

    // Ensure users cannot attempt to pass forbidden fields (role, id)
    const safeUpdates = { ...updates };
    delete safeUpdates.id;
    delete safeUpdates.role;
    safeUpdates.updated_at = new Date().toISOString();

    const { data, error } = await supabase
      .from('profiles')
      .update(safeUpdates)
      .eq('id', user.id)
      .select()
      .single();

    if (error) throw error;

    setProfile(data);
    return data;
  }, [user?.id]);

  // Unified currentUser object with fallback
  const currentUser = useMemo(() => {
    return normalizeUser(user, profile);
  }, [user, profile]);

  const value = useMemo(() => ({
    user,
    session,
    profile,
    currentUser,
    isAuthenticated: !!session,
    isDemoAuthenticated: !!session, // Backward compatibility alias
    isLoading,
    signUp,
    login,
    loginDemo: login,              // Backward compatibility alias
    logout,
    logoutDemo: logout,            // Backward compatibility alias
    resetPassword,
    updateProfile,
    refreshProfile: () => (user?.id ? fetchProfile(user.id) : Promise.resolve(null)),
    isPhase1Demo: false,
  }), [
    user,
    session,
    profile,
    currentUser,
    isLoading,
    signUp,
    login,
    logout,
    resetPassword,
    updateProfile,
    fetchProfile,
  ]);

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
