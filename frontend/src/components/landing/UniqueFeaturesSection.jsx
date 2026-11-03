import React, { useState, useEffect, useCallback } from 'react';
import {
  Brain,
  Heart,
  Wind,
  Shield,
  Lock,
  Sun,
  Sparkles,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  X,
  Compass,
  Cpu,
  UserCheck,
  Eye,
} from 'lucide-react';
import { uniqueFeatures } from '../../data/landingData';

/**
 * UniqueFeaturesSection Component
 *
 * "What Makes CalmSense AI Unique?" section:
 * - Center-aligned heading with gradient text on "Unique?"
 * - "OUR DISTINCTION" pill badge and delicate decorative underline
 * - Outer canvas with soft ambient glow and subtle botanical leaf SVG outlines
 * - Left: 6 feature cards arranged in exactly 2 columns × 3 rows
 *   Each with pastel icon container, matching colored badge, bold title,
 *   concise description, circular arrow button, and subtle gradient glow.
 * - Right: Holistic Balance Hub dashboard panel with lotus emblem, meditation silhouette,
 *   three compact white status cards with progress-style decorative bars,
 *   and non-clinical disclaimer box.
 * - Click Interaction: Clicking any card opens an elegant, focused informational modal.
 */

// Visual styling and detailed modal content for each of the six unique features
const featureConfigs = {
  multimodal: {
    icon: Brain,
    accentColor: '#8B5CF6',
    borderStyle: 'border-[#E9DEFF] hover:border-[#8B5CF6]/50',
    iconBg: 'bg-[#F5EDFF] text-[#8B5CF6]',
    badgeBg: 'bg-[#F5EDFF] text-[#7C3AED] border-[#E9DEFF]',
    arrowBg: 'bg-[#F5EDFF] text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white',
    cornerGlow: 'bg-purple-200/50',
    modalDetails: {
      headline: 'Holistic Awareness Across Text, Voice, & Behavioral Cues',
      overview:
        'CalmSense AI examines multiple wellness touchpoints—including optional vocal prosody, written reflection pacing, and self-reported emotional states—to build a comprehensive picture of your emotional patterns.',
      points: [
        {
          title: 'Client-Side Processing',
          desc: 'Audio and written reflections are analyzed locally in your session, keeping personal reflections confidential.',
        },
        {
          title: 'Cross-Signal Correlation',
          desc: 'Identifies subtle discrepancies between what you write and bodily tension cues before overwhelm accumulates.',
        },
        {
          title: 'Non-Intrusive Exploration',
          desc: 'You choose which modalities to activate. Nothing is recorded or analyzed without your clear consent.',
        },
      ],
    },
  },
  personalized: {
    icon: Heart,
    accentColor: '#0D9488',
    borderStyle: 'border-[#CCFBF1] hover:border-[#0D9488]/50',
    iconBg: 'bg-[#E6F9F3] text-[#0D9488]',
    badgeBg: 'bg-[#E6F9F3] text-[#0D9488] border-[#CCFBF1]',
    arrowBg: 'bg-[#E6F9F3] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white',
    cornerGlow: 'bg-teal-200/50',
    modalDetails: {
      headline: 'Support Tailored to Your Real Pacing and Reflections',
      overview:
        'Rather than generic one-size-fits-all advice, CalmSense AI recommends gentle somatic anchors, mindfulness practices, and breathing rhythms aligned with your current state.',
      points: [
        {
          title: 'Adaptive Coping Suggestions',
          desc: 'Recommendations adapt depending on whether you need quick grounding before a meeting or quiet decompression.',
        },
        {
          title: 'No Rigid Prescriptions',
          desc: 'Explore interventions at your own comfort level with zero penalties, streaks, or judgment.',
        },
        {
          title: 'Reflective Continuity',
          desc: 'Build self-trust by noticing which practices consistently bring you back to equilibrium over time.',
        },
      ],
    },
  },
  practical: {
    icon: Wind,
    accentColor: '#0284C7',
    borderStyle: 'border-[#BAE6FD] hover:border-[#0284C7]/50',
    iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
    badgeBg: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    arrowBg: 'bg-[#E0F2FE] text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white',
    cornerGlow: 'bg-sky-200/50',
    modalDetails: {
      headline: 'Micro-Interventions Built for Immediate Daily Ease',
      overview:
        'Mindfulness, 4-4-4-4 box breathing, and somatic grounding routines structured for real-world moments when you have just two to five minutes.',
      points: [
        {
          title: 'Quick Physiological Resets',
          desc: 'Engages the parasympathetic nervous system through cadenced breathwork to release physical bracing.',
        },
        {
          title: '5-4-3-2-1 Sensory Anchoring',
          desc: 'Directs focus to tangible environmental stimuli to break internal catastrophic rumination loops.',
        },
        {
          title: 'Frictionless Access',
          desc: 'Readily accessible on desktop and mobile devices without requiring extra equipment or preparation.',
        },
      ],
    },
  },
  supportive: {
    icon: Shield,
    accentColor: '#E11D48',
    borderStyle: 'border-[#FFE4E6] hover:border-[#E11D48]/50',
    iconBg: 'bg-[#FFF0F3] text-[#E11D48]',
    badgeBg: 'bg-[#FFF0F3] text-[#E11D48] border-[#FFE4E6]',
    arrowBg: 'bg-[#FFF0F3] text-[#E11D48] group-hover:bg-[#E11D48] group-hover:text-white',
    cornerGlow: 'bg-rose-200/50',
    modalDetails: {
      headline: 'A Kind, Non-Judgmental Sanctuary for Self-Reflection',
      overview:
        'An affirming space completely free from clinical stigma, diagnostic labels, or performance pressure. Reflect openly and honestly at your own natural pace.',
      points: [
        {
          title: 'Gentle, Respectful Language',
          desc: 'Every prompt and observation is framed with warmth, curiosity, and psychological safety.',
        },
        {
          title: 'Zero Comparison or Scores',
          desc: 'Wellness is not a competition. You will never see public leaderboards or guilt-driven notifications.',
        },
        {
          title: 'Emotional Sovereignty',
          desc: 'Recognizes that emotional fluctuations are an authentic human reality, not a personal flaw.',
        },
      ],
    },
  },
  privacy: {
    icon: Lock,
    accentColor: '#059669',
    borderStyle: 'border-[#D1FAE5] hover:border-[#059669]/50',
    iconBg: 'bg-[#ECFDF5] text-[#059669]',
    badgeBg: 'bg-[#ECFDF5] text-[#059669] border-[#D1FAE5]',
    arrowBg: 'bg-[#ECFDF5] text-[#059669] group-hover:bg-[#059669] group-hover:text-white',
    cornerGlow: 'bg-emerald-200/50',
    modalDetails: {
      headline: 'Responsible Data Ethics & 100% Confidentiality',
      overview:
        'Your vulnerability is sacred. CalmSense AI operates with strict client-side privacy, zero data monetization, and complete user sovereignty over all personal data.',
      points: [
        {
          title: 'Zero Data Monetization',
          desc: 'We never sell, package, or broker personal reflection logs or emotional cues to advertisers or third parties.',
        },
        {
          title: 'Local Browser Storage',
          desc: 'Questionnaires and prosody checks run inside your device session rather than public AI training lakes.',
        },
        {
          title: 'One-Click Data Purge',
          desc: 'Inspect your history or reset your local session data at any time directly through application preferences.',
        },
      ],
    },
  },
  reallife: {
    icon: Sun,
    accentColor: '#D97706',
    borderStyle: 'border-[#FDE68A] hover:border-[#D97706]/50',
    iconBg: 'bg-[#FEF3C7] text-[#D97706]',
    badgeBg: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
    arrowBg: 'bg-[#FEF3C7] text-[#D97706] group-hover:bg-[#D97706] group-hover:text-white',
    cornerGlow: 'bg-amber-200/50',
    modalDetails: {
      headline: 'Designed Around Real-Life Transitions & Routines',
      overview:
        'Created to integrate naturally into workplace challenges, social situations, family demands, and restful evening routines without overwhelming your schedule.',
      points: [
        {
          title: 'Micro-Habit Integration',
          desc: 'Focuses on 60-second to 3-minute check-ins that smoothly slot between everyday meetings and chores.',
        },
        {
          title: 'Context-Aware Guidance',
          desc: 'Addresses tangible moments like pre-interview tension, digital fatigue, and post-shift decompression.',
        },
        {
          title: 'Sustainable Long-Term Ease',
          desc: 'Encourages gentle consistency over rigorous, difficult-to-maintain wellness regimes.',
        },
      ],
    },
  },
};

