import React, { useState, useEffect } from 'react';
import {
  Star,
  ChevronLeft,
  ChevronRight,
  Quote,
  Sparkles,
  Compass,
  Activity,
  ShieldCheck,
  Heart,
  Clock,
} from 'lucide-react';
import { sampleTestimonials } from '../../data/landingData';

// Visual themes for the testimonial personas matching approved pastel wellness palette
const CARD_THEMES = {
  't-1': {
    // Maya Lin: Pale lavender (#F3ECFF) with violet (#8755E8)
    cardBg: 'bg-[#FCFAFF]',
    borderColor: 'border-[#EDE4FF]',
    hoverBorder: 'hover:border-[#C4B5FD]',
    accentColor: '#8755E8',
    quoteColor: 'text-[#8755E8]',
    quoteBg: 'bg-[#F3ECFF]',
    avatarBg: '#F3ECFF',
    avatarText: '#8755E8',
    avatarBorder: '#DDD1FE',
    badgeBg: 'bg-[#F3ECFF]',
    badgeText: 'text-[#8755E8]',
    badgeBorder: 'border-[#DDD1FE]',
    waveColor: '#DDD1FE',
    icon: Compass,
  },
  't-2': {
    // David Keller: Pale mint (#E9FAF5) with teal (#16A995)
    cardBg: 'bg-[#FAFDFA]',
    borderColor: 'border-[#D1F2EA]',
    hoverBorder: 'hover:border-[#99E6D8]',
    accentColor: '#16A995',
    quoteColor: 'text-[#16A995]',
    quoteBg: 'bg-[#E9FAF5]',
    avatarBg: '#E9FAF5',
    avatarText: '#16A995',
    avatarBorder: '#C6EFE5',
    badgeBg: 'bg-[#E9FAF5]',
    badgeText: 'text-[#16A995]',
    badgeBorder: 'border-[#C6EFE5]',
    waveColor: '#C6EFE5',
    icon: Activity,
  },
  't-3': {
    // Elena Rostova: Pale blue (#EDF5FF) with blue (#4285E8)
    cardBg: 'bg-[#FAFBFF]',
    borderColor: 'border-[#D6E6FE]',
    hoverBorder: 'hover:border-[#A5CBFE]',
    accentColor: '#4285E8',
    quoteColor: 'text-[#4285E8]',
    quoteBg: 'bg-[#EDF5FF]',
    avatarBg: '#EDF5FF',
    avatarText: '#4285E8',
    avatarBorder: '#CDE0FE',
    badgeBg: 'bg-[#EDF5FF]',
    badgeText: 'text-[#4285E8]',
    badgeBorder: 'border-[#CDE0FE]',
    waveColor: '#CDE0FE',
    icon: ShieldCheck,
  },
  't-4': {
    // Marcus Vance: Pale amber (#FEF3C7) with amber (#D97706)
    cardBg: 'bg-[#FFFEFB]',
    borderColor: 'border-[#FDE68A]',
    hoverBorder: 'hover:border-[#FCD34D]',
    accentColor: '#D97706',
    quoteColor: 'text-[#D97706]',
    quoteBg: 'bg-[#FEF3C7]',
    avatarBg: '#FEF3C7',
    avatarText: '#D97706',
    avatarBorder: '#FDE68A',
    badgeBg: 'bg-[#FEF3C7]',
    badgeText: 'text-[#D97706]',
    badgeBorder: 'border-[#FDE68A]',
    waveColor: '#FDE68A',
    icon: Clock,
  },
  't-5': {
    // Sophia Patel: Pale rose (#FCE7F3) with rose (#DB2777)
    cardBg: 'bg-[#FFFBFD]',
    borderColor: 'border-[#FBCFE8]',
    hoverBorder: 'hover:border-[#F9A8D4]',
    accentColor: '#DB2777',
    quoteColor: 'text-[#DB2777]',
    quoteBg: 'bg-[#FCE7F3]',
    avatarBg: '#FCE7F3',
    avatarText: '#DB2777',
    avatarBorder: '#FBCFE8',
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

      {/* Hero / Header Section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 sm:mb-14 gap-6 sm:gap-8 relative z-10">
        {/* Left Column: Badge, Heading, Subtitle & Non-clinical Disclaimer */}
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider mb-3 shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#7C3AED]" />
            <span>SAMPLE USER EXPERIENCES</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Real Stories, Real{' '}
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#A855F7] bg-clip-text text-transparent">
              Impact
            </span>
          </h2>

          <p className="text-xs sm:text-sm text-[#64748B] mt-2.5 leading-relaxed">
            Hear about the experiences of people exploring their well-being journey.
          </p>

          <p className="text-[11px] text-slate-400 mt-1.5 italic">
            *Illustrative demo personas and sample feedback designed for Phase 1 interface demonstration.
          </p>
        </div>

        {/* Right Column: Lotus & Stacked Stones Illustration + Carousel Navigation Controls */}
        <div className="flex items-center gap-4 sm:gap-6 self-start md:self-end">
          {/* Subtle Lotus Flower & Stacked Stones Illustration with Wave Background */}
          <div
            className="hidden sm:flex items-center justify-center relative w-36 h-20 sm:w-40 sm:h-24 select-none pointer-events-none opacity-90"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 170 100"
              fill="none"
              className="w-full h-full drop-shadow-2xs"
            >
              {/* Delicate lavender wave decorations behind illustration */}
              <path
                d="M10 78 C45 68 85 88 125 72 C145 64 158 70 165 74"
                stroke="#DDD1FE"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.8"
              />
              <path
                d="M20 86 C60 76 95 94 135 80 C150 75 160 80 168 84"
                stroke="#EDE4FF"
                strokeWidth="1.2"
                strokeLinecap="round"
                opacity="0.9"
              />
              <path
                d="M5 68 C35 60 70 76 105 64 C120 59 135 64 145 68"
                stroke="#E9DEFF"
                strokeWidth="1.1"
                strokeLinecap="round"
                opacity="0.6"
              />

              {/* Stacked Balance Stones (Cairn) */}
              {/* Ground Shadow */}
              <ellipse cx="50" cy="85" rx="30" ry="5" fill="#E8DEF4" opacity="0.5" />

              {/* Base Stone */}
              <ellipse
                cx="50"
                cy="79"
                rx="28"
                ry="9"
                fill="#F3EDF9"
                stroke="#D8CCE8"
                strokeWidth="1.3"
              />

              {/* Middle Stone */}
              <ellipse
                cx="51"
                cy="66"
                rx="21"
                ry="7.5"
                fill="#F8F4FD"
                stroke="#E2D8F0"
                strokeWidth="1.3"
              />

              {/* Top Stone */}
              <ellipse
                cx="52"
                cy="54"
                rx="14"
                ry="5.5"
                fill="#FCFAFE"
                stroke="#ECE4F6"
                strokeWidth="1.3"
              />

              {/* Gentle Blooming Lotus Flower beside the stones */}
              {/* Lotus Pad Leaf */}
              <path
                d="M85 77 C96 73 124 73 138 77 C124 81 96 81 85 77 Z"
                fill="#E8FAF5"
                stroke="#A7F3D0"
                strokeWidth="1.1"
              />

              {/* Outer Left Petal */}
              <path
                d="M112 74 C96 70 91 55 101 48 C105 56 109 66 112 74 Z"
                fill="#FAF5FF"
                stroke="#C084FC"
                strokeWidth="1.2"
              />

              {/* Outer Right Petal */}
              <path
                d="M112 74 C128 70 133 55 123 48 C119 56 115 66 112 74 Z"
                fill="#FAF5FF"
                stroke="#C084FC"
                strokeWidth="1.2"
              />

              {/* Inner Left Petal */}
              <path
                d="M112 74 C102 67 101 46 112 37 C114 46 114 66 112 74 Z"
                fill="#F3E8FF"
                stroke="#8B5CF6"
                strokeWidth="1.2"
              />

              {/* Inner Right Petal */}
              <path
                d="M112 74 C122 67 123 46 112 37 C110 46 110 66 112 74 Z"
                fill="#E9D5FF"
                stroke="#7C3AED"
                strokeWidth="1.2"
              />

              {/* Center Stamen Accent */}
              <circle cx="112" cy="44" r="2.2" fill="#F59E0B" />
              <circle cx="112" cy="44" r="4.2" fill="#FDE68A" opacity="0.45" />

              {/* Gentle Floating Spores/Sparkles */}
              <circle cx="132" cy="38" r="1.2" fill="#C084FC" opacity="0.75" />
              <circle cx="74" cy="48" r="1" fill="#8B5CF6" opacity="0.6" />
            </svg>
          </div>

          {/* Carousel Previous / Next Arrow Controls */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={handlePrev}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#E2D9F3] shadow-xs text-slate-600 hover:text-[#7C3AED] hover:border-[#7C3AED]/50 hover:bg-[#FAF8FE] hover:shadow-md active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
              aria-label="Previous testimonials"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#E2D9F3] shadow-xs text-slate-600 hover:text-[#7C3AED] hover:border-[#7C3AED]/50 hover:bg-[#FAF8FE] hover:shadow-md active:scale-95 transition-all flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
              aria-label="Next testimonials"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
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
                  className={`group relative ${theme.cardBg} rounded-[26px] p-6 sm:p-7 border ${theme.borderColor} ${theme.hoverBorder} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full overflow-hidden`}
                >
                  {/* Subtle individual pastel wave decoration pinned at bottom of card */}
                  <div
                    className="absolute -bottom-1 -right-1 w-28 h-16 pointer-events-none select-none opacity-30 group-hover:opacity-60 transition-opacity"
                    aria-hidden="true"
                  >
                    <svg viewBox="0 0 100 50" fill="none" className="w-full h-full">
                      <path
                        d="M0 35 C30 25 50 45 100 25 L100 50 L0 50 Z"
                        fill={theme.waveColor}
                      />
                      <path
                        d="M20 40 C50 30 70 48 100 38 L100 50 L20 50 Z"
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
                        <span className="text-[10px] text-slate-400 font-medium ml-1.5">
                          (Sample 5.0)
                        </span>
                      </div>

                      {/* Small quote icon in top-right matching card accent */}
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${theme.quoteBg} shadow-2xs group-hover:scale-105 transition-transform`}
                      >
                        <Quote className={`w-4 h-4 ${theme.quoteColor}`} />
                      </div>
                    </div>

                    {/* Testimonial Quote in Dark Navy Italic */}
                    <p className="text-xs sm:text-sm text-[#1E293B] leading-relaxed italic font-normal">
                      "{t.quote}"
                    </p>
                  </div>

                  {/* Profile Section with Divider */}
                  <div className="relative z-10 pt-5 mt-6 border-t border-slate-100/90 flex items-center justify-between gap-3">
                    {/* Author Details: Avatar Initials, Name & Role */}
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-10 h-10 sm:w-11 sm:h-11 rounded-full flex items-center justify-center font-bold text-xs tracking-wider border shadow-2xs flex-shrink-0"
                        style={{
                          backgroundColor: theme.avatarBg,
                          color: theme.avatarText,
                          borderColor: theme.avatarBorder,
                        }}
                      >
                        {t.initials}
                      </div>
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-[#0F172A]">
                          {t.name}
                        </h4>
                        <p className="text-[11px] text-[#64748B] mt-0.5 leading-snug">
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
                : 'w-2.5 bg-[#E2D9F3] hover:bg-[#D5CBE8]'
            }`}
            aria-label={`Go to testimonial slide ${dotIdx + 1}`}
          />
        ))}
      </div>

      {/* Subtle flowing lavender wave decoration along bottom of section */}
      <div
        className="absolute bottom-0 left-0 right-0 h-14 sm:h-18 pointer-events-none select-none opacity-45 overflow-hidden -z-0"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 64"
          fill="none"
          preserveAspectRatio="none"
          className="w-full h-full"
        >
          <path
            d="M0 32 C240 12 480 48 720 28 C960 8 1200 44 1440 24 L1440 64 L0 64 Z"
            fill="#F3ECFF"
          />
          <path
            d="M0 44 C200 28 500 56 800 38 C1100 20 1300 50 1440 36 L1440 64 L0 64 Z"
            fill="#EFE7FC"
            opacity="0.6"
          />
        </svg>
      </div>
    </section>
  );
}
