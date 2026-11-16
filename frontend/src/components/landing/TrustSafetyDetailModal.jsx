import React, { useEffect, useCallback } from 'react';
import {
  X,
  ShieldCheck,
  Lock,
  EyeOff,
  HeartHandshake,
  CheckCircle2,
  AlertTriangle,
  Info,
  ExternalLink,
} from 'lucide-react';

/**
 * TrustSafetyDetailModal Component
 *
 * Compact, centered, accessible modal providing in-depth explanations
 * for each of the four Trust & Safety cards.
 */
export default function TrustSafetyDetailModal({ isOpen, onClose, card }) {
  // Keyboard accessibility: Escape key closes modal & lock background scroll
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !card) return null;

  const IconComponent = card.icon;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="trust-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/40 backdrop-blur-xs transition-opacity duration-200 animate-in fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-lg max-h-[88vh] bg-white rounded-3xl sm:rounded-[32px] border border-[#E9DEFF]/70 shadow-[0_20px_50px_rgba(15,23,42,0.16)] flex flex-col overflow-hidden animate-in zoom-in-95 duration-200 my-auto">
        {/* Top Pastel Ambient Header */}
        <div className={`relative px-6 sm:px-7 pt-6 pb-5 ${card.modalHeaderBg} border-b ${card.border} flex items-start justify-between gap-4 shrink-0`}>
          <div className="flex items-center gap-3.5 min-w-0">
            {/* Themed Rounded Icon Container */}
            <div
              className={`w-12 h-12 rounded-2xl ${card.iconContainer} border flex items-center justify-center shrink-0 shadow-xs`}
            >
              <IconComponent className={`w-6 h-6 ${card.iconColor}`} />
            </div>

            <div className="min-w-0">
              {/* Category Pill */}
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-[10.5px] font-bold uppercase tracking-wider mb-1 ${card.pillStyle}`}
              >
                {card.category}
              </span>
              <h3
                id="trust-modal-title"
                className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight leading-snug truncate"
              >
                {card.title}
              </h3>
            </div>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/80 hover:bg-white text-slate-400 hover:text-slate-600 border border-slate-200/60 shadow-2xs flex items-center justify-center transition-colors cursor-pointer shrink-0 focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            aria-label="Close dialog"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="px-6 sm:px-7 py-5 overflow-y-auto space-y-4 text-left">
          {/* Main Description */}
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed">
            {card.modalOverview}
          </p>

          {/* Structured Highlights / Key Safeguards */}
          <div className="space-y-2.5 pt-1">
            <h4 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
              {card.modalSectionTitle || 'Key Safeguards & Principles'}
            </h4>
            <div className="space-y-2">
              {card.modalHighlights.map((item, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2.5 p-3 rounded-2xl bg-[#FAF9FD] border border-[#F0EBF8] text-xs sm:text-[13px] text-[#334155] leading-relaxed"
                >
                  <CheckCircle2 className={`w-4 h-4 ${card.iconColor} shrink-0 mt-0.5`} />
                  <div>
                    <span className="font-semibold text-[#0F172A]">{item.label}: </span>
                    <span>{item.text}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Callout Notice or Reassurance */}
          {card.modalNotice && (
            <div className={`p-3.5 rounded-2xl border ${card.noticeBorder} ${card.noticeBg} text-xs leading-relaxed flex items-start gap-2.5`}>
              <Info className={`w-4 h-4 ${card.iconColor} shrink-0 mt-0.5`} />
              <div className="text-[#334155]">
                <span className="font-bold text-[#0F172A]">{card.noticeHeading}: </span>
                <span>{card.modalNotice}</span>
              </div>
            </div>
          )}
        </div>

        {/* Fixed Footer */}
        <div className="px-6 sm:px-7 py-3.5 bg-slate-50/80 border-t border-slate-100 flex items-center justify-between gap-3 shrink-0">
          <span className="text-[11px] font-medium text-slate-400">
            CalmSense AI • Responsible Mental Wellness
          </span>
          <button
            type="button"
            onClick={onClose}
            className={`px-4 py-1.5 text-xs font-semibold rounded-full bg-white hover:bg-[#FAF8FE] border ${card.border} text-[#0F172A] hover:text-[#7C3AED] shadow-2xs transition-all cursor-pointer`}
          >
            Got It
          </button>
        </div>
      </div>
    </div>
  );
}
