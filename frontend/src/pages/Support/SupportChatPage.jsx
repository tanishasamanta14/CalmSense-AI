import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { supportService } from '../../services/supportService';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import {
  MessageSquareHeart,
  Send,
  Sparkles,
  Bot,
  User,
  ShieldCheck,
  RotateCcw,
  Wind,
  ArrowRight
} from 'lucide-react';

export default function SupportChatPage() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const messagesEndRef = useRef(null);

  const suggestedPrompts = [
    "I'm feeling tense about an upcoming presentation.",
    "Can you guide me through a 2-minute calming grounding?",
    "How can I release tightness in my shoulders right now?"
  ];

  const loadConversation = () => {
    setIsLoading(true);
    supportService
      .getInitialConversation()
      .then((data) => {
        setMessages(data);
      })
      .catch((err) => {
        console.error('[SupportChatPage] Error loading messages:', err);
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  useEffect(() => {
    loadConversation();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const optimisticUserMsg = {
      id: `temp-${Date.now()}`,
      sender: 'user',
      role: 'user',
      timestamp: 'Just now',
      text: text.trim()
    };

    setMessages((prev) => [...prev, optimisticUserMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    try {
      const assistantReply = await supportService.sendMessage(text.trim());
      if (assistantReply) {
        setMessages((prev) => [...prev, assistantReply]);
      }
    } catch (e) {
      console.error('[SupportChatPage] Error sending message:', e);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = async () => {
    await supportService.clearConversation();
    loadConversation();
  };

  return (
    <div className="max-w-4xl mx-auto h-[calc(100vh-8.5rem)] flex flex-col space-y-4">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <h1 className="text-xl sm:text-2xl font-bold text-slate-900 tracking-tight">
              AI Wellness Companion
            </h1>
            <Badge variant="healthy" size="sm" dot>
              Empathetic Guide
            </Badge>
          </div>
          <p className="text-xs text-slate-500">
            A serene, confidential sounding board for grounding and thoughtful reflection.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <Badge variant="brand" size="sm">Persistent History</Badge>
          {messages.length > 1 && (
            <button
              onClick={handleClearChat}
              className="text-xs text-slate-400 hover:text-slate-600 flex items-center gap-1 p-1.5 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
              title="Clear chat history"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {/* Safety Reassurance Notice */}
      <div className="shrink-0">
        <Notification
          type="info"
          title="Supportive Companion • Not Therapy or Crisis Care"
          message="This companion provides voluntary wellness reflection techniques. It does not provide psychotherapy or medical advice. If you are in distress, dial 988 or seek medical attention."
        />
      </div>

      {/* Chat Messages Card Container */}
      <Card className="flex-1 overflow-hidden p-0 flex flex-col border-slate-100 min-h-0 bg-white">
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {isLoading ? (
            <div className="h-full flex items-center justify-center text-xs text-slate-400">
              Loading your confidential conversation...
            </div>
          ) : (
            messages.map((msg) => {
              const isUser = msg.sender === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
                >
                  <div
                    className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white shadow-2xs ${
                      isUser ? 'bg-slate-700' : 'bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6]'
                    }`}
                  >
                    {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                  </div>

                  <div className={`max-w-[85%] sm:max-w-lg space-y-1.5 ${isUser ? 'items-end' : ''}`}>
                    <div
                      className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                        isUser
                          ? 'bg-[#7C5CFA] text-white rounded-tr-xs'
                          : 'bg-slate-50 text-slate-800 border border-slate-100 rounded-tl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>

                    {/* Suggested Grounding Action Pill */}
                    {msg.suggestedAction && !isUser && (
                      <Link
                        to={msg.suggestedAction.includes('Box Breathing') ? '/exercises/breathing' : '/exercises'}
                        className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#7C5CFA] bg-[#F0EBFF] hover:bg-[#E8DEF8] px-3 py-1 rounded-full border border-[#D1C0F4] transition-colors"
                      >
                        <Wind className="w-3 h-3" />
                        <span>Practice: {msg.suggestedAction}</span>
                        <ArrowRight className="w-3 h-3" />
                      </Link>
                    )}

                    <span className="text-[10px] text-slate-400 px-1 block">
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              );
            })
          )}

          {isTyping && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-[#6366F1] to-[#8B5CF6] text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl rounded-tl-xs flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFA] animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFA] animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-[#7C5CFA] animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        <div className="px-4 py-2 border-t border-slate-100 flex items-center gap-2 overflow-x-auto bg-slate-50/50">
          <span className="text-[10px] uppercase font-semibold text-slate-400 shrink-0">
            Suggested:
          </span>
          {suggestedPrompts.map((prompt, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(prompt)}
              className="text-xs bg-white text-slate-600 hover:text-[#7C5CFA] border border-slate-200 hover:border-[#D1C0F4] px-3 py-1 rounded-full whitespace-nowrap transition-colors cursor-pointer"
            >
              {prompt}
            </button>
          ))}
        </div>

        {/* Chat Input Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-100 bg-white">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Reflect on what you're noticing in your thoughts or physical tension..."
              className="flex-1 text-xs sm:text-sm p-3 rounded-2xl border border-slate-200 focus:outline-none focus:ring-1 focus:ring-[#7C5CFA] focus:border-[#7C5CFA] bg-slate-50/50"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={Send}
              disabled={!inputValue.trim()}
              className="bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]"
            >
              Send
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