export default function UniqueFeaturesSection() {
  const [selectedFeature, setSelectedFeature] = useState(null);

  const handleOpenFeature = (feature) => {
    setSelectedFeature(feature);
  };

  const handleCloseFeature = useCallback(() => {
    setSelectedFeature(null);
  }, []);

  // Keyboard accessibility: Escape key closes modal & lock background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCloseFeature();
      }
    };

    if (selectedFeature) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedFeature, handleCloseFeature]);

  return (
    <section
      id="unique"
      aria-label="What Makes CalmSense AI Unique"
      className="relative scroll-mt-24 py-12 sm:py-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Decorative Ambient Shapes & Pastel Botanical Leaves */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Soft Lavender Glow — Top Left */}
        <div className="absolute top-0 left-0 w-[420px] h-[340px] bg-gradient-to-br from-purple-200/35 via-lavender-100/20 to-transparent rounded-br-[160px] blur-3xl pointer-events-none" />

        {/* Soft Mint Glow — Bottom Right */}
        <div className="absolute bottom-0 right-0 w-[400px] h-[300px] bg-gradient-to-tl from-teal-200/30 via-emerald-100/15 to-transparent rounded-tl-[140px] blur-3xl pointer-events-none" />

        {/* Botanical Leaf Silhouette — Top-Left Edge */}
        <svg
          className="absolute -top-4 -left-8 w-40 h-40 text-purple-300/35 pointer-events-none transform -rotate-12"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 100 C20 60 50 30 95 20 C95 65 65 95 20 100 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M20 100 Q55 60 95 20" stroke="currentColor" strokeWidth="1.3" />
          <path d="M45 75 Q40 55 55 50" stroke="currentColor" strokeWidth="1.2" />
          <path d="M68 52 Q63 32 78 27" stroke="currentColor" strokeWidth="1.2" />
        </svg>

        {/* Botanical Leaf Silhouette — Bottom-Right Edge */}
        <svg
          className="absolute -bottom-6 -right-6 w-44 h-44 text-teal-300/30 pointer-events-none transform rotate-45"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 100 C20 60 50 30 95 20 C95 65 65 95 20 100 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path d="M20 100 Q55 60 95 20" stroke="currentColor" strokeWidth="1.3" />
          <path d="M30 90 Q15 80 18 68" stroke="currentColor" strokeWidth="1.2" />
          <path d="M52 68 Q38 58 40 46" stroke="currentColor" strokeWidth="1.2" />
        </svg>
      </div>

      {/* =========================================================================
          SECTION HEADING
          ========================================================================= */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
        {/* Small "OUR DISTINCTION" Pill */}
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider border border-[#E9DEFF] shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
          <span>OUR DISTINCTION</span>
        </span>

        {/* Main Heading with Purple-to-Cyan Gradient on "Unique?" */}
        <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0F172A] mt-3.5 tracking-tight leading-tight">
          What Makes CalmSense AI{' '}
          <span className="bg-gradient-to-r from-[#7C3AED] via-[#38BDF8] to-[#0D9488] bg-clip-text text-transparent">
            Unique?
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-[#64748B] mt-2.5 max-w-xl mx-auto leading-relaxed">
          A thoughtful, privacy-first approach to emotional self-awareness and well-being.
        </p>

        {/* Subtle Decorative Flowing Underline */}
        <div className="flex justify-center mt-3">
          <svg
            className="w-40 sm:w-48 h-2 text-purple-300/80"
            viewBox="0 0 160 8"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M2 5C35 1.5 65 6.5 95 3.5C125 0.5 145 5.5 158 4"
              stroke="url(#underline-gradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient id="underline-gradient" x1="0" y1="0" x2="160" y2="0" gradientUnits="userSpaceOnUse">
                <stop stopColor="#8B5CF6" stopOpacity="0.8" />
                <stop offset="0.5" stopColor="#38BDF8" stopOpacity="0.7" />
                <stop offset="1" stopColor="#0D9488" stopOpacity="0.8" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>

      {/* =========================================================================
          MAIN TWO-COLUMN LAYOUT: 6 CARDS (LEFT) + DASHBOARD PANEL (RIGHT)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start relative z-10">
        {/* =======================================================================
            LEFT COLUMN: 6 FEATURE CARDS (EXACTLY 2 COLUMNS × 3 ROWS ON DESKTOP)
            ======================================================================= */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-4.5">
          {uniqueFeatures.map((feature) => {
            const config = featureConfigs[feature.id] || featureConfigs.multimodal;
            const IconComponent = config.icon;

            return (
              <div
                key={feature.id}
                role="button"
                tabIndex={0}
                aria-haspopup="dialog"
                aria-label={`Learn more about ${feature.title}`}
                onClick={() => handleOpenFeature(feature)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenFeature(feature);
                  }
                }}
                className={`bg-white rounded-2xl sm:rounded-[22px] p-4.5 sm:p-5 border ${config.borderStyle} shadow-[0_2px_12px_rgba(15,23,42,0.03)] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group cursor-pointer select-none relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]`}
              >
                {/* Subtle Pastel Glow near Bottom Corner */}
                <div
                  className={`absolute -bottom-6 -right-6 w-24 h-24 rounded-full ${config.cornerGlow} blur-xl pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  {/* Top Row: Pastel Icon Container + Small Colored Category Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-11 h-11 rounded-2xl ${config.iconBg} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform duration-300`}
                    >
                      <IconComponent className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2.2} />
                    </div>

                    <span
                      className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border shadow-2xs ${config.badgeBg}`}
                    >
                      {feature.badge}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="text-sm sm:text-[15px] font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors tracking-tight mb-1">
                    {feature.title}
                  </h3>

                  {/* Concise Description */}
                  <p className="text-xs text-[#64748B] leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Row: Text Indicator + Circular Arrow Button */}
                <div className="relative z-10 flex items-center justify-between mt-3.5 pt-2.5 border-t border-slate-100/80">
                  <span className="text-[11px] font-semibold text-slate-400 group-hover:text-[#7C3AED] transition-colors">
                    Explore feature
                  </span>

                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${config.arrowBg} flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:scale-105 shadow-2xs`}
                    title={`View ${feature.title} details`}
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* =======================================================================
            RIGHT COLUMN: HOLISTIC BALANCE HUB DASHBOARD PANEL
            ======================================================================= */}
        <div className="lg:col-span-5">
          <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-br from-[#FAF7FF] via-[#F4F0FD] to-[#E6F9F3] p-5 sm:p-7 border border-[#E8DEF8] shadow-lg shadow-purple-900/5">
            {/* Decorative Lotus & Meditation Silhouette in Upper-Right */}
            <div className="absolute top-0 right-0 w-44 h-44 pointer-events-none opacity-25 -z-0">
              <svg viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-purple-600">
                {/* Aura Circles */}
                <circle cx="80" cy="80" r="70" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
                <circle cx="80" cy="80" r="50" stroke="currentColor" strokeWidth="1.2" opacity="0.6" />
                {/* Lotus Petal outlines */}
                <path d="M80 40 C65 60 70 85 80 100 C90 85 95 60 80 40 Z" fill="currentColor" opacity="0.3" />
                <path d="M55 55 C50 75 65 95 80 100 C75 80 65 65 55 55 Z" fill="currentColor" opacity="0.25" />
                <path d="M105 55 C110 75 95 95 80 100 C85 80 95 65 105 55 Z" fill="currentColor" opacity="0.25" />
                {/* Floating sparkle dots */}
                <circle cx="35" cy="45" r="2" fill="currentColor" />
                <circle cx="125" cy="45" r="2" fill="currentColor" />
                <circle cx="80" cy="25" r="2.5" fill="currentColor" />
              </svg>
            </div>

            {/* Dashboard Header Bar */}
            <div className="relative z-10 flex items-center justify-between pb-4.5 border-b border-[#E8DEF8]/80">
              <div className="flex items-center gap-3">
                {/* CalmSense Lotus Emblem Badge */}
                <div className="w-10 h-10 rounded-2xl bg-white shadow-xs flex items-center justify-center p-1.5 border border-purple-100 shrink-0">
                  <img
                    src="/calmsense-logo-emblem.png"
                    alt="CalmSense AI Emblem"
                    className="w-full h-full object-contain"
                  />
                </div>

                <div>
                  <h4 className="text-sm sm:text-base font-extrabold text-[#0F172A] tracking-tight leading-tight">
                    Holistic Balance Hub
                  </h4>
                  <p className="text-[11px] text-[#64748B] font-medium mt-0.5">
                    Personal Emotional Wellness Signal
                  </p>
                </div>
              </div>

              {/* Status Pill */}
              <span className="text-[10px] font-bold text-[#0D9488] bg-[#E6F9F3] px-2.5 py-1 rounded-full border border-[#CCFBF1] shadow-2xs shrink-0">
                Optimal Ease
              </span>
            </div>

            {/* Three Compact White Information Cards */}
            <div className="relative z-10 space-y-3 my-5">
              {/* Card 1: Cognitive Pace */}
              <div className="bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-white/90 shadow-xs hover:shadow-sm transition-all duration-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#F5EDFF] text-[#8B5CF6] flex items-center justify-center shrink-0 shadow-2xs">
                    <Brain className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold text-[#0F172A] truncate">
                      Cognitive Pace
                    </div>
                    <div className="text-[10px] text-[#64748B] font-medium truncate mt-0.5">
                      Gentle journal reflection
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#8B5CF6]">
                    Normal Rhythm
                  </span>
                  <div className="w-20 sm:w-24 h-1.5 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                    <div className="w-[82%] h-full bg-gradient-to-r from-[#8B5CF6] to-[#A78BFA] rounded-full" />
                  </div>
                </div>
              </div>

              {/* Card 2: Somatic Breath Cadence */}
              <div className="bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-white/90 shadow-xs hover:shadow-sm transition-all duration-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#E6F9F3] text-[#0D9488] flex items-center justify-center shrink-0 shadow-2xs">
                    <Wind className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold text-[#0F172A] truncate">
                      Somatic Breath Cadence
                    </div>
                    <div className="text-[10px] text-[#64748B] font-medium truncate mt-0.5">
                      Smooth 4-4 pacing
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#0D9488]">
                    Grounded
                  </span>
                  <div className="w-20 sm:w-24 h-1.5 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                    <div className="w-[88%] h-full bg-gradient-to-r from-[#0D9488] to-[#2DD4BF] rounded-full" />
                  </div>
                </div>
              </div>

              {/* Card 3: On-Device Sensor Guard */}
              <div className="bg-white/95 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-white/90 shadow-xs hover:shadow-sm transition-all duration-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-8 h-8 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 shadow-2xs">
                    <Lock className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold text-[#0F172A] truncate">
                      On-Device Sensor Guard
                    </div>
                    <div className="text-[10px] text-[#64748B] font-medium truncate mt-0.5">
                      Zero audio/video saved
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#0284C7]">
                    100% Private
                  </span>
                  <div className="w-20 sm:w-24 h-1.5 bg-slate-100 rounded-full mt-1.5 overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-r from-[#0284C7] to-[#38BDF8] rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Non-Clinical Disclaimer in Separate Lavender-Tinted Box */}
            <div className="relative z-10 p-3.5 sm:p-4 rounded-2xl bg-[#EDE7FB] border border-[#DDD3F7] text-xs text-[#475569] flex items-start gap-2.5 shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" strokeWidth={2.2} />
              <div className="leading-relaxed">
                <p>
                  <strong className="text-[#0F172A] font-semibold">Non-Clinical Standard:</strong> Multimodal analysis is strictly for exploratory self-awareness. It does not medically evaluate, diagnose, or treat anxiety.
                </p>
                <p className="text-[10px] text-slate-500 mt-1 font-normal">
                  *Illustrative UI metrics for educational self-reflection demonstration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* =========================================================================
          FEATURE DETAILS MODAL (ACCESSIBLE, CLEAN, & RESPONSIVE)
          ========================================================================= */}
      {selectedFeature && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unique-feature-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto bg-slate-950/50 backdrop-blur-sm animate-fade-in"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleCloseFeature();
          }}
        >
          {(() => {
            const config = featureConfigs[selectedFeature.id] || featureConfigs.multimodal;
            const ModalIcon = config.icon;
            const details = config.modalDetails;

            return (
              <div className="relative w-full max-w-xl bg-white rounded-3xl sm:rounded-[32px] border border-purple-200/80 shadow-[0_20px_50px_rgba(124,92,250,0.16)] overflow-hidden my-auto animate-scale-up">
                {/* Top Decorative Ambient Glow */}
                <div className="absolute top-0 right-0 w-72 h-36 bg-gradient-to-bl from-purple-200/40 via-lavender-100/25 to-transparent rounded-bl-full pointer-events-none -z-0" />

                {/* Modal Header Bar */}
                <div className="relative z-10 px-6 sm:px-7 pt-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${config.iconBg}`}
                    >
                      <ModalIcon className="w-6 h-6" strokeWidth={2.2} />
                    </div>

                    <div>
                      <span
                        className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider mb-1 border ${config.badgeBg}`}
                      >
                        {selectedFeature.badge}
                      </span>
                      <h3
                        id="unique-feature-modal-title"
                        className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight leading-snug"
                      >
                        {selectedFeature.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseFeature}
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label="Close dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body Content */}
                <div className="relative z-10 p-6 sm:p-7 max-h-[70vh] overflow-y-auto space-y-4 text-slate-700 text-xs sm:text-sm leading-relaxed">
                  <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FAF7FF] via-[#F6F0FE] to-[#F3EAFF] border border-[#E9DEFF]">
                    <h4 className="font-bold text-[#0F172A] text-sm mb-1">
                      {details.headline}
                    </h4>
                    <p className="text-[#334155] font-normal leading-relaxed">
                      {details.overview}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                      Core Pillars & Benefits
                    </h4>

                    {details.points.map((pt, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                          <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                            {pt.title}
                          </h5>
                        </div>
                        <p className="text-xs text-slate-500 leading-relaxed font-normal pl-6">
                          {pt.desc}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Modal Footer */}
                <div className="relative z-10 px-6 sm:px-7 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3">
                  <div className="text-[11px] text-slate-400">
                    CalmSense AI &bull; Our Distinction
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseFeature}
                    className="px-5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:shadow-md"
                  >
                    Close
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </section>
  );
}
