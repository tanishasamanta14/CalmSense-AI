import React, { useState, useEffect, useRef } from 'react';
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
  HeartHandshake
} from 'lucide-react';

export default function SupportChatPage() {
  const [messages, setMessages] = useState([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const suggestedPrompts = [
    "I'm feeling tense about an upcoming presentation.",
    "Can you guide me through a 2-minute calming grounding?",
    "How can I release tightness in my shoulders right now?"
  ];

  useEffect(() => {
    supportService.getInitialConversation().then(setMessages);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (textToSend) => {
    const text = textToSend || inputValue;
    if (!text.trim()) return;

    const userMsg = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      timestamp: 'Just now',
      text: text.trim()
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsTyping(true);

    try {
      const assistantReply = await supportService.sendMessage(text.trim());
      setMessages((prev) => [...prev, assistantReply]);
    } catch (e) {
      // Mock fallback
    } finally {
      setIsTyping(false);
    }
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
          <Badge variant="sample" size="sm">Phase 1 Scripted Demo</Badge>
        </div>
      </div>

      {/* Safety Reassurance Notice */}
      <div className="shrink-0">
        <Notification
          type="info"
          title="Supportive Companion • Not Therapy or Crisis Care"
          message="This companion provides wellness reflection techniques. It does not provide psychotherapy or medical advice. If you are in immediate danger, dial 988 or seek medical attention."
        />
      </div>

      {/* Chat Messages Card Container */}
      <Card className="flex-1 overflow-hidden p-0 flex flex-col border-slate-100 min-h-0 bg-white">
        {/* Messages Stream */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          {messages.map((msg) => {
            const isUser = msg.sender === 'user';
            return (
              <div
                key={msg.id}
                className={`flex items-start gap-3 ${isUser ? 'flex-row-reverse' : ''}`}
              >
                <div
                  className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 text-white shadow-2xs ${
                    isUser ? 'bg-slate-700' : 'bg-gradient-to-tr from-teal-600 to-purple-600'
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                <div className={`max-w-[85%] sm:max-w-lg space-y-1 ${isUser ? 'items-end' : ''}`}>
                  <div
                    className={`p-3.5 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      isUser
                        ? 'bg-teal-700 text-white rounded-tr-xs'
                        : 'bg-slate-50 text-slate-800 border border-slate-100 rounded-tl-xs'
                    }`}
                  >
                    {msg.text}
                  </div>
                  <span className="text-[10px] text-slate-400 px-1 block">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-600 to-purple-600 text-white flex items-center justify-center">
                <Bot className="w-4 h-4" />
              </div>
              <div className="bg-slate-50 border border-slate-100 px-4 py-2.5 rounded-2xl rounded-tl-xs flex items-center gap-1.5">
                <div className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-bounce" />
                <div className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-bounce [animation-delay:0.2s]" />
                <div className="w-1.5 h-1.5 rounded-full bg-teal-600 animate-bounce [animation-delay:0.4s]" />
              </div>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Suggested Quick Prompts */}
        <div className="px-4 py-2 bg-slate-50/50 border-t border-slate-100 flex flex-wrap gap-2 shrink-0">
          <span className="text-[10px] uppercase font-semibold text-slate-400 py-1">Try:</span>
          {suggestedPrompts.map((p, idx) => (
            <button
              key={idx}
              onClick={() => handleSendMessage(p)}
              className="text-[11px] text-teal-800 bg-white hover:bg-teal-50 px-2.5 py-1 rounded-full border border-teal-100 transition-colors shadow-2xs"
            >
              {p}
            </button>
          ))}
        </div>

        {/* Input Bar */}
        <div className="p-3 sm:p-4 border-t border-slate-100 bg-white shrink-0">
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
              placeholder="Share how your nervous system feels right now..."
              className="flex-1 text-xs sm:text-sm bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 focus:outline-none focus:ring-1 focus:ring-teal-600 focus:border-teal-600 text-slate-800 placeholder-slate-400"
            />
            <Button
              type="submit"
              variant="primary"
              size="md"
              icon={Send}
              disabled={!inputValue.trim() || isTyping}
            >
              Send
            </Button>
          </form>
        </div>
      </Card>
    </div>
  );
}
