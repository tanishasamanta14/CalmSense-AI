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

// Delicate Line-Art Botanical Branch SVG matching the reference design
function BotanicalBranch({ className = '', style = {} }) {
  return (
    <svg
      viewBox="0 0 160 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none text-[#27B8B0] ${className}`}
      style={style}
      aria-hidden="true"
    >
      {/* Central arching stem */}
      <path
        d="M20 210 C35 160 70 100 125 25"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        opacity="0.6"
      />
      {/* Leaf 1 (bottom left) */}
      <path
        d="M32 178 C12 170 8 148 24 145 C42 142 46 166 32 178 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.08"
        opacity="0.7"
      />
      <path d="M28 165 C34 160 38 152 40 148" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />

      {/* Leaf 2 (bottom right) */}
      <path
        d="M48 148 C72 135 76 114 58 110 C40 106 36 128 48 148 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.08"
        opacity="0.7"
      />
      <path d="M45 132 C52 126 58 120 60 116" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />

      {/* Leaf 3 (mid left) */}
      <path
        d="M62 115 C42 102 38 82 54 78 C70 74 74 96 62 115 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.08"
        opacity="0.7"
      />
      <path d="M57 100 C62 94 66 88 68 84" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />

      {/* Leaf 4 (mid right) */}
      <path
        d="M78 82 C102 68 104 48 88 44 C72 40 70 62 78 82 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.08"
        opacity="0.7"
      />
      <path d="M76 66 C82 60 88 54 90 50" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.45" />

      {/* Leaf 5 (top bud) */}
      <path
        d="M102 50 C122 34 122 14 108 12 C94 10 90 32 102 50 Z"
        stroke="currentColor"
        strokeWidth="1.6"
        fill="currentColor"
        fillOpacity="0.08"
        opacity="0.75"
      />
      <path d="M101 36 C106 28 110 22 112 18" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
    </svg>
  );
}

// Delicate 4-point sparkle star
function SparkleStar({ className = '', color = '#C084FC' }) {
  return (
    <svg viewBox="0 0 24 24" fill={color} className={`pointer-events-none select-none ${className}`} aria-hidden="true">
      <path d="M12 0 C12 7 17 12 24 12 C17 12 12 17 12 24 C12 17 7 12 0 12 C7 12 12 7 12 0 Z" />
    </svg>
  );
}

