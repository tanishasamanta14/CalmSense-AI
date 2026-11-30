import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  Play,
  Clock,
  Sparkles,
  Leaf,
  Brain,
  Wind,
  ShieldCheck,
  ArrowRight,
  Volume2,
  Maximize,
} from 'lucide-react';
import { storyData } from '../../data/landingData';
import VideoPlayerModal from './VideoPlayerModal';
import PhilosophyDetailModal from './PhilosophyDetailModal';

/**
 * WatchStorySection Component
 *
 * Left Column:
 * - "Watch Our Story" meditation video preview card with functional video modal player.
 *
 * Right Column:
 * - "Supportive Philosophy" section with three informational cards:
 *   1. Gentle Signal Awareness -> Opens clean informational panel explaining early cognitive/physical/behavioral cue recognition
 *   2. Immediate Somatic Interventions -> Opens clean informational panel explaining box breathing, 5-4-3-2-1 sensory grounding, and somatic re-centering
 *   3. Private & Autonomous -> Opens clean informational panel explaining privacy-first design, client-side reflection, user control, and non-diagnostic framework
 *
 * Interaction Rule:
 * - Clicking a card opens ONLY that card's corresponding informational modal.
 * - Clicking another card opens ONLY that newly selected panel.
 * - No timers, no pause controls, no carousels, and no functional exercise loops.
 */
