import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, useReducedMotion, useMotionValue, useTransform, animate } from 'framer-motion';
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

// Visual themes for the testimonial personas with slightly bright, eye-catching gradients
const CARD_THEMES = {
  't-1': {
    // Maya Lin: Luminous soft lavender gradient
    cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#FAF6FE] to-[#F3EAFF]',
    borderColor: 'border border-[#DDD0F8]',
    hoverBorder: 'hover:border-[#9333EA] hover:shadow-[0_12px_32px_rgba(124,58,237,0.14)]',
    accentGlow: 'from-purple-200/40 to-transparent',
    quoteBg: 'bg-gradient-to-br from-[#F5EEFF] to-[#EADBFC]',
    quoteColor: 'text-[#7C3AED]',
    avatarBg: 'bg-gradient-to-tr from-[#7C3AED] to-[#9333EA]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#F3EEFF]',
    badgeText: 'text-[#7C3AED]',
    badgeBorder: 'border-[#DDD0F8]',
    waveColor: '#D8B4FE',
    icon: Layers,
  },
  't-2': {
    // David Keller: Luminous soft mint gradient
    cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#F2FAF7] to-[#E2F7F0]',
    borderColor: 'border border-[#BCEEE2]',
    hoverBorder: 'hover:border-[#0D9488] hover:shadow-[0_12px_32px_rgba(13,148,136,0.14)]',
    accentGlow: 'from-teal-200/40 to-transparent',
    quoteBg: 'bg-gradient-to-br from-[#E6FAF2] to-[#CEF5E7]',
    quoteColor: 'text-[#0D9488]',
    avatarBg: 'bg-gradient-to-tr from-[#0D9488] to-[#10B981]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#E6FAF2]',
    badgeText: 'text-[#0D9488]',
    badgeBorder: 'border-[#99F6E4]',
    waveColor: '#99F6E4',
    icon: Activity,
  },
  't-3': {
    // Elena Rostova: Luminous soft sky blue gradient
    cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#F2F8FE] to-[#E1F0FD]',
    borderColor: 'border border-[#C6E0FD]',
    hoverBorder: 'hover:border-[#2563EB] hover:shadow-[0_12px_32px_rgba(37,99,235,0.14)]',
    accentGlow: 'from-blue-200/40 to-transparent',
    quoteBg: 'bg-gradient-to-br from-[#EBF5FF] to-[#D6EAFC]',
    quoteColor: 'text-[#2563EB]',
    avatarBg: 'bg-gradient-to-tr from-[#2563EB] to-[#3B82F6]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#EFF6FF]',
    badgeText: 'text-[#2563EB]',
    badgeBorder: 'border-[#BAE6FD]',
    waveColor: '#BAE6FD',
    icon: ShieldCheck,
  },
  't-4': {
    // Marcus Vance: Luminous warm amber gradient
    cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#FFFDF5] to-[#FEF2DA]',
    borderColor: 'border border-[#FDE68A]',
    hoverBorder: 'hover:border-[#D97706] hover:shadow-[0_12px_32px_rgba(217,119,6,0.14)]',
    accentGlow: 'from-amber-200/40 to-transparent',
    quoteBg: 'bg-gradient-to-br from-[#FEF9EE] to-[#FEF0D4]',
    quoteColor: 'text-[#D97706]',
    avatarBg: 'bg-gradient-to-tr from-[#D97706] to-[#F59E0B]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#FEF3C7]',
    badgeText: 'text-[#D97706]',
    badgeBorder: 'border-[#FDE68A]',
    waveColor: '#FDE68A',
    icon: Clock,
  },
  't-5': {
    // Sophia Patel: Luminous soft rose gradient
    cardBg: 'bg-gradient-to-b from-[#FFFFFF] via-[#FFF8FB] to-[#FCE6F2]',
    borderColor: 'border border-[#FBCFE8]',
    hoverBorder: 'hover:border-[#DB2777] hover:shadow-[0_12px_32px_rgba(219,39,119,0.14)]',
    accentGlow: 'from-pink-200/40 to-transparent',
    quoteBg: 'bg-gradient-to-br from-[#FDF2F8] to-[#FCE7F3]',
    quoteColor: 'text-[#DB2777]',
    avatarBg: 'bg-gradient-to-tr from-[#DB2777] to-[#EC4899]',
    avatarText: 'text-white',
    badgeBg: 'bg-[#FDF2F8]',
    badgeText: 'text-[#DB2777]',
    badgeBorder: 'border-[#FBCFE8]',
    waveColor: '#FBCFE8',
    icon: Heart,
  },
};

