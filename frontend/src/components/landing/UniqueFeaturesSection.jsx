import React, { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, useReducedMotion } from 'framer-motion';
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
  Info,
} from 'lucide-react';
import { uniqueFeatures } from '../../data/landingData';
import logoEmblem from '../../assets/calmsense-logo-emblem.png';

/**
 * UniqueFeaturesSection Component
 *
 * Requirements:
 * 1. 6 Feature Cards (Left 2x3 Grid):
 *    - All cards and circular arrow buttons are interactive and clickable.
 *    - Opens a clean, modern modal popup with title, description, 3-4 key points, matching icon, and close button.
 *    - Each card displays its own unique content.
 * 2. Functional Interactions:
 *    - Smooth fade-in backdrop & scale-up card animations.
 *    - Closes via close button (X), bottom action button, clicking outside backdrop, or Escape key.
 *    - Subtle hover effects on cards and arrow icons.
 *    - Lightweight, suitable for a landing page, zero unnecessary clutter.
 * 3. Holistic Balance Hub (Right Panel):
 *    - Retains exact outer dimensions, alignment, lavender/soft background wave effects, and layout.
 *    - Three information rows are clickable, opening small informational popups with relevant explanations.
 *    - Progress bars remain subtle decorative indicators only (clearly stated: not medical/clinical scores).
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
        {
          title: 'Gentle Pattern Awareness',
          desc: 'Helps you notice when stress triggers occur over time without harsh evaluations or scorekeeping.',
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
        {
          title: 'Micro-Pacing Alignment',
          desc: 'Matches the duration and intensity of suggestions to your available time and present energy level.',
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
        {
          title: 'Evidence-Inspired Practices',
          desc: 'Rooted in established autonomic nervous system calming techniques and mindful attention training.',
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
        {
          title: 'Unconditional Confidentiality',
          desc: 'Reflect without apprehension knowing your internal journey stays entirely private.',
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
        {
          title: 'Hardware Permission Clarity',
          desc: 'Explicit visual indicators inform you whenever microphone or camera permissions are active.',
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
        {
          title: 'Streak-Free Mindfulness',
          desc: 'Never penalizes busy days or breaks your flow with guilt-inducing counter resets.',
        },
      ],
    },
  },
};

/**
 * Metric rows config for the Holistic Balance Hub (Right-Side Panel)
 * Progress bars are subtle decorative indicators only (explicitly non-clinical/non-medical).
 */
