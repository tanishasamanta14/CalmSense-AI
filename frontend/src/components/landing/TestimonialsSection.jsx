import React, { useState, useEffect } from 'react';
import {
  Users,
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Layers,
  Activity,
  ShieldCheck,
  Clock,
  Heart,
} from 'lucide-react';
import { sampleTestimonials } from '../../data/landingData';

// Visual themes for the testimonial personas matching the approved reference design
const CARD_THEMES = {
  't-1': {
    // Maya Lin: Light lavender
    cardBg: 'bg-[#FCFAFF]',
    borderColor: 'border-[#EAE4F5]',
    hoverBorder: 'hover:border-[#C4B5FD]',
    quoteBg: 'bg-[#F3ECFF]',
    quoteColor: 'text-[#8B5CF6]',
    avatarBg: 'bg-[#7C3AED]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#F3EEFF]',
    badgeText: 'text-[#7C3AED]',
    badgeBorder: 'border-[#E9DEFF]',
    waveColor: '#EDE4FF',
    icon: Layers,
  },
  't-2': {
    // David Keller: Light mint green
    cardBg: 'bg-[#FAFDFA]',
    borderColor: 'border-[#D6EFE7]',
    hoverBorder: 'hover:border-[#99E6D8]',
    quoteBg: 'bg-[#E9FAF5]',
    quoteColor: 'text-[#10B981]',
    avatarBg: 'bg-[#10B981]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#E9FAF5]',
    badgeText: 'text-[#0D9488]',
    badgeBorder: 'border-[#C6EFE5]',
    waveColor: '#D1F2EA',
    icon: Activity,
  },
  't-3': {
    // Elena Rostova: Light sky blue
    cardBg: 'bg-[#FAFBFF]',
    borderColor: 'border-[#D9E6FC]',
    hoverBorder: 'hover:border-[#A5CBFE]',
    quoteBg: 'bg-[#EDF5FF]',
    quoteColor: 'text-[#2563EB]',
    avatarBg: 'bg-[#2563EB]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#EDF5FF]',
    badgeText: 'text-[#2563EB]',
    badgeBorder: 'border-[#CDE0FE]',
    waveColor: '#D6E6FE',
    icon: ShieldCheck,
  },
  't-4': {
    // Marcus Vance: Light amber
    cardBg: 'bg-[#FFFEFB]',
    borderColor: 'border-[#FDE68A]',
    hoverBorder: 'hover:border-[#FCD34D]',
    quoteBg: 'bg-[#FEF3C7]',
    quoteColor: 'text-[#D97706]',
    avatarBg: 'bg-[#F59E0B]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#FEF3C7]',
    badgeText: 'text-[#D97706]',
    badgeBorder: 'border-[#FDE68A]',
    waveColor: '#FDE68A',
    icon: Clock,
  },
  't-5': {
    // Sophia Patel: Light rose/pink
    cardBg: 'bg-[#FFFBFD]',
    borderColor: 'border-[#FBCFE8]',
    hoverBorder: 'hover:border-[#F9A8D4]',
    quoteBg: 'bg-[#FCE7F3]',
    quoteColor: 'text-[#DB2777]',
    avatarBg: 'bg-[#EC4899]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#FCE7F3]',
    badgeText: 'text-[#DB2777]',
    badgeBorder: 'border-[#FBCFE8]',
    waveColor: '#FBCFE8',
    icon: Heart,
  },
};

