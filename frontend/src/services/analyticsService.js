import { mockWeeklyTrends, mockSignalDistribution, mockMonthlySummary } from '../data/mockAnalytics';

/**
 * Service for trends, aggregate scores, and analytics summaries.
 */
export const analyticsService = {
  async getWeeklyTrends() {
    return Promise.resolve([...mockWeeklyTrends]);
  },

  async getSignalDistribution() {
    return Promise.resolve([...mockSignalDistribution]);
  },

  async getMonthlySummary() {
    return Promise.resolve({ ...mockMonthlySummary });
  }
};
