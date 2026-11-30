import React, { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ShieldCheck, HeartPulse, Heart, UsersRound, Brain, Leaf, X } from 'lucide-react';

/**
 * FeatureHighlightsSection Component
 *
 * Four elegant, horizontally aligned pastel feature highlight pills:
 * 1. Private & Secure (Purple/Lavender)
 * 2. Supportive Guidance (Soft Pink)
 * 3. Self-Awareness (Light Blue)
 * 4. Built for a Healthier You (Mint Green)
 *
 * Interactive Modal/Popup:
 * Clicking any pill opens a beautifully designed centered modal with
 * feature explanation, matching pastel gradient icon container, decorative gradient accent,
 * close button, and "Got it" button.
 */
export default function FeatureHighlightsSection() {
  const [selectedFeature, setSelectedFeature] = useState(null);
  const shouldReduceMotion = useReducedMotion();

  const highlights = [
    {
      id: 'private-secure',
      title: 'Private & Secure',
      icon: ShieldCheck,
      modalIcon: ShieldCheck,
      pillBg: 'bg-gradient-to-r from-[#FAF7FF] via-[#F6F0FE] to-[#F1E8FD]',
      borderColor: 'border-[#E4D7FA] hover:border-[#A855F7]/60 focus-visible:border-[#A855F7]',
      shadowColor: 'shadow-[0_4px_20px_rgba(147,51,234,0.06)] hover:shadow-[0_8px_25px_rgba(147,51,234,0.14)]',
      iconContainer: 'bg-gradient-to-br from-[#EDE4FF] to-[#DDC9FA] border border-[#D5BFF9] text-[#7C3AED]',
      accentGlow: 'from-purple-200/35 to-transparent',
      // Modal Content
      modalTitle: 'Your Privacy Comes First',
      modalDescription:
        'Your personal reflections and wellness journey deserve a safe space. CalmSense AI is designed with privacy-focused practices to help protect your personal information.',
      badgeBg: 'bg-[#F3EEFF] text-[#7C3AED] border-[#E9DEFF]',
      gradientAccent: 'from-[#7C3AED] to-[#A855F7]',
      buttonGradient: 'from-[#7C3AED] via-[#8B5CF6] to-[#6366F1]',
      modalGlow: 'from-purple-200/40 via-purple-100/20 to-transparent',
    },
    {
      id: 'supportive-guidance',
      title: 'Supportive Guidance',
      icon: HeartPulse,
      modalIcon: Heart,
      pillBg: 'bg-gradient-to-r from-[#FFF5F8] via-[#FDF2F7] to-[#FBE7F2]',
      borderColor: 'border-[#FBCFE8] hover:border-[#EC4899]/60 focus-visible:border-[#EC4899]',
      shadowColor: 'shadow-[0_4px_20px_rgba(236,72,153,0.06)] hover:shadow-[0_8px_25px_rgba(236,72,153,0.14)]',
      iconContainer: 'bg-gradient-to-br from-[#FCE7F3] to-[#FBCFE8] border border-[#F9A8D4] text-[#DB2777]',
      accentGlow: 'from-pink-200/35 to-transparent',
      // Modal Content
      modalTitle: 'Support That Understands You',
      modalDescription:
        'Receive gentle, personalized coping suggestions, mindfulness exercises, and supportive guidance based on your self-reflection.',
      badgeBg: 'bg-[#FDF2F8] text-[#DB2777] border-[#FCE7F3]',
      gradientAccent: 'from-[#DB2777] to-[#F472B6]',
      buttonGradient: 'from-[#DB2777] via-[#EC4899] to-[#F43F5E]',
      modalGlow: 'from-pink-200/40 via-pink-100/20 to-transparent',
    },
    {
      id: 'self-awareness',
      title: 'Self-Awareness',
      icon: UsersRound,
      modalIcon: Brain,
      pillBg: 'bg-gradient-to-r from-[#F0F7FF] via-[#EBF4FE] to-[#E2EFFF]',
      borderColor: 'border-[#BAE6FD] hover:border-[#3B82F6]/60 focus-visible:border-[#3B82F6]',
      shadowColor: 'shadow-[0_4px_20px_rgba(59,130,246,0.06)] hover:shadow-[0_8px_25px_rgba(59,130,246,0.14)]',
      iconContainer: 'bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] border border-[#93C5FD] text-[#0284C7]',
      accentGlow: 'from-blue-200/35 to-transparent',
      // Modal Content
      modalTitle: 'Understand Yourself Better',
      modalDescription:
        'Explore patterns in your thoughts, feelings, and self-reported experiences to build greater awareness of your emotional well-being over time.',
      badgeBg: 'bg-[#F0F9FF] text-[#0284C7] border-[#E0F2FE]',
      gradientAccent: 'from-[#0284C7] to-[#38BDF8]',
      buttonGradient: 'from-[#0284C7] via-[#0EA5E9] to-[#3B82F6]',
      modalGlow: 'from-blue-200/40 via-sky-100/20 to-transparent',
    },
    {
      id: 'healthier-you',
      title: 'Built for a Healthier You',
      icon: Leaf,
      modalIcon: Leaf,
      pillBg: 'bg-gradient-to-r from-[#F0FDF8] via-[#E6F9F2] to-[#D5F7E9]',
      borderColor: 'border-[#A7F3D0] hover:border-[#10B981]/60 focus-visible:border-[#10B981]',
      shadowColor: 'shadow-[0_4px_20px_rgba(16,185,129,0.06)] hover:shadow-[0_8px_25px_rgba(16,185,129,0.14)]',
      iconContainer: 'bg-gradient-to-br from-[#D1FAE5] to-[#A7F3D0] border border-[#6EE7B7] text-[#059669]',
      accentGlow: 'from-teal-200/35 to-transparent',
      // Modal Content
      modalTitle: 'Small Steps Toward Better Well-being',
      modalDescription:
        'Build healthier daily habits through breathing exercises, grounding techniques, mindful reflection, and progress tracking at your own pace.',
      badgeBg: 'bg-[#ECFDF5] text-[#059669] border-[#D1FAE5]',
      gradientAccent: 'from-[#059669] to-[#34D399]',
      buttonGradient: 'from-[#059669] via-[#10B981] to-[#14B8A6]',
      modalGlow: 'from-teal-200/40 via-emerald-100/20 to-transparent',
    },
  ];

  const handleCloseModal = useCallback(() => {
    setSelectedFeature(null);
  }, []);

  // Keyboard accessibility: Escape closes modal & locks background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        handleCloseModal();
      }
    };

    if (selectedFeature) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [selectedFeature, handleCloseModal]);

  return (
    <div
      aria-label="Core Feature Highlights"
      className="relative mt-8 sm:mt-12 mb-2"
    >
      {/* Decorative Botanical & Wave Elements in Background */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden rounded-3xl">
        {/* Soft flowing ambient glow waves */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: [0, 14, 0], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-10 left-1/4 w-96 h-32 bg-gradient-to-r from-purple-200/30 via-pink-100/20 to-teal-100/30 rounded-full blur-3xl"
        />
        <motion.div
          animate={shouldReduceMotion ? undefined : { x: [0, -14, 0], opacity: [0.75, 1, 0.75] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute -bottom-6 right-1/4 w-80 h-28 bg-gradient-to-l from-teal-200/25 via-sky-100/20 to-purple-100/25 rounded-full blur-3xl"
        />

        {/* Botanical Leaf Silhouette — Left Corner */}
        <motion.svg
          animate={shouldReduceMotion ? undefined : { rotate: [-12, -8, -12], y: [0, -4, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -left-6 top-1/2 -translate-y-1/2 w-24 h-24 text-purple-300/35"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 80 C20 45 45 20 80 20 C80 55 55 80 20 80 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M20 80 Q50 50 80 20"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <path
            d="M40 60 Q35 45 48 40"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M60 40 Q55 25 68 20"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </motion.svg>

        {/* Botanical Leaf Silhouette — Right Corner */}
        <motion.svg
          animate={shouldReduceMotion ? undefined : { rotate: [45, 49, 45], y: [0, 4, 0] }}
          transition={{ duration: 7.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
          className="absolute -right-6 top-1/2 -translate-y-1/2 w-24 h-24 text-teal-300/35"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M80 80 C80 45 55 20 20 20 C20 55 45 80 80 80 Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M80 80 Q50 50 20 20"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="2 2"
          />
          <path
            d="M60 60 Q65 45 52 40"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M40 40 Q45 25 32 20"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </motion.svg>
      </div>

      {/* 4 Feature Pills Grid: 1 Row Desktop, 2x2 Tablet, Stacked Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-4.5">
        {highlights.map((item, idx) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4, transition: { duration: 0.2 } }}
              whileTap={{ scale: 0.98 }}
              role="button"
              tabIndex={0}
              aria-haspopup="dialog"
              aria-expanded={selectedFeature?.id === item.id}
              aria-label={`Learn more about ${item.title}`}
              onClick={() => setSelectedFeature(item)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedFeature(item);
                }
              }}
              className={`group relative flex items-center gap-3 sm:gap-3.5 xl:gap-4 px-4 py-3 sm:px-4.5 sm:py-3.5 rounded-full border ${item.borderColor} ${item.pillBg} ${item.shadowColor} backdrop-blur-md transition-colors duration-300 cursor-pointer select-none min-h-[58px] sm:min-h-[64px] focus:outline-hidden focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2`}
            >
              {/* Soft interior hover glow */}
              <div
                className={`absolute inset-0 rounded-full bg-gradient-to-r ${item.accentGlow} opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none`}
              />

              {/* Large circular pastel icon container */}
              <div
                className={`w-10 h-10 sm:w-11 sm:h-11 xl:w-12 xl:h-12 rounded-full ${item.iconContainer} flex items-center justify-center shrink-0 shadow-xs group-hover:scale-105 transition-transform duration-300 relative z-10`}
              >
                <Icon className="w-5 h-5 sm:w-5.5 sm:h-5.5 xl:w-6 xl:h-6" strokeWidth={2.2} />
              </div>

              {/* Feature text: dark navy, medium-bold, vertically centered */}
              <div className="flex-1 min-w-0 relative z-10 pr-1">
                <span className="text-[#0F172A] font-semibold text-xs sm:text-sm xl:text-[15px] tracking-tight leading-snug block truncate group-hover:text-[#7C3AED] transition-colors">
                  {item.title}
                </span>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* =========================================================================
          DYNAMIC FEATURE EXPLANATION MODAL / POPUP
          ========================================================================= */}
      <AnimatePresence>
        {selectedFeature && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="feature-modal-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6"
          >
            {/* Soft Blurred Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm"
              onClick={handleCloseModal}
              aria-hidden="true"
            />

            {/* Centered Modal Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 8 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 shadow-[0_25px_60px_-15px_rgba(124,92,250,0.22)] border border-[#E9DEFF] overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
            {/* Subtle pastel ambient glow in modal top corner */}
            <div
              className={`absolute top-0 right-0 w-44 h-44 rounded-bl-full bg-gradient-to-bl ${selectedFeature.modalGlow} pointer-events-none -z-10`}
            />

            {/* Close Button in Top-Right Corner */}
            <button
              type="button"
              onClick={handleCloseModal}
              className="absolute top-4 right-4 sm:top-5 sm:right-5 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100/90 transition-all cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-purple-400"
              aria-label="Close dialog"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Content Container */}
            <div className="flex flex-col items-center text-center pt-2">
              {/* Feature Badge Pill */}
              <span
                className={`inline-flex items-center text-[11px] font-bold uppercase tracking-wider px-3.5 py-1 rounded-full border mb-4 shadow-2xs ${selectedFeature.badgeBg}`}
              >
                {selectedFeature.title}
              </span>

              {/* Gentle Pastel Gradient Icon Container Matching Accent Color */}
              <div
                className={`w-16 h-16 sm:w-18 sm:h-18 rounded-2xl sm:rounded-3xl ${selectedFeature.iconContainer} flex items-center justify-center shadow-sm mb-4 transform transition-transform hover:scale-105`}
              >
                {(() => {
                  const ModalIcon = selectedFeature.modalIcon;
                  return (
                    <ModalIcon
                      className="w-8 h-8 sm:w-9 sm:h-9"
                      strokeWidth={2.2}
                    />
                  );
                })()}
              </div>

              {/* Feature Title */}
              <h3
                id="feature-modal-title"
                className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight leading-snug mb-2.5"
              >
                {selectedFeature.modalTitle}
              </h3>

              {/* Decorative Gradient Accent Line */}
              <div
                className={`w-12 h-1 rounded-full bg-gradient-to-r ${selectedFeature.gradientAccent} mb-4`}
              />

              {/* Meaningful Feature Description */}
              <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed font-normal mb-7 px-1">
                {selectedFeature.modalDescription}
              </p>

              {/* "Got it" Button */}
              <button
                type="button"
                onClick={handleCloseModal}
                autoFocus
                className={`w-full py-3 sm:py-3.5 px-6 rounded-full font-semibold text-sm sm:text-base text-white bg-gradient-to-r ${selectedFeature.buttonGradient} hover:opacity-95 shadow-md shadow-purple-500/20 hover:shadow-lg hover:shadow-purple-500/30 transition-all duration-200 hover:scale-[1.01] active:scale-[0.99] cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-purple-400 focus-visible:ring-offset-2`}
              >
                Got it
              </button>
            </div>
          </motion.div>
        </div>
      )}
      </AnimatePresence>
    </div>
  );
}
