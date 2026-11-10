import { supabase } from '../lib/supabaseClient';
import { formatDate } from '../utils/formatters';

/**
 * Generates an empathetic, evidence-informed reflective response.
 * Follows non-diagnostic wellness framing (no clinical diagnosis, emphasizes grounding cues).
 */
function generateReflectiveGuidance(userText) {
  const text = (userText || '').toLowerCase();

  if (text.includes('presentation') || text.includes('speech') || text.includes('meeting') || text.includes('interview')) {
    return {
      text: "It is completely understandable to experience anticipatory tension before public speaking. Notice your posture right now: allow your shoulders to drop an inch, unclamp your jaw, and let your belly soften. Would you like to practice a 3-minute Box Breathing cycle together to steady your nervous system?",
      suggestedAction: 'Try Box Breathing',
    };
  }

  if (text.includes('breath') || text.includes('grounding') || text.includes('panic') || text.includes('fast') || text.includes('racing')) {
    return {
      text: "Let's pause together right here. Place both feet firmly flat on the floor. Take a gentle, 4-second inhale through your nose... pause softly... and release an easeful, slow exhale through your mouth. Notice 3 physical objects around you with texture.",
      suggestedAction: '5-4-3-2-1 Grounding',
    };
  }

  if (text.includes('shoulder') || text.includes('neck') || text.includes('tight') || text.includes('body')) {
    return {
      text: "Your body often speaks through somatic tension before your mind registers it. Try lifting your shoulders up towards your ears for 3 seconds, and then consciously let them drop completely with a long exhale. Notice the warmth that follows.",
      suggestedAction: 'Somatic Release',
    };
  }

  if (text.includes('sad') || text.includes('overwhelm') || text.includes('tired') || text.includes('exhaust')) {
    return {
      text: "Thank you for sharing that openly. When emotional overwhelm feels heavy, giving yourself permission to slow your pace is an act of care. There is nothing you need to fix or prove in this exact moment. What is one small, gentle thing your body needs right now?",
      suggestedAction: 'Self-Compassion Pause',
    };
  }

  return {
    text: "I hear you. Notice your breath right now — is it shallow or deep? Giving your thoughts a safe, non-judgmental space to land is often the first step toward autonomic ease. What feels most present for you in this moment?",
    suggestedAction: null,
  };
}

function formatMessageRow(row) {
  if (!row) return null;
  const isUser = row.role === 'user';
  return {
    id: row.id,
    sender: isUser ? 'user' : 'assistant',
    role: row.role,
    text: row.content,
    timestamp: row.created_at
      ? new Date(row.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      : 'Just now',
    suggestedAction: row.suggested_action,
    createdAt: row.created_at,
  };
}

export const supportService = {
  /**
   * Loads the user's persistent conversation history from Supabase public.companion_messages.
   */
  async getInitialConversation() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) {
      return [
        {
          id: 'welcome-guest',
          sender: 'assistant',
          role: 'assistant',
          timestamp: 'Just now',
          text: 'Welcome to CalmSense AI. Please sign in to access your persistent, private reflective companion history.',
        },
      ];
    }

    const { data, error } = await supabase
      .from('companion_messages')
      .select('*')
      .eq('user_id', user.id)
      .order('created_at', { ascending: true });

    if (error) {
      console.error('[supportService] Error loading companion messages:', error.message);
      return [];
    }

    if (!data || data.length === 0) {
      // First-time greeting for new authenticated user
      return [
        {
          id: 'welcome-initial',
          sender: 'assistant',
          role: 'assistant',
          timestamp: 'Just now',
          text: 'Hello! I am your CalmSense AI Wellness Companion. I provide a calm, confidential sounding board to explore mindful self-awareness, somatic grounding, and gentle pacing. How are you feeling right now?',
        },
      ];
    }

    return data.map(formatMessageRow);
  },

  /**
   * Persists user message and assistant guidance response to Supabase.
   */
  async sendMessage(userText) {
    const { data: { user }, error: authErr } = await supabase.auth.getUser();
    if (authErr || !user) {
      throw new Error('Please sign in to chat with your wellness companion.');
    }

    const cleanUserText = (userText || '').trim();
    if (!cleanUserText) return null;

    // 1. Persist user message
    const { data: userMsgRow, error: userMsgErr } = await supabase
      .from('companion_messages')
      .insert({
        user_id: user.id,
        role: 'user',
        content: cleanUserText,
      })
      .select()
      .single();

    if (userMsgErr) {
      console.error('[supportService] Error saving user message:', userMsgErr.message);
      throw userMsgErr;
    }

    // 2. Generate thoughtful reflective guidance
    const guidance = generateReflectiveGuidance(cleanUserText);

    // 3. Persist assistant guidance message
    const { data: assistantMsgRow, error: assistantMsgErr } = await supabase
      .from('companion_messages')
      .insert({
        user_id: user.id,
        role: 'assistant',
        content: guidance.text,
        suggested_action: guidance.suggestedAction,
      })
      .select()
      .single();

    if (assistantMsgErr) {
      console.error('[supportService] Error saving assistant response:', assistantMsgErr.message);
      throw assistantMsgErr;
    }

    return formatMessageRow(assistantMsgRow);
  },

  /**
   * Resets the companion conversation history in Supabase.
   */
  async clearConversation() {
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;

    await supabase
      .from('companion_messages')
      .delete()
      .eq('user_id', user.id);
  },
};
