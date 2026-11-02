import React from 'react';
import { ShieldCheck, HeartPulse, UsersRound, Leaf } from 'lucide-react';

/**
 * FeatureHighlightsSection Component
 *
 * Recreates the four elegant, horizontally aligned pastel feature pills:
 * 1. Private & Secure (Purple/Lavender)
 * 2. Supportive Guidance (Soft Pink)
 * 3. Self-Awareness (Light Blue)
 * 4. Built for a Healthier You (Mint Green)
 *
 * Layout:
 * - Desktop: 1 horizontal row (4 columns)
 * - Tablet: Clean 2x2 grid
 * - Mobile: Stacked vertically
 *
 * Informational only (no navigation links, subtle smooth hover lift).
 */
export default function FeatureHighlightsSection() {
  const highlights = [
    {
      title: 'Private & Secure',
      icon: ShieldCheck,
      pillBg: 'bg-gradient-to-r from-[#FAF7FF] via-[#F6F0FE] to-[#F1E8FD]',
      borderColor: 'border-[#E4D7FA] hover:border-[#A855F7]/60',
      shadowColor: 'shadow-[0_4px_20px_rgba(147,51,234,0.06)] hover:shadow-[0_8px_25px_rgba(147,51,234,0.14)]',
      iconContainer: 'bg-gradient-to-br from-[#EDE4FF] to-[#DDC9FA] border border-[#D5BFF9] text-[#7C3AED]',
      accentGlow: 'from-purple-200/35 to-transparent',
    },
    {
      title: 'Supportive Guidance',
      icon: HeartPulse,
      pillBg: 'bg-gradient-to-r from-[#FFF5F8] via-[#FDF2F7] to-[#FBE7F2]',
      borderColor: 'border-[#FBCFE8] hover:border-[#EC4899]/60',
      shadowColor: 'shadow-[0_4px_20px_rgba(236,72,153,0.06)] hover:shadow-[0_8px_25px_rgba(236,72,153,0.14)]',
      iconContainer: 'bg-gradient-to-br from-[#FCE7F3] to-[#FBCFE8] border border-[#F9A8D4] text-[#DB2777]',
      accentGlow: 'from-pink-200/35 to-transparent',
    },
    {
      title: 'Self-Awareness',
      icon: UsersRound,
      pillBg: 'bg-gradient-to-r from-[#F0F7FF] via-[#EBF4FE] to-[#E2EFFF]',
      borderColor: 'border-[#BAE6FD] hover:border-[#3B82F6]/60',
      shadowColor: 'shadow-[0_4px_20px_rgba(59,130,246,0.06)] hover:shadow-[0_8px_25px_rgba(59,130,246,0.14)]',
      iconContainer: 'bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] border border-[#93C5FD] text-[#0284C7]',
      accentGlow: 'from-blue-200/35 to-transparent',
    },
    {
      title: 'Built for a Healthier You',
      icon: Leaf,
      pillBg: 'bg-gradient-to-r from-[#F0FDF8] via-[#E6F9F2] to-[#D5F7E9]',
      borderColor: 'border-[#A7F3D0] hover:border-[#10B981]/60',
      shadowColor: 'shadow-[0_4px_20px_rgba(16,185,129,0.06)] hover:shadow-[0_8px_25px_rgba(16,185,129,0.14)]',
      iconContainer: 'bg-gradient-to-br from-[#D1FAE5] to-[#A7F3D0] border border-[#6EE7B7] text-[#059669]',
      accentGlow: 'from-teal-200/35 to-transparent',
    },
  ];

  return (
    <div
      aria-label="Core Feature Highlights"
      className="relative mt-8 sm:mt-12 mb-2"
    >
      {/* Decorative Botanical & Wave Elements in Background */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden rounded-3xl">
        {/* Soft flowing ambient glow waves */}
        <div className="absolute -top-10 left-1/4 w-96 h-32 bg-gradient-to-r from-purple-200/30 via-pink-100/20 to-teal-100/30 rounded-full blur-3xl" />
        <div className="absolute -bottom-6 right-1/4 w-80 h-28 bg-gradient-to-l from-teal-200/25 via-sky-100/20 to-purple-100/25 rounded-full blur-3xl" />

        {/* Botanical Leaf Silhouette — Left Corner */}
        <svg
          className="absolute -left-6 top-1/2 -translate-y-1/2 w-24 h-24 text-purple-300/35 transform -rotate-12"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 80 C20 45 45 20 80 20 C80 55 55 80 20 80 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M20 80 Q50 50 80 20"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <path
            d="M40 60 Q35 45 48 40"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M60 40 Q55 25 68 20"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        {/* Botanical Leaf Silhouette — Right Corner */}
        <svg
          className="absolute -right-6 top-1/2 -translate-y-1/2 w-24 h-24 text-teal-300/35 transform rotate-45"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M80 80 C80 45 55 20 20 20 C20 55 45 80 80 80 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M80 80 Q50 50 20 20"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <path
            d="M60 60 Q65 45 52 40"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M40 40 Q45 25 32 20"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* 4 Feature Pills Grid: 1 Row Desktop, 2x2 Tablet, Stacked Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-4.5">
        {highlights.map((item, index) => {
          const Icon = item.icon;
          return (
            <div
              key={index}
              className={`group relative flex items-center gap-3 sm:gap-3.5 xl:gap-4 px-4 py-3 sm:px-4.5 sm:py-3.5 rounded-full border ${item.borderColor} ${item.pillBg} ${item.shadowColor} backdrop-blur-md transition-all duration-300 ease-out hover:-translate-y-1 cursor-default select-none min-h-[58px] sm:min-h-[64px]`}
            >
              {/* Soft interior hover glow */}
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.accentGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
              />

              {/* Large circular pastel icon container */}
              <div
                className={`w-10 h-10 sm:w-11 sm:h-11 xl:w-12 xl:h-12 rounded-full ${item.iconContainer} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-300 relative z-10`}
              >
                <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5 xl:w-6 xl:h-6" strokeWidth={2.2} />
              </div>

              {/* Feature text: dark navy, medium-bold, vertically centered */}
              <div className="flex-1 min-w-0 relative z-10 pr-1">
                <span className="text-[#0F172A] font-semibold text-xs sm:text-sm xl:text-[15px] tracking-tight leading-snug block truncate">
                  {item.title}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
