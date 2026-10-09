import { assessmentModalities, textAssessmentQuestions, voicePrompts } from '../data/mockAssessments';
import { mockResultsDatabase } from '../data/mockResults';

/**
 * Service for managing assessment modalities, questions, submissions, and results.
 * Ready to integrate with FastAPI endpoints and Supabase session tables in future phases.
 */
export const assessmentService = {
  async getModalities() {
    return Promise.resolve([...assessmentModalities]);
  },

  async getTextQuestions() {
    return Promise.resolve([...textAssessmentQuestions]);
  },

  async getVoicePrompts() {
    return Promise.resolve([...voicePrompts]);
  },

  async submitAssessment(payload) {
    const newId = `res-${Date.now()}`;
    const resultRecord = {
      id: newId,
      date: new Date().toISOString(),
      modality: payload.modality || 'Mindful Journal & Reflection',
      overallCalmScore: payload.calculatedScore || 76,
      statusLevel: payload.calculatedScore >= 75 ? 'Moderate Calm' : 'Mild Tension',
      isSampleData: true,
      summary: payload.summary || 'Exploratory self-report generated in Phase 1 demo mode. Cues indicate steady engagement with mindful moments.',
      signals: [
        { name: 'Self-Report Ease', score: payload.calculatedScore || 76, status: 'Balanced', interpretation: 'Based on questionnaire response inputs' },
        { name: 'Pacing Metric', score: 80, status: 'Healthy', interpretation: 'Steady completion cadence' }
      ],
      recommendedInterventions: [
        { title: 'Box Breathing Cycle', path: '/exercises/breathing', category: 'Somatic Reset', duration: '5 mins' }
      ]
    };
    mockResultsDatabase[newId] = resultRecord;
    return Promise.resolve(resultRecord);
  },

  async getResultById(id) {
    const result = mockResultsDatabase[id] || mockResultsDatabase['res-101'];
    return Promise.resolve(result);
  },

  async getHistory() {
    const all = Object.values(mockResultsDatabase).sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
    return Promise.resolve(all);
  }
};