// Delicate looping dotted curve with accent dots
function DottedWavyAccent({ className = '' }) {
  return (
    <svg
      viewBox="0 0 900 60"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none w-full max-w-5xl mx-auto ${className}`}
      aria-hidden="true"
    >
      <path
        d="M 20 30 C 180 55, 320 12, 450 32 C 580 52, 720 12, 880 30"
        stroke="#D8B4FE"
        strokeWidth="1.6"
        strokeDasharray="4 6"
        strokeLinecap="round"
        opacity="0.6"
      />
      <circle cx="120" cy="42" r="3" fill="#C084FC" opacity="0.7" />
      <circle cx="450" cy="32" r="3" fill="#2DD4BF" opacity="0.7" />
      <circle cx="760" cy="20" r="3" fill="#A855F7" opacity="0.7" />
    </svg>
  );
}

export default function LandingPage() {
  const { isDemoAuthenticated } = useAuthDemo();

  // 5 Floating Badges around the Hero Visual matching reference positions
  const floatingCards = [
    {
      id: 'anxiety',
      title: 'Lower Anxiety',
      subtitle: 'Build inner calm',
      icon: Brain,
      iconBg: 'bg-[#F5EDFF] text-[#9333EA]',
      arrowColor: 'text-slate-400',
      hasArrow: true,
      to: '/exercises',
      className: 'top-3 -left-4 sm:-left-12 lg:-left-16'
    },
    {
      id: 'confident',
      title: 'Feel More Confident',
      subtitle: 'In everyday situations',
      icon: Leaf,
      iconBg: 'bg-[#E8FAF4] text-[#10B981]',
      hasArrow: false,
      to: '/exercises',
      className: 'top-[36%] -left-6 sm:-left-14 lg:-left-20'
    },
    {
      id: 'social',
      title: 'Build Social Skills',
      subtitle: 'Practice at your pace',
      icon: Users,
      iconBg: 'bg-[#EFF6FF] text-[#3B82F6]',
      hasArrow: false,
      to: '/exercises',
      className: 'bottom-3 -left-4 sm:-left-12 lg:-left-16'
    },
    {
      id: 'progress',
      title: 'Track Progress',
      subtitle: 'See your growth over time',
      icon: BarChart3,
      iconBg: 'bg-[#F5EDFF] text-[#8B5CF6]',
      hasArrow: false,
      to: '/analytics',
      className: 'top-[22%] -right-4 sm:-right-10 lg:-right-14'
    },
    {
      id: 'support',
      title: 'AI Support Always',
      subtitle: 'A safe space to talk',
      icon: Headphones,
      iconBg: 'bg-[#F5EDFF] text-[#8B5CF6]',
      hasArrow: false,
      to: '/support',
      className: 'bottom-4 -right-2 sm:-right-8 lg:-right-12'
    }
  ];

  // 4 Feature Row Cards immediately below hero (horizontal layout)
  const featureRowCards = [
    {
      title: 'Early Signal Analysis',
      description: 'Get insights from text, voice and behavioral patterns.',
      icon: Brain,
      iconBg: 'bg-[#F5EDFF] text-[#9333EA]',
      arrowBg: 'bg-[#F5EDFF] text-[#9333EA]',
      to: '/assessment'
    },
    {
      title: 'Personalized Support',
      description: 'Receive tailored suggestions and coping tools.',
      icon: Heart,
      iconBg: 'bg-[#E8FAF4] text-[#0D9488]',
      arrowBg: 'bg-[#E8FAF4] text-[#0D9488]',
      to: '/exercises'
    },
    {
      title: 'Track Progress',
      description: 'Monitor your well-being over time.',
      icon: BarChart3,
      iconBg: 'bg-[#EDF5FF] text-[#2563EB]',
      arrowBg: 'bg-[#EDF5FF] text-[#2563EB]',
      to: '/analytics'
    },
    {
      title: 'Evidence-Inspired Tools',
      description: 'Practice mindfulness, breathing and grounding exercises.',
      icon: Leaf,
      iconBg: 'bg-[#FFF7ED] text-[#D97706]',
      arrowBg: 'bg-[#FEF3C7] text-[#D97706]',
      to: '/exercises'
    }
  ];

  // 4 Connected Steps for "How It Works" (all clickable)
  const howItWorksSteps = [
    {
      step: 1,
      badgeBg: 'bg-[#F3E8FF] text-[#9333EA]',
      boxBg: 'bg-[#FAF5FF] border-[#F3E8FF] text-[#9333EA]',
      icon: ClipboardList,
      title: 'Take an Assessment',
      description: 'Share your thoughts through text or voice (optional).',
      to: '/assessment'
    },
    {
      step: 2,
      badgeBg: 'bg-[#CCFBF1] text-[#0D9488]',
      boxBg: 'bg-[#F0FDFA] border-[#CCFBF1] text-[#0D9488]',
      icon: Cpu,
      title: 'Get Insights',
      description: 'Our AI analyzes patterns to identify early signals.',
      to: '/assessment'
    },
    {
      step: 3,
      badgeBg: 'bg-[#E0F2FE] text-[#0284C7]',
      boxBg: 'bg-[#F0F9FF] border-[#E0F2FE] text-[#0284C7]',
      icon: Heart,
      title: 'Receive Guidance',
      description: 'Get personalized suggestions, exercises and resources.',
      to: '/exercises'
    },
    {
      step: 4,
      badgeBg: 'bg-[#FEF3C7] text-[#D97706]',
      boxBg: 'bg-[#FFFBEB] border-[#FEF3C7] text-[#D97706]',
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

        {/* Delicate Botanical Branches in Background */}
        <div className="absolute top-28 -left-4 sm:left-0 w-32 h-48 opacity-75 hidden sm:block pointer-events-none -z-10 rotate-12">
          <BotanicalBranch className="w-full h-full text-[#27B8B0]" />
        </div>
        <div className="absolute top-4 right-[44%] w-32 h-48 opacity-70 hidden lg:block pointer-events-none -z-10 rotate-45">
          <BotanicalBranch className="w-full h-full text-[#27B8B0]" />
        </div>

        {/* Delicate Decorative Sparkle Stars */}
        <SparkleStar className="absolute top-10 left-12 w-4 h-4 hidden sm:block opacity-60" color="#C084FC" />
        <SparkleStar className="absolute top-48 left-[45%] w-3.5 h-3.5 hidden lg:block opacity-50" color="#2DD4BF" />
        <SparkleStar className="absolute top-6 right-10 w-4 h-4 hidden sm:block opacity-50" color="#C084FC" />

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

            {/* Three-Line Headline with Gradient Highlight on "Manage" and Curved Underline Flourish */}
            <h1 className="text-5xl sm:text-6xl lg:text-[76px] font-black text-[#0F172A] tracking-tight leading-[1.08] sm:leading-[1.05]">
              Understand
              <br />
              <span className="relative inline-block py-0.5">
                <span className="bg-gradient-to-r from-[#7B5AFF] via-[#38BDF8] to-[#2DD4BF] bg-clip-text text-transparent">
                  Manage
                </span>
                {/* Curved hand-drawn lavender underline flourish */}
                <svg
                  viewBox="0 0 130 22"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="absolute -bottom-1 left-[58%] w-28 sm:w-36 pointer-events-none select-none z-10"
                  aria-hidden="true"
                >
                  <path
                    d="M 4 16 C 24 15 48 12 74 10 C 96 9 114 6 126 4"
                    stroke="#C084FC"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="opacity-95"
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

            {/* 4 Trust Indicators in a Horizontal Row (Clickable to scroll to Ethics section) */}
            <div className="pt-4 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs text-[#475569]">
              <a href="#about" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                <span className="w-5 h-5 rounded-full bg-[#F3EEFF] text-[#7C5CFA] flex items-center justify-center shrink-0">
                  <Shield className="w-3 h-3" />
                </span>
                <span className="font-medium text-[#334155]">Private & Secure</span>
              </a>
              <a href="#about" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                <span className="w-5 h-5 rounded-full bg-[#FDF2F8] text-[#EC4899] flex items-center justify-center shrink-0">
                  <Heart className="w-3 h-3 fill-[#EC4899]" />
                </span>
                <span className="font-medium text-[#334155]">Supportive Guidance</span>
              </a>
              <a href="#about" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
                <span className="w-5 h-5 rounded-full bg-[#EFF6FF] text-[#3B82F6] flex items-center justify-center shrink-0">
                  <Users className="w-3 h-3" />
                </span>
                <span className="font-medium text-[#334155]">Self-Awareness</span>
              </a>
              <a href="#about" className="flex items-center gap-2 hover:opacity-80 transition-opacity cursor-pointer">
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
            <div className="relative w-full max-w-[500px] aspect-[4/2.9] sm:aspect-[4/2.8] flex items-center justify-center">
              
              {/* Handwritten Script Note above photo: "Small Steps Brighter Days ♡" */}
              <div className="absolute top-2 right-4 sm:right-8 z-30 select-none pointer-events-none transform rotate-3 text-center">
                <p className="font-['Caveat',cursive] text-xl sm:text-2xl font-bold text-[#8B5CF6] leading-none drop-shadow-xs">
                  Small Steps
                </p>
                <p className="font-['Caveat',cursive] text-xl sm:text-2xl font-bold text-[#8B5CF6] leading-none mt-1 drop-shadow-xs">
                  Brighter Days
                </p>
                <span className="font-['Caveat',cursive] text-lg sm:text-xl text-[#8B5CF6] block leading-none mt-0.5 font-bold">
                  ♡
                </span>
              </div>

              {/* Main Lifestyle Photo (Relaxed woman in lavender sweater with natural greenery) */}
              <div className="w-full h-full rounded-[36px] overflow-hidden relative shadow-xl shadow-purple-900/10 border-4 border-white bg-slate-100">
                <img
                  src={heroWomanImg}
                  alt="Relaxed woman in cozy lavender sweater enjoying peaceful mindfulness with indoor plants"
                  className="w-full h-full object-cover object-[center_32%] filter brightness-[1.02] contrast-[0.98] transition-transform duration-700 hover:scale-105"
                />

                {/* Gentle bottom-up gradient wash for warmth */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-950/15 via-transparent to-transparent pointer-events-none" />
              </div>

              {/* 5 Floating Rounded White Information Cards (All Clickable Links) */}
              {floatingCards.map((card) => {
                const IconComponent = card.icon;
                return (
                  <Link
                    key={card.id}
                    to={card.to}
                    className={`absolute ${card.className} z-20 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-[#ECECF3] shadow-md shadow-purple-950/5 flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-[#7C5CFA]/40 select-none min-w-[165px] sm:min-w-[185px] cursor-pointer group`}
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
                      <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-0.5 transition-transform shrink-0" />
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================================
            FEATURE ROW — 4 Equal White Cards (Horizontal Layout matching reference)
            ========================================================================= */}
        <div className="mt-14 sm:mt-18 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {featureRowCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Link key={idx} to={card.to} className="group block cursor-pointer">
                <div className="h-full bg-white rounded-[24px] p-5 border border-[#E8E7F3] shadow-xs hover:shadow-md transition-all duration-200 flex items-start gap-3.5 hover:border-[#7C5CFA]/40 relative min-h-[120px]">
                  <div className={`w-12 h-12 rounded-2xl ${card.iconBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0 pr-6">
                    <h3 className="text-sm font-bold text-[#11182E] group-hover:text-[#7C5CFA] transition-colors mb-1">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#64748B] leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="absolute bottom-3.5 right-3.5">
                    <span className={`w-6 h-6 rounded-full ${card.arrowBg} flex items-center justify-center group-hover:scale-110 group-hover:translate-x-0.5 transition-transform`}>
                      <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          HOW IT WORKS SECTION — "A Simple and Supportive Journey"
          ========================================================================= */}
      <section id="how-it-works" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#F4F1FA]/80 rounded-[36px] my-6 border border-[#EAE4F5] relative">
        {/* Subtle Botanical Leaf in Bottom-Left and Bottom-Right Corners */}
        <div className="absolute -bottom-8 left-2 w-28 h-44 opacity-75 hidden sm:block pointer-events-none -z-10 rotate-12">
          <BotanicalBranch className="w-full h-full text-[#27B8B0]" />
        </div>
        <div className="absolute -bottom-8 right-2 w-28 h-44 opacity-75 hidden sm:block pointer-events-none -z-10 -rotate-12 scale-x-[-1]">
          <BotanicalBranch className="w-full h-full text-[#27B8B0]" />
        </div>

        {/* Decorative Dotted Wavy Accent Curve */}
        <div className="mb-6">
          <DottedWavyAccent />
        </div>

        {/* Section Heading matching reference */}
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#6366F1] bg-[#EEF2FF] px-3.5 py-1 rounded-full border border-[#E0E7FF]">
            HOW IT WORKS
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] mt-3.5 tracking-tight">
            A Simple and <span className="bg-gradient-to-r from-[#8B5CF6] to-[#14B8A6] bg-clip-text text-transparent">Supportive</span> Journey
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-2.5 max-w-xl mx-auto">
            From self-assessment to personalized guidance — designed to help you understand yourself better.
          </p>
        </div>

        {/* 4 Connected Step Cards in a Horizontal Flow (All Clickable) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 relative">
          {howItWorksSteps.map((step) => {
            const StepIcon = step.icon;
            return (
              <Link
                key={step.step}
                to={step.to}
                className="bg-white rounded-[24px] p-6 border border-[#ECECF3] shadow-xs hover:shadow-md hover:border-[#7C5CFA]/40 transition-all duration-200 flex flex-col justify-between relative group cursor-pointer"
              >
                <div>
                  {/* Top Row: Number Badge & Icon Box */}
                  <div className="flex items-center gap-3 mb-4">
                    <span className={`w-6 h-6 rounded-full ${step.badgeBg} text-xs font-bold flex items-center justify-center shrink-0`}>
                      {step.step}
                    </span>
                    <div className={`p-2.5 rounded-2xl border ${step.boxBg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}>
                      <StepIcon className="w-5 h-5" />
                    </div>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-[#7C5CFA] transition-colors mb-1.5">
                    {step.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {step.description}
                  </p>
                </div>

                <div className="pt-4 mt-2 flex items-center text-[11px] font-semibold text-[#7C5CFA] group-hover:translate-x-1 transition-transform">
                  <span>Explore step</span>
                  <ArrowRight className="w-3 h-3 ml-1" />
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
