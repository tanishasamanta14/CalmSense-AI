import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import Button from '../common/Button';
import { useAuthDemo } from '../../hooks/useAuthDemo';

// Gentle Botanical Sprig for subtle corner accents
function BotanicalSprig({ className = '' }) {
  return (
    <svg
      viewBox="0 0 120 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`pointer-events-none select-none text-[#27B8B0] ${className}`}
      aria-hidden="true"
    >
      <path
        d="M20 170 C30 130 55 90 95 30"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.4"
      />
      <path
        d="M32 145 C15 138 12 122 25 120 C38 118 42 135 32 145 Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M45 120 C62 110 65 95 52 92 C38 90 35 106 45 120 Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M58 92 C42 82 40 68 52 64 C65 62 68 78 58 92 Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M72 65 C88 54 90 40 78 38 C65 36 62 52 72 65 Z"
        fill="currentColor"
        opacity="0.3"
      />
      <path
        d="M95 30 C105 18 102 6 92 10 C82 14 85 28 95 30 Z"
        fill="currentColor"
        opacity="0.35"
      />
    </svg>
  );
}

export default function FinalCTASection() {
  const { isDemoAuthenticated } = useAuthDemo();

  return (
    <section className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div className="relative overflow-hidden rounded-[36px] bg-gradient-to-tr from-[#EFE8FE] via-[#FAF9FE] to-[#E3F8F2] border border-[#E3DCF7] p-8 sm:p-14 lg:p-16 text-center shadow-lg shadow-purple-950/5">
        {/* Subtle Decorative Botanical Sprigs */}
        <div className="absolute -top-6 -left-6 w-32 h-44 opacity-60 hidden sm:block pointer-events-none -rotate-12">
          <BotanicalSprig className="w-full h-full text-[#27B8B0]" />
        </div>
        <div className="absolute -bottom-6 -right-6 w-32 h-44 opacity-60 hidden sm:block pointer-events-none rotate-45 scale-x-[-1]">
          <BotanicalSprig className="w-full h-full text-[#7C5CFA]" />
        </div>

        <div className="relative max-w-2xl mx-auto space-y-5">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C5CFA] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#7C5CFA]" />
            <span>START YOUR JOURNEY</span>
          </div>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Start Your Journey to a <span className="bg-gradient-to-r from-[#7C5CFA] via-[#38BDF8] to-[#27B8B0] bg-clip-text text-transparent">Calmer, Brighter You</span>
          </h2>

          <p className="text-xs sm:text-base text-[#64748B] max-w-lg mx-auto leading-relaxed">
            Take the first step towards better self-awareness and well-being.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center justify-center gap-3.5 pt-3">
            <Link to={isDemoAuthenticated ? '/dashboard' : '/signup'}>
              <Button
                variant="primary"
                size="md"
                pill
                className="text-sm font-semibold px-8 py-3.5 bg-gradient-to-r from-[#6E56F8] to-[#8E52F6] hover:from-[#6149EE] hover:to-[#7E3FF0] text-white shadow-md shadow-[#7C5CFA]/25 flex items-center gap-2 group cursor-pointer"
              >
                <span>{isDemoAuthenticated ? 'Open Dashboard' : 'Get Started'}</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <a href="#how-it-works">
              <Button
                variant="outline"
                size="md"
                pill
                className="text-sm font-semibold px-8 py-3.5 bg-white text-[#0F172A] border-[#E2E8F0] shadow-xs hover:bg-slate-50 cursor-pointer"
              >
                Learn More
              </Button>
            </a>
          </div>

          {/* Trust Indicators */}
          <div className="pt-4 text-[11px] text-[#64748B] flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span>No credit card required</span>
            </span>
            <span className="text-slate-300 font-bold mx-1 select-none" aria-hidden="true">&bull;</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span>100% private & non-diagnostic</span>
            </span>
            <span className="text-slate-300 font-bold mx-1 select-none" aria-hidden="true">&bull;</span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981]" />
              <span>Instant browser access</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
