import React from 'react';
import {
  ShieldCheck,
  Lock,
  EyeOff,
  HeartHandshake,
  HeartPulse,
} from 'lucide-react';

const ethicsCards = [
  {
    id: 'not-a-medical-diagnosis',
    title: 'Not a Medical Diagnosis',
    description:
      'CalmSense AI helps you understand your emotions. It does not diagnose mental health conditions or replace professional medical advice.',
    icon: ShieldCheck,
    cardBg: 'bg-gradient-to-br from-[#FAF7FD] via-white to-[#F6F0FE]',
    border: 'border-[#E6DAFB]',
    hoverBorder: 'hover:border-[#C4B5FD]',
    hoverShadow: 'hover:shadow-[0_12px_28px_rgba(124,58,237,0.08)]',
    iconContainer: 'bg-[#F3EEFF] text-[#7C3AED] border-[#E9DEFF]',
    iconColor: 'text-[#7C3AED]',
    waveGradId: 'wave-lavender',
    waveStops: {
      from: '#DDD0F8',
      to: '#FAF5FF',
    },
  },
  {
    id: 'your-privacy-comes-first',
    title: 'Your Privacy Comes First',
    description:
      'Your voice and facial cues are analyzed in your browser. Raw recordings are not uploaded or stored.',
    icon: Lock,
    cardBg: 'bg-gradient-to-br from-[#F4FAF8] via-white to-[#EDF9F5]',
    border: 'border-[#CCF0E7]',
    hoverBorder: 'hover:border-[#99F6E4]',
    hoverShadow: 'hover:shadow-[0_12px_28px_rgba(13,148,136,0.08)]',
    iconContainer: 'bg-[#E6F8F2] text-[#0D9488] border-[#BCEFE1]',
    iconColor: 'text-[#0D9488]',
    waveGradId: 'wave-mint',
    waveStops: {
      from: '#BCEFE1',
      to: '#F4FAF8',
    },
  },
  {
    id: 'no-ads-no-data-selling',
    title: 'No Ads. No Data Selling.',
    description:
      'Your personal reflections are not used for advertising or sold to third parties.',
    icon: EyeOff,
    cardBg: 'bg-gradient-to-br from-[#F4F8FD] via-white to-[#EEF5FE]',
    border: 'border-[#CCE3FD]',
    hoverBorder: 'hover:border-[#93C5FD]',
    hoverShadow: 'hover:shadow-[0_12px_28px_rgba(37,99,235,0.08)]',
    iconContainer: 'bg-[#EBF4FE] text-[#2563EB] border-[#BFDBFE]',
    iconColor: 'text-[#2563EB]',
    waveGradId: 'wave-blue',
    waveStops: {
      from: '#BFDBFE',
      to: '#F4F8FD',
    },
  },
  {
    id: 'support-when-you-need-it',
    title: 'Support When You Need It',
    description:
      'If you are experiencing serious emotional distress, CalmSense AI encourages you to seek help from a qualified professional or appropriate support service.',
    icon: HeartHandshake,
    cardBg: 'bg-gradient-to-br from-[#FDF8F3] via-white to-[#FDF3EA]',
    border: 'border-[#FDE3CD]',
    hoverBorder: 'hover:border-[#FDBA74]',
    hoverShadow: 'hover:shadow-[0_12px_28px_rgba(234,88,12,0.08)]',
    iconContainer: 'bg-[#FEF2E8] text-[#EA580C] border-[#FED7AA]',
    iconColor: 'text-[#EA580C]',
    waveGradId: 'wave-peach',
    waveStops: {
      from: '#FED7AA',
      to: '#FDF8F3',
    },
  },
];

