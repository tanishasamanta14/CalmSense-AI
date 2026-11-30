import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ShieldCheck,
  Lock,
  EyeOff,
  HeartHandshake,
  HeartPulse,
} from 'lucide-react';
import TrustSafetyDetailModal from './TrustSafetyDetailModal';

const ethicsCards = [
  {
    id: 'not-a-medical-diagnosis',
    title: 'Not a Medical Diagnosis',
    category: 'Non-Diagnostic Framework',
    pillStyle: 'bg-[#F3EEFF] text-[#7C3AED] border border-[#E9DEFF]',
    description:
      'CalmSense AI helps you understand your emotions. It does not diagnose mental health conditions or replace professional medical advice.',
    icon: ShieldCheck,
    cardBg: 'bg-gradient-to-b from-[#FAF7FE] via-[#F6F0FD] to-[#EFE4FC]',
    border: 'border-[#E5D7FA]',
    hoverBorder: 'hover:border-[#9333EA]',
    hoverShadow: 'hover:shadow-[0_14px_32px_rgba(124,58,237,0.12)]',
    iconContainer: 'bg-white/85 text-[#7C3AED] border-[#E8DEF8]',
    iconColor: 'text-[#7C3AED]',
    waveGradId: 'wave-lavender',
    waveStops: {
      from: '#DBC5F9',
      to: '#F9F5FE',
    },
    modalHeaderBg: 'bg-gradient-to-r from-[#FAF7FE] via-[#F5EDFD] to-[#FAF7FE]',
    modalOverview:
      'CalmSense AI is crafted strictly as an exploratory self-awareness and mindful reflection companion. It is designed to help you notice subtle emotional rhythms, speech cadence, and tension patterns in everyday life.',
    modalSectionTitle: 'Non-Diagnostic Boundaries',
    modalHighlights: [
      {
        label: 'No Clinical Labels',
        text: 'The platform does not diagnose depression, generalized anxiety disorder, bipolar disorder, PTSD, or any clinical psychiatric condition.',
      },
      {
        label: 'Informational Calm Index',
        text: 'All scores, percentages, and insights are reflective wellness indicators to foster self-compassion, not medical laboratory readings.',
      },
      {
        label: 'Complementary to Professional Care',
        text: 'Our grounding tools and reflections are intended to complement, never substitute for, regular care from licensed mental health professionals.',
      },
    ],
    noticeHeading: 'Medical Disclaimer',
    noticeBorder: 'border-purple-200',
    noticeBg: 'bg-[#F9F6FE]',
    modalNotice:
      'If you have questions about a medical or psychological diagnosis, please consult a licensed therapist, psychologist, or healthcare provider.',
  },
  {
    id: 'your-privacy-comes-first',
    title: 'Your Privacy Comes First',
    category: 'Local-First Architecture',
    pillStyle: 'bg-[#E6F9F3] text-[#0D9488] border border-[#BCEEE2]',
    description:
      'Your voice and facial cues are analyzed in your browser. Raw recordings are not uploaded or stored.',
    icon: Lock,
    cardBg: 'bg-gradient-to-b from-[#F2FAF6] via-[#EDF8F4] to-[#E2F5EE]',
    border: 'border-[#C6ECE2]',
    hoverBorder: 'hover:border-[#0D9488]',
    hoverShadow: 'hover:shadow-[0_14px_32px_rgba(13,148,136,0.12)]',
    iconContainer: 'bg-white/85 text-[#0D9488] border-[#BCEEE2]',
    iconColor: 'text-[#0D9488]',
    waveGradId: 'wave-mint',
    waveStops: {
      from: '#B6EFE2',
      to: '#F2FAF6',
    },
    modalHeaderBg: 'bg-gradient-to-r from-[#F2FAF6] via-[#E6FAF2] to-[#F2FAF6]',
    modalOverview:
      'We believe emotional privacy is non-negotiable. CalmSense AI uses a local-first computing model that keeps your real-time biometric and prosodic cues completely confined to your personal device.',
    modalSectionTitle: 'Technical Privacy Safeguards',
    modalHighlights: [
      {
        label: 'Client-Side Audio Prosody',
        text: 'Speech pacing and cadence are evaluated directly in your browser using the Web Audio API. Zero raw voice recordings are transmitted.',
      },
      {
        label: 'On-Device Facial Processing',
        text: 'Facial landmarks and micro-expression cues run in local browser memory. Camera feeds are never streamed or saved.',
      },
      {
        label: 'Immediate Memory Disposal',
        text: 'Sensory buffers are processed transiently and purged from RAM immediately once aggregate numerical metrics are derived.',
      },
    ],
    noticeHeading: 'Device Permissions',
    noticeBorder: 'border-teal-200',
    noticeBg: 'bg-[#F0FAF7]',
    modalNotice:
      'Microphone and camera permissions remain under your direct control and can be modified or revoked at any moment through browser settings.',
  },
  {
    id: 'no-ads-no-data-selling',
    title: 'No Ads. No Data Selling.',
    category: 'Data Ethics Guarantee',
    pillStyle: 'bg-[#EFF6FF] text-[#2563EB] border border-[#BFDCF8]',
    description:
      'Your personal reflections are not used for advertising or sold to third parties.',
    icon: EyeOff,
    cardBg: 'bg-gradient-to-b from-[#F2F7FD] via-[#ECF4FD] to-[#E1EFFD]',
    border: 'border-[#C6DEF9]',
    hoverBorder: 'hover:border-[#2563EB]',
    hoverShadow: 'hover:shadow-[0_14px_32px_rgba(37,99,235,0.12)]',
    iconContainer: 'bg-white/85 text-[#2563EB] border-[#BFDCF8]',
    iconColor: 'text-[#2563EB]',
    waveGradId: 'wave-blue',
    waveStops: {
      from: '#BEDBFA',
      to: '#F2F7FD',
    },
    modalHeaderBg: 'bg-gradient-to-r from-[#F2F7FD] via-[#E8F3FE] to-[#F2F7FD]',
    modalOverview:
      'Your personal reflections, journaling thoughts, and emotional trends belong solely to you. We reject the advertising-driven business model that commodifies personal vulnerability.',
    modalSectionTitle: 'Our Commercial Commitments',
    modalHighlights: [
      {
        label: 'Zero Third-Party Advertising',
        text: 'CalmSense AI does not run third-party ad networks, commercial tracking pixels, or cross-site behavioral retargeting.',
      },
      {
        label: 'No Data Brokering',
        text: 'We never sell, rent, license, or share your personal assessment data with advertisers, data brokers, or insurance entities.',
      },
      {
        label: 'Sole Ownership & Export',
        text: 'You have complete sovereignty over your account data. You can inspect, export, or permanently erase your profile at any time.',
      },
    ],
    noticeHeading: 'Independent Purpose',
    noticeBorder: 'border-blue-200',
    noticeBg: 'bg-[#F2F7FE]',
    modalNotice:
      'The platform is built strictly to support your well-being journey, completely decoupled from advertising incentives.',
  },
  {
    id: 'support-when-you-need-it',
    title: 'Support When You Need It',
    category: 'Crisis & Emergency Care',
    pillStyle: 'bg-[#FEF3C7] text-[#EA580C] border border-[#FBD5B5]',
    description:
      'If you are experiencing serious emotional distress, CalmSense AI encourages you to seek help from a qualified professional or appropriate support service.',
    icon: HeartHandshake,
    cardBg: 'bg-gradient-to-b from-[#FDF6F0] via-[#FCF1E8] to-[#FCE7D8]',
    border: 'border-[#FADBC3]',
    hoverBorder: 'hover:border-[#EA580C]',
    hoverShadow: 'hover:shadow-[0_14px_32px_rgba(234,88,12,0.12)]',
    iconContainer: 'bg-white/85 text-[#EA580C] border-[#FBD5B5]',
    iconColor: 'text-[#EA580C]',
    waveGradId: 'wave-peach',
    waveStops: {
      from: '#FBD0AC',
      to: '#FDF6F0',
    },
    modalHeaderBg: 'bg-gradient-to-r from-[#FDF6F0] via-[#FBEFE3] to-[#FDF6F0]',
    modalOverview:
      'While self-guided tools help with everyday grounding, digital applications cannot replace compassionate human intervention during moments of acute emotional distress or mental health emergencies.',
    modalSectionTitle: 'When to Seek Immediate Help',
    modalHighlights: [
      {
        label: 'Severe Overwhelm & Panic',
        text: 'If feelings of anxiety or emotional distress feel unbearable, please pause the application and connect with a human support network.',
      },
      {
        label: 'Immediate Danger & Self-Harm',
        text: 'If you or someone you know is in immediate physical danger or having thoughts of self-harm, contact emergency services right away.',
      },
      {
        label: '24/7 Confidential Crisis Helplines',
        text: 'Free confidential support is always available: call or text 988 (US & Canada), text HOME to 741741, or call 112/999/local emergency lines.',
      },
    ],
    noticeHeading: 'Compassionate Reminder',
    noticeBorder: 'border-amber-200',
    noticeBg: 'bg-[#FEF8F2]',
    modalNotice:
      'Reaching out to a qualified crisis counselor, doctor, or trusted loved one is a courageous and essential step toward healing.',
  },
];

