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
} from 'lucide-react';
import { uniqueFeatures } from '../../data/landingData';

/**
 * UniqueFeaturesSection Component
 *
 * Enhanced with strategic bold highlights for effortless readability and scanning:
 * - "OUR DISTINCTION" pill badge at top
 * - Heading: "What Makes CalmSense AI Unique?" with purple accent & two decorative burst ticks
 * - Centered description with key phrases highlighted in bold + purple rounded pill bar underline
 * - Delicate botanical leaf illustrations in the outer corners (lavender top-left, cyan right)
 * - Left: 6 feature cards in a 2x3 grid with bolded key terms in descriptions, pastel icon container,
 *   matching category badge, bold title, circular arrow button on bottom-right, and soft corner gradient flare.
 * - Right: "Holistic Balance Hub" dashboard with meditation lotus illustration,
 *   lotus emblem icon, 3 white status cards with bold micro-cues and solid progress bars,
 *   and lavender non-clinical disclaimer.
 * - Interactive: Clicking any feature card opens an informative, accessible detail modal.
 */

const featureConfigs = {
  multimodal: {
    icon: Brain,
    accentColor: '#8B5CF6',
    borderStyle: 'border-[#E4D7FA]',
    hoverBorder: 'hover:border-[#8B5CF6]/60',
    iconBg: 'bg-[#F5EDFF] text-[#8B5CF6]',
    badgeBg: 'bg-[#F5EDFF] text-[#8B5CF6] border-[#E4D7FA]',
    arrowBg: 'bg-[#F5EDFF] text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white',
    cardGradient: 'from-white via-white via-70% to-[#F5EDFF]',
    glowColor: 'bg-purple-200/40',
    descriptionJsx: (
      <>
        Explore <strong className="font-semibold text-[#0F172A]">text, voice</strong> and optional{' '}
        <strong className="font-semibold text-[#0F172A]">behavioral signals</strong> with{' '}
        <strong className="font-semibold text-[#0F172A]">client-side privacy</strong>.
      </>
    ),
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
    borderStyle: 'border-[#CCFBF1]',
    hoverBorder: 'hover:border-[#0D9488]/60',
    iconBg: 'bg-[#E6F9F3] text-[#0D9488]',
    badgeBg: 'bg-[#E6F9F3] text-[#0D9488] border-[#CCFBF1]',
    arrowBg: 'bg-[#E6F9F3] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white',
    cardGradient: 'from-white via-white via-70% to-[#E6F9F3]',
    glowColor: 'bg-teal-200/40',
    descriptionJsx: (
      <>
        <strong className="font-semibold text-[#0F172A]">Supportive suggestions</strong> based on your{' '}
        <strong className="font-semibold text-[#0F172A]">individual self-reflection</strong> and pacing.
      </>
    ),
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
    borderStyle: 'border-[#BAE6FD]',
    hoverBorder: 'hover:border-[#0284C7]/60',
    iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
    badgeBg: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    arrowBg: 'bg-[#E0F2FE] text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white',
    cardGradient: 'from-white via-white via-70% to-[#E0F2FE]',
    glowColor: 'bg-sky-200/40',
    descriptionJsx: (
      <>
        <strong className="font-semibold text-[#0F172A]">Mindfulness, box breathing</strong>, and{' '}
        <strong className="font-semibold text-[#0F172A]">somatic grounding</strong> routines built for immediate ease.
      </>
    ),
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
    borderStyle: 'border-[#FFE4E6]',
    hoverBorder: 'hover:border-[#E11D48]/60',
    iconBg: 'bg-[#FFF0F3] text-[#E11D48]',
    badgeBg: 'bg-[#FFF0F3] text-[#E11D48] border-[#FFE4E6]',
    arrowBg: 'bg-[#FFF0F3] text-[#E11D48] group-hover:bg-[#E11D48] group-hover:text-white',
    cardGradient: 'from-white via-white via-70% to-[#FFF0F3]',
    glowColor: 'bg-rose-200/40',
    descriptionJsx: (
      <>
        A <strong className="font-semibold text-[#0F172A]">kind, non-judgmental environment</strong> to reflect openly{' '}
        <strong className="font-semibold text-[#0F172A]">without stigma or pressure</strong>.
      </>
    ),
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
    borderStyle: 'border-[#A7F3D0]',
    hoverBorder: 'hover:border-[#059669]/60',
    iconBg: 'bg-[#ECFDF5] text-[#059669]',
    badgeBg: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
    arrowBg: 'bg-[#ECFDF5] text-[#059669] group-hover:bg-[#059669] group-hover:text-white',
    cardGradient: 'from-white via-white via-70% to-[#ECFDF5]',
    glowColor: 'bg-emerald-200/40',
    descriptionJsx: (
      <>
        <strong className="font-semibold text-[#0F172A]">Responsible handling</strong> of personal information with a{' '}
        <strong className="font-semibold text-[#0F172A]">privacy-focused design</strong>.
      </>
    ),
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
    borderStyle: 'border-[#FDE68A]',
    hoverBorder: 'hover:border-[#D97706]/60',
    iconBg: 'bg-[#FEF3C7] text-[#D97706]',
    badgeBg: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
    arrowBg: 'bg-[#FEF3C7] text-[#D97706] group-hover:bg-[#D97706] group-hover:text-white',
    cardGradient: 'from-white via-white via-70% to-[#FEF3C7]',
    glowColor: 'bg-amber-200/40',
    descriptionJsx: (
      <>
        Designed around <strong className="font-semibold text-[#0F172A]">everyday workplace transitions</strong>,{' '}
        <strong className="font-semibold text-[#0F172A]">academic pressure</strong>, and personal well-being.
      </>
    ),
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
      className="relative scroll-mt-24 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* =========================================================================
          BACKGROUND DECORATIVE AMBIENT SHAPES & DELICATE BOTANICAL LEAF BRANCHES
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Soft Lavender Glow — Top Left */}
        <div className="absolute -top-12 -left-12 w-[460px] h-[360px] bg-gradient-to-br from-purple-200/40 via-lavender-100/20 to-transparent rounded-br-[180px] blur-3xl pointer-events-none" />

        {/* Soft Mint Glow — Bottom Right */}
        <div className="absolute -bottom-10 -right-10 w-[420px] h-[320px] bg-gradient-to-tl from-teal-200/30 via-emerald-100/15 to-transparent rounded-tl-[160px] blur-3xl pointer-events-none" />

        {/* Delicate Lavender Botanical Branch — Top-Left Edge */}
        <svg
          className="absolute top-2 left-0 w-36 sm:w-44 h-36 sm:h-44 text-purple-300/60 pointer-events-none transform -rotate-12"
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Stem */}
          <path
            d="M15 125 C25 85 55 45 110 20"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Leaf 1 (top right) */}
          <path
            d="M110 20 C95 18 85 28 85 38 C98 38 108 30 110 20 Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Leaf 2 */}
          <path
            d="M85 38 C70 32 60 42 60 54 C74 54 84 46 85 38 Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Leaf 3 */}
          <path
            d="M62 55 C48 50 38 62 40 74 C54 74 62 64 62 55 Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Leaf 4 (opposite) */}
          <path
            d="M85 38 C95 48 108 48 112 40 C108 30 96 30 85 38 Z"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Leaf 5 */}
          <path
            d="M60 54 C70 66 82 66 86 58 C82 48 70 48 60 54 Z"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          {/* Leaf 6 */}
          <path
            d="M40 74 C48 86 60 86 64 78 C60 68 48 68 40 74 Z"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>

        {/* Delicate Soft Blue/Cyan Botanical Branch — Far-Right Edge */}
        <svg
          className="absolute top-1/4 -right-4 w-36 sm:w-44 h-36 sm:h-44 text-sky-300/50 pointer-events-none transform rotate-12"
          viewBox="0 0 140 140"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Main Stem */}
          <path
            d="M125 15 C85 25 45 55 20 110"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M20 110 C18 95 28 85 38 85 C38 98 30 108 20 110 Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M38 85 C32 70 42 60 54 60 C54 74 46 84 38 85 Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M55 62 C50 48 62 38 74 40 C74 54 64 62 55 62 Z"
            fill="currentColor"
            fillOpacity="0.18"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M38 85 C48 95 48 108 40 112 C30 108 30 96 38 85 Z"
            fill="currentColor"
            fillOpacity="0.15"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </svg>
      </div>

      {/* =========================================================================
          SECTION HEADING
          ========================================================================= */}
      <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
        {/* Small "OUR DISTINCTION" Pill */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider border border-[#E9DEFF] shadow-2xs mb-3">
          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
          <span>OUR DISTINCTION</span>
        </div>

        {/* Main Heading with Purple "Unique?" and Decorative Accent Burst */}
        <h2 className="text-2xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
          What Makes CalmSense AI{' '}
          <span className="relative inline-block text-[#7C3AED]">
            Unique?
            {/* Two decorative tilted purple accent tick marks in upper-right */}
            <svg
              className="absolute -top-1.5 -right-4 w-4 h-4 text-[#7C3AED]"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M3 11L6 3"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
              <path
                d="M9 13L13 5"
                stroke="currentColor"
                strokeWidth="2.4"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        {/* Subtitle with Reader-Friendly Bold Highlights */}
        <p className="text-xs sm:text-sm text-[#64748B] mt-2 max-w-xl mx-auto leading-relaxed font-normal">
          A thoughtful, <strong className="font-semibold text-[#0F172A]">privacy-first</strong> approach to{' '}
          <strong className="font-semibold text-[#0F172A]">emotional self-awareness</strong> and{' '}
          <strong className="font-semibold text-[#0F172A]">well-being</strong>.
        </p>

        {/* Centered Decorative Rounded Purple Underline Bar */}
        <div className="w-14 h-1 bg-[#8B5CF6] rounded-full mx-auto mt-3" />
      </div>

      {/* =========================================================================
          MAIN TWO-COLUMN LAYOUT: 6 CARDS (LEFT) + DASHBOARD PANEL (RIGHT)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch relative z-10">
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
                className={`bg-gradient-to-br ${config.cardGradient} rounded-[24px] sm:rounded-[26px] p-5 sm:p-5.5 border ${config.borderStyle} ${config.hoverBorder} shadow-[0_4px_20px_rgba(15,23,42,0.03)] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between group cursor-pointer select-none relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]`}
              >
                {/* Soft Colored Corner Flare in Bottom-Right */}
                <div
                  className={`absolute -bottom-8 -right-8 w-28 h-28 rounded-full ${config.glowColor} blur-2xl pointer-events-none opacity-60 group-hover:opacity-90 transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  {/* Top Row: Pastel Icon Container + Small Colored Category Badge */}
                  <div className="flex items-center justify-between mb-3.5">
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
                  <h3 className="text-[15px] sm:text-base font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors tracking-tight mb-1.5">
                    {feature.title}
                  </h3>

                  {/* Description with Reader-Friendly Bold Highlights */}
                  <p className="text-xs text-[#64748B] leading-relaxed font-normal">
                    {config.descriptionJsx || feature.description}
                  </p>
                </div>

                {/* Bottom Row: Circular Arrow Button on Right */}
                <div className="relative z-10 flex justify-end mt-3 pt-1">
                  <div
                    className={`w-8 h-8 rounded-full ${config.arrowBg} flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:scale-105 shadow-2xs`}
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
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative rounded-[28px] sm:rounded-[32px] overflow-hidden bg-white p-6 sm:p-7 border border-[#E2D9F3] shadow-[0_8px_30px_rgba(124,92,250,0.06)] flex flex-col justify-between h-full">
            {/* Top Area: Logo, Title, and Lotus Meditation Artwork */}
            <div className="relative z-10 flex items-start justify-between gap-3 mb-4">
              <div>
                {/* Purple Lotus Icon Badge */}
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-[#7C3AED] to-[#8B5CF6] text-white shadow-sm flex items-center justify-center mb-3">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-6 h-6 text-white"
                  >
                    {/* Stylized Lotus Emblem */}
                    <path
                      d="M12 4C10.5 8 11.5 13 12 18C12.5 13 13.5 8 12 4Z"
                      fill="currentColor"
                      opacity="0.9"
                    />
                    <path
                      d="M6 9C7.5 12 9.5 15 12 18C10.5 14 9 10 6 9Z"
                      fill="currentColor"
                      opacity="0.75"
                    />
                    <path
                      d="M18 9C16.5 12 14.5 15 12 18C13.5 14 15 10 18 9Z"
                      fill="currentColor"
                      opacity="0.75"
                    />
                    <path
                      d="M3 14C5 16 8 17.5 12 18C8.5 16.5 5.5 15 3 14Z"
                      fill="currentColor"
                      opacity="0.6"
                    />
                    <path
                      d="M21 14C19 16 16 17.5 12 18C15.5 16.5 18.5 15 21 14Z"
                      fill="currentColor"
                      opacity="0.6"
                    />
                  </svg>
                </div>

                <h3 className="text-lg sm:text-xl font-extrabold text-[#0F172A] tracking-tight leading-snug">
                  Holistic Balance Hub
                </h3>
                <p className="text-xs text-[#64748B] font-medium mt-0.5">
                  Personal Emotional Wellness Signal
                </p>
              </div>

              {/* Lotus Meditation Illustration Graphic */}
              <div className="shrink-0 w-36 sm:w-44 h-28 sm:h-32 relative pointer-events-none select-none">
                <svg
                  viewBox="0 0 160 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                >
                  <defs>
                    <radialGradient id="auraGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.25" />
                      <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
                    </radialGradient>
                    <linearGradient id="lotusPurple" x1="0" y1="0" x2="0" y2="1">
                      <stop stopColor="#DDD6FE" />
                      <stop offset="100%" stopColor="#C4B5FD" />
                    </linearGradient>
                    <linearGradient id="lotusCyan" x1="0" y1="0" x2="0" y2="1">
                      <stop stopColor="#99F6E4" />
                      <stop offset="100%" stopColor="#5EEAD4" />
                    </linearGradient>
                    <linearGradient id="figureGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop stopColor="#4338CA" />
                      <stop offset="100%" stopColor="#312E81" />
                    </linearGradient>
                  </defs>

                  {/* Concentric Aura Rings */}
                  <circle cx="95" cy="55" r="48" stroke="#E9DEFF" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.8" />
                  <circle cx="95" cy="55" r="32" stroke="#E9DEFF" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
                  <circle cx="95" cy="55" r="42" fill="url(#auraGlow)" />

                  {/* Large Back Lotus Petals */}
                  <path
                    d="M95 18 C82 38 86 65 95 82 C104 65 108 38 95 18 Z"
                    fill="url(#lotusPurple)"
                    opacity="0.85"
                  />
                  <path
                    d="M72 32 C65 52 76 72 95 82 C88 64 80 44 72 32 Z"
                    fill="url(#lotusPurple)"
                    opacity="0.75"
                  />
                  <path
                    d="M118 32 C125 52 114 72 95 82 C102 64 110 44 118 32 Z"
                    fill="url(#lotusPurple)"
                    opacity="0.75"
                  />

                  {/* Mint/Cyan Side Blooming Lotus Petals */}
                  <path
                    d="M50 50 C45 68 64 82 95 86 C74 76 58 64 50 50 Z"
                    fill="url(#lotusCyan)"
                    opacity="0.85"
                  />
                  <path
                    d="M140 50 C145 68 126 82 95 86 C116 76 132 64 140 50 Z"
                    fill="url(#lotusCyan)"
                    opacity="0.85"
                  />

                  {/* Meditating Silhouette Figure in Lotus Pose */}
                  {/* Head with Top Bun */}
                  <circle cx="95" cy="28" r="7.5" fill="url(#figureGradient)" />
                  <ellipse cx="95" cy="20.5" rx="3.5" ry="3" fill="url(#figureGradient)" />

                  {/* Neck & Shoulders & Torso */}
                  <path
                    d="M95 36 C91 36 84 39 80 43 L83 62 C85 68 92 70 95 70 C98 70 105 68 107 62 L110 43 C106 39 99 36 95 36 Z"
                    fill="url(#figureGradient)"
                  />

                  {/* Arms resting on knees (Meditation Mudra) */}
                  <path
                    d="M80 44 C72 52 66 65 67 74 C69 76 75 75 80 71 C78 64 81 54 84 48 Z"
                    fill="url(#figureGradient)"
                  />
                  <path
                    d="M110 44 C118 52 124 65 123 74 C121 76 115 75 110 71 C112 64 109 54 106 48 Z"
                    fill="url(#figureGradient)"
                  />

                  {/* Crossed Legs (Lotus Pose Base) */}
                  <path
                    d="M62 76 C62 72 75 68 95 68 C115 68 128 72 128 76 C128 82 112 86 95 86 C78 86 62 82 62 76 Z"
                    fill="url(#figureGradient)"
                  />
                </svg>
              </div>
            </div>

            {/* Middle: Three Compact White Status Cards */}
            <div className="relative z-10 space-y-3 my-3">
              {/* Card 1: Cognitive Pace */}
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#ECECF3] shadow-2xs hover:shadow-xs transition-all duration-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#F5EDFF] text-[#8B5CF6] flex items-center justify-center shrink-0 shadow-2xs">
                    <Brain className="w-4.5 h-4.5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold text-[#0F172A] truncate">
                      Cognitive Pace
                    </div>
                    <div className="text-[11px] text-[#64748B] font-medium truncate mt-0.5">
                      <strong className="font-semibold text-[#0F172A]">Gentle</strong> journal reflection
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#8B5CF6]">
                    Normal Rhythm
                  </span>
                  <div className="w-24 sm:w-28 h-2 bg-[#F1EDFA] rounded-full mt-1.5 overflow-hidden">
                    <div className="w-[75%] h-full bg-[#7C3AED] rounded-full" />
                  </div>
                </div>
              </div>

              {/* Card 2: Somatic Breath Cadence */}
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#ECECF3] shadow-2xs hover:shadow-xs transition-all duration-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#E6F9F3] text-[#0D9488] flex items-center justify-center shrink-0 shadow-2xs">
                    <Wind className="w-4.5 h-4.5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold text-[#0F172A] truncate">
                      Somatic Breath Cadence
                    </div>
                    <div className="text-[11px] text-[#64748B] font-medium truncate mt-0.5">
                      <strong className="font-semibold text-[#0F172A]">Smooth</strong> 4–4 pacing
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#0D9488]">
                    Grounded
                  </span>
                  <div className="w-24 sm:w-28 h-2 bg-[#E6F9F3] rounded-full mt-1.5 overflow-hidden">
                    <div className="w-[85%] h-full bg-[#0D9488] rounded-full" />
                  </div>
                </div>
              </div>

              {/* Card 3: On-Device Sensor Guard */}
              <div className="bg-white rounded-2xl p-3.5 sm:p-4 border border-[#ECECF3] shadow-2xs hover:shadow-xs transition-all duration-200 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 shadow-2xs">
                    <Lock className="w-4.5 h-4.5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-[13px] font-bold text-[#0F172A] truncate">
                      On-Device Sensor Guard
                    </div>
                    <div className="text-[11px] text-[#64748B] font-medium truncate mt-0.5">
                      <strong className="font-semibold text-[#0F172A]">Zero</strong> audio/video saved
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#0284C7]">
                    100% Private
                  </span>
                  <div className="w-24 sm:w-28 h-2 bg-[#E0F2FE] rounded-full mt-1.5 overflow-hidden">
                    <div className="w-[95%] h-full bg-[#0284C7] rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom: Lavender Non-Clinical Standard Box */}
            <div className="relative z-10 p-3.5 sm:p-4 rounded-2xl bg-[#F6F2FD] border border-[#E9E0FA] text-xs text-[#475569] flex items-start gap-2.5 shadow-2xs mt-2">
              <ShieldCheck className="w-4.5 h-4.5 text-[#7C3AED] shrink-0 mt-0.5" strokeWidth={2.2} />
              <p className="leading-relaxed text-[11px] sm:text-xs">
                <strong className="text-[#0F172A] font-bold">Non-Clinical Standard:</strong>{' '}
                Multimodal analysis is strictly for{' '}
                <strong className="font-semibold text-[#0F172A]">exploratory self-awareness</strong>. It does not medically evaluate, diagnose, or treat anxiety.
              </p>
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
