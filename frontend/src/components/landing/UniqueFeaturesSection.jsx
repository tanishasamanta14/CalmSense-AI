import React from 'react';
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
  TrendingUp,
  Activity,
  Smile
} from 'lucide-react';
import { uniqueFeatures } from '../../data/landingData';

// Map feature ID to matching Lucide icon and pastel style
const featureIcons = {
  multimodal: {
    icon: Brain,
    iconBg: 'bg-[#F5EDFF] text-[#9333EA]',
    badgeBg: 'bg-[#F3E8FF] text-[#9333EA] border-[#E9D5FF]',
  },
  personalized: {
    icon: Heart,
    iconBg: 'bg-[#EBFBF7] text-[#0D9488]',
    badgeBg: 'bg-[#CCFBF1] text-[#0D9488] border-[#99F6E4]',
  },
  practical: {
    icon: Wind,
    iconBg: 'bg-[#EDF5FF] text-[#2563EB]',
    badgeBg: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
  },
  supportive: {
    icon: Shield,
    iconBg: 'bg-[#FAF5FF] text-[#7C3AED]',
    badgeBg: 'bg-[#F3E8FF] text-[#7C3AED] border-[#E9D5FF]',
  },
  privacy: {
    icon: Lock,
    iconBg: 'bg-[#ECFDF5] text-[#059669]',
    badgeBg: 'bg-[#D1FAE5] text-[#059669] border-[#A7F3D0]',
  },
  reallife: {
    icon: Sun,
    iconBg: 'bg-[#FFFBEB] text-[#D97706]',
    badgeBg: 'bg-[#FEF3C7] text-[#D97706] border-[#FDE68A]',
  },
};

export default function UniqueFeaturesSection() {
  return (
    <section id="unique" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto border-t border-[#F1F1F8]">
      {/* Header */}
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#7C5CFA] bg-[#F3EEFF] px-3.5 py-1 rounded-full border border-[#E9DEFF]">
          OUR DISTINCTION
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] mt-3.5 tracking-tight">
          What Makes CalmSense AI{' '}
          <span className="bg-gradient-to-r from-[#7C5CFA] via-[#38BDF8] to-[#27B8B0] bg-clip-text text-transparent">
            Unique?
          </span>
        </h2>
        <p className="text-xs sm:text-sm text-[#64748B] mt-2.5 max-w-xl mx-auto">
          A thoughtful, privacy-first approach to emotional self-awareness and well-being.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Side: 6 Feature Cards Grid */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {uniqueFeatures.map((feature) => {
            const styling = featureIcons[feature.id] || {
              icon: Sparkles,
              iconBg: 'bg-purple-50 text-purple-600',
              badgeBg: 'bg-purple-50 text-purple-600 border-purple-200',
            };
            const IconComponent = styling.icon;

            return (
              <div
                key={feature.id}
                className="bg-white rounded-[24px] p-5 sm:p-6 border border-[#ECECF3] shadow-xs hover:shadow-md hover:border-[#7C5CFA]/30 transition-all duration-200 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-3.5">
                    <div className={`w-10 h-10 rounded-2xl ${styling.iconBg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full border ${styling.badgeBg}`}>
                      {feature.badge}
                    </span>
                  </div>

                  <h3 className="text-sm sm:text-base font-bold text-[#0F172A] group-hover:text-[#7C5CFA] transition-colors mb-1.5">
                    {feature.title}
                  </h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Right Side: Complementary Illustration & Holistic Balance Card */}
        <div className="lg:col-span-5">
          <div className="relative rounded-[32px] overflow-hidden bg-gradient-to-tr from-[#FAF8FE] via-[#F4F1FA] to-[#E8FAF4] p-6 sm:p-8 border border-[#ECE7FC] shadow-lg shadow-purple-950/5">
            {/* Top Badge */}
            <div className="flex items-center justify-between pb-5 border-b border-[#E8DEF8]">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-[#7C5CFA] to-[#27B8B0] flex items-center justify-center text-white shadow-xs">
                  <Smile className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A]">Holistic Balance Hub</h4>
                  <p className="text-[10px] text-[#64748B]">Personal Emotional Wellness Signal</p>
                </div>
              </div>
              <span className="text-[10px] font-bold text-[#0D9488] bg-[#E6FFFA] px-2.5 py-1 rounded-full border border-[#B2F5EA]">
                Optimal Ease
              </span>
            </div>

            {/* Interactive Holistic Signal Preview */}
            <div className="space-y-3.5 my-6">
              <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-white/80 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#F5EDFF] text-[#9333EA] flex items-center justify-center">
                    <Brain className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">Cognitive Pace</div>
                    <div className="text-[10px] text-[#64748B]">Gentle journal reflection</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-[#9333EA]">Normal Rhythm</span>
                  <div className="w-16 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                    <div className="w-4/5 h-full bg-[#9333EA] rounded-full" />
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-white/80 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#EBFBF7] text-[#0D9488] flex items-center justify-center">
                    <Wind className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">Somatic Breath Cadence</div>
                    <div className="text-[10px] text-[#64748B]">Smooth 4-4 pacing</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-[#0D9488]">Grounded</span>
                  <div className="w-16 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                    <div className="w-[85%] h-full bg-[#0D9488] rounded-full" />
                  </div>
                </div>
              </div>

              <div className="bg-white/90 backdrop-blur-xs p-3.5 rounded-2xl border border-white/80 shadow-xs flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded-lg bg-[#EDF5FF] text-[#2563EB] flex items-center justify-center">
                    <Lock className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-[#0F172A]">On-Device Sensor Guard</div>
                    <div className="text-[10px] text-[#64748B]">Zero audio/video saved</div>
                  </div>
                </div>
                <div className="text-right">
                  <span className="text-xs font-bold text-[#2563EB]">100% Private</span>
                  <div className="w-16 h-1.5 bg-slate-100 rounded-full mt-1 overflow-hidden">
                    <div className="w-full h-full bg-[#2563EB] rounded-full" />
                  </div>
                </div>
              </div>
            </div>

            {/* Non-Diagnostic Ethical Notice */}
            <div className="p-3.5 rounded-2xl bg-[#EDE7FB] border border-[#DDD3F7] text-[11px] text-[#475569] flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#7C5CFA] shrink-0 mt-0.5" />
              <p className="leading-relaxed">
                <strong className="text-[#0F172A] font-semibold">Non-Clinical Standard:</strong> Multimodal analysis is strictly for exploratory self-awareness. It does not medically evaluate, diagnose, or treat anxiety.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
