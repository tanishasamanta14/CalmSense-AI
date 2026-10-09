import { mockUser } from '../data/mockUser';

/**
 * Service for user profile and preference management.
 * Designed as a clean abstraction for future Supabase Auth / profile tables.
 */
export const userService = {
  async getCurrentUser() {
    // Simulating async network boundary
    return Promise.resolve({ ...mockUser });
  },

  async updateProfile(updates) {
    Object.assign(mockUser, updates);
    return Promise.resolve({ ...mockUser });
  },

  async updatePreferences(newPrefs) {
    mockUser.preferences = { ...mockUser.preferences, ...newPrefs };
    return Promise.resolve({ ...mockUser.preferences });
  }
};