export default function EthicsPrivacySection() {
  return (
    <section
      id="about"
      className="relative scroll-mt-24 sm:scroll-mt-28 py-16 sm:py-24 px-4 sm:px-6 lg:px-8 border-t border-[#F1F1F8] bg-gradient-to-b from-white via-[#FCFAFF] to-[#F8F5FE] overflow-hidden"
    >
      {/* Subtle lavender wave decoration at bottom-left corner */}
      <div
        className="absolute -bottom-1 left-0 w-64 sm:w-80 h-24 sm:h-28 pointer-events-none select-none -z-0 opacity-40"
        aria-hidden="true"
      >
        <svg viewBox="0 0 320 112" fill="none" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M0 112 V50 C50 50 90 75 150 70 C210 65 260 30 320 38 V112 H0 Z"
            fill="url(#bottomWaveLeft)"
          />
          <defs>
            <linearGradient id="bottomWaveLeft" x1="0" y1="0" x2="320" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DDD0F8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FAF5FF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      {/* Subtle lavender wave decoration at bottom-right corner */}
      <div
        className="absolute -bottom-1 right-0 w-64 sm:w-80 h-24 sm:h-28 pointer-events-none select-none -z-0 opacity-40"
        aria-hidden="true"
      >
        <svg viewBox="0 0 320 112" fill="none" className="w-full h-full" preserveAspectRatio="none">
          <path
            d="M320 112 V50 C270 50 230 75 170 70 C110 65 60 30 0 38 V112 H320 Z"
            fill="url(#bottomWaveRight)"
          />
          <defs>
            <linearGradient id="bottomWaveRight" x1="320" y1="0" x2="0" y2="112" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DDD0F8" stopOpacity="0.8" />
              <stop offset="100%" stopColor="#FAF5FF" stopOpacity="0.1" />
            </linearGradient>
          </defs>
        </svg>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* 2. Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          {/* Small Badge: TRUST & SAFETY */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <ShieldCheck className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>TRUST & SAFETY</span>
          </div>

          {/* Main Heading with Highlighted "Priority." and Subtle Underline */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Your Safety. Your Privacy. Our{' '}
            <span className="relative inline-block py-0.5">
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#9333EA] bg-clip-text text-transparent">
                Priority.
              </span>
              {/* Subtle underline below the highlighted word */}
              <svg
                className="absolute -bottom-2.5 left-0 w-full h-3 text-[#A78BFA] opacity-80"
                viewBox="0 0 100 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M2 9 C 25 3, 75 3, 98 8"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-[#64748B] mt-4 leading-relaxed max-w-2xl mx-auto">
            We believe your emotional well-being deserves a safe, private and supportive space.
          </p>
        </div>

        {/* 3. Four Cards – Horizontal Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6 items-stretch">
          {ethicsCards.map((card) => {
            const Icon = card.icon;
            return (
              <div
                key={card.id}
                className={`group relative ${card.cardBg} rounded-[26px] p-6 sm:p-7 border ${card.border} ${card.hoverBorder} shadow-xs ${card.hoverShadow} hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full min-h-[230px] sm:min-h-[250px] overflow-hidden select-none`}
              >
                {/* Content Block */}
                <div className="relative z-10">
                  {/* Large rounded icon container at the top of each card */}
                  <div
                    className={`w-12 h-12 rounded-2xl ${card.iconContainer} border flex items-center justify-center mb-4 group-hover:scale-105 transition-transform shadow-2xs`}
                  >
                    <Icon className={`w-5 h-5 ${card.iconColor}`} />
                  </div>

                  {/* Bold, readable card heading */}
                  <h3 className="text-base sm:text-lg font-bold text-[#0F172A] tracking-tight mb-2.5">
                    {card.title}
                  </h3>

                  {/* Left-aligned description with comfortable line spacing */}
                  <p className="text-xs sm:text-[13.5px] text-[#64748B] leading-relaxed text-left">
                    {card.description}
                  </p>
                </div>

                {/* Small curved gradient decoration at the bottom of each card */}
                <div className="absolute bottom-0 right-0 w-32 h-14 pointer-events-none overflow-hidden rounded-br-[26px]">
                  <svg viewBox="0 0 128 56" fill="none" className="w-full h-full opacity-70" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id={card.waveGradId} x1="0" y1="0" x2="128" y2="56" gradientUnits="userSpaceOnUse">
                        <stop offset="0%" stopColor={card.waveStops.from} stopOpacity="0.85" />
                        <stop offset="100%" stopColor={card.waveStops.to} stopOpacity="0.1" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M0 56 C30 42 60 18 128 28 V56 H0 Z"
                      fill={`url(#${card.waveGradId})`}
                    />
                  </svg>
                </div>
              </div>
            );
          })}
        </div>

        {/* 5. Crisis Support Banner */}
        <div className="mt-10 sm:mt-14 bg-gradient-to-r from-[#FAF8FE] via-[#F4EDFC] to-[#FAF8FE] rounded-[24px] sm:rounded-full p-4 sm:px-8 sm:py-5 border border-[#E9DEFF] shadow-xs flex flex-col sm:flex-row items-center gap-4 sm:gap-5 max-w-5xl mx-auto">
          <div className="w-11 h-11 rounded-full bg-[#EDE0FC] text-[#7C3AED] flex items-center justify-center flex-shrink-0 shadow-2xs">
            <HeartPulse className="w-5 h-5 text-[#7C3AED]" />
          </div>
          <div className="text-center sm:text-left flex-1 min-w-0">
            <h4 className="text-sm sm:text-base font-bold text-[#0F172A] leading-snug">
              In a Moment of Crisis?
            </h4>
            <p className="text-xs sm:text-[13px] text-[#475569] mt-0.5 leading-relaxed">
              If you are in immediate danger or need urgent support, please reach out to a trusted mental health professional or your local emergency helpline.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
