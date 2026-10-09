import { mockExercises } from '../data/mockExercises';

/**
 * Service for wellness exercises and guided somatic protocols.
 */
export const exerciseService = {
  async getExercises(filter = 'all') {
    if (filter === 'all') return Promise.resolve([...mockExercises]);
    return Promise.resolve(mockExercises.filter(ex => ex.category.toLowerCase() === filter.toLowerCase()));
  },

  async getExerciseById(id) {
    const exercise = mockExercises.find(ex => ex.id === id) || mockExercises[0];
    return Promise.resolve(exercise);
  },

  async logCompletedExercise(exerciseId, durationMinutes) {
    // Phase 1 demo logger
    return Promise.resolve({ success: true, exerciseId, durationMinutes, timestamp: new Date().toISOString() });
  }
};