const metricConfigs = {
  cognitive: {
    id: 'cognitive',
    title: 'Cognitive Pace',
    status: 'Normal Rhythm',
    statusDesc: 'Gentle journal reflection',
    accentColor: '#7C3AED',
    textColor: 'text-[#7C3AED]',
    icon: Brain,
    iconBg: 'bg-[#F5EDFF] text-[#8B5CF6]',
    badgeBg: 'bg-[#F5EDFF] text-[#7C3AED] border-[#E4D7FA]',
    barColor: 'bg-[#7C3AED]',
    barTrack: 'bg-[#F1EDFA]',
    percent: '72%',
    modalDetails: {
      headline: 'Reflective Journal Flow & Cognitive Pacing',
      overview:
        'A preview indicator illustrating how CalmSense AI gently reflects your cognitive tempo. By observing the cadence and flow of your written reflections, it helps you recognize when racing thoughts or cognitive fatigue begin to build.',
      indicatorNote:
        'Notice: This progress bar and status are subtle decorative indicators for preview on this public landing page. They do not constitute an AI-generated clinical diagnosis or medical score.',
      points: [
        {
          title: 'Reflective Cadence Awareness',
          desc: 'Notices changes in journaling velocity and typing pauses to foster mindful self-attunement.',
        },
        {
          title: 'Gentle Pause Prompts',
          desc: 'Offers subtle invitations to pause, breathe, or slow down when text velocity indicates elevated mental rush.',
        },
        {
          title: 'Exploratory & Non-Clinical',
          desc: 'A reflective mirror to help you self-attune—never a clinical score, psychiatric grading, or cognitive test.',
        },
      ],
    },
  },
  somatic: {
    id: 'somatic',
    title: 'Somatic Breath Cadence',
    status: 'Grounded',
    statusDesc: 'Smooth 4–4 pacing',
    accentColor: '#0D9488',
    textColor: 'text-[#0D9488]',
    icon: Wind,
    iconBg: 'bg-[#E6F9F3] text-[#0D9488]',
    badgeBg: 'bg-[#E6F9F3] text-[#0D9488] border-[#CCFBF1]',
    barColor: 'bg-[#0D9488]',
    barTrack: 'bg-[#E6F9F3]',
    percent: '84%',
    modalDetails: {
      headline: 'Somatic Breath Cadence & Autonomic Balance',
      overview:
        'A visual preview demonstrating how CalmSense AI provides evidence-inspired somatic grounding. Rhythmic breath pacing aids the parasympathetic nervous system in restoring natural equilibrium during moments of tension.',
      indicatorNote:
        'Notice: This progress bar is a subtle decorative indicator illustrating guided breath awareness. It is not connected to medical sensors or clinical bio-monitoring hardware.',
      points: [
        {
          title: '4–4 Breath Rhythm Guidance',
          desc: 'Visual guidance for balanced 4-second inhalation and 4-second exhalation to counteract shallow stress breathing.',
        },
        {
          title: 'Vagus Nerve Engagement',
          desc: 'Calibrated rhythm intervals stimulate the body’s natural relaxation response without physical strain.',
        },
        {
          title: 'Immediate Micro-Grounding',
          desc: 'Designed for quick 60-to-120-second physiological resets between demanding work or academic tasks.',
        },
      ],
    },
  },
  sensor: {
    id: 'sensor',
    title: 'On-Device Sensor Guard',
    status: '100% Private',
    statusDesc: 'Zero audio/video saved',
    accentColor: '#0284C7',
    textColor: 'text-[#0284C7]',
    icon: Lock,
    iconBg: 'bg-[#E0F2FE] text-[#0284C7]',
    badgeBg: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    barColor: 'bg-[#0284C7]',
    barTrack: 'bg-[#E0F2FE]',
    percent: '92%',
    modalDetails: {
      headline: 'On-Device Sensor Guard & Privacy Architecture',
      overview:
        'A demonstration of CalmSense AI’s zero-cloud biometric architecture. All vocal prosody and optional webcam signals are analyzed strictly in local device memory without sending raw audio or video to external servers.',
      indicatorNote:
        'Notice: This badge and indicator demonstrate our strict client-side privacy architecture and zero biometric data retention commitment.',
      points: [
        {
          title: 'Local Client-Side Inference',
          desc: 'Speech rhythm and facial expression cues process in browser memory and disappear immediately after session completion.',
        },
        {
          title: 'Zero Biometric Archival',
          desc: 'Raw audio, microphone streams, and video frames are never recorded, transmitted, or stored on remote databases.',
        },
        {
          title: 'Complete User Sovereignty',
          desc: 'You maintain granular control to enable or disable microphone and camera permissions with a single toggle.',
        },
      ],
    },
  },
};

