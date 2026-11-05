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
import logoEmblem from '../../assets/calmsense-logo-emblem.png';

/**
 * UniqueFeaturesSection Component
 *
 * Exact visual recreation matching reference design media_1793712931769_a2813ca4.png:
 * - Beautiful, clearly visible pastel botanical leaf branches on top-left (lavender) and top-right (cyan)
 * - Compact vertical rhythm so all 3 card rows & Holistic Balance Hub fit cleanly on screen
 * - "OUR DISTINCTION" pill badge at top with sparkle icon
 * - Heading: "What Makes CalmSense AI Unique?" with vibrant purple gradient on "Unique?" & double tick accents
 * - Clean subtitle and centered rounded purple underline bar
 * - 6 feature cards in 2x3 grid with soft pastel borders, gentle bottom-right corner gradient glows,
 *   pastel icon containers, category pill badges, and matching pastel circular arrow buttons
 * - Calm, gentle hover effects: subtle lift and shadow, no harsh red or purple flashing on hover
 * - Right: "Holistic Balance Hub" dashboard with official lotus emblem, meditating figure illustration,
 *   3 white status cards with solid progress bars, and lavender non-clinical notice
 * - Interactive: Clicking any feature card opens an accessible detail modal
 */

const featureConfigs = {
  multimodal: {
    icon: Brain,
    accentColor: '#8B5CF6',
    borderStyle: 'border-[#E9DEFF]',
    hoverBorder: 'hover:border-[#C4B5FD]',
    iconBg: 'bg-[#F5EDFF] text-[#8B5CF6]',
    badgeBg: 'bg-[#F5EDFF] text-[#8B5CF6] border-[#E4D7FA]',
    arrowBg: 'bg-[#F5EDFF] text-[#8B5CF6] hover:bg-[#EDE0FF]',
    cardGradient: 'from-white via-white via-70% to-[#FAF5FF]',
    glowColor: 'bg-purple-200/50',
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
    hoverBorder: 'hover:border-[#99F6E4]',
    iconBg: 'bg-[#E6F9F3] text-[#0D9488]',
    badgeBg: 'bg-[#E6F9F3] text-[#0D9488] border-[#CCFBF1]',
    arrowBg: 'bg-[#E6F9F3] text-[#0D9488] hover:bg-[#D1F7EC]',
    cardGradient: 'from-white via-white via-70% to-[#F0FDF9]',
    glowColor: 'bg-teal-200/50',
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
    hoverBorder: 'hover:border-[#7DD3FC]',
    iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
    badgeBg: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    arrowBg: 'bg-[#E0F2FE] text-[#0284C7] hover:bg-[#CFEAFD]',
    cardGradient: 'from-white via-white via-70% to-[#F0F9FF]',
    glowColor: 'bg-sky-200/50',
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
    hoverBorder: 'hover:border-[#FECDD3]',
    iconBg: 'bg-[#FFF0F3] text-[#E11D48]',
    badgeBg: 'bg-[#FFF0F3] text-[#E11D48] border-[#FFE4E6]',
    arrowBg: 'bg-[#FFF0F3] text-[#E11D48] hover:bg-[#FFE0E6]',
    cardGradient: 'from-white via-white via-70% to-[#FFF5F7]',
    glowColor: 'bg-rose-200/50',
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
    hoverBorder: 'hover:border-[#6EE7B7]',
    iconBg: 'bg-[#ECFDF5] text-[#059669]',
    badgeBg: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
    arrowBg: 'bg-[#ECFDF5] text-[#059669] hover:bg-[#D5F9E7]',
    cardGradient: 'from-white via-white via-70% to-[#F0FDF4]',
    glowColor: 'bg-emerald-200/50',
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
    hoverBorder: 'hover:border-[#FCD34D]',
    iconBg: 'bg-[#FEF3C7] text-[#D97706]',
    badgeBg: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
    arrowBg: 'bg-[#FEF3C7] text-[#D97706] hover:bg-[#FEECA8]',
    cardGradient: 'from-white via-white via-70% to-[#FFFBEB]',
    glowColor: 'bg-amber-200/50',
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
      className="relative isolate scroll-mt-20 py-8 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden font-sans"
    >
      {/* =========================================================================
          SOFT AMBIENT BACKGROUND GLOWS
          ========================================================================= */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Soft Lavender Background Glow — Top Left */}
        <div className="absolute -top-10 -left-10 w-[420px] h-[320px] bg-gradient-to-br from-purple-200/40 via-purple-100/20 to-transparent rounded-full blur-3xl" />

        {/* Soft Mint Background Glow — Bottom Right */}
        <div className="absolute -bottom-10 -right-10 w-[380px] h-[300px] bg-gradient-to-tl from-teal-200/35 via-emerald-100/20 to-transparent rounded-full blur-3xl" />
      </div>

      {/* =========================================================================
          SECTION HEADING
          ========================================================================= */}
      <div className="relative z-10 text-center max-w-2xl mx-auto mb-6 sm:mb-8">
        {/* Small "OUR DISTINCTION" Pill Badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider border border-[#E9DEFF] shadow-2xs mb-2">
          <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
          <span>OUR DISTINCTION</span>
        </div>

        {/* Heading: High-contrast Dark Slate + Luminous Bright Purple Gradient "Unique?" */}
        <h2 className="text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#0F172A] tracking-tight leading-tight">
          What Makes CalmSense AI{' '}
          <span className="relative inline-block bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#C084FC] bg-clip-text text-transparent drop-shadow-[0_1px_1px_rgba(124,58,237,0.15)]">
            Unique?
            {/* Two decorative tilted purple accent tick marks */}
            <svg
              className="absolute -top-1.5 -right-4 w-4 h-4"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 11L6 3"
                stroke="#8B5CF6"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <path
                d="M9 13L13 5"
                stroke="#C084FC"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        {/* Subtitle */}
        <p className="text-xs sm:text-sm text-[#475569] mt-1.5 max-w-xl mx-auto leading-relaxed font-normal">
          A thoughtful, privacy-first approach to emotional self-awareness and well-being.
        </p>

        {/* Centered Decorative Rounded Purple Underline Bar */}
        <div className="w-14 h-1 bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#C084FC] rounded-full mx-auto mt-2.5 shadow-2xs" />
      </div>

      {/* =========================================================================
          MAIN TWO-COLUMN LAYOUT: 6 CARDS (LEFT) + DASHBOARD PANEL (RIGHT)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch relative z-10">
        {/* =======================================================================
            LEFT COLUMN: 6 FEATURE CARDS (EXACTLY 2 COLUMNS × 3 ROWS ON DESKTOP)
            ======================================================================= */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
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
                className={`bg-gradient-to-br ${config.cardGradient} rounded-[22px] sm:rounded-[24px] p-4 sm:p-4.5 border ${config.borderStyle} ${config.hoverBorder} shadow-[0_2px_12px_rgba(30,27,75,0.03)] hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between group cursor-pointer select-none relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]`}
              >
                {/* Soft Colored Corner Flare in Bottom-Right */}
                <div
                  className={`absolute -bottom-8 -right-8 w-24 h-24 rounded-full ${config.glowColor} blur-2xl pointer-events-none opacity-60 group-hover:opacity-85 transition-opacity duration-300`}
                />

                <div className="relative z-10">
                  {/* Top Row: Pastel Icon Container + Small Colored Category Badge */}
                  <div className="flex items-center justify-between mb-3">
                    <div
                      className={`w-9.5 h-9.5 rounded-xl ${config.iconBg} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform duration-200`}
                    >
                      <IconComponent className="w-5 h-5" strokeWidth={2.2} />
                    </div>

                    <span
                      className={`text-[10px] font-semibold px-2.5 py-0.5 rounded-full border shadow-2xs ${config.badgeBg}`}
                    >
                      {feature.badge}
                    </span>
                  </div>

                  {/* Title: Deep Navy, Medium-Bold Semibold (600) */}
                  <h3 className="text-[14.5px] sm:text-[15px] font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors tracking-tight mb-1">
                    {feature.title}
                  </h3>

                  {/* Description: Uniform Regular Font Weight */}
                  <p className="text-xs text-[#64748B] leading-relaxed font-normal">
                    {feature.description}
                  </p>
                </div>

                {/* Bottom Row: Circular Arrow Button on Right */}
                <div className="relative z-10 flex justify-end mt-2.5 pt-0.5">
                  <div
                    className={`w-7.5 h-7.5 rounded-full ${config.arrowBg} flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 shadow-2xs`}
                    title={`View ${feature.title} details`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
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
          <div className="relative isolate rounded-[28px] sm:rounded-[30px] overflow-hidden bg-gradient-to-br from-[#FAF5FF] via-[#F3E8FF] via-50% to-[#EBE0FC] p-5.5 sm:p-6 border border-[#D8B4FE]/80 shadow-[0_12px_40px_rgba(139,92,246,0.12)] flex flex-col justify-between h-full">
            {/* =========================================================================
                VIVID & EYE-ATTRACTIVE MINDFUL WELLNESS BACKGROUND:
                - Visible Biofeedback Fluid Ribbon Waves (Lavender-Violet & Mint-Teal)
                - Concentric Mindful Aura Signal Ripples radiating from Meditation Figure
                - Radiant Ambient Glow Blobs (Violet, Mint, & Soft Rose)
                - Delicate Glistening Sparkle Stars
                ========================================================================= */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
              {/* Soft Glass Sheen Gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/20 to-transparent" />

              {/* Radiant Violet Ambient Glow — Upper Right behind Meditation Figure */}
              <div className="absolute -top-10 -right-10 w-72 h-72 rounded-full bg-gradient-to-br from-[#8B5CF6]/35 via-[#A855F7]/25 to-transparent blur-2xl pointer-events-none" />

              {/* Vibrant Mint-Teal Wellness Glow — Center-Left behind Metric Cards */}
              <div className="absolute top-1/4 -left-10 w-64 h-64 rounded-full bg-gradient-to-tr from-[#14B8A6]/30 via-[#2DD4BF]/20 to-transparent blur-2xl pointer-events-none" />

              {/* Gentle Rose-Lavender Glow — Bottom Right */}
              <div className="absolute -bottom-10 -right-8 w-60 h-60 rounded-full bg-gradient-to-tl from-[#EC4899]/20 via-[#8B5CF6]/25 to-transparent blur-2xl pointer-events-none" />

              {/* Visible SVG Biofeedback Wave Ribbons & Mindful Aura System */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 460 560"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  {/* Purple Fluid Ribbon Gradient */}
                  <linearGradient id="vividWavePurple" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.22" />
                    <stop offset="50%" stopColor="#A855F7" stopOpacity="0.14" />
                    <stop offset="100%" stopColor="#C084FC" stopOpacity="0.04" />
                  </linearGradient>

                  {/* Mint-Teal Fluid Ribbon Gradient */}
                  <linearGradient id="vividWaveTeal" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.22" />
                    <stop offset="50%" stopColor="#14B8A6" stopOpacity="0.12" />
                    <stop offset="100%" stopColor="#5EEAD4" stopOpacity="0.03" />
                  </linearGradient>

                  {/* Concentric Aura Signal Gradient */}
                  <linearGradient id="vividAuraGrad" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.45" />
                    <stop offset="50%" stopColor="#A855F7" stopOpacity="0.30" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.15" />
                  </linearGradient>
                </defs>

                {/* Visible Concentric Mindful Aura Ripples Radiating from Meditation Focal Point */}
                <circle cx="370" cy="90" r="105" stroke="url(#vividAuraGrad)" strokeWidth="1.5" strokeDasharray="4 3" />
                <circle cx="370" cy="90" r="165" stroke="url(#vividAuraGrad)" strokeWidth="1.4" />
                <circle cx="370" cy="90" r="235" stroke="url(#vividAuraGrad)" strokeWidth="1.2" strokeDasharray="5 4" opacity="0.85" />
                <circle cx="370" cy="90" r="315" stroke="url(#vividAuraGrad)" strokeWidth="1" opacity="0.65" />
                <circle cx="370" cy="90" r="395" stroke="url(#vividAuraGrad)" strokeWidth="1" strokeDasharray="6 5" opacity="0.45" />

                {/* Visible Flowing Biofeedback Fluid Wave Ribbons */}
                {/* Purple Wave Ribbon 1 */}
                <path
                  d="M-20 160 C70 120 170 200 270 160 C370 120 410 175 480 140 L480 215 C410 250 360 195 260 235 C160 275 70 195 -20 235 Z"
                  fill="url(#vividWavePurple)"
                />
                <path
                  d="M-20 160 C70 120 170 200 270 160 C370 120 410 175 480 140"
                  stroke="#8B5CF6"
                  strokeWidth="1.8"
                  strokeOpacity="0.38"
                  strokeLinecap="round"
                />

                {/* Mint-Teal Wave Ribbon 2 */}
                <path
                  d="M-20 340 C80 300 180 380 280 340 C380 300 420 355 480 320 L480 395 C410 430 360 375 260 415 C160 455 70 375 -20 415 Z"
                  fill="url(#vividWaveTeal)"
                />
                <path
                  d="M-20 340 C80 300 180 380 280 340 C380 300 420 355 480 320"
                  stroke="#0D9488"
                  strokeWidth="1.8"
                  strokeOpacity="0.35"
                  strokeLinecap="round"
                />

                {/* Glistening Mindful Sparkle Stars on the Background Waves */}
                {/* Sparkle 1 near upper aura */}
                <path
                  d="M240 100 Q240 108 248 108 Q240 108 240 116 Q240 108 232 108 Q240 108 240 100 Z"
                  fill="#8B5CF6"
                  fillOpacity="0.55"
                />
                {/* Sparkle 2 near center wave */}
                <path
                  d="M140 250 Q140 257 147 257 Q140 257 140 264 Q140 257 133 257 Q140 257 140 250 Z"
                  fill="#0D9488"
                  fillOpacity="0.5"
                />
                {/* Sparkle 3 near lower wave */}
                <path
                  d="M380 430 Q380 438 388 438 Q380 438 380 446 Q380 438 372 438 Q380 438 380 430 Z"
                  fill="#A855F7"
                  fillOpacity="0.5"
                />
                {/* Sparkle 4 near right edge */}
                <path
                  d="M420 280 Q420 286 426 286 Q420 286 420 292 Q420 286 414 286 Q420 286 420 280 Z"
                  fill="#8B5CF6"
                  fillOpacity="0.45"
                />
              </svg>
            </div>

            {/* Top Area: Logo, Title, and Lotus Meditation Artwork */}
            <div className="relative z-10 flex items-start justify-between gap-3 mb-2 sm:mb-3">
              <div>
                {/* Official Lotus Emblem in Purple Rounded Square */}
                <div className="w-10.5 h-10.5 rounded-xl bg-gradient-to-tr from-[#7C3AED] to-[#8B5CF6] p-2 shadow-xs flex items-center justify-center mb-2.5">
                  <img
                    src={logoEmblem}
                    alt="CalmSense Emblem"
                    className="w-full h-full object-contain filter brightness-0 invert"
                  />
                </div>

                <h3 className="text-lg sm:text-[19px] font-bold text-[#0F172A] tracking-tight leading-snug">
                  Holistic Balance Hub
                </h3>
                <p className="text-xs text-[#64748B] font-medium mt-0.5">
                  Personal Emotional Wellness Signal
                </p>
              </div>

              {/* Lotus Meditation Illustration Graphic */}
              <div className="shrink-0 w-32 sm:w-40 h-24 sm:h-28 relative pointer-events-none select-none">
                <svg
                  viewBox="0 0 160 120"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <defs>
                    <radialGradient id="auraGlow" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.30" />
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
                  <circle cx="95" cy="55" r="48" stroke="#E9DEFF" strokeWidth="1.2" strokeDasharray="3 3" opacity="0.85" />
                  <circle cx="95" cy="55" r="32" stroke="#E9DEFF" strokeWidth="1" strokeDasharray="2 2" opacity="0.7" />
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
                  <circle cx="95" cy="28" r="7.5" fill="url(#figureGradient)" />
                  <ellipse cx="95" cy="20.5" rx="3.5" ry="3" fill="url(#figureGradient)" />

                  <path
                    d="M95 36 C91 36 84 39 80 43 L83 62 C85 68 92 70 95 70 C98 70 105 68 107 62 L110 43 C106 39 99 36 95 36 Z"
                    fill="url(#figureGradient)"
                  />

                  <path
                    d="M80 44 C72 52 66 65 67 74 C69 76 75 75 80 71 C78 64 81 54 84 48 Z"
                    fill="url(#figureGradient)"
                  />
                  <path
                    d="M110 44 C118 52 124 65 123 74 C121 76 115 75 110 71 C112 64 109 54 106 48 Z"
                    fill="url(#figureGradient)"
                  />

                  <path
                    d="M62 76 C62 72 75 68 95 68 C115 68 128 72 128 76 C128 82 112 86 95 86 C78 86 62 82 62 76 Z"
                    fill="url(#figureGradient)"
                  />
                </svg>
              </div>
            </div>

            {/* Middle: Three Prominent White Metric Cards with Balanced Vertical Spacing */}
            <div className="relative z-10 flex-1 flex flex-col justify-center space-y-3 sm:space-y-3.5 my-3 sm:my-3.5">
              {/* Card 1: Cognitive Pace */}
              <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-3.5 sm:p-4 border border-[#ECE6F6] shadow-[0_4px_20px_rgba(124,92,250,0.06)] hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#F5EDFF] text-[#8B5CF6] flex items-center justify-center shrink-0 shadow-2xs">
                    <Brain className="w-5 h-5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13.5px] sm:text-sm font-bold text-[#0F172A] truncate">
                      Cognitive Pace
                    </div>
                    <div className="text-xs text-[#64748B] font-normal truncate mt-0.5">
                      Gentle journal reflection
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#7C3AED]">
                    Normal Rhythm
                  </span>
                  <div className="w-24 sm:w-28 h-2 bg-[#F1EDFA] rounded-full mt-1.5 overflow-hidden">
                    <div className="w-[72%] h-full bg-[#7C3AED] rounded-full" />
                  </div>
                </div>
              </div>

              {/* Card 2: Somatic Breath Cadence */}
              <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-3.5 sm:p-4 border border-[#ECE6F6] shadow-[0_4px_20px_rgba(124,92,250,0.06)] hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#E6F9F3] text-[#0D9488] flex items-center justify-center shrink-0 shadow-2xs">
                    <Wind className="w-5 h-5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13.5px] sm:text-sm font-bold text-[#0F172A] truncate">
                      Somatic Breath Cadence
                    </div>
                    <div className="text-xs text-[#64748B] font-normal truncate mt-0.5">
                      Smooth 4–4 pacing
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#0D9488]">
                    Grounded
                  </span>
                  <div className="w-24 sm:w-28 h-2 bg-[#E6F9F3] rounded-full mt-1.5 overflow-hidden">
                    <div className="w-[84%] h-full bg-[#0D9488] rounded-full" />
                  </div>
                </div>
              </div>

              {/* Card 3: On-Device Sensor Guard */}
              <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-3.5 sm:p-4 border border-[#ECE6F6] shadow-[0_4px_20px_rgba(124,92,250,0.06)] hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 shadow-2xs">
                    <Lock className="w-5 h-5" strokeWidth={2.2} />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13.5px] sm:text-sm font-bold text-[#0F172A] truncate">
                      On-Device Sensor Guard
                    </div>
                    <div className="text-xs text-[#64748B] font-normal truncate mt-0.5">
                      Zero audio/video saved
                    </div>
                  </div>
                </div>

                <div className="text-right shrink-0">
                  <span className="text-xs font-bold text-[#0284C7]">
                    100% Private
                  </span>
                  <div className="w-24 sm:w-28 h-2 bg-[#E0F2FE] rounded-full mt-1.5 overflow-hidden">
                    <div className="w-[92%] h-full bg-[#0284C7] rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom: Lavender Non-Clinical Standard Box */}
            <div className="relative z-10 p-3.5 sm:p-4 rounded-2xl bg-white/90 backdrop-blur-xs border border-[#E9E0FA] text-xs text-[#64748B] flex items-start gap-2.5 shadow-2xs mt-2">
              <ShieldCheck className="w-4.5 h-4.5 text-[#7C3AED] shrink-0 mt-0.5" strokeWidth={2.2} />
              <p className="leading-relaxed text-[11px] sm:text-xs">
                <strong className="text-[#0F172A] font-bold">Non-Clinical Standard:</strong>{' '}
                Multimodal analysis is strictly for exploratory self-awareness. It does not medically evaluate, diagnose, or treat anxiety.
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
              <div className="relative w-full max-w-xl bg-white rounded-3xl sm:rounded-[32px] border border-purple-200/80 shadow-[0_20px_50px_rgba(124,92,250,0.16)] overflow-hidden my-auto animate-scale-up font-sans">
                {/* Top Decorative Ambient Glow */}
                <div className="absolute top-0 right-0 w-72 h-36 bg-gradient-to-bl from-purple-200/40 via-lavender-100/25 to-transparent rounded-bl-full pointer-events-none -z-0" />

                {/* Modal Header Bar */}
                <div className="relative z-10 px-6 sm:px-7 pt-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${config.iconBg}`}
                    >
                      <ModalIcon className="w-5.5 h-5.5" strokeWidth={2.2} />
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
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#1E1B4B] flex items-center justify-center transition-colors cursor-pointer shrink-0"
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
                    <p className="text-slate-600 font-normal leading-relaxed">
                      {details.overview}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-1">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      Core Pillars & Benefits
                    </h4>

                    {details.points.map((pt, i) => (
                      <div
                        key={i}
                        className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                          <h5 className="font-bold text-[#0F172A] text-xs sm:text-sm">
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
                  <div className="text-[11px] text-slate-400 font-normal">
                    CalmSense AI &bull; Our Distinction
                  </div>

                  <button
                    type="button"
                    onClick={handleCloseFeature}
                    className="px-5 py-2 rounded-full bg-[#1E1B4B] hover:bg-[#2E286E] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer hover:shadow-md"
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
