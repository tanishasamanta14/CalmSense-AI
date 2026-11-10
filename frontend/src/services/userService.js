import { supabase } from '../lib/supabaseClient';

/**
 * Service for user profile and preference management via Supabase.
 * Enforces RLS: queries execute under the authenticated user's session.
 */
export const userService = {
  async getCurrentUser() {
    const { data: { user }, error: authError } = await supabase.auth.getUser();
    if (authError || !user) return null;

    const { data: profile, error: profileError } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', user.id)
      .maybeSingle();

    if (profileError) {
      console.error('[userService] Error fetching profile:', profileError.message);
      return null;
    }

    return { ...user, ...profile };
  },

  async updateProfile(updates) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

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
    return data;
  },

  async updatePreferences(newPrefs) {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) throw new Error('Not authenticated');

    const { data: existing } = await supabase
      .from('profiles')
      .select('preferences')
      .eq('id', user.id)
      .single();

    const merged = { ...(existing?.preferences || {}), ...newPrefs };
    const { data, error } = await supabase
      .from('profiles')
      .update({
        preferences: merged,
        updated_at: new Date().toISOString(),
      })
      .eq('id', user.id)
      .select('preferences')
      .single();

    if (error) throw error;
    return data.preferences;
  },
};