export default function UniqueFeaturesSection() {
  const shouldReduceMotion = useReducedMotion();
  const [selectedFeature, setSelectedFeature] = useState(null);
  const [selectedMetric, setSelectedMetric] = useState(null);

  const handleOpenFeature = (feature) => {
    setSelectedMetric(null);
    setSelectedFeature(feature);
  };

  const handleOpenMetric = (metric) => {
    setSelectedFeature(null);
    setSelectedMetric(metric);
  };

  const handleClose = useCallback(() => {
    setSelectedFeature(null);
    setSelectedMetric(null);
  }, []);

  // Handle modal open/close: hide entire navbar, lock background scroll without scroll jump, handle Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleClose();
      }
    };

    const isModalOpen = Boolean(selectedFeature || selectedMetric);
    const nav = document.querySelector('nav') || document.getElementById('main-navbar');

    if (isModalOpen) {
      document.body.classList.add('calmsense-modal-active');
      document.body.style.overflow = 'hidden';
      if (nav) {
        nav.style.opacity = '0';
        nav.style.visibility = 'hidden';
        nav.style.pointerEvents = 'none';
      }
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.classList.remove('calmsense-modal-active');
      document.body.style.overflow = '';
      if (nav) {
        nav.style.opacity = '';
        nav.style.visibility = '';
        nav.style.pointerEvents = '';
      }
    }

    return () => {
      document.body.classList.remove('calmsense-modal-active');
      document.body.style.overflow = '';
      if (nav) {
        nav.style.opacity = '';
        nav.style.visibility = '';
        nav.style.pointerEvents = '';
      }
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedFeature, selectedMetric, handleClose]);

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
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-10 -left-10 w-[420px] h-[320px] bg-gradient-to-br from-purple-200/40 via-purple-100/20 to-transparent rounded-full blur-3xl"
        />

        {/* Soft Mint Background Glow — Bottom Right */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
          className="absolute -bottom-10 -right-10 w-[380px] h-[300px] bg-gradient-to-tl from-teal-200/35 via-emerald-100/20 to-transparent rounded-full blur-3xl"
        />
      </div>

      {/* =========================================================================
          SECTION HEADING
          ========================================================================= */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 text-center max-w-2xl mx-auto mb-6 sm:mb-8"
      >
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
              <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.35 }}
                d="M3 11L6 3"
                stroke="#8B5CF6"
                strokeWidth="2.6"
                strokeLinecap="round"
              />
              <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: 0.48 }}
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
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="w-14 h-1 bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#C084FC] rounded-full mx-auto mt-2.5 shadow-2xs origin-center"
        />
      </motion.div>

      {/* =========================================================================
          MAIN TWO-COLUMN LAYOUT: 6 CARDS (LEFT) + DASHBOARD PANEL (RIGHT)
          ========================================================================= */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-5 items-stretch relative z-10">
        {/* =======================================================================
            LEFT COLUMN: 6 FEATURE CARDS (EXACTLY 2 COLUMNS × 3 ROWS ON DESKTOP)
            ======================================================================= */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4">
          {uniqueFeatures.map((feature, idx) => {
            const config = featureConfigs[feature.id] || featureConfigs.multimodal;
            const IconComponent = config.icon;

            return (
              <motion.div
                key={feature.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.985 }}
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
                className={`bg-gradient-to-br ${config.cardGradient} rounded-[22px] sm:rounded-[24px] p-4 sm:p-4.5 border ${config.borderStyle} ${config.hoverBorder} shadow-[0_2px_12px_rgba(30,27,75,0.03)] hover:shadow-md transition-colors duration-200 flex flex-col justify-between group cursor-pointer select-none relative overflow-hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]`}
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
                  <button
                    type="button"
                    tabIndex={-1}
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenFeature(feature);
                    }}
                    className={`w-7.5 h-7.5 rounded-full ${config.arrowBg} flex items-center justify-center shrink-0 transition-all duration-200 group-hover:translate-x-1 group-hover:scale-110 shadow-2xs cursor-pointer`}
                    title={`View ${feature.title} details`}
                    aria-label={`View ${feature.title} details`}
                  >
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2.2} />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* =======================================================================
            RIGHT COLUMN: HOLISTIC BALANCE HUB DASHBOARD PANEL
            ======================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex flex-col"
        >
          <div className="relative isolate rounded-[28px] sm:rounded-[30px] overflow-hidden bg-gradient-to-br from-[#FCFAFF] via-[#F8F4FD] via-50% to-[#F1EAFD] p-5.5 sm:p-6 border border-[#E8DEF8] shadow-[0_8px_32px_rgba(139,92,246,0.06)] flex flex-col justify-between h-full">
            {/* =========================================================================
                LIGHT & SOFT MINDFUL WELLNESS BACKGROUND:
                - Gentle Biofeedback Wave Flows (Pastel Lavender & Soft Mint)
                - Delicate Mindful Aura Ripples around Meditation Figure
                - Soft Ambient Pastel Glows
                ========================================================================= */}
            <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
              {/* Soft Glass Sheen Gradient */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/70 via-white/20 to-transparent" />

              {/* Soft Violet Ambient Glow — Upper Right behind Meditation Figure */}
              <div className="absolute -top-12 -right-12 w-72 h-72 rounded-full bg-gradient-to-br from-purple-300/22 via-violet-200/14 to-transparent blur-3xl pointer-events-none" />

              {/* Gentle Mint-Teal Wellness Glow — Center-Left behind Metric Cards */}
              <div className="absolute top-1/3 -left-12 w-64 h-64 rounded-full bg-gradient-to-tr from-teal-200/18 via-emerald-100/12 to-transparent blur-3xl pointer-events-none" />

              {/* Gentle Rose-Lavender Glow — Bottom Right */}
              <div className="absolute -bottom-10 -right-8 w-60 h-60 rounded-full bg-gradient-to-tl from-purple-200/18 via-pink-100/12 to-transparent blur-3xl pointer-events-none" />

              {/* Soft SVG Biofeedback Wave & Aura System */}
              <svg
                className="absolute inset-0 w-full h-full pointer-events-none"
                viewBox="0 0 460 560"
                preserveAspectRatio="none"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  {/* Soft Lavender Ribbon Gradient */}
                  <linearGradient id="softWavePurple" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.09" />
                    <stop offset="50%" stopColor="#C084FC" stopOpacity="0.05" />
                    <stop offset="100%" stopColor="#DDD6FE" stopOpacity="0.01" />
                  </linearGradient>

                  {/* Soft Mint-Teal Ribbon Gradient */}
                  <linearGradient id="softWaveTeal" x1="0" y1="1" x2="1" y2="0">
                    <stop offset="0%" stopColor="#14B8A6" stopOpacity="0.08" />
                    <stop offset="50%" stopColor="#5EEAD4" stopOpacity="0.04" />
                    <stop offset="100%" stopColor="#CCFBF1" stopOpacity="0.01" />
                  </linearGradient>

                  {/* Soft Aura Gradient */}
                  <linearGradient id="softAuraGrad" x1="1" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#A855F7" stopOpacity="0.28" />
                    <stop offset="50%" stopColor="#C4B5FD" stopOpacity="0.18" />
                    <stop offset="100%" stopColor="#99F6E4" stopOpacity="0.10" />
                  </linearGradient>
                </defs>

                {/* Delicate Concentric Mindful Aura Ripples Radiating from Meditation Focal Point */}
                <circle cx="370" cy="90" r="110" stroke="url(#softAuraGrad)" strokeWidth="1.2" strokeDasharray="3 3" />
                <circle cx="370" cy="90" r="175" stroke="url(#softAuraGrad)" strokeWidth="1" opacity="0.8" />
                <circle cx="370" cy="90" r="245" stroke="url(#softAuraGrad)" strokeWidth="1" strokeDasharray="4 4" opacity="0.6" />
                <circle cx="370" cy="90" r="325" stroke="url(#softAuraGrad)" strokeWidth="0.8" opacity="0.4" />

                {/* Soft Flowing Biofeedback Waves */}
                {/* Wave 1: Gentle Lavender Flow */}
                <path
                  d="M-20 170 C70 130 170 210 270 170 C370 130 410 180 480 150 L480 220 C410 250 360 200 260 240 C160 280 70 200 -20 240 Z"
                  fill="url(#softWavePurple)"
                />
                <path
                  d="M-20 170 C70 130 170 210 270 170 C370 130 410 180 480 150"
                  stroke="#A855F7"
                  strokeWidth="1.2"
                  strokeOpacity="0.22"
                  strokeLinecap="round"
                />

                {/* Wave 2: Gentle Mint Flow */}
                <path
                  d="M-20 345 C80 305 180 385 280 345 C380 305 420 360 480 325 L480 395 C410 430 360 375 260 415 C160 455 70 375 -20 415 Z"
                  fill="url(#softWaveTeal)"
                />
                <path
                  d="M-20 345 C80 305 180 385 280 345 C380 305 420 360 480 325"
                  stroke="#14B8A6"
                  strokeWidth="1.2"
                  strokeOpacity="0.20"
                  strokeLinecap="round"
                />

                {/* Subtle Harmonic Trace Line */}
                <path
                  d="M-20 255 C90 220 190 290 290 255 C390 220 420 270 480 240"
                  stroke="#C4B5FD"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                  strokeOpacity="0.20"
                  strokeLinecap="round"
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
              <motion.div
                animate={shouldReduceMotion ? undefined : { y: [0, -4, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="shrink-0 w-32 sm:w-40 h-24 sm:h-28 relative pointer-events-none select-none"
              >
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
              </motion.div>
            </div>

            {/* Middle: Three Prominent Clickable White Metric Cards with Balanced Vertical Spacing */}
            <div className="relative z-10 flex-1 flex flex-col justify-center space-y-3 sm:space-y-3.5 my-3 sm:my-3.5">
              {Object.values(metricConfigs).map((metric, idx) => {
                const MetricIcon = metric.icon;

                return (
                  <motion.div
                    key={metric.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: 0.15 + idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -2, transition: { duration: 0.2 } }}
                    whileTap={{ scale: 0.99 }}
                    role="button"
                    tabIndex={0}
                    aria-haspopup="dialog"
                    aria-label={`Learn more about ${metric.title}`}
                    onClick={() => handleOpenMetric(metric)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        handleOpenMetric(metric);
                      }
                    }}
                    className="bg-white/95 backdrop-blur-xs rounded-2xl p-3.5 sm:p-4 border border-[#ECE6F6] hover:border-[#DDD0F6] shadow-[0_4px_20px_rgba(124,92,250,0.06)] hover:shadow-md transition-colors duration-200 flex items-center justify-between gap-3 cursor-pointer group select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6]"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-xl ${metric.iconBg} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform duration-200`}
                      >
                        <MetricIcon className="w-5 h-5" strokeWidth={2.2} />
                      </div>
                      <div className="min-w-0">
                        <div className="text-[13.5px] sm:text-sm font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors truncate">
                          {metric.title}
                        </div>
                        <div className="text-xs text-[#64748B] font-normal truncate mt-0.5">
                          {metric.statusDesc}
                        </div>
                      </div>
                    </div>

                    <div className="text-right shrink-0">
                      <div className="flex items-center justify-end gap-1.5">
                        <span className={`text-xs font-bold ${metric.textColor}`}>
                          {metric.status}
                        </span>
                        <ArrowRight className="w-3 h-3 text-[#7C3AED] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200 shrink-0" />
                      </div>
                      {/* Subtle Decorative Progress Indicator (strictly illustrative, non-medical) */}
                      <div className={`w-24 sm:w-28 h-2 ${metric.barTrack} rounded-full mt-1.5 overflow-hidden`}>
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: metric.percent }}
                          viewport={{ once: true, amount: 0.2 }}
                          transition={{ duration: 0.85, delay: 0.25 + idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                          className={`h-full ${metric.barColor} rounded-full`}
                        />
                      </div>
                    </div>
                  </motion.div>
                );
              })}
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
        </motion.div>
      </div>

      {/* =========================================================================
          FEATURE DETAILS MODAL (POPUP FOR 6 FEATURE CARDS)
          ========================================================================= */}
      {selectedFeature && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unique-feature-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6 bg-slate-950/50 backdrop-blur-sm animate-fade-in overflow-hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          {(() => {
            const config = featureConfigs[selectedFeature.id] || featureConfigs.multimodal;
            const ModalIcon = config.icon;
            const details = config.modalDetails;

            return (
              <div
                className="relative w-full max-w-[720px] max-h-[85vh] flex flex-col bg-white rounded-[28px] border border-[#E9DEFF] shadow-[0_20px_50px_rgba(124,92,250,0.16)] overflow-hidden animate-scale-up font-sans"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Top Decorative Ambient Glow in Header Background */}
                <div className="absolute top-0 right-0 w-80 h-36 bg-gradient-to-bl from-purple-200/40 via-lavender-100/25 to-transparent rounded-bl-full pointer-events-none -z-0" />

                {/* Modal Header Bar (Always visible / fixed at top) */}
                <div className="relative z-10 shrink-0 px-6 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4 bg-white/95 backdrop-blur-xs">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${config.iconBg}`}
                    >
                      <ModalIcon className="w-5.5 h-5.5" strokeWidth={2.2} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${config.badgeBg}`}
                        >
                          {selectedFeature.badge}
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">
                          Feature Distinction
                        </span>
                      </div>
                      <h3
                        id="unique-feature-modal-title"
                        className="text-lg sm:text-xl font-bold text-[#171A35] tracking-tight leading-snug truncate"
                      >
                        {selectedFeature.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#171A35] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label="Close dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Main Content Area (Vertically scrollable within 85vh) */}
                <div className="relative z-10 flex-1 overflow-y-auto p-6 sm:p-7 space-y-4 text-slate-700 text-xs sm:text-sm leading-relaxed overscroll-contain">
                  {/* Lavender Gradient Overview Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#FAF7FF] via-[#F6F0FE] to-[#F3EAFF] border border-[#E9DEFF]">
                    <h4 className="font-bold text-[#171A35] text-sm sm:text-[15px] mb-1.5">
                      {details.headline}
                    </h4>
                    <p className="text-slate-600 font-normal leading-relaxed text-xs sm:text-[13px]">
                      {details.overview}
                    </p>
                  </div>

                  {/* Subtle Non-Clinical Disclaimer Card */}
                  <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 flex items-start gap-2.5 text-xs text-slate-600">
                    <ShieldCheck className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" strokeWidth={2.2} />
                    <p className="leading-relaxed">
                      <strong className="text-[#171A35] font-semibold">Non-Clinical Standard:</strong>{' '}
                      CalmSense AI provides exploratory behavioral self-awareness cues and supportive wellness interventions. It does not medically evaluate, diagnose, or treat anxiety or psychiatric conditions.
                    </p>
                  </div>

                  {/* HOW CALMSENSE AI APPROACHES THIS section */}
                  <div className="space-y-2.5 pt-1">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      HOW CALMSENSE AI APPROACHES THIS
                    </h4>

                    {details.points.map((pt, i) => (
                      <div
                        key={i}
                        className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1 hover:border-[#DDD0F6] transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={2.2} />
                          <h5 className="font-bold text-[#171A35] text-xs sm:text-sm">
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

                {/* Modal Footer (Fixed at bottom) */}
                <div className="relative z-10 shrink-0 px-6 sm:px-7 py-3.5 sm:py-4 border-t border-slate-100 bg-slate-50/90 flex items-center justify-between gap-3 overflow-hidden">
                  {/* Left Label */}
                  <div className="text-[11px] sm:text-xs text-slate-400 font-medium z-10">
                    Holistic Balance Hub &bull; Exploratory Preview
                  </div>

                  {/* Dark Navy Pill-Shaped Close Button */}
                  <button
                    type="button"
                    onClick={handleClose}
                    className="z-10 px-6 py-2 rounded-full bg-[#171A35] hover:bg-[#252A54] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer hover:shadow-md"
                  >
                    Close
                  </button>

                  {/* Subtle Lavender Decorative Leaf Illustration in Bottom-Right Corner */}
                  <svg
                    className="absolute -bottom-1 -right-1 w-24 h-16 pointer-events-none opacity-20 select-none"
                    viewBox="0 0 100 65"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M95 60 C75 50 60 30 50 10"
                      stroke="#8B5CF6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 10 C42 16 44 24 52 23 C60 22 58 12 50 10 Z"
                      fill="#A855F7"
                    />
                    <path
                      d="M60 27 C52 32 55 40 64 38 C73 36 70 27 60 27 Z"
                      fill="#C084FC"
                    />
                    <path
                      d="M72 40 C65 46 67 53 76 51 C84 49 81 40 72 40 Z"
                      fill="#DDD6FE"
                    />
                    <path
                      d="M80 20 C86 26 84 34 76 33 C68 31 72 22 80 20 Z"
                      fill="#A855F7"
                    />
                  </svg>
                </div>
              </div>
            );
          })()}
        </div>,
        document.body
      )}

      {/* =========================================================================
          METRIC DETAILS MODAL (POPUP FOR RIGHT-SIDE PANEL ROWS)
          ========================================================================= */}
      {selectedMetric && createPortal(
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unique-metric-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6 bg-slate-950/50 backdrop-blur-sm animate-fade-in overflow-hidden"
          onClick={(e) => {
            if (e.target === e.currentTarget) handleClose();
          }}
        >
          {(() => {
            const MetricIcon = selectedMetric.icon;
            const details = selectedMetric.modalDetails;

            return (
              <div
                className="relative w-full max-w-[720px] max-h-[85vh] flex flex-col bg-white rounded-[28px] border border-[#E9DEFF] shadow-[0_20px_50px_rgba(124,92,250,0.16)] overflow-hidden animate-scale-up font-sans"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Top Subtle Ambient Glow */}
                <div className="absolute top-0 right-0 w-80 h-36 bg-gradient-to-bl from-purple-200/40 via-lavender-100/25 to-transparent rounded-bl-full pointer-events-none -z-0" />

                {/* Modal Header (Fixed at top) */}
                <div className="relative z-10 shrink-0 px-6 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4 bg-white/95 backdrop-blur-xs">
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${selectedMetric.iconBg}`}
                    >
                      <MetricIcon className="w-5.5 h-5.5" strokeWidth={2.2} />
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${selectedMetric.badgeBg}`}
                        >
                          {selectedMetric.status}
                        </span>
                        <span className="text-[11px] text-slate-400 font-medium">
                          Demonstrative Signal
                        </span>
                      </div>
                      <h3
                        id="unique-metric-modal-title"
                        className="text-lg sm:text-xl font-bold text-[#171A35] tracking-tight leading-snug truncate"
                      >
                        {selectedMetric.title}
                      </h3>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#171A35] flex items-center justify-center transition-colors cursor-pointer shrink-0"
                    aria-label="Close dialog"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Modal Body Content (Scrolls internally within 85vh) */}
                <div className="relative z-10 flex-1 overflow-y-auto p-6 sm:p-7 space-y-4 text-slate-700 text-xs sm:text-sm leading-relaxed overscroll-contain">
                  {/* Lavender Overview Card */}
                  <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#FAF7FF] via-[#F6F0FE] to-[#F3EAFF] border border-[#E9DEFF]">
                    <h4 className="font-bold text-[#171A35] text-sm sm:text-[15px] mb-1.5">
                      {details.headline}
                    </h4>
                    <p className="text-slate-600 font-normal leading-relaxed text-xs sm:text-[13px]">
                      {details.overview}
                    </p>
                  </div>

                  {/* Subtle Non-Clinical Clarification Callout */}
                  <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 flex items-start gap-2.5 text-xs text-slate-600">
                    <Info className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" strokeWidth={2.2} />
                    <p className="leading-relaxed">
                      {details.indicatorNote}
                    </p>
                  </div>

                  {/* HOW CALMSENSE AI APPROACHES THIS section */}
                  <div className="space-y-2.5 pt-1">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                      HOW CALMSENSE AI APPROACHES THIS
                    </h4>

                    {details.points.map((pt, i) => (
                      <div
                        key={i}
                        className="p-3.5 sm:p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1 hover:border-[#DDD0F6] transition-colors"
                      >
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={2.2} />
                          <h5 className="font-bold text-[#171A35] text-xs sm:text-sm">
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

                {/* Modal Footer (Fixed at bottom) */}
                <div className="relative z-10 shrink-0 px-6 sm:px-7 py-3.5 sm:py-4 border-t border-slate-100 bg-slate-50/90 flex items-center justify-between gap-3 overflow-hidden">
                  <div className="text-[11px] sm:text-xs text-slate-400 font-medium z-10">
                    Holistic Balance Hub &bull; Exploratory Preview
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="z-10 px-6 py-2 rounded-full bg-[#171A35] hover:bg-[#252A54] text-white text-xs font-semibold transition-all shadow-xs cursor-pointer hover:shadow-md"
                  >
                    Close
                  </button>

                  {/* Subtle Lavender Decorative Leaf Illustration in Bottom-Right Corner */}
                  <svg
                    className="absolute -bottom-1 -right-1 w-24 h-16 pointer-events-none opacity-20 select-none"
                    viewBox="0 0 100 65"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden="true"
                  >
                    <path
                      d="M95 60 C75 50 60 30 50 10"
                      stroke="#8B5CF6"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                    />
                    <path
                      d="M50 10 C42 16 44 24 52 23 C60 22 58 12 50 10 Z"
                      fill="#A855F7"
                    />
                    <path
                      d="M60 27 C52 32 55 40 64 38 C73 36 70 27 60 27 Z"
                      fill="#C084FC"
                    />
                    <path
                      d="M72 40 C65 46 67 53 76 51 C84 49 81 40 72 40 Z"
                      fill="#DDD6FE"
                    />
                    <path
                      d="M80 20 C86 26 84 34 76 33 C68 31 72 22 80 20 Z"
                      fill="#A855F7"
                    />
                  </svg>
                </div>
              </div>
            );
          })()}
        </div>,
        document.body
      )}
    
</section>
  );
}
