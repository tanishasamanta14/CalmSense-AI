import React from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  ShieldCheck,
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
  Shield,
  Heart,
  Smile,
  ChevronRight
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

export default function LandingPage() {
  // Floating badges matching the visual reference around the hero image
  const floatingBadges = [
    {
      id: 'anxiety',
      title: 'Lower Anxiety',
      subtitle: 'Build inner calm',
      icon: Activity,
      iconBg: 'bg-[#F0EBFF] text-[#7C5CFA]',
      position: 'top-6 -left-4 sm:-left-10',
      delay: '0ms'
    },
    {
      id: 'confident',
      title: 'Feel More Confident',
      subtitle: 'In everyday situations',
      icon: Sparkles,
      iconBg: 'bg-[#E1F8F2] text-[#27B8B0]',
      position: 'top-32 -left-6 sm:-left-12',
      delay: '150ms'
    },
    {
      id: 'social',
      title: 'Build Social Skills',
      subtitle: 'Practice at your pace',
      icon: Users,
      iconBg: 'bg-[#F0EBFF] text-[#7C5CFA]',
      position: 'bottom-20 -left-4 sm:-left-8',
      delay: '300ms'
    },
    {
      id: 'progress',
      title: 'Track Progress',
      subtitle: 'See growth over time',
      icon: TrendingUp,
      iconBg: 'bg-[#E1F8F2] text-[#27B8B0]',
      position: 'top-12 -right-4 sm:-right-8',
      delay: '200ms'
    },
    {
      id: 'support',
      title: 'AI Support Always',
      subtitle: 'A safe space to talk',
      icon: MessageSquareHeart,
      iconBg: 'bg-purple-100 text-[#7C5CFA]',
      position: 'bottom-10 -right-4 sm:-right-6',
      delay: '350ms'
    }
  ];

  // 4 Feature Cards immediately below the hero
  const heroFeatureCards = [
    {
      title: 'Early Signal Analysis',
      description: 'Multimodal reflection across voice cadence, text sentiment, and optional cues to notice tension early.',
      icon: Activity,
      iconBg: 'bg-[#F0EBFF] text-[#7C5CFA]',
      borderHover: 'hover:border-[#7C5CFA]/40',
      to: '/assessment'
    },
    {
      title: 'Personalized Support',
      description: 'Adaptive box breathing, somatic grounding, and calming tools shaped to your immediate state.',
      icon: HeartHandshake,
      iconBg: 'bg-[#E1F8F2] text-[#27B8B0]',
      borderHover: 'hover:border-[#27B8B0]/40',
      to: '/exercises'
    },
    {
      title: 'Track Progress',
      description: 'Visual calm index, resilience streaks, and gentle trendlines that celebrate emotional balance.',
      icon: TrendingUp,
      iconBg: 'bg-indigo-50 text-indigo-600',
      borderHover: 'hover:border-indigo-300',
      to: '/analytics'
    },
    {
      title: 'Evidence-Inspired Tools',
      description: 'Mindfulness protocols, somatic check-ins, and cognitive reframing inspired by proven wellness practices.',
      icon: Brain,
      iconBg: 'bg-purple-50 text-purple-600',
      borderHover: 'hover:border-purple-300',
      to: '/exercises'
    }
  ];

  // 4 Connected Steps for "How It Works"
  const howItWorksSteps = [
    {
      step: '01',
      title: 'Take an Assessment',
      description: 'Complete a gentle 2-minute questionnaire, optional voice cadence reflection, or mindful journal entry.',
      icon: PenTool,
      accent: 'text-[#7C5CFA]',
      badgeBg: 'bg-[#F0EBFF]'
    },
    {
      step: '02',
      title: 'Get Insights',
      description: 'AI reflects subtle behavioral patterns into an exploratory Calm Index with personalized tension markers.',
      icon: Activity,
      accent: 'text-[#27B8B0]',
      badgeBg: 'bg-[#E1F8F2]'
    },
    {
      step: '03',
      title: 'Receive Guidance',
      description: 'Experience guided breathwork pacing, sensory anchors, or safe non-judgmental AI conversation.',
      icon: Wind,
      accent: 'text-[#7C5CFA]',
      badgeBg: 'bg-[#F0EBFF]'
    },
    {
      step: '04',
      title: 'Track Your Progress',
      description: 'Observe your resilience evolve across days and weeks, celebrating sustainable calm in daily life.',
      icon: TrendingUp,
      accent: 'text-[#27B8B0]',
      badgeBg: 'bg-[#E1F8F2]'
    }
  ];

  // Exercises preview
  const exercisePreviews = [
    {
      title: 'Box Breathing (4-4-4-4)',
      category: 'Nervous System Reset',
      duration: '3 min',
      difficulty: 'Easy',
      description: 'Equalized inhale, hold, exhale, and hold cycle to quickly decompress acute mental tension.',
      icon: Wind,
      color: 'teal'
    },
    {
      title: '4-7-8 Deep Relaxation',
      category: 'Sleep & Serenity',
      duration: '5 min',
      difficulty: 'Gentle',
      description: 'Natural tranquilizer for the nervous system using an extended calming exhale sequence.',
      icon: Heart,
      color: 'lavender'
    },
    {
      title: '5-4-3-2-1 Sensory Grounding',
      category: 'Somatic Anchor',
      duration: '4 min',
      difficulty: 'All Levels',
      description: 'Anchor yourself in the physical room using 5 senses to interrupt spirals of cognitive overload.',
      icon: Compass,
      color: 'teal'
    },
    {
      title: 'Empathetic AI Dialogue',
      category: 'Safe Reflection',
      duration: 'Open',
      difficulty: 'Supportive',
      description: 'Share thoughts in a completely private space with compassionate, non-diagnostic reframing.',
      icon: MessageSquareHeart,
      color: 'lavender'
    }
  ];

  // Privacy & Ethical Guarantees
  const ethicalGuarantees = [
    {
      title: 'Non-Diagnostic Assurance',
      description: 'CalmSense AI is an exploratory wellness companion. It never issues clinical psychiatric labels or replaces doctor care.',
      icon: ShieldCheck
    },
    {
      title: 'Local-First Sensor Privacy',
      description: 'Audio prosody and facial cues are analyzed strictly on your device. We never record, upload, or store raw video or audio.',
      icon: Lock
    },
    {
      title: 'Zero Ads & Zero Data Selling',
      description: 'Your journal reflections and calm scores belong exclusively to you. Your wellness journey is never monetized.',
      icon: Shield
    },
    {
      title: 'Instant Crisis Escalation',
      description: 'Direct, prominent one-click routing to the 988 Suicide & Crisis Lifeline whenever critical distress is indicated.',
      icon: HeartHandshake
    }
  ];

  return (
    <div className="bg-white text-[#11182E] overflow-hidden">
      {/* =========================================================================
          HERO SECTION — Premium White-Base Layout matching Visual Reference
          ========================================================================= */}
      <section className="relative pt-6 sm:pt-12 pb-16 lg:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Soft, restrained background glow accents (subtle, NOT heavy) */}
        <div className="absolute top-12 right-1/4 w-96 h-96 bg-[#F0EBFF]/60 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-48 left-10 w-80 h-80 bg-[#E1F8F2]/50 rounded-full blur-3xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Hero Typography & CTAs */}
          <div className="lg:col-span-7 space-y-6 lg:pr-4">
            {/* Eyebrow Pill Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0EBFF] border border-[#7C5CFA]/20 text-[#7C5CFA] text-xs font-semibold tracking-wide shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-[#7C5CFA]" />
              <span>A calmer mind. A brighter you.</span>
            </div>

            {/* Three-Line Headline with Wavy Underline on "Manage" */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#11182E] tracking-tight leading-[1.06]">
              Understand
              <br />
              <span className="relative inline-block my-1">
                <span className="bg-gradient-to-r from-[#7C5CFA] via-[#4F75FF] to-[#27B8B0] bg-clip-text text-transparent">
                  Manage
                </span>
                {/* Hand-drawn style playful wavy underline */}
                <svg
                  className="absolute -bottom-2 sm:-bottom-3 left-0 w-full overflow-visible pointer-events-none"
                  viewBox="0 0 250 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M4 14C45 4 85 17 125 10C165 4 205 16 246 8"
                    stroke="url(#wavyGradient)"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="wavyGradient" x1="4" y1="10" x2="246" y2="10" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#7C5CFA" />
                      <stop offset="0.5" stopColor="#4F75FF" />
                      <stop offset="1" stopColor="#27B8B0" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>
              <br />
              <span className="text-[#11182E]">Feel Better</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-lg text-[#64718B] max-w-xl leading-relaxed pt-2">
              AI-powered early detection of anxiety-related behavioral signals with personalized support, gentle grounding tools, and private self-reflection.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link to="/signup">
                <Button
                  variant="primary"
                  size="lg"
                  pill
                  className="text-base px-8 py-3.5 shadow-md shadow-[#7C5CFA]/20 group flex items-center gap-2"
                >
                  <span>Get Started</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button
                  variant="outline"
                  size="lg"
                  pill
                  className="text-base px-8 py-3.5 border-[#ECECF5] text-[#11182E] hover:border-[#7C5CFA] hover:text-[#7C5CFA] bg-white shadow-xs"
                >
                  Learn More
                </Button>
              </a>
            </div>

            {/* 4 Trust Indicators below buttons */}
            <div className="pt-6 border-t border-[#ECECF5] grid grid-cols-2 sm:grid-cols-2 gap-3 text-xs text-[#64718B]">
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#E1F8F2] text-[#27B8B0] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-medium text-[#11182E]">Private & Secure</span>
                <span className="hidden sm:inline text-slate-400">• 100% confidential</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#F0EBFF] text-[#7C5CFA] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-medium text-[#11182E]">Supportive Guidance</span>
                <span className="hidden sm:inline text-slate-400">• Personalized</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#F0EBFF] text-[#7C5CFA] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-medium text-[#11182E]">Self-Awareness</span>
                <span className="hidden sm:inline text-slate-400">• Signal tracking</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 rounded-full bg-[#E1F8F2] text-[#27B8B0] flex items-center justify-center shrink-0">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                </div>
                <span className="font-medium text-[#11182E]">Healthier You</span>
                <span className="hidden sm:inline text-slate-400">• Evidence-inspired</span>
              </div>
            </div>
          </div>

          {/* Right Column: Hero Visual with Calming Imagery & 5 Floating Info Cards */}
          <div className="lg:col-span-5 relative flex items-center justify-center pt-8 lg:pt-0">
            {/* Ambient Aura Background */}
            <div className="relative w-[320px] sm:w-[400px] lg:w-[420px] h-[400px] sm:h-[480px]">
              {/* Decorative Botanical Accent (Gentle SVG Leaves) */}
              <div className="absolute -top-6 -right-6 w-24 h-24 text-[#27B8B0]/20 pointer-events-none select-none -z-10">
                <svg viewBox="0 0 100 100" fill="currentColor">
                  <path d="M50 0 C70 30 100 50 100 50 C70 70 50 100 50 100 C50 70 20 50 0 50 C30 30 50 0 50 0 Z" />
                </svg>
              </div>

              {/* Main Image Container with rounded organic frame & subtle shadow */}
              <div className="w-full h-full rounded-[32px] overflow-hidden bg-gradient-to-tr from-[#F0EBFF] via-white to-[#E1F8F2] p-2 border border-[#ECECF5] shadow-xl shadow-purple-900/5">
                <div className="w-full h-full rounded-[26px] overflow-hidden relative">
                  <img
                    src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&w=900&q=80"
                    alt="Serene person practicing mindful meditation in natural light"
                    className="w-full h-full object-cover object-center filter brightness-100 contrast-95 transition-transform duration-700 hover:scale-105"
                  />

                  {/* Soft bottom gradient wash */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#11182E]/30 via-transparent to-transparent pointer-events-none" />

                  {/* Serene Audio Pill Badge */}
                  <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-md px-3.5 py-1.5 rounded-full shadow-sm border border-white flex items-center gap-2">
                    <Headphones className="w-3.5 h-3.5 text-[#7C5CFA]" />
                    <span className="text-[11px] font-semibold text-[#11182E]">Guided Presence</span>
                  </div>
                </div>
              </div>

              {/* Floating Information Cards around the Hero Visual */}
              {floatingBadges.map((badge) => {
                const IconComponent = badge.icon;
                return (
                  <div
                    key={badge.id}
                    className={`absolute ${badge.position} z-10 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl border border-[#ECECF5] shadow-lg shadow-[#11182E]/5 flex items-center gap-3 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:border-[#7C5CFA]/30 select-none`}
                  >
                    <div className={`w-8 h-8 rounded-xl ${badge.iconBg} flex items-center justify-center shrink-0`}>
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="text-left leading-tight pr-1">
                      <div className="text-xs font-bold text-[#11182E] tracking-tight">{badge.title}</div>
                      <div className="text-[10px] text-[#64718B] font-medium">{badge.subtitle}</div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* =========================================================================
            4 FEATURE CARDS IMMEDIATELY BELOW HERO
            ========================================================================= */}
        <div className="mt-20 lg:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {heroFeatureCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <Link key={idx} to={card.to} className="group block">
                <div
                  className={`h-full bg-white rounded-2xl p-6 border border-[#ECECF5] ${card.borderHover} shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between`}
                >
                  <div>
                    <div className={`w-12 h-12 rounded-2xl ${card.iconBg} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-200`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-base font-bold text-[#11182E] group-hover:text-[#7C5CFA] transition-colors mb-2">
                      {card.title}
                    </h3>
                    <p className="text-xs text-[#64718B] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-2 flex items-center text-xs font-semibold text-[#7C5CFA] group-hover:translate-x-1 transition-transform">
                    <span>Explore feature</span>
                    <ChevronRight className="w-3.5 h-3.5 ml-1" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          HOW IT WORKS SECTION — 4 Connected Steps
          ========================================================================= */}
      <section id="how-it-works" className="py-20 bg-[#FAF9FF] border-y border-[#ECECF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7C5CFA] bg-[#F0EBFF] px-3.5 py-1.5 rounded-full border border-[#7C5CFA]/20">
              Gentle Process
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#11182E] mt-4 tracking-tight">
              How CalmSense AI Works
            </h2>
            <p className="text-sm sm:text-base text-[#64718B] mt-3">
              A 4-step supportive journey designed to transform overwhelm into grounded calm and sustainable self-compassion.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {howItWorksSteps.map((step, idx) => {
              const StepIcon = step.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-7 border border-[#ECECF5] shadow-xs hover:shadow-md transition-all duration-200 relative group flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="text-3xl font-extrabold text-slate-200 group-hover:text-[#7C5CFA]/30 transition-colors">
                        {step.step}
                      </span>
                      <div className={`w-11 h-11 rounded-2xl ${step.badgeBg} ${step.accent} flex items-center justify-center`}>
                        <StepIcon className="w-5 h-5" />
                      </div>
                    </div>
                    <h3 className="text-lg font-bold text-[#11182E] mb-2">
                      {step.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#64718B] leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-4 border-t border-[#ECECF5]/60 flex items-center justify-between text-[11px] text-[#64718B]">
                    <span>Step {step.step} of 04</span>
                    <span className="font-medium text-[#7C5CFA]">Explore →</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* =========================================================================
          BENEFITS & CAPABILITIES SECTION — Multimodal Behavioral Awareness
          ========================================================================= */}
      <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#27B8B0] bg-[#E1F8F2] px-3.5 py-1.5 rounded-full border border-[#27B8B0]/20">
              Holistic Awareness
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#11182E] tracking-tight leading-tight">
              Designed for Peace of Mind, Backed by Thoughtful AI
            </h2>
            <p className="text-sm sm:text-base text-[#64718B] leading-relaxed">
              CalmSense AI bridges cognitive self-reflection with physiological awareness. Our multi-signal models observe non-verbal cadences and word choices to reveal stress before it becomes overwhelming.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#F0EBFF] text-[#7C5CFA] flex items-center justify-center shrink-0 mt-0.5">
                  <Mic className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#11182E]">Voice Cadence & Prosody</h4>
                  <p className="text-xs text-[#64718B] mt-0.5">
                    Client-side analysis of vocal jitter, speech rate, and pause dynamics during natural vocal reflections.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-[#E1F8F2] text-[#27B8B0] flex items-center justify-center shrink-0 mt-0.5">
                  <PenTool className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#11182E]">Mindful Text Analysis</h4>
                  <p className="text-xs text-[#64718B] mt-0.5">
                    Unpacks tension-oriented language and cognitive overwhelm in your journal to promote healthy reframing.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0 mt-0.5">
                  <Eye className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#11182E]">Optional Facial Ease Cues</h4>
                  <p className="text-xs text-[#64718B] mt-0.5">
                    Notice furrowed brow and jaw clenching with zero raw video stored or transmitted anywhere off-device.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-4">
              <Link to="/assessment">
                <Button variant="primary" size="md" pill className="text-sm px-6">
                  Try Sample Check-In
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Visual Feature Showcase */}
          <div className="lg:col-span-7">
            <div className="bg-gradient-to-br from-[#FAF9FF] via-white to-[#F0EBFF]/40 rounded-3xl p-8 sm:p-10 border border-[#ECECF5] shadow-sm relative">
              <div className="flex items-center justify-between pb-6 border-b border-[#ECECF5]">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-[#7C5CFA] to-[#27B8B0] flex items-center justify-center text-white">
                    <Smile className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-[#11182E]">Exploratory Calm Index</h4>
                    <p className="text-[11px] text-[#64718B]">Personal Emotional Wellness Signal</p>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#27B8B0] bg-[#E1F8F2] px-3 py-1 rounded-full border border-[#27B8B0]/20">
                  Optimal Balance
                </span>
              </div>

              {/* Sample Metric Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
                <div className="bg-white p-4 rounded-2xl border border-[#ECECF5] shadow-xs">
                  <div className="text-[11px] font-semibold text-[#64718B]">Prosodic Calm</div>
                  <div className="text-2xl font-extrabold text-[#7C5CFA] mt-1">84%</div>
                  <div className="text-[10px] text-emerald-600 font-medium mt-1">Steady Cadence</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#ECECF5] shadow-xs">
                  <div className="text-[11px] font-semibold text-[#64718B]">Cognitive Ease</div>
                  <div className="text-2xl font-extrabold text-[#27B8B0] mt-1">79%</div>
                  <div className="text-[10px] text-emerald-600 font-medium mt-1">Low Rumination</div>
                </div>
                <div className="bg-white p-4 rounded-2xl border border-[#ECECF5] shadow-xs">
                  <div className="text-[11px] font-semibold text-[#64718B]">Somatic Balance</div>
                  <div className="text-2xl font-extrabold text-[#11182E] mt-1">88%</div>
                  <div className="text-[10px] text-slate-500 font-medium mt-1">Rest-and-Digest</div>
                </div>
              </div>

              {/* Interactive Quote / Insight */}
              <div className="bg-white rounded-2xl p-5 border border-[#ECECF5] flex items-start gap-3">
                <MessageSquareHeart className="w-5 h-5 text-[#7C5CFA] shrink-0 mt-0.5" />
                <p className="text-xs text-[#64718B] leading-relaxed">
                  <strong className="text-[#11182E] font-semibold">CalmSense Reflection:</strong> "Your vocal cadence today reflects relaxed pauses and grounded breath support. Keep prioritizing brief micro-breaks between tasks."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================================
          WELLNESS EXERCISES PREVIEW SECTION (#resources)
          ========================================================================= */}
      <section id="resources" className="py-20 bg-[#FAF9FF] border-y border-[#ECECF5]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-wider text-[#27B8B0] bg-[#E1F8F2] px-3.5 py-1.5 rounded-full border border-[#27B8B0]/20">
              Instant Relief
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#11182E] mt-4 tracking-tight">
              Evidence-Inspired Grounding Exercises
            </h2>
            <p className="text-sm sm:text-base text-[#64718B] mt-3">
              Quick, scientifically grounded routines designed to regulate your autonomic nervous system whenever you feel tension rising.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {exercisePreviews.map((exercise, idx) => {
              const ExIcon = exercise.icon;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-3xl p-6 border border-[#ECECF5] shadow-xs hover:shadow-md transition-all duration-200 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className={`w-10 h-10 rounded-2xl ${exercise.color === 'teal' ? 'bg-[#E1F8F2] text-[#27B8B0]' : 'bg-[#F0EBFF] text-[#7C5CFA]'} flex items-center justify-center`}>
                        <ExIcon className="w-5 h-5" />
                      </div>
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[#64718B] bg-slate-50 px-2.5 py-1 rounded-full border border-slate-100">
                        <Clock className="w-3 h-3 text-slate-400" />
                        <span>{exercise.duration}</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#7C5CFA]">
                      {exercise.category}
                    </span>
                    <h3 className="text-base font-bold text-[#11182E] mt-1 mb-2">
                      {exercise.title}
                    </h3>
                    <p className="text-xs text-[#64718B] leading-relaxed">
                      {exercise.description}
                    </p>
                  </div>

                  <div className="pt-5 mt-4 border-t border-[#ECECF5]">
                    <Link to="/exercises">
                      <Button variant="outline" size="sm" pill className="w-full text-xs font-semibold py-2">
                        Start Exercise
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link to="/exercises">
              <Button variant="secondary" size="md" pill className="text-sm px-8">
                Explore All Wellness Tools →
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* =========================================================================
          PRIVACY & ETHICAL GUARANTEE SECTION (#about)
          ========================================================================= */}
      <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-[#7C5CFA] bg-[#F0EBFF] px-3.5 py-1.5 rounded-full border border-[#7C5CFA]/20">
            Responsible AI
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#11182E] mt-4 tracking-tight">
            Our Unwavering Commitment to Ethics & Privacy
          </h2>
          <p className="text-sm sm:text-base text-[#64718B] mt-3">
            We believe emotional wellness technology must be strictly safe, transparent, and respectful of your autonomy.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {ethicalGuarantees.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-3xl p-6 border border-[#ECECF5] shadow-xs hover:shadow-md transition-all duration-200"
              >
                <div className="w-11 h-11 rounded-2xl bg-[#FAF9FF] text-[#7C5CFA] border border-[#ECECF5] flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-[#11182E] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs text-[#64718B] leading-relaxed">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          FINAL CALL-TO-ACTION SECTION
          ========================================================================= */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-tr from-[#FAF9FF] via-white to-[#F0EBFF] border border-[#ECECF5] p-8 sm:p-14 lg:p-16 text-center shadow-lg shadow-purple-900/5">
          {/* Subtle Ambient Decorative Glows */}
          <div className="absolute top-0 right-0 w-80 h-80 bg-[#7C5CFA]/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#27B8B0]/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative max-w-3xl mx-auto space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-[#7C5CFA] bg-[#F0EBFF] px-4 py-1.5 rounded-full border border-[#7C5CFA]/20">
              Start Your Journey
            </span>

            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#11182E] tracking-tight leading-tight">
              Begin Your Path to Inner Calm Today
            </h2>

            <p className="text-base sm:text-lg text-[#64718B] max-w-xl mx-auto leading-relaxed">
              Experience proactive emotional wellness support designed to help you understand, manage, and feel better every single day.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-4">
              <Link to="/signup">
                <Button
                  variant="primary"
                  size="lg"
                  pill
                  className="text-base px-8 py-3.5 shadow-md shadow-[#7C5CFA]/25 flex items-center gap-2 group"
                >
                  <span>Get Started Free</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
              <Link to="/dashboard">
                <Button
                  variant="outline"
                  size="lg"
                  pill
                  className="text-base px-8 py-3.5 border-[#ECECF5] text-[#11182E] hover:border-[#7C5CFA] hover:text-[#7C5CFA] bg-white shadow-xs"
                >
                  Explore Dashboard Demo
                </Button>
              </Link>
            </div>

            <div className="pt-6 text-xs text-[#64718B] flex flex-wrap items-center justify-center gap-4">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#27B8B0]" />
                No credit card required
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#27B8B0]" />
                100% private & non-diagnostic
              </span>
              <span>•</span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#27B8B0]" />
                Instant browser access
              </span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