export default function WatchStorySection() {
  const shouldReduceMotion = useReducedMotion();
  // Video Modal State
  const [videoModalOpen, setVideoModalOpen] = useState(false);

  // Selected Philosophy Pillar (null when closed, or the active pillar object)
  const [selectedPillar, setSelectedPillar] = useState(null);

  const handleOpenVideoModal = () => {
    setVideoModalOpen(true);
  };

  const handleCloseVideoModal = () => {
    setVideoModalOpen(false);
  };

  const handleSelectPillar = (pillar) => {
    setSelectedPillar(pillar);
  };

  const handleClosePillarModal = () => {
    setSelectedPillar(null);
  };

  // Three philosophy pillars exactly matching the visual reference & informational requirements:
  const philosophyPillars = [
    {
      id: 'signal-awareness',
      title: 'Gentle Signal Awareness',
      description:
        'Learning to recognize physical and cognitive cues before tension turns into chronic overwhelm.',
      icon: Brain,
      iconContainer: 'bg-[#F5EDFF] text-[#8B5CF6]',
      arrowContainer:
        'bg-[#F5EDFF] text-[#8B5CF6] group-hover:bg-[#8B5CF6] group-hover:text-white',
      hoverStyles:
        'hover:border-[#C4B5FD] hover:bg-gradient-to-r hover:from-white hover:via-[#FAF7FF] hover:to-white hover:shadow-[0_8px_25px_rgba(139,92,246,0.12)]',
      activeStyles:
        'ring-2 ring-[#8B5CF6]/50 border-[#C4B5FD] bg-gradient-to-r from-white via-[#FAF7FF] to-white shadow-[0_8px_25px_rgba(139,92,246,0.14)]',
    },
    {
      id: 'somatic-interventions',
      title: 'Immediate Somatic Interventions',
      description:
        'Interactive, evidence-inspired box breathing and 5–4–3–2–1 sensory anchoring to restore equilibrium.',
      icon: Wind,
      iconContainer: 'bg-[#E6F9F3] text-[#10B981]',
      arrowContainer:
        'bg-[#E6F9F3] text-[#10B981] group-hover:bg-[#10B981] group-hover:text-white',
      hoverStyles:
        'hover:border-[#6EE7B7] hover:bg-gradient-to-r hover:from-white hover:via-[#F0FDF8] hover:to-white hover:shadow-[0_8px_25px_rgba(16,185,129,0.12)]',
      activeStyles:
        'ring-2 ring-[#10B981]/50 border-[#6EE7B7] bg-gradient-to-r from-white via-[#F0FDF8] to-white shadow-[0_8px_25px_rgba(16,185,129,0.14)]',
    },
    {
      id: 'private-autonomous',
      title: 'Private & Autonomous',
      description:
        'Zero data monetization. Client-side prosody exploration that respects your personal boundaries.',
      icon: ShieldCheck,
      iconContainer: 'bg-[#FFF0F3] text-[#F43F5E]',
      arrowContainer:
        'bg-[#FFF0F3] text-[#F43F5E] group-hover:bg-[#F43F5E] group-hover:text-white',
      hoverStyles:
        'hover:border-[#FDA4AF] hover:bg-gradient-to-r hover:from-white hover:via-[#FFF5F7] hover:to-white hover:shadow-[0_8px_25px_rgba(244,63,94,0.12)]',
      activeStyles:
        'ring-2 ring-[#F43F5E]/50 border-[#FDA4AF] bg-gradient-to-r from-white via-[#FFF5F7] to-white shadow-[0_8px_25px_rgba(244,63,94,0.14)]',
    },
  ];

  return (
    <section
      id="story"
      aria-label="Watch Our Story & Supportive Philosophy"
      className="relative py-6 sm:py-10 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto overflow-hidden"
    >
      {/* Background Decorative Ambient Shapes & Botanical Leaves */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden">
        {/* Soft flowing lavender gradient curve — Top Right */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.05, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-0 right-0 w-[420px] h-[340px] bg-gradient-to-bl from-purple-200/35 via-purple-100/20 to-transparent rounded-bl-[160px] blur-2xl pointer-events-none"
        />

        {/* Soft flowing lavender gradient curve — Bottom Right */}
        <motion.div
          animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1], opacity: [0.85, 1, 0.85] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-0 right-0 w-[360px] h-[240px] bg-gradient-to-tl from-purple-200/30 via-lavender-100/15 to-transparent rounded-tl-[130px] blur-2xl pointer-events-none"
        />

        {/* Subtle Botanical Branch Outline in Bottom-Left Corner */}
        <motion.svg
          animate={shouldReduceMotion ? undefined : { rotate: [-12, -8, -12], y: [0, -3, 0] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-2 -left-6 w-36 h-36 text-purple-300/40 pointer-events-none"
          viewBox="0 0 120 120"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M20 100 C20 60 50 30 95 20 C95 65 65 95 20 100 Z"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M20 100 Q55 60 95 20"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <path
            d="M45 75 Q40 55 55 50"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M68 52 Q63 32 78 27"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M30 90 Q15 80 18 68"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <path
            d="M52 68 Q38 58 40 46"
            stroke="currentColor"
            strokeWidth="1.2"
          />
        </motion.svg>
      </div>

      {/* Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start relative z-10">
        {/* =========================================================================
            LEFT COLUMN — Watch Our Story (Meditation Video Preview)
            ========================================================================= */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6 space-y-4"
        >
          {/* Small Purple Pill Label: "Our Approach" */}
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#F3EEFF] text-[#8B5CF6] text-xs font-semibold shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#8B5CF6]" />
            <span>Our Approach</span>
          </div>

          {/* Heading: "Watch Our Story" */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
            Watch{' '}
            <span className="text-[#8B5CF6]">
              Our Story
            </span>
          </h2>

          {/* Subtitle Description */}
          <p className="text-xs sm:text-sm text-[#475569] leading-relaxed max-w-md font-normal">
            {storyData.description}
          </p>

          {/* Rounded Meditation Video Preview Card */}
          <motion.div
            whileHover={{ scale: 1.01 }}
            transition={{ duration: 0.25 }}
            onClick={handleOpenVideoModal}
            className="relative rounded-[24px] sm:rounded-[28px] overflow-hidden bg-slate-900 border border-white/60 shadow-[0_15px_40px_rgba(124,92,250,0.18)] group aspect-[16/9.6] max-w-xl mt-4 cursor-pointer select-none"
          >
            {/* Sunset Mountain Meditation Image */}
            <img
              src={storyData.thumbnailUrl}
              alt="Peaceful sunset and mountain meditation scene for CalmSense AI story"
              className="w-full h-full object-cover object-center filter brightness-[0.92] group-hover:scale-105 transition-transform duration-700"
            />

            {/* Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/20 to-transparent pointer-events-none" />

            {/* Duration Badge & "Mindful Overview" at Top-Left */}
            <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-semibold text-[#0F172A] shadow-xs">
              <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
              <span>{storyData.videoDuration}</span>
              <span className="text-slate-300 font-bold">&bull;</span>
              <span className="text-[#8B5CF6] font-semibold">{storyData.videoBadge}</span>
            </div>

            {/* Circular Purple Play Button with Subtle Glow */}
            <motion.button
              type="button"
              onClick={handleOpenVideoModal}
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.06, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.94 }}
              className="absolute inset-0 m-auto w-20 h-20 sm:w-22 sm:h-22 rounded-full bg-white/20 backdrop-blur-xs flex items-center justify-center p-2.5 cursor-pointer z-20"
              aria-label="Play CalmSense AI Story Video"
            >
              <div className="w-full h-full rounded-full bg-gradient-to-tr from-[#7C3AED] via-[#8B5CF6] to-[#9333EA] text-white flex items-center justify-center shadow-xl shadow-purple-900/40">
                <Play className="w-6 h-6 sm:w-7 sm:h-7 ml-1 fill-white text-white drop-shadow-sm" />
              </div>
            </motion.button>

            {/* Bottom Controls Overlay Bar inside Video Card */}
            <div className="absolute bottom-0 left-0 right-0 p-3.5 sm:p-4 bg-gradient-to-t from-black/90 via-black/40 to-transparent z-10">
              <div className="flex items-center justify-between text-white text-xs mb-2">
                {/* Caption */}
                <div className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#2DD4BF]" />
                  <span className="font-semibold text-xs sm:text-[13px] drop-shadow-xs">
                    A Mindful Journey to Self-Awareness
                  </span>
                </div>

                {/* Media Control Icons */}
                <div className="flex items-center gap-2.5 text-white/90">
                  <span className="px-1.5 py-0.5 rounded border border-white/60 text-[10px] font-bold leading-none tracking-wide text-white">
                    CC
                  </span>
                  <Volume2 className="w-4 h-4 text-white hover:text-purple-300 transition-colors" />
                  <Maximize className="w-4 h-4 text-white hover:text-purple-300 transition-colors" />
                </div>
              </div>

              {/* Scrubber progress bar */}
              <div className="w-full h-1 bg-white/30 rounded-full relative">
                <div className="w-[28%] h-full bg-[#8B5CF6] rounded-full relative">
                  <div className="w-2.5 h-2.5 rounded-full bg-white shadow-xs absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* =========================================================================
            RIGHT COLUMN — Supportive Philosophy & 3 Informational Cards
            ========================================================================= */}
        <div className="lg:col-span-6 space-y-4">
          {/* Small Mint Pill Label: "Supportive Philosophy" */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="space-y-2"
          >
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E6F9F3] text-[#0D9488] text-xs font-semibold shadow-2xs">
              <Leaf className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>Supportive Philosophy</span>
            </div>

            {/* Heading: "Transforming Daily Tension into Balanced Self-Presence" */}
            <h3 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#0F172A] tracking-tight leading-tight">
              Transforming Daily Tension into{' '}
              <span className="block text-[#7C3AED]">
                Balanced Self–Presence
              </span>
            </h3>

            {/* Subtitle Description */}
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-normal">
              We designed CalmSense AI around a foundational premise: self-awareness should feel kind, restorative, and non-demanding.
            </p>
          </motion.div>

          {/* Three Individually Clickable Informational Philosophy Cards */}
          <div className="space-y-3 sm:space-y-3.5 pt-1">
            {philosophyPillars.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              const isSelected = selectedPillar && selectedPillar.id === pillar.id;

              return (
                <motion.div
                  key={pillar.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -2, transition: { duration: 0.2 } }}
                  whileTap={{ scale: 0.99 }}
                  role="button"
                  tabIndex={0}
                  aria-haspopup="dialog"
                  aria-expanded={isSelected}
                  aria-label={`Open information panel for ${pillar.title}`}
                  onClick={() => handleSelectPillar(pillar)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleSelectPillar(pillar);
                    }
                  }}
                  className={`group rounded-2xl sm:rounded-[22px] p-4 sm:p-4.5 border transition-colors duration-300 flex items-center gap-3.5 sm:gap-4 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8B5CF6] ${
                    isSelected
                      ? pillar.activeStyles
                      : `bg-white border-[#ECECF3] shadow-[0_2px_12px_rgba(15,23,42,0.03)] ${pillar.hoverStyles}`
                  }`}
                >
                  {/* Pastel Icon Container */}
                  <div
                    className={`w-12 h-12 rounded-2xl ${pillar.iconContainer} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform duration-300`}
                  >
                    <PillarIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2} />
                  </div>

                  {/* Title & Description */}
                  <div className="flex-1 min-w-0 pr-1">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm sm:text-[15px] font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors tracking-tight">
                        {pillar.title}
                      </h4>
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity text-[10px] text-[#8B5CF6] font-semibold hidden sm:inline-block">
                        • Click for details
                      </span>
                    </div>
                    <p className="text-xs text-[#64748B] leading-relaxed mt-0.5 font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Circular Arrow Button */}
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${pillar.arrowContainer} flex items-center justify-center shrink-0 transition-all duration-300 group-hover:translate-x-0.5 group-hover:scale-105 shadow-2xs`}
                    title={`View details for ${pillar.title}`}
                  >
                    <ArrowRight className="w-4 h-4" strokeWidth={2.2} />
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Privacy Footer: Teal Shield Icon + Text */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-2 text-xs text-[#475569] font-medium">
              <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={2.2} />
              <span>Client-side, non-diagnostic reflection. 100% private to your device.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Accessible & Fully Functional Video Player Modal */}
      <VideoPlayerModal
        isOpen={videoModalOpen}
        onClose={handleCloseVideoModal}
        videoSrc={storyData.videoUrl || '/videos/calmsense-story.mp4'}
        videoWebmSrc={storyData.videoWebmUrl || '/videos/calmsense-story.webm'}
        poster={storyData.thumbnailUrl}
        title="Watch Our Story — CalmSense AI"
      />

      {/* Clean, Focused Informational Modal — Displays ONLY the selected card's panel */}
      <PhilosophyDetailModal
        isOpen={Boolean(selectedPillar)}
        onClose={handleClosePillarModal}
        pillar={selectedPillar}
      />
    </section>
  );
}