const MARQUEE_LOOP_SECONDS = 28;

export default function TestimonialsSection() {
  const shouldReduceMotion = useReducedMotion();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [autoDotIndex, setAutoDotIndex] = useState(0);
  const [itemsPerPage, setItemsPerPage] = useState(3);
  const [isInView, setIsInView] = useState(false);
  const [mode, setMode] = useState('auto'); // 'auto' (marquee) | 'manual' (arrows/dots/swipe)

  const trackOffset = useMotionValue(0);
  const perPageMV = useMotionValue(3);
  const touchStartXRef = useRef(null);
  const touchEndXRef = useRef(null);
  const sectionRef = useRef(null);
  const rafIdRef = useRef(null);
  const animControlsRef = useRef(null);
  const wasInViewRef = useRef(false);

  const totalItems = sampleTestimonials.length;
  const maxIndex = Math.max(0, totalItems - itemsPerPage);
  const safeIndex = Math.min(currentIndex, maxIndex);
  const activeDotIndex = mode === 'manual' ? safeIndex : Math.min(autoDotIndex, maxIndex);

  const trackX = useTransform(
    [trackOffset, perPageMV],
    ([offset, perPage]) => `-${(offset * 100) / perPage}%`
  );

  // Dynamically calculate visible items per slide based on responsive viewport
  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;
      const nextPerPage = width < 768 ? 1 : width < 1024 ? 2 : 3;
      const nextMax = Math.max(0, totalItems - nextPerPage);
      setItemsPerPage(nextPerPage);
      perPageMV.set(nextPerPage);
      setCurrentIndex((prev) => {
        const clamped = Math.min(prev, nextMax);
        if (clamped !== prev && mode === 'manual') {
          animControlsRef.current?.stop();
          trackOffset.jump(clamped);
        }
        return clamped;
      });
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [mode, perPageMV, totalItems, trackOffset]);

  // Cleanup animations on unmount
  useEffect(() => {
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
      }
      animControlsRef.current?.stop();
    };
  }, []);

  // Observe when Testimonials section enters/leaves viewport.
  // Leaving resets 'manual' back to 'auto' so scrolling back resumes automatic marquee.
  useEffect(() => {
    const target = sectionRef.current;
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        const nextInView = Boolean(entry.isIntersecting);
        const prevInView = wasInViewRef.current;
        wasInViewRef.current = nextInView;
        setIsInView(nextInView);

        if (!nextInView && prevInView) {
          animControlsRef.current?.stop();
          setMode('auto');
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  // Continuous non-stop linear right-to-left marquee in 'auto' mode while in viewport
  useEffect(() => {
    if (!isInView || mode !== 'auto' || shouldReduceMotion) {
      return undefined;
    }

    animControlsRef.current?.stop();
    const speedCardsPerSec = totalItems / MARQUEE_LOOP_SECONDS;
    let lastTimestamp = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTimestamp) / 1000, 0.05);
      lastTimestamp = now;

      let nextOffset = trackOffset.get() + speedCardsPerSec * dt;
      if (nextOffset >= totalItems) {
        nextOffset %= totalItems;
      }
      trackOffset.set(nextOffset);

      const dotBucketCount = maxIndex + 1;
      const nextDot = Math.floor(nextOffset) % dotBucketCount;
      setAutoDotIndex((prev) => (prev === nextDot ? prev : nextDot));

      rafIdRef.current = requestAnimationFrame(step);
    };

    rafIdRef.current = requestAnimationFrame(step);
    return () => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
    };
  }, [isInView, maxIndex, mode, shouldReduceMotion, totalItems, trackOffset]);

  const animateManualTo = useCallback(
    (targetOffset, { onComplete } = {}) => {
      if (rafIdRef.current !== null) {
        cancelAnimationFrame(rafIdRef.current);
        rafIdRef.current = null;
      }
      animControlsRef.current?.stop();

      if (shouldReduceMotion) {
        trackOffset.jump(targetOffset);
        onComplete?.();
        return;
      }

      animControlsRef.current = animate(trackOffset, targetOffset, {
        duration: 0.55,
        ease: [0.22, 1, 0.36, 1],
        onComplete,
      });
    },
    [shouldReduceMotion, trackOffset]
  );

  const handlePrev = () => {
    const currentOffset = trackOffset.get();
    const wasAuto = mode === 'auto';
    setMode('manual');

    let targetSlide;
    if (wasAuto) {
      if (currentOffset > maxIndex) {
        targetSlide = maxIndex;
      } else {
        const floorIdx = Math.floor(currentOffset);
        const frac = currentOffset - floorIdx;
        targetSlide = frac > 0.12 ? floorIdx : floorIdx <= 0 ? maxIndex : floorIdx - 1;
      }
    } else {
      if (currentOffset > maxIndex) {
        trackOffset.jump(0);
      }
      targetSlide = safeIndex <= 0 ? maxIndex : safeIndex - 1;
    }

    setCurrentIndex(targetSlide);
    animateManualTo(targetSlide);
  };

  const handleNext = () => {
    const currentOffset = trackOffset.get();
    const wasAuto = mode === 'auto';
    setMode('manual');

    if (wasAuto) {
      const floorIdx = Math.floor(currentOffset);
      if (floorIdx >= maxIndex) {
        setCurrentIndex(0);
        animateManualTo(totalItems, {
          onComplete: () => trackOffset.jump(0),
        });
      } else {
        const targetSlide = floorIdx + 1;
        setCurrentIndex(targetSlide);
        animateManualTo(targetSlide);
      }
      return;
    }

    if (currentOffset > maxIndex) {
      trackOffset.jump(0);
    }

    if (safeIndex >= maxIndex) {
      setCurrentIndex(0);
      animateManualTo(totalItems, {
        onComplete: () => trackOffset.jump(0),
      });
    } else {
      const targetSlide = safeIndex + 1;
      setCurrentIndex(targetSlide);
      animateManualTo(targetSlide);
    }
  };

  const handleDotClick = (dotIdx) => {
    const currentOffset = trackOffset.get();
    setMode('manual');
    setCurrentIndex(dotIdx);

    if (dotIdx === 0 && currentOffset > maxIndex + 0.5) {
      animateManualTo(totalItems, {
        onComplete: () => trackOffset.jump(0),
      });
      return;
    }

    animateManualTo(dotIdx);
  };

  // Touch handlers for responsive mobile swipe navigation (enters manual mode cleanly)
  const minSwipeDistance = 40;

  const handleTouchStart = (e) => {
    touchEndXRef.current = null;
    touchStartXRef.current = e.targetTouches?.[0]?.clientX ?? null;
  };

  const handleTouchMove = (e) => {
    touchEndXRef.current = e.targetTouches?.[0]?.clientX ?? null;
  };

  const handleTouchEnd = () => {
    const startX = touchStartXRef.current;
    const endX = touchEndXRef.current;
    if (startX !== null && endX !== null) {
      const distance = startX - endX;
      if (distance > minSwipeDistance) {
        handleNext();
      } else if (distance < -minSwipeDistance) {
        handlePrev();
      }
    }
    touchStartXRef.current = null;
    touchEndXRef.current = null;
  };

  // Duplicate cards so trackOffset wraps seamlessly across [0 .. totalItems)
  const trackTestimonials = [...sampleTestimonials, ...sampleTestimonials];

  return (
    <section
      ref={sectionRef}
      id="stories"
      className="scroll-mt-24 sm:scroll-mt-32 pt-10 sm:pt-12 pb-8 sm:pb-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto bg-gradient-to-b from-[#FAF8FD] via-white to-[#F8F5FD]/90 rounded-[36px] my-6 sm:my-8 border border-[#EFE9F8] relative shadow-xs"
    >
      {/* Background Decorative Ambient Glows and Waves (Isolated overflow to avoid clipping heading/badge) */}
      <div className="absolute inset-0 overflow-hidden rounded-[36px] pointer-events-none -z-0" aria-hidden="true">
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-12 -right-12 w-80 h-80 rounded-bl-[140px] bg-gradient-to-bl from-[#ECE4FB]/40 via-[#F5EFFE]/25 to-transparent pointer-events-none"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-10 -left-10 w-72 h-72 rounded-tr-[120px] bg-gradient-to-tr from-[#E6FAF5]/35 to-transparent pointer-events-none"
        />
        {/* Subtle flowing lavender wave decoration along bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-16 sm:h-20 pointer-events-none select-none opacity-40">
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
      </div>

      {/* Hero / Header Section: Centered Main Headline & Bold Lower Motto */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="relative mb-6 sm:mb-8 text-center max-w-3xl mx-auto z-10 px-2 sm:px-4"
      >
        {/* Centered Badge: USER PERSPECTIVES */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C3AED] text-[11px] font-bold uppercase tracking-wider mb-2.5 shadow-2xs">
          <Users className="w-3.5 h-3.5 text-[#7C3AED]" />
          <span>USER PERSPECTIVES</span>
        </div>

        {/* Centered Main Headline with Bold Navy Typography & Lavender Underline below Impact */}
        <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
          Real Stories, Real{' '}
          <span className="relative inline-block pb-1">
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#9333EA] bg-clip-text text-transparent">
              Impact
            </span>
            {/* Subtle curved lavender underline below Impact */}
            <svg
              className="absolute -bottom-0.5 left-0 w-full h-2.5 text-[#C4B5FD] pointer-events-none overflow-visible"
              viewBox="0 0 100 12"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <motion.path
                initial={{ pathLength: 0 }}
                whileInView={{ pathLength: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                d="M3 8.5 C25 3.5 75 11 97 4.5"
                stroke="currentColor"
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </span>
        </h2>

        {/* Bold Lower Motto */}
        <p className="text-sm sm:text-base font-bold text-[#0F172A] mt-2.5 leading-relaxed max-w-xl mx-auto">
          Hear about the experiences of people exploring their well-being journey.
        </p>

        {/* Non-clinical Illustrative Disclaimer */}
        <p className="text-[11px] font-medium text-slate-400 mt-1 italic max-w-lg mx-auto">
          *Illustrative demo personas and sample feedback designed for Phase 1 interface demonstration.
        </p>

        {/* Carousel Previous / Next Navigation Arrows */}
        <div className="flex items-center justify-center gap-3 mt-4">
          <motion.button
            type="button"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            onMouseDown={(e) => e.preventDefault()}
            onClick={handlePrev}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#E8DEF8] shadow-xs text-[#7C3AED] hover:text-[#6D28D9] hover:border-[#7C3AED] hover:bg-[#FAF8FE] hover:shadow-md transition-colors flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            aria-label="Previous testimonials"
          >
            <ChevronLeft className="w-5 h-5 text-[#7C3AED]" />
          </motion.button>
          <motion.button
            type="button"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.93 }}
            onMouseDown={(e) => e.preventDefault()}
            onClick={handleNext}
            className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white border border-[#E8DEF8] shadow-xs text-[#7C3AED] hover:text-[#6D28D9] hover:border-[#7C3AED] hover:bg-[#FAF8FE] hover:shadow-md transition-colors flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40"
            aria-label="Next testimonials"
          >
            <ChevronRight className="w-5 h-5 text-[#7C3AED]" />
          </motion.button>
        </div>
      </motion.div>

      {/* Carousel Track Container (Touch Enabled on Mobile) */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 overflow-hidden w-full select-none touch-pan-y"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <motion.div
          style={{ x: trackX }}
          className="flex will-change-transform"
        >
          {trackTestimonials.map((t, idx) => {
            const isClone = idx >= totalItems;
            const theme = CARD_THEMES[t.id] || CARD_THEMES['t-1'];
            const BadgeIcon = theme.icon;

            return (
              <div
                key={isClone ? `${t.id}-clone-${idx}` : t.id}
                aria-hidden={isClone ? true : undefined}
                className="w-full md:w-1/2 lg:w-1/3 flex-shrink-0 px-2.5 sm:px-3"
              >
                <div
                  className={`group relative ${theme.cardBg} rounded-[28px] p-5 sm:p-6 border ${theme.borderColor} ${theme.hoverBorder} shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full min-h-[285px] sm:min-h-[295px] overflow-hidden`}
                >
                  {/* Soft Corner Accent Glow inside card */}
                  <div
                    className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${theme.accentGlow} rounded-bl-full pointer-events-none opacity-40 group-hover:opacity-80 transition-opacity duration-300`}
                    aria-hidden="true"
                  />

                  {/* Subtle curved pastel wave decoration along bottom edge of card */}
                  <div
                    className="absolute -bottom-1 -right-1 w-32 h-16 pointer-events-none select-none opacity-50 group-hover:opacity-80 transition-opacity"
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
                    <div className="flex items-center justify-between mb-3">
                      {/* 5-Star Rating in Warm Golden Yellow */}
                      <div className="flex items-center gap-1">
                        {[...Array(t.rating || 5)].map((_, i) => (
                          <Star
                            key={i}
                            className="w-4 h-4 fill-amber-400 text-amber-400"
                          />
                        ))}
                        <span className="text-[11px] text-slate-500 font-semibold ml-1.5">
                          (Sample 5.0)
                        </span>
                      </div>

                      {/* Small quote icon container matching accent color */}
                      <div
                        className={`w-8 h-8 rounded-xl flex items-center justify-center ${theme.quoteBg} shadow-2xs group-hover:scale-105 transition-transform`}
                      >
                        <Quote className={`w-4 h-4 ${theme.quoteColor} fill-current opacity-80`} />
                      </div>
                    </div>

                    {/* Testimonial Quote in Dark Navy Italic with stable height */}
                    <div className="min-h-[72px] sm:min-h-[76px] flex items-center">
                      <p className="text-xs sm:text-[13.5px] lg:text-[14px] text-[#1E293B] leading-[1.65] italic font-normal">
                        “{t.quote}”
                      </p>
                    </div>
                  </div>

                  {/* Profile Section with Divider */}
                  <div className="relative z-10 pt-4 mt-5 border-t border-slate-200/80 flex items-center justify-between gap-3">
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
        </motion.div>
      </motion.div>

      {/* Pagination Indicators (Dots) */}
      <div className="flex items-center justify-center gap-2 mt-6 sm:mt-7 mb-1 relative z-10">
        {[...Array(maxIndex + 1)].map((_, dotIdx) => (
          <button
            key={dotIdx}
            type="button"
            onMouseDown={(e) => e.preventDefault()}
            onClick={() => handleDotClick(dotIdx)}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#7C3AED]/40 ${
              activeDotIndex === dotIdx
                ? 'w-8 bg-[#7C3AED]'
                : 'w-2 bg-[#E2D9F3] hover:bg-[#D5CBE8]'
            }`}
            aria-label={`Go to testimonial slide ${dotIdx + 1}`}
          />
        ))}
      </div>
    </section>
  );
}
