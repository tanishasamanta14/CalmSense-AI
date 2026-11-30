import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  MessageSquareHeart,
  Sparkles,
  ArrowRight,
  Bot,
  Heart,
  Wind,
  Compass,
  CheckCircle2,
  ShieldCheck,
  Send
} from 'lucide-react';
import Button from '../common/Button';
import { aiCompanionMessages } from '../../data/landingData';

export default function AICompanionSection() {
  const shouldReduceMotion = useReducedMotion();
  const highlights = [
    {
      title: 'Supportive Conversations',
      description: 'Gentle dialogue that holds space for your feelings without judgment.',
      icon: MessageSquareHeart,
      iconBg: 'bg-[#F5EDFF] text-[#9333EA]',
    },
    {
      title: 'Guided Self-Reflection',
      description: 'Thoughtful prompts that help you untangle cognitive knots and rumination.',
      icon: Sparkles,
      iconBg: 'bg-[#EBFBF7] text-[#0D9488]',
    },
    {
      title: 'Personalized Wellness Suggestions',
      description: 'Timely recommendations for box breathing, hydration, or sensory pauses.',
      icon: Heart,
      iconBg: 'bg-[#FDF2F8] text-[#EC4899]',
    },
    {
      title: 'Grounding & Breathing Guidance',
      description: 'Step-by-step paced breathwork and somatic anchors directly within chat.',
      icon: Wind,
      iconBg: 'bg-[#EDF5FF] text-[#2563EB]',
    },
    {
      title: 'Non-Judgmental Interactions',
      description: 'Safe, private, stigma-free exploration available at any hour.',
      icon: Compass,
      iconBg: 'bg-[#FFFBEB] text-[#D97706]',
    },
  ];

  return (
    <section id="companion" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#F1F1F8]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Column: Heading, Highlights & CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C5CFA] text-[11px] font-bold uppercase tracking-wider">
            <Bot className="w-3.5 h-3.5 text-[#7C5CFA]" />
            <span>EMPATHETIC COMPANION</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Chat with Your <span className="bg-gradient-to-r from-[#7C5CFA] via-[#EC4899] to-[#0D9488] bg-clip-text text-transparent">AI Companion</span>
          </h2>

          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed max-w-lg">
            A safe, supportive space to talk about what's on your mind. Designed for quiet reflection, cognitive reframing, and immediate nervous system decompression.
          </p>

          {/* Highlights List */}
          <div className="space-y-3 pt-1">
            {highlights.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: 0.1 + idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-start gap-3"
                >
                  <div className={`w-8 h-8 rounded-xl ${item.iconBg} flex items-center justify-center shrink-0 mt-0.5`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#0F172A]">{item.title}</h4>
                    <p className="text-xs text-[#64748B] mt-0.5 leading-relaxed">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Primary CTA Button to existing /support route */}
          <div className="pt-3">
            <Link to="/support">
              <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
                <Button
                  variant="primary"
                  size="md"
                  pill
                  className="text-sm font-semibold px-7 py-3 bg-gradient-to-r from-[#6E56F8] to-[#8E52F6] text-white shadow-md shadow-[#7C5CFA]/25 flex items-center gap-2 group cursor-pointer"
                >
                  <span>Try the AI Support</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </motion.div>
            </Link>
          </div>
        </motion.div>

        {/* Right Column: Conversational Preview with Live Chat Mock */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="bg-white rounded-[32px] border border-[#ECE7FC] shadow-xl shadow-purple-950/5 overflow-hidden flex flex-col">
            {/* Chat Window Header */}
            <div className="px-6 py-4 bg-gradient-to-r from-[#F6F1FE] via-[#FAF8FE] to-[#EBF8F4] border-b border-[#ECE7FC] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C5CFA] to-[#0D9488] flex items-center justify-center text-white shadow-xs">
                    <Bot className="w-5 h-5" />
                  </div>
                  <motion.span
                    animate={shouldReduceMotion ? undefined : { scale: [1, 1.25, 1], opacity: [1, 0.7, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 border-2 border-white rounded-full"
                  />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A] flex items-center gap-1.5">
                    CalmSense Companion
                    <span className="text-[10px] font-semibold text-[#7C5CFA] bg-[#F0EBFF] px-2 py-0.5 rounded-full">
                      Demo
                    </span>
                  </h4>
                  <p className="text-[11px] text-[#0D9488] font-medium">Ready to listen and ground</p>
                </div>
              </div>

              <div className="text-[10px] text-slate-400 hidden sm:block">
                Non-clinical support
              </div>
            </div>

            {/* Conversation Messages */}
            <div className="p-6 space-y-4 bg-[#FAF9FE]/60 min-h-[300px] flex flex-col justify-center">
              {aiCompanionMessages.map((msg, idx) => {
                const isUser = msg.sender === 'user';
                return (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}
                  >
                    <div
                      className={`max-w-[85%] sm:max-w-[80%] rounded-[22px] px-4 py-3 text-xs sm:text-sm leading-relaxed shadow-xs ${
                        isUser
                          ? 'bg-gradient-to-r from-[#6E56F8] to-[#8E52F6] text-white rounded-br-xs'
                          : 'bg-white border border-[#ECE7FC] text-[#1E293B] rounded-bl-xs'
                      }`}
                    >
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 px-1">{msg.time}</span>
                  </motion.div>
                );
              })}
            </div>

            {/* Simulated Input Bar & Quick Action */}
            <div className="p-4 bg-white border-t border-[#ECE7FC] space-y-3">
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  placeholder="Share how you're feeling right now..."
                  disabled
                  className="flex-1 bg-[#FAF8FE] border border-[#ECE7FC] rounded-full px-4 py-2.5 text-xs text-slate-500 focus:outline-none cursor-not-allowed"
                />
                <Link to="/support">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.06 }}
                    whileTap={{ scale: 0.94 }}
                    className="w-10 h-10 rounded-full bg-[#7C5CFA] hover:bg-[#6842ED] text-white flex items-center justify-center transition-colors shadow-xs cursor-pointer"
                    title="Open Full AI Support Chat"
                  >
                    <Send className="w-4 h-4 ml-0.5" />
                  </motion.button>
                </Link>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                  100% private & confidential
                </span>
                <Link to="/support" className="text-[#7C5CFA] font-semibold hover:underline">
                  Launch Live Chat →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