export default function TestimonialsSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [touchStartX, setTouchStartX] = useState(null);
  const [touchEndX, setTouchEndX] = useState(null);

  // Dynamically calculate visible items per slide based on responsive viewport
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      if (width < 768) {
        setItemsPerPage(1);
      } else if (width < 1024) {
        setItemsPerPage(2);
      } else {
        setItemsPerPage(3);
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalItems = sampleTestimonials.length;
  const maxIndex = Math.max(0, totalItems - itemsPerPage);

  // Keep currentIndex bounded when itemsPerPage changes
  useEffect(() => {
    if (currentIndex > maxIndex) {
      setCurrentIndex(maxIndex);
    }
  }, [maxIndex, currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  };

  // Touch handlers for mobile swipe navigation
  const minSwipeDistance = 40;

  const handleTouchStart = (e) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
    setTouchStartX(null);
    setTouchEndX(null);
  };

  return (
    <section
      id="stories"
      className="scroll-mt-24 py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-b from-[#FAF8FD] via-white to-[#F8F5FD]/90 rounded-[36px] my-6 border border-[#EFE9F8] relative overflow-hidden shadow-xs"
    >
      {/* Soft Ambient Pastel Glows */}
      <div
        className="absolute -top-12 -right-12 w-80 h-80 rounded-bl-[140px] bg-gradient-to-bl from-[#ECE4FB]/35 via-[#F5EFFE]/20 to-transparent pointer-events-none -z-0"
        aria-hidden="true"
      />
      <div
        className="absolute -bottom-10 -left-10 w-72 h-72 rounded-tr-[120px] bg-gradient-to-tr from-[#E6FAF5]/30 to-transparent pointer-events-none -z-0"
        aria-hidden="true"
      />

      {/* Hero / Header Section: Clean & Spacious without decorative illustrations */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10 sm:mb-12 gap-6 relative z-10">
        {/* Left Column: Badge, Heading, Subtitle & Non-clinical Disclaimer */}
        <div className="max-w-2xl text-left">
          {/* Badge: SAMPLE USER EXPERIENCES */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Users className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>SAMPLE USER EXPERIENCES</span>
          </div>

          {/* Heading with bold typography & subtle lavender underline below Impact */}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Real Stories, Real{' '}
            <span className="relative inline-block">
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#9333EA] bg-clip-text text-transparent">
                Impact
              </span>
              {/* Subtle lavender underline below Impact */}
              <svg
                className="absolute -bottom-1.5 left-0 w-full h-2.5 text-[#DDD6FE] pointer-events-none"
                viewBox="0 0 100 12"
                fill="none"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M3 8.5 C25 3.5 75 11 97 4.5"
                  stroke="currentColor"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-[#64748B] mt-2.5 leading-relaxed">
            Hear about the experiences of people exploring their well-being journey.
          </p>

          <p className="text-[11px] text-slate-400 mt-1.5 italic">
            *Illustrative demo personas and sample feedback designed for Phase 1 interface demonstration.
          </p>
        </div>

        {/* Right Column: Carousel Previous / Next Navigation Arrows */}
        <div className="flex items-center gap-3 self-end sm:self-center">
          <button
            type="button"
            onClick={handlePrev}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#E8DEF8] shadow-xs text-[#7C3AED] hover:text-[#6D28D9] hover:border-[#7C3AED] hover:bg-[#FAF8FE] hover:shadow-md active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-5 h-5 text-[#7C3AED]" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#E8DEF8] shadow-xs text-[#7C3AED] hover:text-[#6D28D9] hover:border-[#7C3AED] hover:bg-[#FAF8FE] hover:shadow-md active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-5 h-5 text-[#7C3AED]" />
          </button>
        </div>
      </div>

      {/* Carousel Track Container (Touch Enabled on Mobile) */}
      <div
        className="relative z-10 overflow-hidden w-full select-none touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex transition-transform duration-500 ease-out"
          style={{
            transform: `translateX(-${currentIndex * (100 / itemsPerPage)}%)`,
          }}
        >
          {sampleTestimonials.map((t) => {
            const theme = CARD_THEMES[t.id] || CARD_THEMES['t-1'];
            const BadgeIcon = theme.icon;

            return (
              <div
                key={t.id}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-2.5 sm:px-3"
              >
                <div
                  className={`group relative ${theme.cardBg} rounded-[28px] p-6 sm:p-7 border ${theme.borderColor} ${theme.hoverBorder} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden`}
                >
                  {/* Subtle curved pastel decoration along bottom edge of card */}
                  <div
                    className="absolute -bottom-1 -right-1 w-32 h-16 pointer-events-none select-none opacity-40 group-hover:opacity-70 transition-opacity"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 120 60" fill="none" className="w-full h-full">
                      <path
                        d="M0 45 C40 30 75 55 120 30 L120 60 L0 60 Z"
                        fill={theme.waveColor}
                      />
                      <path
                        d="M30 48 C65 38 85 58 120 42 L120 60 L30 60 Z"
                        fill={theme.waveColor}
                        opacity="0.6"
                      />
                    </svg>
                  </div>

                  {/* Top Content: 5-Star Rating & Quote Icon */}
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-4">
                      {/* 5-Star Rating in Warm Golden Yellow */}
                      <div className="flex items-center gap-1">
                        {[...Array(t.rating || 5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                        <span className="text-[11px] text-slate-400 font-medium ml-1.5">
                          (Sample 5.0)
                        </span>
                      </div>

                      {/* Small quote icon container matching accent color */}
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${theme.quoteBg} shadow-2xs group-hover:scale-105 transition-transform`}
                      >
                        <Quote className={`w-4 h-4 ${theme.quoteColor} fill-current opacity-70`} />
                      </div>
                    </div>

                    {/* Testimonial Quote in Dark Navy Italic with readable line spacing */}
                    <p className="text-xs sm:text-[13.5px] lg:text-[14px] text-[#1E293B] leading-[1.65] italic font-normal">
                      “{t.quote}”
                    </p>
                  </div>

                  {/* Profile Section with Divider */}
                  <div className="relative z-10 pt-5 mt-6 border-t border-slate-100/90 flex items-center justify-between gap-3">
                    {/* Author Details: Avatar Initials, Bold Name & Muted Role */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs tracking-wider shadow-2xs flex-shrink-0 ${theme.avatarBg} ${theme.avatarText}`}
                      >
                        {t.initials}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-[#0F172A] leading-snug">
                          {t.name}
                        </h4>
                        <p className="text-[11px] text-[#64748B] mt-0.5 leading-tight">
                          {t.role}
                        </p>
                      </div>
                    </div>

                    {/* Category Pill with Icon */}
                    <span
                      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] sm:text-[10.5px] font-bold uppercase tracking-wider border shadow-2xs flex-shrink-0 ${theme.badgeBg} ${theme.badgeText} ${theme.badgeBorder}`}
                    >
                      <BadgeIcon className="w-3 h-3" />
                      <span>{t.tag}</span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Pagination Indicators (Dots) */}
      <div className="flex items-center justify-center gap-2 mt-8 sm:mt-10 mb-4 relative z-10">
        {[...Array(maxIndex + 1)].map((_, dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            onClick={() => setCurrentIndex(dotIdx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 ${
              currentIndex === dotIdx
                ? 'w-8 bg-[#7C3AED]'
                : 'w-2 bg-[#E2D9F3] hover:bg-[#D5CBE8]'
            }`}
            aria-label={`Go to testimonial slide ${dotIdx + 1}`}
          />
        ))}
      </div>

      {/* Subtle flowing lavender wave decoration along bottom of section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 pointer-events-none select-none opacity-40 overflow-hidden -z-0"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 70"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0 35 C280 15 560 55 840 28 C1120 10 1320 45 1440 32 L1440 70 L0 70 Z"
            fill="#F3ECFF"
          />
          <path
            d="M0 48 C240 30 520 60 820 40 C1100 20 1320 52 1440 42 L1440 70 L0 70 Z"
            fill="#EDE4FF"
            opacity="0.6"
          />
        </svg>
      </div>
    </section>
  );
}
