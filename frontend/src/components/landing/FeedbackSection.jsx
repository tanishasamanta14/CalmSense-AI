import React, { useState } from 'react';
import { MessageSquare, ChevronLeft, ChevronRight, Sparkles, CheckCircle2 } from 'lucide-react';
import { sampleFeedback } from '../../data/landingData';

export default function FeedbackSection() {
  const [feedbackIndex, setFeedbackIndex] = useState(0);

  const total = sampleFeedback.length;
  const current = sampleFeedback[feedbackIndex];

  const handlePrev = () => {
    setFeedbackIndex((prev) => (prev === 0 ? total - 1 : prev - 1));
  };

  const handleNext = () => {
    setFeedbackIndex((prev) => (prev === total - 1 ? 0 : prev + 1));
  };

  return (
    <section id="feedback" className="scroll-mt-24 sm:scroll-mt-28 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-[#F7F4FD]/80 rounded-[36px] my-6 border border-[#EAE4F5]">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#EBFBF7] border border-[#B2F5EA] text-[#0D9488] text-[11px] font-bold uppercase tracking-wider mb-3">
            <MessageSquare className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>COMMUNITY FEEDBACK</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Someone Says...
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-1.5">
            We listen, learn and improve.
          </p>
          <p className="text-[11px] text-slate-400 mt-1 italic">
            *Sample community inputs illustrating our feedback architecture for upcoming user submissions.
          </p>
        </div>

        {/* Highlighted Feedback Card with Carousel Navigation */}
        <div className="relative bg-white rounded-[32px] p-8 sm:p-12 border border-[#ECE7FC] shadow-xl shadow-purple-950/5">
          {/* Top Row: Category Badge & Status */}
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <span className={`text-xs font-bold px-3 py-1 rounded-full border ${current.categoryColor}`}>
              {current.category}
            </span>

            <div className="flex items-center gap-1.5 text-[11px] font-medium text-emerald-600 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-100">
              <CheckCircle2 className="w-3 h-3 text-emerald-500" />
              <span>{current.status}</span>
            </div>
          </div>

          {/* Large Quote Content */}
          <blockquote className="text-base sm:text-xl lg:text-2xl font-medium text-[#1E293B] leading-relaxed italic mb-8">
            "{current.quote}"
          </blockquote>

          {/* Bottom Row: Author details & Nav Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-slate-100">
            <div>
              <h4 className="text-sm font-bold text-[#0F172A]">{current.author}</h4>
              <p className="text-xs text-[#64748B]">{current.focusArea}</p>
            </div>

            {/* Position Indicator & Controls */}
            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold text-slate-400">
                {feedbackIndex + 1} of {total}
              </span>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="w-9 h-9 rounded-full bg-[#FAF8FE] border border-[#ECE7FC] text-slate-600 hover:text-[#7C5CFA] hover:border-[#7C5CFA]/40 flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Previous feedback"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="w-9 h-9 rounded-full bg-[#FAF8FE] border border-[#ECE7FC] text-slate-600 hover:text-[#7C5CFA] hover:border-[#7C5CFA]/40 flex items-center justify-center transition-all cursor-pointer"
                  aria-label="Next feedback"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Carousel Dots */}
        <div className="flex items-center justify-center gap-2 mt-6">
          {sampleFeedback.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setFeedbackIndex(idx)}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                feedbackIndex === idx ? 'w-6 bg-[#0D9488]' : 'w-2 bg-slate-300 hover:bg-slate-400'
              }`}
              aria-label={`Jump to feedback ${idx + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
