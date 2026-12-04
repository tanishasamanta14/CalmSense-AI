import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, MotionConfig, useReducedMotion } from 'framer-motion';
import {
  Sparkles,
  Shield,
  Activity,
  Wind,
  MessageSquareHeart,
  Eye,
  Mic,
  PenTool,
  ArrowRight,
  TrendingUp,
  HeartHandshake,
  CheckCircle2,
  Lock,
  Headphones,
  Users,
  Clock,
  Compass,
  Brain,
  Heart,
  Leaf,
  BarChart3,
  Cpu,
  ClipboardList,
  LineChart,
  BrainCircuit,
  ClipboardCheck,
  ChevronRight,
  Sun,
  PhoneCall
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Logo from '../../components/common/Logo';
import heroWomanImg from '../../assets/hero-woman.jpg';
import { useAuth } from '../../hooks/useAuth';

// New Additive Landing Page Modular Sections
import WatchStorySection from '../../components/landing/WatchStorySection';
import UniqueFeaturesSection from '../../components/landing/UniqueFeaturesSection';
import TestimonialsSection from '../../components/landing/TestimonialsSection';
import AICompanionSection from '../../components/landing/AICompanionSection';
import FAQSection from '../../components/landing/FAQSection';
import FeatureHighlightsSection from '../../components/landing/FeatureHighlightsSection';
import EthicsPrivacySection from '../../components/landing/EthicsPrivacySection';
import MetricDetailsModal from '../../components/landing/MetricDetailsModal';

// Exploratory Calm Index illustrative sample metrics
const calmIndexMetrics = [
  {
    id: 'prosodic',
    title: 'Prosodic Calm',
    percentage: 84,
    status: 'Steady Cadence',
    statusColor: 'text-emerald-600',
    percentColor: 'text-[#7C5CFA]',
    borderHover: 'hover:border-[#C4B5FD] hover:shadow-[0_4px_16px_rgba(124,92,250,0.12)]',
    badgeBg: 'bg-[#F5EDFF] text-[#7C5CFA] border-[#E9DEFF]',
    iconBg: 'bg-[#F5EDFF] text-[#7C5CFA]',
    category: 'Vocal Cadence Signal',
    icon: Mic,
    gradient: { id: 'prosodic-grad', start: '#7C5CFA', end: '#9333EA' },
    trackColor: '#F3E8FF',
    headline: 'How Vocal Patterns Reflect Autonomic Balance',
    overview:
      'Vocal cadence offers non-verbal physiological cues into your nervous system’s current state. During speech, the autonomic nervous system influences vocal cord tension, respiration regularity, and natural speech pausing without evaluating the sensitive content of what you say.',
    scoreSampleText:
      'An 84% illustrative sample indicates steady speech cadence with unhurried phrasing and rhythmic pause intervals, characteristic of parasympathetic stability.',
    higherScoreDesc:
      'Reflects relaxed breath support, consistent pitch flow, and unhurried phrase boundaries with low micro-tremors.',
    lowerScoreDesc:
      'May indicate speech acceleration, vocal pitch tension, or shorter breath intervals common during heightened stress.',
    points: [
      {
        title: 'Speech Rhythm & Pacing',
        desc: 'Measures phrase tempo regularity and natural conversational pacing, identifying whether speech flows calmly or in hurried bursts.',
      },
      {
        title: 'Vocal Tone & Pitch Stability',
        desc: 'Observes vocal cord tension and pitch stability without recording voice content, capturing physiological steadiness.',
      },
      {
        title: 'Pause Duration & Breath Cycles',
        desc: 'Tracks the duration and frequency of natural pauses between sentences, reflecting balanced diaphragmatic breath support.',
      },
    ],
    disclaimer:
      'The 84% score is an illustrative sample value for preview purposes. Vocal prosody in CalmSense AI is analyzed strictly on your local browser with zero audio stored or uploaded off-device. It serves as an exploratory wellness cue, not a clinical diagnostic assessment.',
  },
  {
    id: 'cognitive',
    title: 'Cognitive Ease',
    percentage: 79,
    status: 'Low Rumination',
    statusColor: 'text-emerald-600',
    percentColor: 'text-[#14B8A6]',
    borderHover: 'hover:border-[#99F6E4] hover:shadow-[0_4px_16px_rgba(20,184,166,0.12)]',
    badgeBg: 'bg-[#E6F9F3] text-[#0D9488] border-[#CCFBF1]',
    iconBg: 'bg-[#E6F9F3] text-[#0D9488]',
    category: 'Reflective Text Signal',
    icon: Brain,
    gradient: { id: 'cognitive-grad', start: '#14B8A6', end: '#0D9488' },
    trackColor: '#CCFBF1',
    headline: 'Identifying Cognitive Flexibility in Mindful Writing',
    overview:
      'Written reflections provide insight into mental processing patterns and self-talk. CalmSense AI gently evaluates word patterns, repetition loops, and emotional tone in journal entries to encourage mental spaciousness and compassionate self-awareness.',
    scoreSampleText:
      'A 79% illustrative sample indicates constructive self-reflection with varied phrasing, low ruminative repetition, and balanced emotional expression.',
    higherScoreDesc:
      'Reflects cognitive flexibility, balanced perspective-taking, and open phrasing with low catastrophic fixation.',
    lowerScoreDesc:
      'May reflect repetitive thought loops, rigid absolute words (\'always\', \'never\'), or high self-critical cognitive load.',
    points: [
      {
        title: 'Language Patterns & Sentence Diversity',
        desc: 'Analyzes sentence structure and vocabulary diversity to identify relaxed, thoughtful narrative patterns.',
      },
      {
        title: 'Repetitive or Ruminative Phrasing',
        desc: 'Detects repetitive cyclical phrases that often signal active rumination, offering gentle cues to step back and reframe.',
      },
      {
        title: 'Emotional Articulation & Perspective',
        desc: 'Observes how feelings are described, recognizing movement from self-blame toward constructive, self-compassionate awareness.',
      },
    ],
    disclaimer:
      'The 79% score is an illustrative sample value for preview purposes. Journal reflections are processed confidentially to suggest mindful grounding prompts. This is an exploratory mindfulness tool, not a psychiatric evaluation.',
  },
  {
    id: 'somatic',
    title: 'Somatic Balance',
    percentage: 88,
    status: 'Rest-and-Digest',
    statusColor: 'text-slate-500',
    percentColor: 'text-[#0F172A]',
    borderHover: 'hover:border-[#CBD5E1] hover:shadow-[0_4px_16px_rgba(15,23,42,0.10)]',
    badgeBg: 'bg-[#F1F5F9] text-[#0F172A] border-[#E2E8F0]',
    iconBg: 'bg-[#F1F5F9] text-[#0F172A]',
    category: 'Physiological Ease Signal',
    icon: Activity,
    gradient: { id: 'somatic-grad', start: '#6366F1', end: '#10B981' },
    trackColor: '#E2E8F0',
    headline: 'Nervous System Equilibrium & Physical Ease',
    overview:
      'Somatic balance reflects the harmony between your sympathetic (fight-or-flight) and parasympathetic (rest-and-digest) nervous systems. Mindful check-ins assess physical tension points, breathing depth, and neuromuscular relaxation.',
    scoreSampleText:
      'An 88% illustrative sample reflects dominant rest-and-digest parasympathetic tone, relaxed muscle posture, and smooth diaphragmatic respiration.',
    higherScoreDesc:
      'Signals softened jaw and shoulder posture, balanced respiratory rhythms, and low physiological motor bracing.',
    lowerScoreDesc:
      'Points to muscle clenching, shallow breathing, or elevated autonomic tension that benefits from somatic grounding.',
    points: [
      {
        title: 'Breathing Awareness & Depth',
        desc: 'Monitors cadence balance between inhalation and exhalation, guiding the body back from shallow chest breathing.',
      },
      {
        title: 'Physical Tension & Muscle Cues',
        desc: 'Encourages bodily awareness to detect unconscious micro-bracing in the jaw, shoulders, and brow.',
      },
      {
        title: 'Parasympathetic Tone Activation',
        desc: 'Identifies physiological markers of autonomic regulation that allow the body to recover after heightened stress.',
      },
    ],
    disclaimer:
      'The 88% score is an illustrative sample value for preview purposes. Somatic indicators represent educational body-awareness concepts and self-guided reflections, not clinical biofeedback or sensor telemetry.',
  },
];

/**
 * Lightweight count-up percentage component using requestAnimationFrame.
 * Counts rapidly and smoothly from 0% to target once the dashboard becomes visible,
 * updates continuously on every animation frame using elapsed time, and respects prefers-reduced-motion.
 */
function AnimatedMetricCounter({ target, isVisible, durationMs = 1750, shouldReduceMotion }) {
  const [displayValue, setDisplayValue] = useState(() => (shouldReduceMotion ? target : 0));
  const hasStartedRef = useRef(false);
  const hasFinishedRef = useRef(false);
  const rafIdRef = useRef(null);

  useEffect(() => {
    if (shouldReduceMotion) {
      hasFinishedRef.current = true;
      return;
    }

    if (!isVisible || hasFinishedRef.current || hasStartedRef.current) {
      return;
    }

    hasStartedRef.current = true;
    const startTime = performance.now();

    const step = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / durationMs, 1);
      // Smooth ease-out cubic interpolation from 0 to target
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      setDisplayValue(current);

      if (progress < 1) {
        rafIdRef.current = window.requestAnimationFrame(step);
      } else {
        hasFinishedRef.current = true;
        rafIdRef.current = null;
        setDisplayValue(target);
      }
    };

    rafIdRef.current = window.requestAnimationFrame(step);

    return () => {
      if (rafIdRef.current !== null) {
        window.cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      // Allow clean restart if StrictMode unmounts before animation completes
      if (!hasFinishedRef.current) {
        hasStartedRef.current = false;
      }
    };
  }, [isVisible, target, durationMs, shouldReduceMotion]);

  return <>{shouldReduceMotion ? target : displayValue}%</>;
}

