import { supabase } from '../lib/supabaseClient';
import { mockExercises } from '../data/mockExercises';

/**
 * Normalizes a database row from public.exercise_sessions
 */
export function formatExerciseSession(row) {
  if (!row) return null;
  return {
    id: row.id,
    userId: row.user_id,
    user_id: row.user_id,
    exerciseId: row.exercise_id,
    exercise_id: row.exercise_id,
    exerciseTitle: row.exercise_title,
    exercise_title: row.exercise_title,
    category: row.category,
    durationSeconds: row.duration_seconds,
    duration_seconds: row.duration_seconds,
    durationMinutes: Math.round((row.duration_seconds || 0) / 60),
    cyclesCompleted: row.cycles_completed,
    cycles_completed: row.cycles_completed,
    preSessionRating: row.pre_session_rating,
    postSessionRating: row.post_session_rating,
    completed: row.completed,
    createdAt: row.created_at,
    created_at: row.created_at,
  };
}

/**
 * Service for wellness exercises and guided somatic protocols.
 * Logs and tracks completed practices via Supabase public.exercise_sessions.
 */
export const exerciseService = {
  // Library of guided somatic & calming protocols
  async getExercises(filter = 'all') {
    if (filter === 'all') return Promise.resolve([...mockExercises]);
    return Promise.resolve(
      mockExercises.filter((ex) => ex.category.toLowerCase() === filter.toLowerCase())
    );
  },

  async getExerciseById(id) {
    const exercise = mockExercises.find((ex) => ex.id === id) || mockExercises[0];
    return Promise.resolve(exercise);
  },

  /**
   * Persists a genuinely completed exercise or breathwork session to Supabase.
   */
  async logCompletedExercise({
    exerciseId = 'box-breathing',
    exerciseTitle = 'Box Breathing (Square Respiration)',
    category = 'Breathing',
    durationSeconds = 60,
    cyclesCompleted = 0,
    preRating = null,
    postRating = null,
  }) {
    const { data: { user }, error: authErr } = await supabase.auth.getUser();
    if (authErr || !user) {
      throw new Error('Please sign in to log your practice session.');
    }

    // Normalize category to database constraint ('Breathing', 'Mindfulness', 'Somatic', 'Cognitive')
    let normalizedCategory = 'Breathing';
    const catLower = (category || '').toLowerCase();
    if (catLower.includes('mindful')) normalizedCategory = 'Mindfulness';
    else if (catLower.includes('somatic')) normalizedCategory = 'Somatic';
    else if (catLower.includes('cognit')) normalizedCategory = 'Cognitive';

    const payload = {
      user_id: user.id,
      exercise_id: exerciseId,
      exercise_title: exerciseTitle,
      category: normalizedCategory,
      duration_seconds: Math.max(0, Math.round(durationSeconds)),
      cycles_completed: Math.max(0, Math.round(cyclesCompleted)),
      pre_session_rating: preRating ? Math.min(10, Math.max(1, Math.round(preRating))) : null,
      post_session_rating: postRating ? Math.min(10, Math.max(1, Math.round(postRating))) : null,
      completed: true,
    };

    const { data, error } = await supabase
      .from('exercise_sessions')
      .insert(payload)
      .select()
      .single();

    if (error) {
      console.error('[exerciseService] Supabase insert error:', error.message);
      throw error;
    }

    return formatExerciseSession(data);
  },

  /**
   * Loads completed exercise history for the authenticated user.
   */
  async getUserSessions() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('exercise_sessions')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[exerciseService] Error fetching user sessions:', error.message);
      return [];
    }

    return (data || []).map(formatExerciseSession);
  },

  /**
   * Aggregates real user statistics for completed exercises.
   */
  async getUserExerciseStats() {
    const sessions = await this.getUserSessions();
    const totalSessions = sessions.length;
    const totalSeconds = sessions.reduce((acc, s) => acc + (s.durationSeconds || 0), 0);
    const totalMinutes = Math.round(totalSeconds / 60);

    const categoryCounts = sessions.reduce((acc, s) => {
      acc[s.category] = (acc[s.category] || 0) + 1;
      return acc;
    }, {});

    return {
      totalSessions,
      totalMinutes,
      categoryCounts,
      recentSessions: sessions.slice(0, 5),
    };
  },
};