export default function EthicsPrivacySection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCard, setSelectedCard] = useState(null);

  const handleCardClick = (card) => {
    setSelectedCard(card);
  };

  const handleCloseModal = () => {
    setSelectedCard(null);
  };

  return (
    <div className="w-full">
      {/* Existing UI Design Section Divider Line (border-t border-[#F1F1F8]) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 sm:pt-6 mb-6 sm:mb-8" aria-hidden="true">
        <div className="border-t border-[#F1F1F8]" />
      </div>

      <section
        id="about"
        className="scroll-mt-24 sm:scroll-mt-32 pt-10 sm:pt-12 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-b from-[#FAF8FD] via-white to-[#F8F5FD]/90 rounded-[36px] mb-8 sm:mb-10 border border-[#EFE9F8] relative shadow-xs"
      >
        {/* Background Decorative Ambient Glows and Waves matching existing UI design */}
        <div className="absolute inset-0 overflow-hidden rounded-[36px] pointer-events-none -z-0" aria-hidden="true">
          <motion.div
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -top-12 -right-12 w-80 h-80 rounded-bl-[140px] bg-gradient-to-bl from-[#ECE4FB]/40 via-[#F5EFFE]/25 to-transparent pointer-events-none"
          />
          <motion.div
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
            className="absolute -bottom-10 -left-10 w-72 h-72 rounded-tr-[120px] bg-gradient-to-tr from-[#E6FAF5]/35 to-transparent pointer-events-none"
          />
          {/* Subtle flowing lavender wave decoration along bottom */}
          <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 pointer-events-none select-none opacity-40">
            <svg
              viewBox="0 0 1440 70"
              fill="none"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <path
                d="M0 35 C280 15 560 55 840 28 C1120 10 1320 45 1440 32 L1440 70 L0 70 Z"
                fill="#F3ECFF"
              />
              <path
                d="M0 48 C240 30 520 60 820 40 C1100 20 1320 52 1440 42 L1440 70 L0 70 Z"
                fill="#EDE4FF"
                opacity="0.6"
              />
            </svg>
          </div>
        </div>

        <div className="relative z-10">
          {/* 2. Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="text-center max-w-3xl mx-auto mb-8 sm:mb-10"
          >
            {/* Small Badge: TRUST & SAFETY */}
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider mb-2.5 shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-[#7C3AED]" />
              <span>TRUST & SAFETY</span>
            </div>

            {/* Main Heading with Highlighted "Priority." and Subtle Underline */}
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Your Safety. Your Privacy. Our{' '}
              <span className="relative inline-block pb-1">
                <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#9333EA] bg-clip-text text-transparent">
                  Priority.
                </span>
                {/* Subtle curved lavender underline below Priority */}
                <svg
                  className="absolute -bottom-0.5 left-0 w-full h-2.5 text-[#C4B5FD] pointer-events-none overflow-visible"
                  viewBox="0 0 100 12"
                  fill="none"
                  preserveAspectRatio="none"
                  aria-hidden="true"
                >
                  <motion.path
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    d="M3 8.5 C25 3.5 75 11 97 4.5"
                    stroke="currentColor"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h2>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-[#64748B] mt-2.5 leading-relaxed max-w-2xl mx-auto">
              We believe your emotional well-being deserves a safe, private and supportive space.
            </p>
          </motion.div>

          {/* 3. Four Cards – Fully Clickable Horizontal Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
            {ethicsCards.map((card, idx) => {
              const Icon = card.icon;
              return (
                <motion.div
                  key={card.id}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -5, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.985 }}
                  role="button"
                  tabIndex={0}
                  onClick={() => handleCardClick(card)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleCardClick(card);
                    }
                  }}
                  className={`group relative ${card.cardBg} rounded-[26px] p-6 sm:p-7 border ${card.border} ${card.hoverBorder} shadow-[0_4px_20px_rgba(15,23,42,0.04)] ${card.hoverShadow} transition-colors duration-300 flex flex-col justify-between h-full min-h-[220px] sm:min-h-[240px] overflow-hidden select-none cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40`}
                  aria-label={`View detailed safeguards for ${card.title}`}
                >
                  {/* Content Block */}
                  <div className="relative z-10">
                    {/* Large rounded icon container at the top of each card */}
                    <div
                      className={`w-12 h-12 rounded-2xl ${card.iconContainer} backdrop-blur-xs border flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-2xs`}
                    >
                      <Icon className={`w-5 h-5 ${card.iconColor}`} />
                    </div>

                    {/* Bold, readable card heading */}
                    <h3 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight mb-2 group-hover:text-[#7C3AED] transition-colors">
                      {card.title}
                    </h3>

                    {/* Left-aligned description with comfortable line spacing */}
                    <p className="text-xs sm:text-[13px] text-[#475569] leading-relaxed text-left">
                      {card.description}
                    </p>
                  </div>

                  {/* Gentle curved gradient wave accents near the bottom of each card */}
                  <div className="absolute bottom-0 right-0 w-36 h-16 pointer-events-none overflow-hidden rounded-br-[26px]">
                    <svg viewBox="0 0 144 64" fill="none" className="w-full h-full opacity-60" preserveAspectRatio="none">
                      <defs>
                        <linearGradient id={card.waveGradId} x1="0" y1="0" x2="144" y2="64" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor={card.waveStops.from} stopOpacity="0.7" />
                          <stop offset="100%" stopColor={card.waveStops.to} stopOpacity="0.08" />
                        </linearGradient>
                      </defs>
                      <path
                        d="M0 64 C36 48 72 20 144 32 V64 H0 Z"
                        fill={`url(#${card.waveGradId})`}
                      />
                    </svg>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Divider Line before Crisis Support Banner to clearly distinguish emergency guidance */}
          <div className="w-full max-w-4xl mx-auto my-7 sm:my-8 border-t border-[#EFE9F8]" aria-hidden="true" />

          {/* 5. Crisis Support Banner */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="bg-gradient-to-r from-[#FAF8FE] via-[#F4EDFC] to-[#FAF8FE] rounded-[24px] sm:rounded-full p-4 sm:px-8 sm:py-4.5 border border-[#E9DEFF] shadow-xs flex flex-col sm:flex-row items-center gap-4 sm:gap-5 max-w-4xl mx-auto"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.07, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#EDE0FC] text-[#7C3AED] flex items-center justify-center flex-shrink-0 shadow-2xs"
            >
              <HeartPulse className="w-5 h-5 text-[#7C3AED]" />
            </motion.div>
            <div className="text-center sm:text-left flex-1 min-w-0">
              <h4 className="text-sm sm:text-base font-bold text-[#0F172A] leading-snug">
                In a Moment of Crisis?
              </h4>
              <p className="text-xs sm:text-[13px] text-[#475569] mt-0.5 leading-relaxed">
                If you are in immediate danger or need urgent support, please reach out to a trusted mental health professional or your local emergency helpline.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust & Safety In-Depth Modal */}
      <TrustSafetyDetailModal
        isOpen={Boolean(selectedCard)}
        onClose={handleCloseModal}
        card={selectedCard}
      />
    </div>
  );
}