export default function LandingPage() {
  const { isAuthenticated } = useAuth();
  const shouldReduceMotion = Boolean(useReducedMotion());
  const [selectedCalmMetric, setSelectedCalmMetric] = useState(null);
  const calmIndexRef = useRef(null);
  const [isCalmIndexVisible, setIsCalmIndexVisible] = useState(false);

  // Detect when at least 30% of the Exploratory Calm Index dashboard enters the viewport
  useEffect(() => {
    if (isCalmIndexVisible) return;

    const element = calmIndexRef.current;
    if (!element) return;

    const isAtLeast30PercentVisible = () => {
      const rect = element.getBoundingClientRect();
      if (rect.height <= 0) return false;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const visiblePx = Math.min(rect.bottom, vh) - Math.max(rect.top, 0);
      return Math.max(0, visiblePx) / rect.height >= 0.3;
    };

    if (isAtLeast30PercentVisible() || typeof IntersectionObserver === 'undefined') {
      setIsCalmIndexVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.29) {
            setIsCalmIndexVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: [0.3, 0.5, 0.75] }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [isCalmIndexVisible]);

  // 5 Floating Badges around the Hero Visual (all clickable)
  const floatingCards = [
    {
      id: 'anxiety',
      title: 'Lower Anxiety',
      subtitle: 'Build inner calm',
      icon: Brain,
      iconBg: 'bg-[#F5EDFF] text-[#9333EA]',
      hasArrow: true,
      arrowColor: 'text-[#9333EA]',
      to: '/exercises',
      className: 'top-4 -left-4 sm:-left-12 lg:-left-16'
    },
    {
      id: 'confident',
      title: 'Feel More Confident',
      subtitle: 'In everyday situations',
      icon: Leaf,
      iconBg: 'bg-[#E8FAF4] text-[#10B981]',
      hasArrow: false,
      arrowColor: 'text-[#10B981]',
      to: '/exercises',
      className: 'top-28 sm:top-32 -left-6 sm:-left-16 lg:-left-20'
    },
    {
      id: 'social',
      title: 'Build Social Skills',
      subtitle: 'Practice at your pace',
      icon: Users,
      iconBg: 'bg-[#EFF6FF] text-[#3B82F6]',
      hasArrow: false,
      arrowColor: 'text-[#3B82F6]',
      to: '/exercises',
      className: 'bottom-10 sm:bottom-12 -left-4 sm:-left-12 lg:-left-16'
    },
    {
      id: 'progress',
      title: 'Track Progress',
      subtitle: 'See your growth over time',
      icon: BarChart3,
      iconBg: 'bg-[#F5EDFF] text-[#8B5CF6]',
      hasArrow: false,
      arrowColor: 'text-[#8B5CF6]',
      to: '/analytics',
      className: 'top-24 sm:top-28 lg:top-32 -right-2 sm:-right-8 lg:-right-12'
    },
    {
      id: 'support',
      title: 'AI Support Always',
      subtitle: 'A safe space to talk',
      icon: Headphones,
      iconBg: 'bg-[#F5EDFF] text-[#8B5CF6]',
      hasArrow: true,
      arrowColor: 'text-[#8B5CF6]',
      to: '/support',
      className: 'bottom-8 sm:bottom-10 -right-2 sm:-right-6 lg:-right-10'
    }
  ];

  // 4 Feature Row Cards immediately below hero with soft pastel gradients & bold styling
  const featureRowCards = [
    {
      title: 'Early Signal Analysis',
      description: 'Get insights from text, voice and behavioral patterns.',
      icon: Brain,
      cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#FAF6FE] to-[#F2EAFD]',
      borderColor: 'border border-[#D8B4FE] hover:border-[#9333EA]',
      shadowColor: 'shadow-[0_4px_20px_rgba(124,92,250,0.08)] hover:shadow-[0_12px_28px_rgba(124,92,250,0.16)]',
      iconBg: 'bg-gradient-to-br from-[#F5EEFF] to-[#E9DAFF] text-[#9333EA] border border-[#D8B4FE]',
      arrowBg: 'bg-[#EFE5FD] text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white',
      accentGlow: 'from-purple-200/40 to-transparent',
      to: '/assessment'
    },
    {
      title: 'Personalized Support',
      description: 'Receive tailored suggestions and coping tools.',
      icon: Heart,
      cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#F2FBF8] to-[#E5F7F1]',
      borderColor: 'border border-[#5EEAD4] hover:border-[#0D9488]',
      shadowColor: 'shadow-[0_4px_20px_rgba(13,148,136,0.08)] hover:shadow-[0_12px_28px_rgba(13,148,136,0.16)]',
      iconBg: 'bg-gradient-to-br from-[#E6FAF2] to-[#CCF3E5] text-[#0D9488] border border-[#5EEAD4]',
      arrowBg: 'bg-[#DDF4EC] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white',
      accentGlow: 'from-teal-200/40 to-transparent',
      to: '/exercises'
    },
    {
      title: 'Track Progress',
      description: 'Monitor your well-being over time.',
      icon: BarChart3,
      cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#F3F8FE] to-[#E7F0FD]',
      borderColor: 'border border-[#93C5FD] hover:border-[#2563EB]',
      shadowColor: 'shadow-[0_4px_20px_rgba(37,99,235,0.08)] hover:shadow-[0_12px_28px_rgba(37,99,235,0.16)]',
      iconBg: 'bg-gradient-to-br from-[#EBF3FF] to-[#D6E6FE] text-[#2563EB] border border-[#93C5FD]',
      arrowBg: 'bg-[#DEECFD] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white',
      accentGlow: 'from-blue-200/40 to-transparent',
      to: '/analytics'
    },
    {
      title: 'Evidence-Inspired Tools',
      description: 'Practice mindfulness, breathing and grounding exercises.',
      icon: Leaf,
      cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#FFFBF2] to-[#FEF3DC]',
      borderColor: 'border border-[#FCD34D] hover:border-[#D97706]',
      shadowColor: 'shadow-[0_4px_20px_rgba(217,119,6,0.08)] hover:shadow-[0_12px_28px_rgba(217,119,6,0.16)]',
      iconBg: 'bg-gradient-to-br from-[#FEF4E2] to-[#FDE8C2] text-[#D97706] border border-[#FCD34D]',
      arrowBg: 'bg-[#FDEED0] text-[#D97706] group-hover:bg-[#D97706] group-hover:text-white',
      accentGlow: 'from-amber-200/40 to-transparent',
      to: '/exercises'
    }
  ];

  // 4 Connected Steps for "How It Works" with professional icons & bold styling
  const howItWorksSteps = [
    {
      step: 1,
      stepPill: 'bg-[#F3E8FF] text-[#7C3AED] border-[#E9DEFF]',
      iconBoxBg: 'bg-gradient-to-br from-[#F5EDFF] to-[#EADBFC] border border-[#D8B4FE] text-[#7C3AED]',
      cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#FAF7FE] to-[#F5EDFD]',
      borderColor: 'border border-[#EADBFC] hover:border-[#C084FC]',
      shadowColor: 'shadow-[0_4px_20px_rgba(147,51,234,0.06)] hover:shadow-[0_12px_28px_rgba(147,51,234,0.14)]',
      waveColor: 'from-[#C084FC]/25 to-transparent',
      icon: ClipboardCheck,
      title: 'Take an Assessment',
      description: 'Share your thoughts through text or voice (optional).',
      to: '/assessment'
    },
    {
      step: 2,
      stepPill: 'bg-[#CCFBF1] text-[#0D9488] border-[#99F6E4]',
      iconBoxBg: 'bg-gradient-to-br from-[#E6FAF2] to-[#CCFBF1] border border-[#5EEAD4] text-[#0D9488]',
      cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#F1FBF8] to-[#E6F8F2]',
      borderColor: 'border-2 border-[#2DD4BF] hover:border-[#14B8A6]',
      shadowColor: 'shadow-[0_6px_24px_rgba(45,212,191,0.14)] hover:shadow-[0_14px_30px_rgba(45,212,191,0.22)]',
      waveColor: 'from-[#2DD4BF]/30 to-transparent',
      icon: BrainCircuit,
      title: 'Get Insights',
      description: 'Our AI analyzes patterns to identify early signals.',
      to: '/assessment'
    },
    {
      step: 3,
      stepPill: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
      iconBoxBg: 'bg-gradient-to-br from-[#EBF5FF] to-[#E0F2FE] border border-[#93C5FD] text-[#0284C7]',
      cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#F2F8FE] to-[#E7F2FD]',
      borderColor: 'border border-[#D4E4FC] hover:border-[#60A5FA]',
      shadowColor: 'shadow-[0_4px_20px_rgba(2,132,199,0.06)] hover:shadow-[0_12px_28px_rgba(2,132,199,0.14)]',
      waveColor: 'from-[#38BDF8]/25 to-transparent',
      icon: HeartHandshake,
      title: 'Receive Guidance',
      description: 'Get personalized suggestions, exercises and resources.',
      to: '/exercises'
    },
    {
      step: 4,
      stepPill: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
      iconBoxBg: 'bg-gradient-to-br from-[#FEF9EE] to-[#FEF3C7] border border-[#FCD34D] text-[#D97706]',
      cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF5] to-[#FEF4E2]',
      borderColor: 'border border-[#FDE5B5] hover:border-[#F59E0B]',
      shadowColor: 'shadow-[0_4px_20px_rgba(217,119,6,0.06)] hover:shadow-[0_12px_28px_rgba(217,119,6,0.14)]',
      waveColor: 'from-[#FBBF24]/30 to-transparent',
      icon: LineChart,
      title: 'Track Your Progress',
      description: 'Monitor your well-being over time and celebrate growth.',
      to: '/analytics'
    }
  ];

  // Evidence-Inspired Grounding Exercises with refined pastel wellness accents
  const exercisePreviews = [
    {
      id: 'box-breathing',
      title: 'Box Breathing (4–4–4–4)',
      category: 'NERVOUS SYSTEM RESET',
      duration: '3 min',
      description: 'Equalized inhale, hold, exhale, and pause. Trusted for rapid focus and physical de-escalation.',
      icon: Wind,
      accent: {
        text: 'text-[#059669]',
        badgeBg: 'bg-[#ECFDF5] text-[#059669] border-[#A7F3D0]',
        iconBg: 'bg-[#ECFDF5] text-[#059669] border-[#D1FAE5]',
        cardBorder: 'border-[#E2E8F0] hover:border-[#A7F3D0]',
        cardGlow: 'hover:shadow-[0_8px_30px_rgba(16,185,129,0.08)]',
        cardSurface: 'bg-gradient-to-b from-white via-white to-[#F0FDF4]/35',
        waveColor: '#D1FAE5',
        btnBg: 'bg-[#ECFDF5] text-[#047857] border border-[#86EFAC] hover:bg-[#D1FAE5] hover:border-[#4ADE80] hover:shadow-xs',
      },
      to: '/exercises/breathing',
      btnText: 'Start Box Breathing'
    },
    {
      id: '478-relaxation',
      title: '4–7–8 Deep Relaxation',
      category: 'CALM & SLEEP',
      duration: '5 min',
      description: 'Lengthened exhale technique that activates your parasympathetic rest-and-digest response.',
      icon: Heart,
      accent: {
        text: 'text-[#D97706]',
        badgeBg: 'bg-[#FFFBEB] text-[#D97706] border-[#FDE68A]',
        iconBg: 'bg-[#FFFBEB] text-[#D97706] border-[#FEF3C7]',
        cardBorder: 'border-[#E2E8F0] hover:border-[#FDE68A]',
        cardGlow: 'hover:shadow-[0_8px_30px_rgba(245,158,11,0.08)]',
        cardSurface: 'bg-gradient-to-b from-white via-white to-[#FFFBEB]/35',
        waveColor: '#FEF3C7',
        btnBg: 'bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A] hover:bg-[#FEF3C7] hover:border-[#FCD34D] hover:shadow-xs',
      },
      to: '/exercises',
      btnText: 'Start Exercise'
    },
    {
      id: '54321-grounding',
      title: '5–4–3–2–1 Sensory Grounding',
      category: 'SOMATIC ANCHOR',
      duration: '4 min',
      description: 'Anchor yourself in the room using 5 senses to interrupt spirals of cognitive tension.',
      icon: Compass,
      accent: {
        text: 'text-[#0284C7]',
        badgeBg: 'bg-[#F0F9FF] text-[#0284C7] border-[#BAE6FD]',
        iconBg: 'bg-[#F0F9FF] text-[#0284C7] border-[#E0F2FE]',
        cardBorder: 'border-[#E2E8F0] hover:border-[#BAE6FD]',
        cardGlow: 'hover:shadow-[0_8px_30px_rgba(14,165,233,0.08)]',
        cardSurface: 'bg-gradient-to-b from-white via-white to-[#F0F9FF]/35',
        waveColor: '#E0F2FE',
        btnBg: 'bg-[#F0F9FF] text-[#0369A1] border border-[#BAE6FD] hover:bg-[#E0F2FE] hover:border-[#7DD3FC] hover:shadow-xs',
      },
      to: '/exercises',
      btnText: 'Start Grounding'
    },
    {
      id: 'ai-companion',
      title: 'Empathetic AI Companion',
      category: 'SAFE REFLECTION',
      duration: 'Open',
      description: 'Share thoughts in a private, gentle space with compassionate reframing prompts.',
      icon: MessageSquareHeart,
      accent: {
        text: 'text-[#E11D48]',
        badgeBg: 'bg-[#FFF1F2] text-[#E11D48] border-[#FECDD3]',
        iconBg: 'bg-[#FFF1F2] text-[#E11D48] border-[#FFE4E6]',
        cardBorder: 'border-[#E2E8F0] hover:border-[#FECDD3]',
        cardGlow: 'hover:shadow-[0_8px_30px_rgba(225,29,72,0.08)]',
        cardSurface: 'bg-gradient-to-b from-white via-white to-[#FFF1F2]/35',
        waveColor: '#FFE4E6',
        btnBg: 'bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] hover:bg-[#FFE4E6] hover:border-[#FDA4AF] hover:shadow-xs',
      },
      to: '/support',
      btnText: 'Open AI Companion'
    }
  ];

  return (
    <MotionConfig reducedMotion="user">
      <div className="bg-[#FAF8FE] text-[#0F172A] relative overflow-hidden font-sans">
        {/* =========================================================================
            HERO SECTION — Faithful Recreation of the Visual Reference
            ========================================================================= */}
        <section className="relative pt-6 sm:pt-10 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          {/* Soft Organic Ambient Pastel Glows for Gentle Background Contrast */}
          <div className="absolute top-0 right-0 w-[58%] h-[95%] rounded-bl-[140px] bg-gradient-to-bl from-[#EFE8FF] via-[#F4F0FE] to-[#E3F8F2]/75 pointer-events-none -z-10" />
          <motion.div
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-16 left-6 w-96 h-96 bg-[#EDE5FF]/50 rounded-full blur-3xl pointer-events-none -z-10"
          />
          <motion.div
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1.2 }}
            className="absolute top-48 right-1/3 w-80 h-80 bg-[#E1F8F2]/60 rounded-full blur-3xl pointer-events-none -z-10"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* ----------------- LEFT HERO COLUMN ----------------- */}
            <div className="lg:col-span-6 space-y-5 lg:pr-2 z-10">
              {/* Eyebrow Pill Badge */}
              <motion.a
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                href="#how-it-works"
                className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C5CFA] text-xs font-medium tracking-wide hover:bg-[#ECE4FE] transition-colors cursor-pointer"
              >
                <Logo size="xs" variant="emblem" to={null} className="w-4 h-4 shrink-0" />
                <span>A calmer mind. A brighter you.</span>
              </motion.a>

              {/* Three-Line Headline with Gradient Highlight on "Manage" */}
              <motion.h1
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="text-5xl sm:text-6xl lg:text-[76px] font-black text-[#0F172A] tracking-tight leading-[1.08] sm:leading-[1.05]"
              >
                Understand
                <br />
                <span className="relative inline-block py-0.5">
                  <span className="bg-gradient-to-r from-[#7B5AFF] via-[#38BDF8] to-[#2DD4BF] bg-clip-text text-transparent">
                    Manage
                  </span>
                  {/* Hand-Drawn Soft Purple Brush Underline matching reference */}
                  <svg
                    className="absolute -bottom-1 sm:-bottom-1.5 left-0 w-full h-3 sm:h-3.5 text-[#C084FC] pointer-events-none select-none"
                    viewBox="0 0 200 12"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.7, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
                      d="M3 8 C50 12 110 9 160 5 C175 4 190 5 197 6"
                      stroke="currentColor"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      opacity="0.85"
                    />
                  </svg>
                </span>
                <br />
                <span className="text-[#0F172A]">Feel Better</span>
              </motion.h1>

              {/* Supporting Copy */}
              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
                className="text-sm sm:text-base text-[#475569] max-w-lg leading-relaxed pt-1"
              >
                AI-powered early detection of anxiety-related behavioral signals with personalized support, practical tools and a kind, non-judgmental space for your mental well-being.
              </motion.p>

              {/* Action Buttons */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-wrap items-center gap-3.5 pt-2"
              >
                <Link to={isAuthenticated ? '/dashboard' : '/signup'}>
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="primary"
                      size="md"
                      pill
                      className="text-sm sm:text-base font-semibold px-7 py-3 bg-gradient-to-r from-[#6E56F8] to-[#8E52F6] hover:from-[#6149EE] hover:to-[#7E3FF0] text-white shadow-md shadow-[#7C5CFA]/25 flex items-center gap-2 group cursor-pointer"
                    >
                      <span>{isAuthenticated ? 'Go to Dashboard' : 'Get Started'}</span>
                      <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Button>
                  </motion.div>
                </Link>
                <a href="#how-it-works">
                  <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                    <Button
                      variant="outline"
                      size="md"
                      pill
                      className="text-sm sm:text-base font-semibold px-7 py-3 bg-white hover:bg-slate-50 text-[#0F172A] border-[#E2E8F0] shadow-xs cursor-pointer"
                    >
                      Learn More
                    </Button>
                  </motion.div>
                </a>
              </motion.div>


            </div>

            {/* ----------------- RIGHT HERO COLUMN (PHOTO + FLOATING CARDS) ----------------- */}
            <div className="lg:col-span-6 relative flex items-center justify-center pt-8 sm:pt-4 lg:pt-0">
              {/* Visual Container */}
              <div className="relative w-full max-w-[440px] sm:max-w-[480px] aspect-[4/3.8] sm:aspect-[4/3.6] flex items-center justify-center">
                
                {/* Main Lifestyle Photo (Relaxed woman in lavender sweater with natural greenery) */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="w-[84%] sm:w-[82%] h-[92%] rounded-[36px] overflow-hidden relative shadow-xl shadow-purple-900/8 border-4 border-white bg-slate-100"
                >
                  <img
                    src={heroWomanImg}
                    alt="Relaxed woman in cozy lavender sweater enjoying peaceful mindfulness with indoor plants"
                    className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[0.98] transition-transform duration-700 hover:scale-105"
                  />

                  {/* Decorative Text Overlay: "Small Steps, Brighter Days" with outlined heart */}
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute top-3.5 sm:top-4 right-4 sm:right-6 z-20 select-none pointer-events-none text-center whitespace-nowrap"
                  >
                    {/* Subtle soft backdrop glow for optimal legibility over foliage */}
                    <div className="absolute -inset-2.5 bg-white/70 rounded-2xl blur-sm -z-10 pointer-events-none" />
                    <p className="font-serif-elegant text-lg sm:text-xl lg:text-[22px] font-semibold text-[#8B5CF6] leading-[1.18] tracking-normal drop-shadow-[0_0_8px_rgba(139,92,246,0.35)] drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                      Small Steps,
                    </p>
                    <p className="font-serif-elegant text-lg sm:text-xl lg:text-[22px] font-semibold text-[#8B5CF6] leading-[1.18] tracking-normal drop-shadow-[0_0_8px_rgba(139,92,246,0.35)] drop-shadow-[0_1px_2px_rgba(255,255,255,0.95)]">
                      Brighter Days
                    </p>
                    <motion.div
                      animate={shouldReduceMotion ? undefined : { scale: [1, 1.15, 1] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
                      className="flex justify-center mt-1"
                    >
                      <Heart className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#8B5CF6] stroke-[1.8] fill-none drop-shadow-[0_0_6px_rgba(139,92,246,0.35)] drop-shadow-[0_1px_2px_rgba(255,255,255,0.9)]" />
                    </motion.div>
                  </motion.div>

                  {/* Gentle bottom-up gradient wash for warmth */}
                  <div className="absolute inset-0 bg-gradient-to-t from-purple-950/20 via-transparent to-transparent pointer-events-none" />
                </motion.div>

                {/* 5 Floating Rounded White Information Cards (All Clickable Links) */}
                {floatingCards.map((card, idx) => {
                  const IconComponent = card.icon;
                  return (
                    <motion.div
                      key={card.id}
                      initial={{ opacity: 0, scale: 0.92, y: 12 }}
                      animate={{ opacity: 1, scale: 1, y: 0 }}
                      transition={{ duration: 0.45, delay: 0.25 + idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                      className={`absolute ${card.className} z-20`}
                    >
                      <motion.div
                        animate={shouldReduceMotion ? undefined : { y: [0, idx % 2 === 0 ? -5 : 5, 0] }}
                        transition={{
                          duration: 4.8 + idx * 0.6,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: idx * 0.3,
                        }}
                      >
                        <Link
                          to={card.to}
                          className="bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-[#ECECF3] shadow-lg shadow-purple-950/5 flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-[#7C5CFA]/40 select-none min-w-[170px] sm:min-w-[190px] cursor-pointer group"
                        >
                          <div className={`w-8 h-8 rounded-xl ${card.iconBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                            <IconComponent className="w-4 h-4" />
                          </div>
                          <div className="text-left flex-1 leading-tight pr-1">
                            <div className="text-xs font-bold text-[#0F172A] group-hover:text-[#7C5CFA] transition-colors tracking-tight">
                              {card.title}
                            </div>
                            <div className="text-[10px] text-[#64748B] font-medium mt-0.5">
                              {card.subtitle}
                            </div>
                          </div>
                          {card.hasArrow && (
                            <ChevronRight className={`w-3.5 h-3.5 ${card.arrowColor} group-hover:translate-x-0.5 transition-transform shrink-0`} />
                          )}
                        </Link>
                      </motion.div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Feature Highlights Section (4 pastel pills with icons and botanical accents) */}
          <FeatureHighlightsSection />

          {/* =========================================================================
              FEATURE ROW — 4 Equal Gradient Cards (Directly Below Hero, all clickable)
              ========================================================================= */}
          <div className="mt-12 sm:mt-16 relative">
            {/* Subtle Decorative Ambient Glow Behind Cards */}
            <div className="absolute inset-0 bg-gradient-to-r from-purple-100/40 via-teal-100/30 to-amber-100/30 blur-2xl -z-10 rounded-3xl pointer-events-none" />

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
              {featureRowCards.map((card, idx) => {
                const Icon = card.icon;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4, transition: { duration: 0.2 } }}
                    className="h-full"
                  >
                    <Link to={card.to} className="group block cursor-pointer h-full">
                      <div
                        className={`h-full ${card.cardBg} rounded-[24px] p-5 sm:p-5.5 border ${card.borderColor} ${card.shadowColor} transition-colors duration-300 ease-out flex items-start gap-4 relative overflow-hidden min-h-[116px]`}
                      >
                        {/* Soft corner gradient accent glow inside card */}
                        <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl ${card.accentGlow} rounded-bl-full pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

                        {/* Icon Container */}
                        <div
                          className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${card.iconBg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-300 relative z-10`}
                        >
                          <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.4} />
                        </div>

                        {/* Content Block with Bold Eye-Visible Typography */}
                        <div className="flex-1 min-w-0 pr-6 relative z-10">
                          <h3 className="text-base sm:text-[17px] font-black text-[#0A0F29] group-hover:text-[#6D44ED] transition-colors leading-snug mb-1.5 tracking-tight">
                            {card.title}
                          </h3>
                          <p className="text-xs sm:text-[13px] text-[#1E293B] font-bold leading-relaxed">
                            {card.description}
                          </p>
                        </div>

                        {/* Bottom-Right Small Circular Arrow Button */}
                        <div className="absolute bottom-4 right-4 z-10">
                          <span
                            className={`w-7 h-7 sm:w-7.5 sm:h-7.5 rounded-full ${card.arrowBg} flex items-center justify-center shadow-2xs group-hover:scale-110 transition-all duration-300`}
                          >
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform duration-300 stroke-[2.5]" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

      {/* =========================================================================
          HOW IT WORKS SECTION — "A Simple and Supportive Journey"
          ========================================================================= */}
      <section
        id="how-it-works"
        className="scroll-mt-24 sm:scroll-mt-28 py-14 sm:py-18 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto bg-gradient-to-b from-[#F8F5FE] via-[#FCFAFF] to-[#F5F1FA] rounded-[36px] mt-8 mb-4 sm:mb-6 border border-[#EBDFF8] relative overflow-hidden shadow-xs"
      >
        {/* Soft Organic Pastel Ambient Glows in Background (No Leaves) */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-12 -right-12 w-80 h-80 rounded-bl-[140px] bg-gradient-to-bl from-[#ECE4FB]/60 via-[#F5EFFE]/30 to-transparent pointer-events-none -z-10"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-12 -left-12 w-72 h-72 rounded-tr-[120px] bg-gradient-to-tr from-[#E6F9F5]/40 to-transparent pointer-events-none -z-10"
        />

        {/* Section Heading with High Contrast Bold Typography */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 relative z-10"
        >
          <span className="text-xs font-black uppercase tracking-widest text-[#5B50E8] bg-[#EDE9FE] px-4 py-1.5 rounded-full border border-[#DDD6FE] shadow-2xs">
            HOW IT WORKS
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0A0F29] mt-3.5 tracking-tight leading-tight">
            A Simple and <span className="bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#0D9488] bg-clip-text text-transparent">Supportive</span> Journey
          </h2>
          <p className="text-sm sm:text-base text-[#334155] font-semibold mt-3 max-w-xl mx-auto leading-relaxed">
            From self-assessment to personalized guidance — designed to help you understand yourself better.
          </p>
        </motion.div>

        {/* Connected Journey Line with 4 Colored Dots Aligned Above Cards (Desktop/Tablet) */}
        <div className="hidden md:block w-full max-w-6xl mx-auto mb-4 relative z-0 pointer-events-none select-none">
          <svg viewBox="0 0 1000 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-10">
            {/* Smooth undulating dotted path */}
            <motion.path
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 0.65 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
              d="M 20 25 C 70 20 90 28 125 28 C 170 28 220 44 280 44 C 330 44 350 38 375 38 C 420 38 480 24 530 24 C 580 24 600 30 625 30 C 670 30 730 42 790 42 C 840 42 860 36 875 36 C 920 36 950 26 990 22"
              stroke="#D8B4FE"
              strokeWidth="1.8"
              strokeDasharray="5 7"
              strokeLinecap="round"
            />
            {/* 4 Connected Colored Dots matching reference */}
            <motion.circle
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.15 }}
              cx="125" cy="28" r="4.5" fill="#A855F7" className="drop-shadow-xs"
            />
            <motion.circle
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.35 }}
              cx="375" cy="38" r="4.5" fill="#14B8A6" className="drop-shadow-xs"
            />
            <motion.circle
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.55 }}
              cx="625" cy="30" r="4.5" fill="#0284C7" className="drop-shadow-xs"
            />
            <motion.circle
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: 0.75 }}
              cx="875" cy="36" r="4.5" fill="#F59E0B" className="drop-shadow-xs"
            />
          </svg>
        </div>

        {/* 4 Connected Step Cards in a Horizontal Flow (All Clickable) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
          {howItWorksSteps.map((step, idx) => {
            const StepIcon = step.icon;
            return (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.09, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="h-full"
              >
                <Link
                  to={step.to}
                  className="group block h-full cursor-pointer"
                >
                  <div
                    className={`h-full ${step.cardBg} rounded-[26px] p-6 sm:p-7 border ${step.borderColor} ${step.shadowColor} transition-colors duration-300 ease-out flex flex-col justify-between relative overflow-hidden min-h-[270px] sm:min-h-[290px]`}
                  >
                    {/* Decorative Soft Gradient Wave in bottom-right corner */}
                    <div
                      className={`absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-gradient-to-tl ${step.waveColor} pointer-events-none`}
                    />

                    <div className="relative z-10">
                      {/* Top Row: Professional Icon Container with Step Badge */}
                      <div className="flex items-center justify-between mb-5">
                        <div
                          className={`w-13 h-13 sm:w-14 sm:h-14 rounded-2xl border ${step.iconBoxBg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-300`}
                        >
                          <StepIcon className="w-6 h-6 sm:w-7 sm:h-7" strokeWidth={2.2} />
                        </div>
                        <span
                          className={`text-[11px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full border ${step.stepPill} shadow-2xs`}
                        >
                          Step 0{step.step}
                        </span>
                      </div>

                      {/* Bold High-Contrast Card Title */}
                      <h3 className="text-lg sm:text-[19px] font-black text-[#0A0F29] group-hover:text-[#6D44ED] transition-colors mb-2 leading-snug tracking-tight">
                        {step.title}
                      </h3>

                      {/* Bold High-Contrast Card Description */}
                      <p className="text-sm text-[#334155] font-semibold leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    {/* Bottom Action Link */}
                    <div className="pt-5 mt-auto relative z-10 flex items-center text-sm font-black text-[#7C5CFA] group-hover:text-[#5B3EE8] transition-colors">
                      <span>Explore step</span>
                      <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1.5 stroke-[2.5]" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          NEW SECTION 1: WATCH OUR STORY
          ========================================================================= */}
      <WatchStorySection />

      {/* =========================================================================
          NEW SECTION 2: WHAT MAKES CALMSENSE AI UNIQUE?
          ========================================================================= */}
      <UniqueFeaturesSection />

      {/* =========================================================================
          BENEFITS & CAPABILITIES SECTION (#features)
          ========================================================================= */}
      <section id="features" className="scroll-mt-24 pt-5 sm:pt-7 pb-12 sm:pb-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#F1F1F8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Core Value Proposition */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4 lg:-mt-2"
          >
            <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E6FFFA] text-[#0D9488] text-[11px] font-bold uppercase tracking-wider border border-[#B2F5EA] shadow-2xs">
              <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>HOLISTIC AWARENESS</span>
            </div>
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Designed for Peace of Mind, Backed by Thoughtful AI
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              CalmSense AI bridges gentle self-reflection with physiological awareness. Our multi-signal models observe non-verbal cadences and word choices to reveal stress before it becomes overwhelming.
            </p>

            <div className="space-y-2.5 pt-0.5">
              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.1 }}
              >
                <Link to="/assessment/voice" className="flex items-start gap-3 p-2 rounded-2xl hover:bg-white/80 transition-colors group cursor-pointer block">
                  <div className="w-8 h-8 rounded-xl bg-[#F5EDFF] text-[#9333EA] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <Mic className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#7C5CFA] transition-colors">
                      Voice Cadence & Prosody
                    </h4>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Client-side analysis of speech rhythm, vocal pitch, and pause duration during natural vocal reflections.
                    </p>
                  </div>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.18 }}
              >
                <Link to="/assessment/text" className="flex items-start gap-3 p-2 rounded-2xl hover:bg-white/80 transition-colors group cursor-pointer block">
                  <div className="w-8 h-8 rounded-xl bg-[#E8FAF4] text-[#10B981] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <PenTool className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#10B981] transition-colors">
                      Mindful Text Analysis
                    </h4>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Unpacks cognitive overwhelm in your journal to promote healthy reframing and self-compassion.
                    </p>
                  </div>
                </Link>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: 0.26 }}
              >
                <Link to="/assessment" className="flex items-start gap-3 p-2 rounded-2xl hover:bg-white/80 transition-colors group cursor-pointer block">
                  <div className="w-8 h-8 rounded-xl bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] group-hover:text-[#3B82F6] transition-colors">
                      Optional Facial Ease Cues
                    </h4>
                    <p className="text-xs text-[#64748B] mt-0.5">
                      Notice furrowed brow and jaw tension with zero raw video stored or transmitted anywhere off-device.
                    </p>
                  </div>
                </Link>
              </motion.div>
            </div>

            <div className="pt-1.5">
              <Link to="/assessment">
                <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
                  <Button variant="primary" size="sm" pill className="text-xs sm:text-sm px-6 bg-gradient-to-r from-[#6E56F8] to-[#8E52F6] cursor-pointer">
                    Try Sample Check-In
                  </Button>
                </motion.div>
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Live Interactive Metric Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div
              ref={calmIndexRef}
              className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#F0EBFF]/40 rounded-[32px] p-6 sm:p-8 border border-[#ECECF3] shadow-sm relative"
            >
              <div className="flex items-center justify-between pb-5 border-b border-[#ECECF3]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C5CFA] to-[#27B8B0] flex items-center justify-center text-white">
                    <Activity className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#0F172A]">Exploratory Calm Index</h4>
                    <p className="text-[11px] text-[#64748B]">Personal Emotional Wellness Signal</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#0D9488] bg-[#E6FFFA] px-3 py-1 rounded-full border border-[#B2F5EA]">
                  Optimal Balance
                </span>
              </div>

              {/* Sample Metrics (Interactive Exploratory Calm Index Cards) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-5">
                {calmIndexMetrics.map((metric, idx) => (
                  <motion.button
                    key={metric.id}
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.4, delay: 0.15 + idx * 0.08 }}
                    whileHover={{ y: -2, scale: 1.01 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedCalmMetric(metric)}
                    className={`w-full text-left bg-white p-4 rounded-2xl border border-[#ECECF3] shadow-xs hover:shadow-md transition-colors duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C5CFA]/40 focus:border-[#7C5CFA] group relative ${metric.borderHover}`}
                    aria-label={`View explanation for ${metric.title} (${metric.percentage}%)`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-semibold text-[#64748B]">
                        {metric.title}
                      </span>
                      <ChevronRight
                        className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#7C5CFA] group-hover:translate-x-0.5 transition-all duration-200 shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                    <div className={`text-2xl font-extrabold ${metric.percentColor} mt-1 tabular-nums`}>
                      <AnimatedMetricCounter
                        target={metric.percentage}
                        isVisible={isCalmIndexVisible}
                        durationMs={1650 + idx * 100}
                        shouldReduceMotion={shouldReduceMotion}
                      />
                    </div>
                    <div className="flex items-center justify-between mt-0.5">
                      <span className={`text-[10px] ${metric.statusColor} font-medium`}>
                        {metric.status}
                      </span>
                      <span className="text-[9px] text-slate-400 font-medium uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity">
                        Details &rarr;
                      </span>
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* AI Companion Insight & Action Button */}
              <div className="bg-white rounded-2xl p-4 sm:p-5 border border-[#ECECF3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MessageSquareHeart className="w-5 h-5 text-[#7C5CFA] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    <strong className="text-[#0F172A] font-semibold">CalmSense Reflection:</strong> "Your vocal cadence today reflects relaxed pauses and grounded breath support."
                  </p>
                </div>
                <Link to="/assessment" className="shrink-0">
                  <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
                    <Button variant="outline" size="sm" pill className="text-xs border-[#7C5CFA] text-[#7C5CFA] hover:bg-[#F3EEFF] whitespace-nowrap cursor-pointer">
                      Live Demo →
                    </Button>
                  </motion.div>
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* =========================================================================
          WELLNESS EXERCISES PREVIEW SECTION (#resources)
          ========================================================================= */}
      <section
        id="resources"
        className="scroll-mt-24 py-14 sm:py-18 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-b from-[#FAF8FD] via-white to-[#F8F4FD]/80 rounded-[36px] my-6 border border-[#EFE9F8] relative overflow-hidden shadow-xs"
      >
        {/* Soft Organic Pastel Ambient Glows */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-12 -right-12 w-80 h-80 rounded-bl-[140px] bg-gradient-to-bl from-[#ECE4FB]/40 via-[#F5EFFE]/20 to-transparent pointer-events-none -z-0"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-10 -left-10 w-72 h-72 rounded-tr-[120px] bg-gradient-to-tr from-[#E6F9F5]/30 to-transparent pointer-events-none -z-0"
        />

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-14 relative z-10"
        >
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#E6FFFA] text-[#0D9488] text-[11px] font-bold uppercase tracking-wider border border-[#B2F5EA] shadow-2xs mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>INSTANT RELIEF</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Evidence-Inspired{' '}
            <span className="text-[#7C3AED] bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#9333EA] bg-clip-text text-transparent">
              Grounding Exercises
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-[#64748B] mt-2.5 max-w-xl mx-auto leading-relaxed">
            Quick, scientifically grounded routines designed to regulate your autonomic nervous system whenever you feel tension rising.
          </p>

          {/* Subtle Lotus Divider */}
          <div className="flex items-center justify-center gap-3 mt-4 opacity-85" aria-hidden="true">
            <div className="w-12 sm:w-16 h-[1px] bg-gradient-to-r from-transparent to-[#D8B4FE]" />
            <svg
              className="w-5 h-5 text-[#8B5CF6]"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <path
                d="M12 3C12 3 9.5 8 9.5 12C9.5 14.5 10.7 16.5 12 17.5C13.3 16.5 14.5 14.5 14.5 12C14.5 8 12 3 12 3Z"
                fill="#F3E8FF"
                stroke="#8B5CF6"
              />
              <path
                d="M12 17.5C9.8 16.5 6.5 14.2 6.5 11.5C6.5 8.8 8.8 7.5 8.8 7.5C8.8 7.5 7.8 10.5 8.8 12.8C9.6 14.8 11.2 16.6 12 17.5Z"
                fill="#FAF5FF"
                stroke="#A855F7"
              />
              <path
                d="M12 17.5C14.2 16.5 17.5 14.2 17.5 11.5C17.5 8.8 15.2 7.5 15.2 7.5C15.2 7.5 16.2 10.5 15.2 12.8C14.4 14.8 12.8 16.6 12 17.5Z"
                fill="#FAF5FF"
                stroke="#A855F7"
              />
              <path
                d="M4.5 14C6 15.5 8.8 17 12 17.5C15.2 17 18 15.5 19.5 14"
                stroke="#D8B4FE"
                strokeLinecap="round"
              />
            </svg>
            <div className="w-12 sm:w-16 h-[1px] bg-gradient-to-l from-transparent to-[#D8B4FE]" />
          </div>
        </motion.div>

        {/* 4 Fully Clickable Cards Grid (Desktop 4-in-a-row, Tablet 2-in-a-row, Mobile 1-in-a-row) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
          {exercisePreviews.map((exercise, idx) => {
            const ExIcon = exercise.icon;
            const accent = exercise.accent;
            return (
              <motion.div
                key={exercise.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -6, transition: { duration: 0.2 } }}
                whileTap={{ scale: 0.985 }}
                className="h-full"
              >
                <Link
                  to={exercise.to}
                  aria-label={`Open ${exercise.title} - ${exercise.category} (${exercise.duration})`}
                  onKeyDown={(e) => {
                    if (e.key === ' ') {
                      e.preventDefault();
                      e.currentTarget.click();
                    }
                  }}
                  className={`group relative ${accent.cardSurface} rounded-[26px] p-6 border ${accent.cardBorder} ${accent.cardGlow} shadow-xs hover:shadow-md transition-colors duration-300 flex flex-col justify-between overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C5CFA]/40 focus:border-[#7C5CFA] block h-full select-none`}
                >
                  {/* Subtle matching pastel wave decoration at bottom of card */}
                  <div
                    className="absolute -bottom-2 -right-2 w-28 h-20 pointer-events-none select-none opacity-40 group-hover:opacity-75 transition-opacity"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 100 60" fill="none" className="w-full h-full">
                      <path
                        d="M0 45 C30 35 50 55 100 35 L100 60 L0 60 Z"
                        fill={accent.waveColor}
                      />
                      <path
                        d="M20 50 C50 40 70 58 100 48 L100 60 L20 60 Z"
                        fill={accent.waveColor}
                        opacity="0.6"
                      />
                    </svg>
                  </div>

                  <div className="relative z-10">
                    {/* Top Row: Icon Container + Small Duration Badge */}
                    <div className="flex items-center justify-between mb-4">
                      <div
                        className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${accent.iconBg} border flex items-center justify-center shadow-2xs group-hover:scale-105 transition-transform duration-300`}
                      >
                        <ExIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2.2} />
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B] bg-white/90 backdrop-blur-xs px-2.5 py-1 rounded-full border border-slate-200/80 shadow-2xs">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{exercise.duration}</span>
                      </div>
                    </div>

                    {/* Category Badge */}
                    <span
                      className={`inline-block text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${accent.badgeBg} shadow-2xs mb-2`}
                    >
                      {exercise.category}
                    </span>

                    {/* Card Title */}
                    <h3 className="text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-[#171A35] transition-colors leading-snug mb-1.5">
                      {exercise.title}
                    </h3>

                    {/* Card Description */}
                    <p className="text-xs text-[#64748B] leading-relaxed font-normal">
                      {exercise.description}
                    </p>
                  </div>

                  {/* Bottom Action Button (Interactive Visual Area within Clickable Card) */}
                  <div className="pt-5 mt-4 border-t border-slate-100 relative z-10">
                    <div
                      className={`w-full text-xs font-bold py-2.5 px-4 rounded-full transition-all duration-200 flex items-center justify-center gap-1.5 shadow-2xs group-hover:shadow-xs group-hover:-translate-y-0.5 ${accent.btnBg}`}
                    >
                      <span>{exercise.btnText}</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            );
          })}
        </div>

        {/* Explore All Wellness Tools Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45, delay: 0.1 }}
          className="mt-10 sm:mt-12 text-center relative z-10"
        >
          <motion.div whileHover={{ y: -2, scale: 1.02 }} whileTap={{ scale: 0.98 }} className="inline-block">
            <Link
              to="/exercises"
              className="text-xs sm:text-sm font-bold px-7 py-2.5 bg-white/95 hover:bg-white text-[#7C3AED] border-2 border-[#DDD6FE] hover:border-[#C4B5FD] shadow-xs hover:shadow-md transition-colors cursor-pointer rounded-full inline-flex items-center gap-1.5 group"
            >
              <span>Explore All Wellness Tools</span>
              <ArrowRight className="w-4 h-4 ml-1 inline transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </motion.div>

        {/* Delicate Wave Accent near the bottom background */}
        <div
          className="absolute bottom-0 left-0 right-0 h-16 pointer-events-none select-none opacity-30 overflow-hidden"
          aria-hidden="true"
        >
          <svg viewBox="0 0 1200 60" preserveAspectRatio="none" className="w-full h-full fill-[#E9DDF8]">
            <path d="M0,20 C200,45 400,0 600,25 C800,50 1000,10 1200,30 L1200,60 L0,60 Z" />
          </svg>
        </div>
      </section>

      {/* =========================================================================
          NEW SECTION 3: REAL STORIES, REAL IMPACT (TESTIMONIALS)
          ========================================================================= */}
      <TestimonialsSection />

      {/* =========================================================================
          NEW SECTION 4: CHAT WITH YOUR AI COMPANION
          ========================================================================= */}
      <AICompanionSection />

      {/* =========================================================================
          PRIVACY & ETHICS SECTION (#about)
          ========================================================================= */}
      <EthicsPrivacySection />

      {/* =========================================================================
          NEW SECTION 6: FREQUENTLY ASKED QUESTIONS (ACCORDION)
          ========================================================================= */}
      <FAQSection />
      {/* =========================================================================
          EXPLORATORY CALM INDEX DETAILS MODAL
          ========================================================================= */}
      {selectedCalmMetric && (
        <MetricDetailsModal
          metric={selectedCalmMetric}
          onClose={() => setSelectedCalmMetric(null)}
        />
      )}
      </div>
    </MotionConfig>
  );
}
