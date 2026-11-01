import React from 'react';
import { Link } from 'react-router-dom';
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
  ChevronRight,
  Sun,
  PhoneCall
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import heroWomanImg from '../../assets/hero-woman.jpg';
import { useAuthDemo } from '../../hooks/useAuthDemo';

// New Additive Landing Page Modular Sections
import WatchStorySection from '../../components/landing/WatchStorySection';
import UniqueFeaturesSection from '../../components/landing/UniqueFeaturesSection';
import TestimonialsSection from '../../components/landing/TestimonialsSection';
import FeedbackSection from '../../components/landing/FeedbackSection';
import AICompanionSection from '../../components/landing/AICompanionSection';
import FAQSection from '../../components/landing/FAQSection';

// Botanical Leaf Branch SVG component for section corners
function BotanicalSprig({ className = '' }) {
  return (
    <svg
      viewBox="0 0 140 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M25 210 C35 155 60 100 100 18"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.75"
      />
      <path
        d="M36 175 C18 165 12 146 26 140 C42 134 48 158 36 175 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M36 175 C29 161 22 152 20 146" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <path
        d="M48 145 C66 133 72 116 56 110 C40 106 36 126 48 145 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M48 145 C54 133 59 124 58 117" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <path
        d="M60 115 C42 101 38 84 52 80 C66 76 70 96 60 115 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M60 115 C51 103 46 94 46 88" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <path
        d="M74 85 C92 73 95 56 81 51 C67 48 65 67 74 85 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M74 85 C81 73 86 64 84 58" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <path
        d="M84 56 C70 42 70 28 82 26 C94 25 94 42 84 56 Z"
        fill="currentColor"
        fillOpacity="0.2"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path d="M84 56 C79 44 76 35 77 30" stroke="currentColor" strokeWidth="1" strokeLinecap="round" opacity="0.6" />
      <path
        d="M100 18 C108 8 106 -1 96 2 C86 5 91 16 100 18 Z"
        fill="currentColor"
        fillOpacity="0.25"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function LandingPage() {
  const { isDemoAuthenticated } = useAuthDemo();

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
      className: 'top-12 -right-2 sm:-right-8 lg:-right-12'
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
      className: 'bottom-10 -right-2 sm:-right-6 lg:-right-10'
    }
  ];

  // 4 Feature Row Cards immediately below hero with soft pastel gradients
  const featureRowCards = [
    {
      title: 'Early Signal Analysis',
      description: 'Get insights from text, voice and behavioral patterns.',
      icon: Brain,
      cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#FAF6FE] to-[#F2EAFD]',
      borderColor: 'border-[#EADBFC] hover:border-[#C084FC]',
      shadowColor: 'shadow-[0_4px_20px_rgba(124,92,250,0.06)] hover:shadow-[0_12px_28px_rgba(124,92,250,0.14)]',
      iconBg: 'bg-gradient-to-br from-[#F5EEFF] to-[#E9DAFF] text-[#9333EA] border border-[#E9DEFF]',
      arrowBg: 'bg-[#EFE5FD] text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white',
      accentGlow: 'from-purple-200/30 to-transparent',
      to: '/assessment'
    },
    {
      title: 'Personalized Support',
      description: 'Receive tailored suggestions and coping tools.',
      icon: Heart,
      cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#F2FBF8] to-[#E5F7F1]',
      borderColor: 'border-[#CCEFE3] hover:border-[#2DD4BF]',
      shadowColor: 'shadow-[0_4px_20px_rgba(13,148,136,0.06)] hover:shadow-[0_12px_28px_rgba(13,148,136,0.14)]',
      iconBg: 'bg-gradient-to-br from-[#E6FAF2] to-[#CCF3E5] text-[#0D9488] border border-[#B8EED8]',
      arrowBg: 'bg-[#DDF4EC] text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white',
      accentGlow: 'from-teal-200/30 to-transparent',
      to: '/exercises'
    },
    {
      title: 'Track Progress',
      description: 'Monitor your well-being over time.',
      icon: BarChart3,
      cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#F3F8FE] to-[#E7F0FD]',
      borderColor: 'border-[#D4E4FC] hover:border-[#60A5FA]',
      shadowColor: 'shadow-[0_4px_20px_rgba(37,99,235,0.06)] hover:shadow-[0_12px_28px_rgba(37,99,235,0.14)]',
      iconBg: 'bg-gradient-to-br from-[#EBF3FF] to-[#D6E6FE] text-[#2563EB] border border-[#C6DCFD]',
      arrowBg: 'bg-[#DEECFD] text-[#2563EB] group-hover:bg-[#2563EB] group-hover:text-white',
      accentGlow: 'from-blue-200/30 to-transparent',
      to: '/analytics'
    },
    {
      title: 'Evidence-Inspired Tools',
      description: 'Practice mindfulness, breathing and grounding exercises.',
      icon: Leaf,
      cardBg: 'bg-gradient-to-br from-[#FFFFFF] via-[#FFFBF2] to-[#FEF3DC]',
      borderColor: 'border-[#FDE5B5] hover:border-[#F59E0B]',
      shadowColor: 'shadow-[0_4px_20px_rgba(217,119,6,0.06)] hover:shadow-[0_12px_28px_rgba(217,119,6,0.14)]',
      iconBg: 'bg-gradient-to-br from-[#FEF4E2] to-[#FDE8C2] text-[#D97706] border border-[#FCDDA3]',
      arrowBg: 'bg-[#FDEED0] text-[#D97706] group-hover:bg-[#D97706] group-hover:text-white',
      accentGlow: 'from-amber-200/30 to-transparent',
      to: '/exercises'
    }
  ];

  // 4 Connected Steps for "How It Works" matching design reference
  const howItWorksSteps = [
    {
      step: 1,
      badgeBg: 'bg-[#F3E8FF] text-[#9333EA]',
      iconBoxBg: 'bg-[#FAF5FF] border-[#E9DEFF] text-[#9333EA]',
      cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#FAF7FE] to-[#F5EDFD]',
      borderColor: 'border border-[#EADBFC] hover:border-[#C084FC]',
      shadowColor: 'shadow-[0_4px_20px_rgba(147,51,234,0.05)] hover:shadow-[0_12px_28px_rgba(147,51,234,0.12)]',
      waveColor: 'from-[#C084FC]/25 to-transparent',
      icon: ClipboardList,
      title: 'Take an Assessment',
      description: 'Share your thoughts through text or voice (optional).',
      to: '/assessment'
    },
    {
      step: 2,
      badgeBg: 'bg-[#CCFBF1] text-[#0D9488]',
      iconBoxBg: 'bg-[#F0FDFA] border-[#99F6E4] text-[#0D9488]',
      cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#F1FBF8] to-[#E6F8F2]',
      borderColor: 'border-2 border-[#2DD4BF] hover:border-[#14B8A6]',
      shadowColor: 'shadow-[0_6px_24px_rgba(45,212,191,0.14)] hover:shadow-[0_14px_30px_rgba(45,212,191,0.22)]',
      waveColor: 'from-[#2DD4BF]/30 to-transparent',
      icon: Cpu,
      title: 'Get Insights',
      description: 'Our AI analyzes patterns to identify early signals.',
      to: '/assessment'
    },
    {
      step: 3,
      badgeBg: 'bg-[#E0F2FE] text-[#0284C7]',
      iconBoxBg: 'bg-[#F0F9FF] border-[#BAE6FD] text-[#0284C7]',
      cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#F2F8FE] to-[#E7F2FD]',
      borderColor: 'border border-[#D4E4FC] hover:border-[#60A5FA]',
      shadowColor: 'shadow-[0_4px_20px_rgba(2,132,199,0.05)] hover:shadow-[0_12px_28px_rgba(2,132,199,0.12)]',
      waveColor: 'from-[#38BDF8]/25 to-transparent',
      icon: Heart,
      title: 'Receive Guidance',
      description: 'Get personalized suggestions, exercises and resources.',
      to: '/exercises'
    },
    {
      step: 4,
      badgeBg: 'bg-[#FEF3C7] text-[#D97706]',
      iconBoxBg: 'bg-[#FFFBEB] border-[#FDE68A] text-[#D97706]',
      cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF5] to-[#FEF4E2]',
      borderColor: 'border border-[#FDE5B5] hover:border-[#F59E0B]',
      shadowColor: 'shadow-[0_4px_20px_rgba(217,119,6,0.05)] hover:shadow-[0_12px_28px_rgba(217,119,6,0.12)]',
      waveColor: 'from-[#FBBF24]/30 to-transparent',
      icon: TrendingUp,
      title: 'Track Your Progress',
      description: 'Monitor your well-being over time and celebrate growth.',
      to: '/analytics'
    }
  ];

  // Grounding Exercises preview
  const exercisePreviews = [
    {
      title: 'Box Breathing (4-4-4-4)',
      category: 'Nervous System Reset',
      duration: '3 min',
      description: 'Equalized inhale, hold, exhale, and pause. Trusted for rapid focus and physical de-escalation.',
      icon: Wind,
      color: 'teal',
      to: '/exercises/breathing',
      btnText: 'Start Box Breathing'
    },
    {
      title: '4-7-8 Deep Relaxation',
      category: 'Calm & Sleep',
      duration: '5 min',
      description: 'Lengthened exhale technique that activates your parasympathetic rest-and-digest response.',
      icon: Heart,
      color: 'lavender',
      to: '/exercises',
      btnText: 'Start Exercise'
    },
    {
      title: '5-4-3-2-1 Sensory Grounding',
      category: 'Somatic Anchor',
      duration: '4 min',
      description: 'Anchor yourself in the room using 5 senses to interrupt spirals of cognitive tension.',
      icon: Compass,
      color: 'teal',
      to: '/exercises',
      btnText: 'Start Grounding'
    },
    {
      title: 'Empathetic AI Companion',
      category: 'Safe Reflection',
      duration: 'Open',
      description: 'Share thoughts in a private, gentle space with compassionate reframing prompts.',
      icon: MessageSquareHeart,
      color: 'lavender',
      to: '/support',
      btnText: 'Open AI Companion'
    }
  ];

  return (
    <div className="bg-[#FAF8FE] text-[#0F172A] relative overflow-hidden font-sans">
      {/* =========================================================================
          HERO SECTION — Faithful Recreation of the Visual Reference
          ========================================================================= */}
      <section className="relative pt-6 sm:pt-10 pb-12 sm:pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Soft Organic Ambient Pastel Glows for Gentle Background Contrast */}
        <div className="absolute top-0 right-0 w-[58%] h-[95%] rounded-bl-[140px] bg-gradient-to-bl from-[#EFE8FF] via-[#F4F0FE] to-[#E3F8F2]/75 pointer-events-none -z-10" />
        <div className="absolute top-16 left-6 w-96 h-96 bg-[#EDE5FF]/50 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-48 right-1/3 w-80 h-80 bg-[#E1F8F2]/60 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* ----------------- LEFT HERO COLUMN ----------------- */}
          <div className="lg:col-span-6 space-y-5 lg:pr-2 z-10">
            {/* Eyebrow Pill Badge */}
            <a
              href="#how-it-works"
              className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C5CFA] text-xs font-medium tracking-wide hover:bg-[#ECE4FE] transition-colors cursor-pointer"
            >
              <Sun className="w-3.5 h-3.5 text-[#7C5CFA]" />
              <span>A calmer mind. A brighter you.</span>
            </a>

            {/* Three-Line Headline with Gradient Highlight on "Manage" */}
            <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-black text-[#0F172A] tracking-tight leading-[1.08] sm:leading-[1.05]">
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
                  <path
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
            </h1>

            {/* Supporting Copy */}
            <p className="text-sm sm:text-base text-[#475569] max-w-lg leading-relaxed pt-1">
              AI-powered early detection of anxiety-related behavioral signals with personalized support, practical tools and a kind, non-judgmental space for your mental well-being.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <Link to={isDemoAuthenticated ? '/dashboard' : '/signup'}>
                <Button
                  variant="primary"
                  size="md"
                  pill
                  className="text-sm sm:text-base font-semibold px-7 py-3 bg-gradient-to-r from-[#6E56F8] to-[#8E52F6] hover:from-[#6149EE] hover:to-[#7E3FF0] text-white shadow-md shadow-[#7C5CFA]/25 flex items-center gap-2 group cursor-pointer"
                >
                  <span>{isDemoAuthenticated ? 'Go to Dashboard' : 'Get Started'}</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button
                  variant="outline"
                  size="md"
                  pill
                  className="text-sm sm:text-base font-semibold px-7 py-3 bg-white hover:bg-slate-50 text-[#0F172A] border-[#E2E8F0] shadow-xs cursor-pointer"
                >
                  Learn More
                </Button>
              </a>
            </div>

            {/* 4 Trust Indicators in a Clean Horizontal Row */}
            <div className="pt-4 flex flex-wrap lg:flex-nowrap items-center gap-x-5 gap-y-2.5 text-xs text-[#475569]">
              <a href="#about" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap">
                <span className="w-5 h-5 rounded-full bg-[#F3EEFF] text-[#7C5CFA] flex items-center justify-center shrink-0">
                  <Shield className="w-3 h-3" />
                </span>
                <span className="font-medium text-[#334155]">Private & Secure</span>
              </a>
              <a href="#about" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap">
                <span className="w-5 h-5 rounded-full bg-[#FDF2F8] text-[#EC4899] flex items-center justify-center shrink-0">
                  <Heart className="w-3 h-3 fill-[#EC4899]" />
                </span>
                <span className="font-medium text-[#334155]">Supportive Guidance</span>
              </a>
              <a href="#about" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap">
                <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                  <Users className="w-3 h-3" />
                </span>
                <span className="font-medium text-[#334155]">Self-Awareness</span>
              </a>
              <a href="#about" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer whitespace-nowrap">
                <span className="w-5 h-5 rounded-full bg-[#ECFDF5] text-[#10B981] flex items-center justify-center shrink-0">
                  <Leaf className="w-3 h-3" />
                </span>
                <span className="font-medium text-[#334155]">Built for a Healthier You</span>
              </a>
            </div>
          </div>

          {/* ----------------- RIGHT HERO COLUMN (PHOTO + FLOATING CARDS) ----------------- */}
          <div className="lg:col-span-6 relative flex items-center justify-center pt-8 sm:pt-4 lg:pt-0">
            {/* Visual Container */}
            <div className="relative w-full max-w-[440px] sm:max-w-[480px] aspect-[4/3.8] sm:aspect-[4/3.6] flex items-center justify-center">
              
              {/* Handwritten Script Note on top-right of photo: "Small Steps Brighter Days ♡" */}
              <div className="absolute top-3.5 sm:top-5 right-6 sm:right-10 z-20 select-none pointer-events-none transform -rotate-1 text-center whitespace-nowrap">
                <p className="font-serif italic text-base sm:text-lg font-bold bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#EC4899] bg-clip-text text-transparent leading-tight drop-shadow-2xs">
                  Small Steps
                </p>
                <p className="font-serif italic text-base sm:text-lg font-bold bg-gradient-to-r from-[#7C3AED] via-[#9333EA] to-[#DB2777] bg-clip-text text-transparent leading-tight drop-shadow-2xs">
                  Brighter Days
                </p>
                <div className="flex justify-center mt-0.5">
                  <Heart className="w-3.5 h-3.5 text-[#A855F7] stroke-[1.8] fill-none" />
                </div>
              </div>

              {/* Main Lifestyle Photo (Relaxed woman in lavender sweater with natural greenery) */}
              <div className="w-[84%] sm:w-[82%] h-[92%] rounded-[36px] overflow-hidden relative shadow-xl shadow-purple-900/8 border-4 border-white bg-slate-100">
                <img
                  src={heroWomanImg}
                  alt="Relaxed woman in cozy lavender sweater enjoying peaceful mindfulness with indoor plants"
                  className="w-full h-full object-cover object-center filter brightness-[1.02] contrast-[0.98] transition-transform duration-700 hover:scale-105"
                />

                {/* Gentle bottom-up gradient wash for warmth */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/20 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* 5 Floating Rounded White Information Cards (All Clickable Links) */}
              {floatingCards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <Link
                    key={card.id}
                    to={card.to}
                    className={`absolute ${card.className} z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-[#ECECF3] shadow-lg shadow-purple-950/5 flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-[#7C5CFA]/40 select-none min-w-[170px] sm:min-w-[190px] cursor-pointer group`}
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
                );
              })}
            </div>
          </div>
        </div>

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
                <Link key={idx} to={card.to} className="group block cursor-pointer">
                  <div
                    className={`h-full ${card.cardBg} rounded-[24px] p-5 sm:p-5.5 border ${card.borderColor} ${card.shadowColor} transition-all duration-300 ease-out flex items-start gap-4 hover:-translate-y-1 relative overflow-hidden min-h-[116px]`}
                  >
                    {/* Soft corner gradient accent glow inside card */}
                    <div className={`absolute top-0 right-0 w-28 h-28 bg-gradient-to-bl ${card.accentGlow} rounded-bl-full pointer-events-none opacity-60 group-hover:opacity-100 transition-opacity duration-300`} />

                    {/* Icon Container */}
                    <div
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${card.iconBg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-300 relative z-10`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Content Block */}
                    <div className="flex-1 min-w-0 pr-6 relative z-10">
                      <h3 className="text-sm sm:text-[15px] font-bold text-[#0F172A] group-hover:text-[#6D44ED] transition-colors leading-snug mb-1">
                        {card.title}
                      </h3>
                      <p className="text-xs text-[#64748B] leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    {/* Bottom-Right Small Circular Arrow Button */}
                    <div className="absolute bottom-4 right-4 z-10">
                      <span
                        className={`w-6 h-6 sm:w-6.5 sm:h-6.5 rounded-full ${card.arrowBg} flex items-center justify-center shadow-2xs group-hover:scale-110 transition-all duration-300`}
                      >
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform duration-300" />
                      </span>
                    </div>
                  </div>
                </Link>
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
        className="py-14 sm:py-18 px-5 sm:px-8 lg:px-12 max-w-7xl mx-auto bg-gradient-to-b from-[#F8F5FE] via-[#FCFAFF] to-[#F5F1FA] rounded-[36px] my-10 border border-[#EBDFF8] relative overflow-hidden shadow-xs"
      >
        {/* Soft Organic Pastel Ambient Glows in Background */}
        <div className="absolute -top-12 -right-12 w-80 h-80 rounded-bl-[140px] bg-gradient-to-bl from-[#ECE4FB]/60 via-[#F5EFFE]/30 to-transparent pointer-events-none -z-10" />
        <div className="absolute -bottom-12 -left-12 w-72 h-72 rounded-tr-[120px] bg-gradient-to-tr from-[#E6F9F5]/40 to-transparent pointer-events-none -z-10" />

        {/* Subtle Botanical Leaf Illustrations in Top-Left and Bottom-Right Corners */}
        <div className="absolute -top-2 left-1 sm:left-3 w-28 sm:w-36 h-44 sm:h-56 pointer-events-none select-none z-0 text-[#27B8B0] opacity-75 rotate-[12deg]">
          <BotanicalSprig className="w-full h-full" />
        </div>
        <div className="absolute -bottom-2 right-1 sm:right-3 w-28 sm:w-36 h-44 sm:h-56 pointer-events-none select-none z-0 text-[#27B8B0] opacity-75 -rotate-[15deg] scale-x-[-1]">
          <BotanicalSprig className="w-full h-full" />
        </div>

        {/* Section Heading matching reference */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 relative z-10">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6366F1] bg-[#ECEBFE] px-3.5 py-1 rounded-full border border-[#DEDCFC] shadow-2xs">
            HOW IT WORKS
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] mt-3.5 tracking-tight">
            A Simple and <span className="bg-gradient-to-r from-[#8B5CF6] via-[#6366F1] to-[#14B8A6] bg-clip-text text-transparent">Supportive</span> Journey
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-2.5 max-w-xl mx-auto leading-relaxed">
            From self-assessment to personalized guidance — designed to help you understand yourself better.
          </p>
        </div>

        {/* Connected Journey Line with 4 Colored Dots Aligned Above Cards (Desktop/Tablet) */}
        <div className="hidden md:block w-full max-w-6xl mx-auto mb-4 relative z-0 pointer-events-none select-none">
          <svg viewBox="0 0 1000 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-10">
            {/* Smooth undulating dotted path */}
            <path
              d="M 20 25 C 70 20 90 28 125 28 C 170 28 220 44 280 44 C 330 44 350 38 375 38 C 420 38 480 24 530 24 C 580 24 600 30 625 30 C 670 30 730 42 790 42 C 840 42 860 36 875 36 C 920 36 950 26 990 22"
              stroke="#D8B4FE"
              strokeWidth="1.8"
              strokeDasharray="5 7"
              strokeLinecap="round"
              opacity="0.65"
            />
            {/* 4 Connected Colored Dots matching reference */}
            <circle cx="125" cy="28" r="4.5" fill="#A855F7" className="drop-shadow-xs" />
            <circle cx="375" cy="38" r="4.5" fill="#14B8A6" className="drop-shadow-xs" />
            <circle cx="625" cy="30" r="4.5" fill="#0284C7" className="drop-shadow-xs" />
            <circle cx="875" cy="36" r="4.5" fill="#F59E0B" className="drop-shadow-xs" />
          </svg>
        </div>

        {/* 4 Connected Step Cards in a Horizontal Flow (All Clickable) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative z-10">
          {howItWorksSteps.map((step) => {
            const StepIcon = step.icon;
            return (
              <Link
                key={step.step}
                to={step.to}
                className="group block h-full cursor-pointer"
              >
                <div
                  className={`h-full ${step.cardBg} rounded-[26px] p-6 sm:p-7 border ${step.borderColor} ${step.shadowColor} transition-all duration-300 ease-out flex flex-col justify-between hover:-translate-y-1 relative overflow-hidden min-h-[260px] sm:min-h-[280px]`}
                >
                  {/* Decorative Soft Gradient Wave in bottom-right corner */}
                  <div
                    className={`absolute -bottom-8 -right-8 w-28 h-28 rounded-full bg-gradient-to-tl ${step.waveColor} pointer-events-none`}
                  />

                  <div className="relative z-10">
                    {/* Top Row: Number Badge beside Icon Box */}
                    <div className="flex items-center gap-3.5 mb-5">
                      <span
                        className={`w-6 h-6 rounded-full ${step.badgeBg} text-xs font-bold flex items-center justify-center shrink-0 shadow-2xs`}
                      >
                        {step.step}
                      </span>
                      <div
                        className={`w-12 h-12 rounded-2xl border ${step.iconBoxBg} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-300`}
                      >
                        <StepIcon className="w-5 h-5" />
                      </div>
                    </div>

                    {/* Card Title */}
                    <h3 className="text-base sm:text-[17px] font-bold text-[#0F172A] group-hover:text-[#6D44ED] transition-colors mb-2 leading-snug">
                      {step.title}
                    </h3>

                    {/* Card Description */}
                    <p className="text-xs sm:text-[13px] text-[#64748B] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Bottom Action Link */}
                  <div className="pt-4 mt-auto relative z-10 flex items-center text-xs sm:text-[13px] font-semibold text-[#7C5CFA] group-hover:text-[#6D44ED] transition-colors">
                    <span>Explore step</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 transition-transform group-hover:translate-x-1" />
                  </div>
                </div>
              </Link>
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
      <section id="features" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#F1F1F8]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Core Value Proposition */}
          <div className="lg:col-span-5 space-y-5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] bg-[#E6FFFA] px-3.5 py-1 rounded-full border border-[#B2F5EA]">
              HOLISTIC AWARENESS
            </span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Designed for Peace of Mind, Backed by Thoughtful AI
            </h2>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              CalmSense AI bridges gentle self-reflection with physiological awareness. Our multi-signal models observe non-verbal cadences and word choices to reveal stress before it becomes overwhelming.
            </p>

            <div className="space-y-4 pt-1">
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
            </div>

            <div className="pt-2">
              <Link to="/assessment">
                <Button variant="primary" size="sm" pill className="text-xs sm:text-sm px-6 bg-gradient-to-r from-[#6E56F8] to-[#8E52F6] cursor-pointer">
                  Try Sample Check-In
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Live Interactive Metric Card */}
          <div className="lg:col-span-7">
            <div className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#F0EBFF]/40 rounded-[32px] p-6 sm:p-8 border border-[#ECECF3] shadow-sm relative">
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

              {/* Sample Metrics */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 my-5">
                <div className="bg-white p-4 rounded-2xl border border-[#ECECF3] shadow-xs">
                  <div className="text-[11px] font-semibold text-[#64748B]">Prosodic Calm</div>
                  <div className="text-2xl font-extrabold text-[#7C5CFA] mt-1">84%</div>
                  <div className="text-[10px] text-emerald-600 font-medium mt-0.5">Steady Cadence</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#ECECF3] shadow-xs">
                  <div className="text-[11px] font-semibold text-[#64748B]">Cognitive Ease</div>
                  <div className="text-2xl font-extrabold text-[#14B8A6] mt-1">79%</div>
                  <div className="text-[10px] text-emerald-600 font-medium mt-0.5">Low Rumination</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#ECECF3] shadow-xs">
                  <div className="text-[11px] font-semibold text-[#64748B]">Somatic Balance</div>
                  <div className="text-2xl font-extrabold text-[#0F172A] mt-1">88%</div>
                  <div className="text-[10px] text-slate-500 font-medium mt-0.5">Rest-and-Digest</div>
                </div>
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
                  <Button variant="outline" size="sm" pill className="text-xs border-[#7C5CFA] text-[#7C5CFA] hover:bg-[#F3EEFF] whitespace-nowrap cursor-pointer">
                    Live Demo →
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WELLNESS EXERCISES PREVIEW SECTION (#resources)
          ========================================================================= */}
      <section id="resources" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#F4F0FA]/80 rounded-[36px] my-6 border border-[#EAE4F5] relative">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] bg-[#E6FFFA] px-3.5 py-1 rounded-full border border-[#B2F5EA]">
            INSTANT RELIEF
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] mt-3.5 tracking-tight">
            Evidence-Inspired Grounding Exercises
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-2.5">
            Quick, scientifically grounded routines designed to regulate your autonomic nervous system whenever you feel tension rising.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {exercisePreviews.map((exercise, idx) => {
            const ExIcon = exercise.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-[24px] p-6 border border-[#ECECF3] shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className={`w-10 h-10 rounded-2xl ${exercise.color === 'teal' ? 'bg-[#E6FFFA] text-[#0D9488]' : 'bg-[#F5EDFF] text-[#9333EA]'} flex items-center justify-center`}>
                      <ExIcon className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#64748B] bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                      <Clock className="w-3 h-3 text-slate-400" />
                      <span>{exercise.duration}</span>
                    </div>
                  </div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C5CFA]">
                    {exercise.category}
                  </span>
                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mt-1 mb-1.5">
                    {exercise.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {exercise.description}
                  </p>
                </div>

                <div className="pt-4 mt-3 border-t border-[#ECECF3]">
                  <Link to={exercise.to}>
                    <Button variant="outline" size="sm" pill className="w-full text-xs font-semibold py-2 border-[#E2E8F0] hover:border-[#7C5CFA] hover:text-[#7C5CFA] cursor-pointer">
                      {exercise.btnText}
                    </Button>
                  </Link>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-10 text-center">
          <Link to="/exercises">
            <Button variant="secondary" size="md" pill className="text-xs sm:text-sm px-7 cursor-pointer">
              Explore All Wellness Tools →
            </Button>
          </Link>
        </div>
      </section>

      {/* =========================================================================
          NEW SECTION 3: REAL STORIES, REAL IMPACT (TESTIMONIALS)
          ========================================================================= */}
      <TestimonialsSection />

      {/* =========================================================================
          NEW SECTION 4: SOMEONE SAYS... FEEDBACK CAROUSEL
          ========================================================================= */}
      <FeedbackSection />

      {/* =========================================================================
          NEW SECTION 5: CHAT WITH YOUR AI COMPANION
          ========================================================================= */}
      <AICompanionSection />

      {/* =========================================================================
          PRIVACY & ETHICS SECTION (#about)
          ========================================================================= */}
      <section id="about" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#F1F1F8]">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C5CFA] bg-[#F3EEFF] px-3.5 py-1 rounded-full border border-[#E9DEFF]">
            RESPONSIBLE AI
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] mt-3.5 tracking-tight">
            Our Unwavering Commitment to Ethics & Privacy
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-2.5">
            We believe emotional wellness technology must be strictly safe, transparent, and respectful of your autonomy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <div className="bg-white rounded-[24px] p-6 border border-[#ECECF3] shadow-xs hover:border-[#7C5CFA]/30 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#F5EDFF] text-[#9333EA] flex items-center justify-center mb-3.5">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5">
              Non-Diagnostic Assurance
            </h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              CalmSense AI is an exploratory wellness companion. It never issues psychiatric clinical labels or replaces medical diagnosis.
            </p>
          </div>

          <div className="bg-white rounded-[24px] p-6 border border-[#ECECF3] shadow-xs hover:border-[#10B981]/30 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#E8FAF4] text-[#10B981] flex items-center justify-center mb-3.5">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5">
              Local-First Sensor Privacy
            </h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Audio prosody and facial cues are analyzed strictly on your local browser. Zero raw audio or video is ever saved or uploaded.
            </p>
          </div>

          <div className="bg-white rounded-[24px] p-6 border border-[#ECECF3] shadow-xs hover:border-[#3B82F6]/30 transition-colors">
            <div className="w-10 h-10 rounded-2xl bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center mb-3.5">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5">
              Zero Ads & Zero Data Selling
            </h3>
            <p className="text-xs text-[#64748B] leading-relaxed">
              Your journal entries and calm index belong exclusively to you. Your wellness journey is never monetized or shared.
            </p>
          </div>

          <div className="bg-white rounded-[24px] p-6 border border-[#ECECF3] shadow-xs hover:border-rose-200 transition-colors flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-2xl bg-[#FFF7ED] text-[#D97706] flex items-center justify-center mb-3.5">
                <HeartHandshake className="w-5 h-5" />
              </div>
              <h3 className="text-sm sm:text-base font-bold text-[#0F172A] mb-1.5">
                Instant Crisis Escalation
              </h3>
              <p className="text-xs text-[#64748B] leading-relaxed">
                Direct, prominent routing to the 988 Suicide & Crisis Lifeline whenever critical distress or overwhelm is flagged.
              </p>
            </div>
            <div className="pt-3 mt-2 border-t border-slate-100">
              <a
                href="tel:988"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-[#7C5CFA] hover:text-[#6842ED] cursor-pointer"
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>Call or Text 988 Lifeline</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          NEW SECTION 6: FREQUENTLY ASKED QUESTIONS (ACCORDION)
          ========================================================================= */}
      <FAQSection />
    </div>
  );
}
