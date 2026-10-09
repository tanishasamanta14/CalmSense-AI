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
  Headphones
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';

export default function LandingPage() {
  const heroFeatureCards = [
    {
      title: 'AI Analysis',
      subtitle: 'Voice, Text, Facial Cues',
      icon: Activity,
      iconBg: 'bg-purple-100 text-purple-600',
      to: '/assessment'
    },
    {
      title: 'Personalized Support',
      subtitle: 'Exercises & Guidance',
      icon: HeartHandshake,
      iconBg: 'bg-teal-100 text-teal-600',
      to: '/exercises'
    },
    {
      title: 'Track Progress',
      subtitle: 'Insights & Analytics',
      icon: TrendingUp,
      iconBg: 'bg-indigo-100 text-indigo-600',
      to: '/analytics'
    }
  ];

  const floatingBadges = [
    { text: 'Lower Anxiety', position: 'top-12 left-0 sm:-left-4' },
    { text: 'Feel Confident', position: 'top-28 left-4 sm:-left-1' },
    { text: 'Build Social Skills', position: 'bottom-28 left-0 sm:-left-6' },
    { text: 'AI Support Always', position: 'bottom-12 left-6 sm:left-4' },
  ];

  const howItWorksSteps = [
    {
      step: '01',
      title: 'Check-In Mindfully',
      description: 'Write about your day or complete a gentle 30-second vocal check-in. All sensors are optional and private.',
      icon: PenTool
    },
    {
      step: '02',
      title: 'Explore Signal Cues',
      description: 'Receive an exploratory calm index with insights into cognitive pace, prosodic cadence, and somatic ease.',
      icon: Activity
    },
    {
      step: '03',
      title: 'Practice Soothing Tools',
      description: 'Engage with guided box breathing, somatic grounding, or chat with the empathetic CalmSense AI companion.',
      icon: Wind
    }
  ];

  return (
    <div className="bg-[#FAF9FE] text-slate-800 overflow-hidden">
      {/* HERO SECTION matching Screen 1 in design reference */}
      <section className="relative pt-8 sm:pt-14 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        {/* Soft Ambient Pastel Glows */}
        <div className="absolute top-10 right-10 w-[500px] h-[500px] bg-gradient-to-tr from-cyan-200/40 via-purple-200/40 to-indigo-100/30 rounded-full blur-3xl pointer-events-none -z-10" />
        <div className="absolute top-40 left-10 w-[350px] h-[350px] bg-gradient-to-br from-purple-100/50 via-teal-100/30 to-blue-50/40 rounded-full blur-2xl pointer-events-none -z-10" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Hero Content */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1">
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-[#0F172A] tracking-tight leading-[1.08]">
                Understand<br />
                Manage<br />
                <span className="text-[#0F172A]">Feel Better</span>
              </h1>
            </div>

            <p className="text-base sm:text-lg text-slate-600 max-w-xl leading-relaxed pt-2">
              AI-powered early detection of anxiety-related behavioral signals with personalized support.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-4">
              <Link to="/signup">
                <Button variant="primary" size="lg" pill className="text-base px-8 py-3.5 shadow-md shadow-indigo-500/25">
                  Get Started
                </Button>
              </Link>
              <a href="#how-it-works">
                <Button variant="outline" size="lg" pill className="text-base px-8 py-3.5 border-indigo-200 text-slate-700 hover:text-indigo-600">
                  Learn More
                </Button>
              </a>
            </div>
          </div>

          {/* Right Hero Visual Composition with Floating Badges */}
          <div className="lg:col-span-5 relative flex items-center justify-center">
            {/* Soft Ambient Circular Aura */}
            <div className="relative w-[340px] sm:w-[420px] h-[400px] sm:h-[480px] rounded-3xl bg-gradient-to-tr from-purple-200/50 via-cyan-100/60 to-indigo-100/60 p-2 shadow-inner">
              <div className="w-full h-full rounded-[22px] overflow-hidden relative bg-white/70 backdrop-blur-xs flex items-center justify-center border border-white/80 shadow-lg">
                <img
                  src="https://images.unsplash.com/photo-1515377905703-c4788e51af15?auto=format&fit=crop&w=800&q=80"
                  alt="Mindful person listening to calming audio with headphones"
                  className="w-full h-full object-cover object-center filter brightness-95 contrast-95"
                />

                {/* Gentle Gradient Wash Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-purple-900/30 via-transparent to-transparent pointer-events-none" />

                {/* Serene Badge Icon */}
                <div className="absolute bottom-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-full shadow-sm border border-white flex items-center gap-2">
                  <Headphones className="w-3.5 h-3.5 text-indigo-600" />
                  <span className="text-xs font-semibold text-slate-800">Calm Audio Flow</span>
                </div>
              </div>

              {/* Exact Floating Badges from Screen 1 */}
              {floatingBadges.map((badge, idx) => (
                <div
                  key={idx}
                  className={`absolute ${badge.position} bg-white/95 backdrop-blur-md px-4 py-2 rounded-full border border-indigo-100 shadow-md shadow-indigo-900/5 text-xs font-semibold text-slate-800 flex items-center gap-2 transition-transform hover:scale-105 select-none`}
                >
                  <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Three Cards matching Screen 1 */}
        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-5">
          {heroFeatureCards.map((card, idx) => (
            <Link key={idx} to={card.to} className="group">
              <div className="bg-white hover:bg-slate-50/80 rounded-2xl p-5 border border-indigo-100/80 shadow-xs hover:shadow-md transition-all duration-200 flex items-center gap-4">
                <div className={`p-3.5 rounded-2xl ${card.iconBg} shrink-0 group-hover:scale-110 transition-transform`}>
                  <card.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">
                    {card.title}
                  </h3>
                  <p className="text-xs text-slate-500 font-medium mt-0.5">
                    {card.subtitle}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS SECTION */}
      <section id="how-it-works" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-3 py-1 rounded-full border border-indigo-100">
            Gentle Process
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mt-3 tracking-tight">
            How CalmSense AI Works
          </h2>
          <p className="text-sm text-slate-600 mt-2">
            A three-step supportive loop designed to transform overwhelm into grounded presence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {howItWorksSteps.map((step, idx) => (
            <div
              key={idx}
              className="bg-white rounded-3xl p-8 border border-indigo-50 shadow-xs hover:shadow-md transition-all relative group"
            >
              <div className="text-4xl font-extrabold text-indigo-100 group-hover:text-indigo-200 transition-colors mb-4">
                {step.step}
              </div>
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 text-indigo-600 flex items-center justify-center mb-5">
                <step.icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">
                {step.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* MULTIMODAL FEATURES SECTION */}
      <section id="features" className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-indigo-50/70 via-white to-purple-50/50 rounded-3xl p-8 sm:p-14 border border-indigo-100">
          <div className="max-w-2xl mb-12">
            <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
              Multimodal Behavioral Awareness
            </h2>
            <p className="text-sm text-slate-600 mt-2">
              Combining text sentiment, prosodic vocal cadence, and optional facial ease cues for holistic self-awareness.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6 bg-white border-indigo-50 shadow-xs">
              <div className="p-3 w-fit rounded-2xl bg-teal-50 text-teal-700 mb-4">
                <PenTool className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Text Analysis</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Explores cognitive patterns, tension vocabulary, and self-compassion themes in your private journal entries.
              </p>
            </Card>

            <Card className="p-6 bg-white border-indigo-50 shadow-xs">
              <div className="p-3 w-fit rounded-2xl bg-purple-50 text-purple-700 mb-4">
                <Mic className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Voice Analysis</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Client-side prosody exploration tracking pitch stability, vocal rate, and pause rhythms during natural speech.
              </p>
            </Card>

            <Card className="p-6 bg-white border-indigo-50 shadow-xs">
              <div className="p-3 w-fit rounded-2xl bg-indigo-50 text-indigo-700 mb-4">
                <Eye className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-1">Facial Expression (Optional)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Optional micro-expression observation for furrowed brows or muscle tension. Always opt-in with zero video storage.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* PRIVACY & ETHICAL GUARANTEE BANNER */}
      <section id="about" className="py-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-indigo-100 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-2">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Non-Diagnostic Wellness Guarantee
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
            CalmSense AI is a mindful self-reflection companion. It is strictly not a clinical medical diagnostic system and does not replace psychiatric care. All sample scores provide exploratory wellness indicators for personal pacing.
          </p>
          <div className="pt-4">
            <Link to="/dashboard">
              <Button variant="primary" size="md" pill>
                Explore Interactive Demo
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
