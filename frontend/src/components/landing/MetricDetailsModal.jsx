import React, { useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import {
  X,
  ShieldCheck,
  CheckCircle2,
  TrendingUp,
  Info,
} from 'lucide-react';

/**
 * Circular percentage progress ring component
 */
function CircularProgress({ percentage, gradient, trackColor, size = 104, strokeWidth = 8 }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center shrink-0" style={{ width: size, height: size }}>
      <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id={gradient.id} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={gradient.start} />
            <stop offset="100%" stopColor={gradient.end} />
          </linearGradient>
        </defs>
        {/* Background track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor || '#E2E8F0'}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Animated colored progress stroke */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={`url(#${gradient.id})`}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          fill="none"
          className="transition-all duration-700 ease-out"
        />
      </svg>
      {/* Center percentage & sample badge */}
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-2xl font-extrabold text-[#0F172A] leading-none tracking-tight">
          {percentage}%
        </span>
        <span className="text-[9px] font-bold text-slate-400 mt-1 uppercase tracking-wider">
          SAMPLE
        </span>
      </div>
    </div>
  );
}

/**
 * MetricDetailsModal Component
 *
 * Professional, compact, centered modal for Exploratory Calm Index indicators.
 * Matches CalmSense AI wellness theme, rounded corners, soft lavender accents,
 * fixed header/footer, internal scrolling within 85vh, and full accessibility.
 */
export default function MetricDetailsModal({ metric, onClose }) {
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    const nav = document.querySelector('nav') || document.getElementById('main-navbar');
    document.body.classList.add('calmsense-modal-active');
    document.body.style.overflow = 'hidden';

    if (nav) {
      nav.style.opacity = '0';
      nav.style.visibility = 'hidden';
      nav.style.pointerEvents = 'none';
    }

    window.addEventListener('keydown', handleKeyDown);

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
  }, [handleKeyDown]);

  if (!metric) return null;

  const MetricIcon = metric.icon;

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="metric-details-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 md:p-6 bg-slate-950/50 backdrop-blur-sm animate-fade-in overflow-hidden"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="relative w-full max-w-[720px] max-h-[85vh] flex flex-col bg-white rounded-[28px] border border-[#E9DEFF] shadow-[0_20px_50px_rgba(124,92,250,0.16)] overflow-hidden animate-scale-up font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Decorative Ambient Lavender Glow in Background */}
        <div className="absolute top-0 right-0 w-80 h-36 bg-gradient-to-bl from-purple-200/40 via-lavender-100/25 to-transparent rounded-bl-full pointer-events-none -z-0" />

        {/* Modal Header Bar (Fixed at top) */}
        <div className="relative z-10 shrink-0 px-6 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4 bg-white/95 backdrop-blur-xs">
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${metric.iconBg}`}
            >
              <MetricIcon className="w-5.5 h-5.5" strokeWidth={2.2} />
            </div>

            <div className="min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span
                  className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold border ${metric.badgeBg}`}
                >
                  {metric.status}
                </span>
                <span className="text-[11px] text-slate-400 font-medium">
                  {metric.category} &bull; Illustrative Sample
                </span>
              </div>
              <h3
                id="metric-details-modal-title"
                className="text-lg sm:text-xl font-bold text-[#171A35] tracking-tight leading-snug truncate"
              >
                {metric.title}
              </h3>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-[#171A35] flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Main Content Area (Vertically scrollable within 85vh) */}
        <div className="relative z-10 flex-1 overflow-y-auto p-6 sm:p-7 space-y-4 text-slate-700 text-xs sm:text-sm leading-relaxed overscroll-contain">
          {/* Circular Percentage Indicator + Conceptual Overview Card */}
          <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#FAF7FF] via-[#F6F0FE] to-[#F3EAFF] border border-[#E9DEFF] flex flex-col sm:flex-row items-center sm:items-start gap-4 sm:gap-6">
            <CircularProgress
              percentage={metric.percentage}
              gradient={metric.gradient}
              trackColor={metric.trackColor}
              size={104}
              strokeWidth={8}
            />

            <div className="min-w-0 flex-1 text-center sm:text-left">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/80 border border-[#E9DEFF] text-[10px] font-bold text-[#7C3AED] uppercase tracking-wider mb-2">
                <TrendingUp className="w-3 h-3 text-[#7C3AED]" />
                <span>Exploratory Calm Index Indicator</span>
              </div>
              <h4 className="font-bold text-[#171A35] text-sm sm:text-[15px] mb-1.5">
                {metric.headline}
              </h4>
              <p className="text-slate-600 font-normal leading-relaxed text-xs sm:text-[13px]">
                {metric.overview}
              </p>
              <div className="mt-2.5 p-2.5 rounded-xl bg-white/70 border border-purple-100/80 text-[11px] text-slate-600 font-medium">
                {metric.scoreSampleText}
              </div>
            </div>
          </div>

          {/* Indicator Interpretation Guide (Higher vs Lower scores) */}
          <div className="p-4 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Indicator Score Interpretation
            </h4>

            <div className="space-y-2">
              <div className="p-2.5 rounded-xl bg-emerald-50/60 border border-emerald-100/80 flex items-start gap-2.5 text-xs text-slate-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0 mt-1" />
                <div>
                  <strong className="text-emerald-900 font-semibold">Higher Score Indication:</strong>{' '}
                  <span className="text-slate-600">{metric.higherScoreDesc}</span>
                </div>
              </div>

              <div className="p-2.5 rounded-xl bg-amber-50/60 border border-amber-100/80 flex items-start gap-2.5 text-xs text-slate-700">
                <span className="w-2 h-2 rounded-full bg-amber-500 shrink-0 mt-1" />
                <div>
                  <strong className="text-amber-900 font-semibold">Lower Score Indication:</strong>{' '}
                  <span className="text-slate-600">{metric.lowerScoreDesc}</span>
                </div>
              </div>
            </div>
          </div>

          {/* WHAT CONTRIBUTES TO THIS INDICATOR? */}
          <div className="space-y-2.5 pt-1">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              WHAT CONTRIBUTES TO THIS INDICATOR?
            </h4>

            {metric.points.map((pt, i) => (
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

          {/* Subtle Non-Clinical Disclaimer Card */}
          <div className="p-3.5 rounded-2xl bg-[#F8FAFC] border border-slate-200/90 flex items-start gap-2.5 text-xs text-slate-600">
            <ShieldCheck className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" strokeWidth={2.2} />
            <p className="leading-relaxed">
              <strong className="text-[#171A35] font-semibold">Non-Clinical Standard:</strong>{' '}
              {metric.disclaimer}
            </p>
          </div>
        </div>

        {/* Modal Footer (Fixed at bottom) */}
        <div className="relative z-10 shrink-0 px-6 sm:px-7 py-3.5 sm:py-4 border-t border-slate-100 bg-slate-50/90 flex items-center justify-between gap-3 overflow-hidden">
          {/* Left Label */}
          <div className="text-[11px] sm:text-xs text-slate-400 font-medium z-10">
            Exploratory Calm Index &bull; Illustrative Sample Preview
          </div>

          {/* Dark Navy Pill-Shaped Close Button */}
          <button
            type="button"
            onClick={onClose}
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
    </div>,
    document.body
  );
}
