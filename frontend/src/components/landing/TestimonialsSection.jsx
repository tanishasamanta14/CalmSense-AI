import React, { useState } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, Sparkles, Heart } from 'lucide-react';
import { sampleTestimonials } from '../../data/landingData';

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // For desktop, show 3 items in a row. On tablet 2, on mobile 1.
  const totalItems = sampleTestimonials.length;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? totalItems - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === totalItems - 1 ? 0 : prev + 1));
  };

  // Get current slice of 3 items wrapping around
  const visibleTestimonials = [
    sampleTestimonials[currentIndex % totalItems],
    sampleTestimonials[(currentIndex + 1) % totalItems],
    sampleTestimonials[(currentIndex + 2) % totalItems],
  ];

  return (
    <section id="stories" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-[1360px] mx-auto border-t border-[#F1F1F8]">
      {/* Heading & Subtitle */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 sm:mb-16 gap-6">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C5CFA] text-[11px] font-bold uppercase tracking-wider mb-3">
            <Sparkles className="w-3.5 h-3.5 text-[#7C5CFA]" />
            <span>SAMPLE USER EXPERIENCES</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Real Stories, Real{' '}
            <span className="bg-gradient-to-r from-[#7C5CFA] to-[#0D9488] bg-clip-text text-transparent">
              Impact
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-[#64748B] mt-2">
            Hear about the experiences of people exploring their well-being journey.
          </p>

          <p className="text-[11px] text-slate-400 mt-1 italic">
            *Illustrative demo personas and sample feedback designed for Phase 1 interface demonstration.
          </p>
        </div>

        {/* Carousel Previous / Next Controls */}
        <div className="flex items-center gap-2.5 self-start md:self-auto">
          <button
            type="button"
            onClick={handlePrev}
            className="w-10 h-10 rounded-full bg-white border border-[#ECECF3] shadow-xs text-slate-600 hover:text-[#7C5CFA] hover:border-[#7C5CFA]/40 hover:bg-[#FAF8FE] flex items-center justify-center transition-all cursor-pointer"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="w-10 h-10 rounded-full bg-white border border-[#ECECF3] shadow-xs text-slate-600 hover:text-[#7C5CFA] hover:border-[#7C5CFA]/40 hover:bg-[#FAF8FE] flex items-center justify-center transition-all cursor-pointer"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Testimonials Desktop (3 Cards) & Mobile Carousel */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {visibleTestimonials.map((t, idx) => (
          <div
            key={`${t.id}-${idx}`}
            className="bg-white rounded-[26px] p-6 sm:p-7 border border-[#ECECF3] shadow-xs hover:shadow-md hover:border-[#7C5CFA]/30 transition-all duration-300 flex flex-col justify-between relative group"
          >
            <div>
              {/* Header: Rating & Quote Icon */}
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-1 text-amber-400">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                  <span className="text-[10px] text-slate-400 font-medium ml-1.5">(Sample Rating)</span>
                </div>
                <Quote className="w-6 h-6 text-slate-200 group-hover:text-[#7C5CFA]/30 transition-colors" />
              </div>

              {/* Quote Text */}
              <p className="text-xs sm:text-sm text-[#475569] leading-relaxed italic">
                "{t.quote}"
              </p>
            </div>

            {/* Author Footer */}
            <div className="pt-5 mt-5 border-t border-[#F1F1F8] flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Initials Avatar */}
                <div
                  className={`w-10 h-10 rounded-2xl bg-gradient-to-tr ${t.accentColor} text-white font-bold text-xs flex items-center justify-center shadow-xs`}
                >
                  {t.initials}
                </div>
                <div>
                  <h4 className="text-xs sm:text-sm font-bold text-[#0F172A]">{t.name}</h4>
                  <p className="text-[11px] text-[#64748B]">{t.role}</p>
                </div>
              </div>

              <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full ${t.bgLight} ${t.textColor}`}>
                {t.tag}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Carousel Progress Indicators */}
      <div className="flex items-center justify-center gap-2 mt-8">
        {sampleTestimonials.map((_, dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            onClick={() => setCurrentIndex(dotIdx)}
            className={`h-2 rounded-full transition-all cursor-pointer ${
              currentIndex === dotIdx ? 'w-8 bg-[#7C5CFA]' : 'w-2 bg-slate-200 hover:bg-slate-300'
            }`}
            aria-label={`Go to testimonial slide ${dotIdx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
