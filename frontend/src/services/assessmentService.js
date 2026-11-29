import { supabase } from '../lib/supabaseClient';
import { assessmentModalities, textAssessmentQuestions, voicePrompts } from '../data/mockAssessments';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

/**
 * Normalizes a public.assessments database record into the unified object expected by the UI.
 */
export function formatAssessment(row) {
  if (!row) return null;

  const modalityLabel =
    row.modality === 'voice'
      ? 'Vocal Expression & Prosody'
      : row.modality === 'multimodal'
      ? 'Multimodal Behavioral Check-in'
      : 'Mindful Journal & Reflection';

  return {
    id: row.id,
    userId: row.user_id,
    user_id: row.user_id,
    modality: modalityLabel,
    rawModality: row.modality,
    date: row.created_at,
    created_at: row.created_at,
    overallCalmScore: row.overall_calm_score ?? 70,
    overall_calm_score: row.overall_calm_score ?? 70,
    statusLevel: row.status_level || 'Moderate Calm',
    status_level: row.status_level || 'Moderate Calm',
    summary: row.summary || 'Exploratory self-reflection check-in completed.',
    reflectionNotes: row.reflection_notes || '',
    reflection_notes: row.reflection_notes || '',
    signals: Array.isArray(row.signals) ? row.signals : [],
    recommendedInterventions: Array.isArray(row.recommended_interventions)
      ? row.recommended_interventions
      : [],
    recommended_interventions: Array.isArray(row.recommended_interventions)
      ? row.recommended_interventions
      : [],
    isExploratory: row.is_exploratory ?? true,
    isSampleData: false,
  };
}

/**
 * Service for managing assessment modalities, questions, submissions, and results.
 * Integrates directly with Supabase public.assessments table with Row Level Security (RLS)
 * and the CalmSense AI backend powered by NVIDIA Nemotron 3.5 Bolt E4B.
 */
export const assessmentService = {
  // Static assessment configurations (questions, prompts, choices)
  async getModalities() {
    return Promise.resolve([...assessmentModalities]);
  },

  async getTextQuestions() {
    return Promise.resolve([...textAssessmentQuestions]);
  },

  async getVoicePrompts() {
    return Promise.resolve([...voicePrompts]);
  },

  /**
   * Submits a journal self-reflection to the CalmSense AI backend for
   * NVIDIA Nemotron 3.5 Bolt E4B analysis and Supabase persistence.
   */
  async analyzeJournalAssessment(payload) {
    const { data: { session }, error: sessionErr } = await supabase.auth.getSession();
    const token = session?.access_token;
    const user = session?.user;

    if (sessionErr || !user || !token) {
      throw new Error('Please sign in to save and analyze your reflection session.');
    }

    const res = await fetch(`${API_BASE_URL}/api/assessment/journal-analysis`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        q1: payload.q1,
        q2: payload.q2,
        reflection_notes: payload.reflectionNotes || payload.reflection_notes || null,
      }),
    });

    if (!res.ok) {
      const errData = await res.json().catch(() => ({}));
      throw new Error(errData.detail || 'Failed to complete journal reflection analysis.');
    }

    const data = await res.json();
    return formatAssessment(data);
  },

  /**
   * Submits a completed self-reflection check-in to Supabase public.assessments.
   * If text assessment with structured questions, delegates to backend Nemotron analysis.
   */
  async submitAssessment(payload) {
    // If structured text assessment choices are provided, route to backend Nemotron analysis
    if (payload.q1 && payload.q2) {
      return this.analyzeJournalAssessment(payload);
    }

    const { data: { user }, error: userError } = await supabase.auth.getUser();
    if (userError || !user) {
      throw new Error('Please sign in to save your reflection session.');
    }

    // Map modality to valid database constraint ('text', 'voice', 'multimodal')
    let rawModality = 'text';
    const modLower = (payload.modality || '').toLowerCase();
    if (modLower.includes('voice') || modLower.includes('acoustic')) {
      rawModality = 'voice';
    } else if (modLower.includes('multi')) {
      rawModality = 'multimodal';
    }

    // Map score and determine constraint-compliant status_level
    const score = Math.max(0, Math.min(100, Math.round(payload.calculatedScore ?? 75)));
    let statusLevel = 'Moderate Calm';
    if (score >= 80) {
      statusLevel = 'Grounded';
    } else if (score >= 65) {
      statusLevel = 'Moderate Calm';
    } else if (score >= 45) {
      statusLevel = 'Mild Tension';
    } else {
      statusLevel = 'Elevated Tension';
    }

    const defaultSignals = [
      {
        name: 'Autonomic Ease',
        score,
        status: statusLevel,
        interpretation: 'Derived from voluntary self-report indicators',
      },
      {
        name: 'Pacing Metric',
        score: Math.min(100, score + 4),
        status: 'Balanced',
        interpretation: 'Reflective session cadence within healthy baseline',
      },
    ];

    const defaultInterventions = [
      {
        title: 'Box Breathing (4-4-4-4)',
        path: '/exercises/breathing',
        category: 'Breathing Reset',
        duration: '3–5 mins',
      },
      {
        title: '5-4-3-2-1 Sensory Grounding',
        path: '/exercises',
        category: 'Mindfulness',
        duration: '4 mins',
      },
    ];

    const dbPayload = {
      user_id: user.id,
      modality: rawModality,
      reflection_notes: payload.reflectionNotes || payload.notes || payload.summary || null,
      overall_calm_score: score,
      status_level: statusLevel,
      summary:
        payload.summary ||
        `Your self-reflection indicates a calmness index of ${score}/100 with a ${statusLevel} autonomic state.`,
      signals: payload.signals || defaultSignals,
      recommended_interventions: payload.recommendedInterventions || defaultInterventions,
      is_exploratory: true,
    };

    const { data, error } = await supabase
      .from('assessments')
      .insert(dbPayload)
      .select()
      .single();

    if (error) {
      console.error('[CalmSense Assessment] Supabase insert error:', error.message);
      throw error;
    }

    try {
      await supabase.rpc('increment_user_streak', { user_id_param: user.id });
    } catch {
      // Non-blocking streak update
    }

    return formatAssessment(data);
  },

  /**
   * Retrieves a single assessment record by UUID for the authenticated user.
   */
  async getResultById(id) {
    if (!id) return null;

    const { data, error } = await supabase
      .from('assessments')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error) {
      console.error('[CalmSense Assessment] Error retrieving result by id:', error.message);
      return null;
    }

    return formatAssessment(data);
  },

  /**
   * Retrieves the full chronological assessment history for the authenticated user.
   */
  async getHistory() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return [];

    const { data, error } = await supabase
      .from('assessments')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('[CalmSense Assessment] Error fetching history:', error.message);
      return [];
    }

    return (data || []).map(formatAssessment);
  },
};
