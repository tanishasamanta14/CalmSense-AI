import { supabase } from '../lib/supabaseClient';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';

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
          text: 'Hello! I am your CalmSense AI Wellness Companion, powered by NVIDIA Nemotron. I provide a calm, confidential sounding board to explore mindful self-awareness, somatic grounding, and gentle pacing. How are you feeling right now?',
        },
      ];
    }

    return data.map(formatMessageRow);
  },

  /**
   * Sends user message to the CalmSense AI backend (NVIDIA Nemotron 3.5 Bolt E4B).
   * The backend validates user session, records both turns to Supabase companion_messages,
   * and returns the empathetic guidance response.
   */
  async sendMessage(userText) {
    const { data: { session }, error: sessionErr } = await supabase.auth.getSession();
    const token = session?.access_token;
    const user = session?.user;

    if (sessionErr || !user || !token) {
      throw new Error('Please sign in to chat with your wellness companion.');
    }

    const cleanUserText = (userText || '').trim();
    if (!cleanUserText) return null;

    const response = await fetch(`${API_BASE_URL}/api/companion/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ message: cleanUserText }),
    });

    if (!response.ok) {
      const errorPayload = await response.json().catch(() => ({}));
      const message =
        errorPayload.detail ||
        `Companion service error (${response.status}). Please try again.`;
      throw new Error(message);
    }

    const assistantMsg = await response.json();

    return {
      id: assistantMsg.id,
      sender: 'assistant',
      role: 'assistant',
      text: assistantMsg.text,
      timestamp: assistantMsg.timestamp || 'Just now',
      suggestedAction: assistantMsg.suggestedAction,
      createdAt: assistantMsg.createdAt,
    };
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
