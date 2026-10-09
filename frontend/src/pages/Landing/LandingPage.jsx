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
  Heart,
  Lock,
  ChevronRight
} from 'lucide-react';
import Button from '../../components/common/Button';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';

export default function LandingPage() {
  const signalPillars = [
    {
      title: 'Mindful Journal Reflection',
      description: 'Gentle NLP parsing of self-reported reflections to highlight cognitive pacing, emotional resilience, and constructive self-talk.',
      icon: PenTool,
      badge: 'Core Feature',
      color: 'bg-teal-50 text-teal-700 border-teal-200'
    },
    {
      title: 'Acoustic & Voice Dynamics',
      description: 'Client-side vocal cadence and pitch rhythm exploration. Completely optional, non-recorded, and respectful of your privacy.',
      icon: Mic,
      badge: 'Optional Sensor',
      color: 'bg-purple-50 text-purple-700 border-purple-200'
    },
    {
      title: 'Somatic Micro-Expression Awareness',
      description: 'Exploratory facial muscle tension cues (frown lines, eye-gaze pacing). Disabled by default with zero video recording.',
      icon: Eye,
      badge: 'Optional Sensor',
      color: 'bg-emerald-50 text-emerald-700 border-emerald-200'
    }
  ];

  const interventions = [
    {
      title: 'Box Breathing Protocols',
      description: 'Scientifically validated 4-4-4-4 rhythm for rapid parasympathetic vagal stimulation and physiological deceleration.',
      icon: Wind,
      path: '/exercises/breathing'
    },
    {
      title: 'Empathetic AI Companion',
      description: 'Non-judgmental conversational grounding to help unpack mental clutter before high-pressure situations.',
      icon: MessageSquareHeart,
      path: '/support'
    },
    {
      title: 'Personalized Reflection Index',
      description: 'Longitudinal self-awareness trends tracking your calmness baseline over days and weeks.',
      icon: Activity,
      path: '/analytics'
    }
  ];

  return (
    <div className="space-y-24 pb-20">
      {/* Hero Section */}
      <section className="relative pt-16 sm:pt-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
        {/* Subtle Decorative Glows */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-96 h-96 bg-gradient-to-tr from-purple-200/40 via-teal-200/30 to-mint-100/40 blur-3xl -z-10 rounded-full pointer-events-none" />

        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-50/80 border border-purple-200/70 text-purple-800 text-xs font-medium mb-6 shadow-2xs">
          <Sparkles className="w-3.5 h-3.5 text-purple-600" />
          <span>Non-Diagnostic Emotional Wellness Companion</span>
          <span className="text-purple-300">•</span>
          <span className="font-semibold text-teal-700">Phase 1 Prototype</span>
        </div>

        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight max-w-4xl mx-auto leading-[1.15]">
          A sanctuary for noticing tension and cultivating{' '}
          <span className="bg-gradient-to-r from-teal-700 via-teal-600 to-purple-600 bg-clip-text text-transparent">
            lasting serenity
          </span>
        </h1>

        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto mt-6 leading-relaxed">
          CalmSense AI bridges behavioral self-awareness with gentle somatic grounding.
          Track exploratory tension signals safely—without clinical judgment or medical diagnosis.
        </p>

        {/* Hero Actions */}
        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link to="/dashboard">
            <Button variant="primary" size="lg" icon={ArrowRight}>
              Open Demo Dashboard
            </Button>
          </Link>
          <Link to="/assessment">
            <Button variant="outline" size="lg" icon={PenTool}>
              Try Quick Reflection
            </Button>
          </Link>
        </div>

        {/* Trust Badges */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-6 text-xs text-slate-500">
          <div className="flex items-center gap-2">
            <Lock className="w-4 h-4 text-teal-600" />
            <span>Zero Sensor Audio Recorded</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-purple-600" />
            <span>Non-Diagnostic Wellness Guarantee</span>
          </div>
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-emerald-600" />
            <span>Supportive & Non-Judgmental</span>
          </div>
        </div>
      </section>

      {/* Signal Pillars Section */}
      <section id="features" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
            Multi-Signal Awareness, Reimagined
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 mt-2">
            We observe subtle behavioral tendencies to help you tune into your body’s autonomic cues.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {signalPillars.map((pillar, idx) => (
            <Card key={idx} hoverEffect className="space-y-4 p-6 border-slate-100 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-3 rounded-2xl border ${pillar.color}`}>
                    <pillar.icon className="w-5 h-5" />
                  </div>
                  <Badge variant="sample" size="sm">{pillar.badge}</Badge>
                </div>
                <h3 className="text-base font-semibold text-slate-900 mb-2">{pillar.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{pillar.description}</p>
              </div>

              <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs text-teal-700 font-medium">
                <span>Phase 1 Mock Interface</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* Supportive Interventions Section */}
      <section id="interventions" className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-gradient-to-br from-purple-50/60 via-slate-50 to-teal-50/60 rounded-3xl p-8 sm:p-12 border border-purple-100/60">
          <div className="max-w-2xl mb-10">
            <Badge variant="mint" size="md" className="mb-3">
              Actionable Relief
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
              Micro-Interventions When Tension Arises
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 mt-2">
              Insight without soothing tools creates worry. CalmSense AI immediately pairs exploratory signals with grounding protocols.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {interventions.map((item, idx) => (
              <Link key={idx} to={item.path} className="group">
                <Card className="h-full p-6 bg-white border-slate-100 group-hover:border-teal-200 group-hover:shadow-md transition-all">
                  <div className="p-3 w-fit rounded-xl bg-teal-50 text-teal-700 border border-teal-100 mb-4 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <h4 className="text-sm font-semibold text-slate-900 group-hover:text-teal-700 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">
                    {item.description}
                  </p>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Privacy & Safety Statement Section */}
      <section id="privacy" className="px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto text-center">
        <div className="p-8 sm:p-10 rounded-3xl bg-white border border-slate-100 shadow-sm space-y-4">
          <div className="w-12 h-12 rounded-2xl bg-teal-50 text-teal-700 flex items-center justify-center mx-auto mb-2">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-xl font-bold text-slate-900">
            Ethical Wellness Commitment
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-xl mx-auto">
            CalmSense AI is designed with extreme respect for personal boundaries.
            Camera and microphone features are 100% voluntary. We never claim to diagnose social anxiety disorder,
            and all scores in this demo reflect exploratory sample data.
          </p>
          <div className="pt-4 flex flex-wrap justify-center gap-3">
            <Link to="/dashboard">
              <Button variant="primary" size="md">
                Launch Phase 1 Prototype
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
