import { mockInitialMessages, mockAssistantResponses } from '../data/mockSupportChat';

/**
 * Service for the supportive chat companion.
 */
let responseCounter = 0;

export const supportService = {
  async getInitialConversation() {
    return Promise.resolve([...mockInitialMessages]);
  },

  async sendMessage(userText) {
    const replyText = mockAssistantResponses[responseCounter % mockAssistantResponses.length];
    responseCounter++;

    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({
          id: `msg-${Date.now()}`,
          sender: 'assistant',
          timestamp: 'Just now',
          text: replyText
        });
      }, 600);
    });
  }
};
