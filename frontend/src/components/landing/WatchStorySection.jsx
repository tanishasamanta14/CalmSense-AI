import React, { useState } from 'react';
import {
  Play,
  Clock,
  Sparkles,
  Heart,
  Wind,
  BrainCircuit,
  ShieldCheck,
  ChevronRight,
} from 'lucide-react';
import { storyData } from '../../data/landingData';
import VideoPlayerModal from './VideoPlayerModal';

export default function WatchStorySection() {
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpenModal = () => {
    setModalOpen(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
  };

  // Distinct styling & unique pastel icon containers for the 3 philosophy cards
  const philosophyPillars = [
    {
      title: 'Gentle Signal Awareness',
      description:
        'Learning to recognize physical and cognitive cues before tension turns into chronic overwhelm.',
      icon: BrainCircuit,
      iconContainer:
        'bg-gradient-to-br from-[#EDE4FF] to-[#DDC9FA] border border-[#D5BFF9] text-[#7C3AED]',
      arrowBg:
        'bg-[#F3EEFF] text-[#7C3AED] group-hover:bg-[#7C3AED] group-hover:text-white',
      borderHover: 'hover:border-[#7C3AED]/40',
      shadowHover: 'hover:shadow-[0_12px_30px_rgba(124,92,250,0.12)]',
    },
    {
      title: 'Immediate Somatic Interventions',
      description:
        'Interactive, evidence-inspired box breathing and 5-4-3-2-1 sensory anchoring to restore equilibrium.',
      icon: Wind,
      iconContainer:
        'bg-gradient-to-br from-[#D1FAE5] to-[#A7F3D0] border border-[#6EE7B7] text-[#059669]',
      arrowBg:
        'bg-[#ECFDF5] text-[#059669] group-hover:bg-[#059669] group-hover:text-white',
      borderHover: 'hover:border-[#10B981]/40',
      shadowHover: 'hover:shadow-[0_12px_30px_rgba(16,185,129,0.12)]',
    },
    {
      title: 'Private & Autonomous',
      description:
        'Zero data monetization. Client-side personal exploration that respects your personal boundaries.',
      icon: ShieldCheck,
      iconContainer:
        'bg-gradient-to-br from-[#E0F2FE] to-[#BAE6FD] border border-[#93C5FD] text-[#0284C7]',
      arrowBg:
        'bg-[#F0F9FF] text-[#0284C7] group-hover:bg-[#0284C7] group-hover:text-white',
      borderHover: 'hover:border-[#0284C7]/40',
      shadowHover: 'hover:shadow-[0_12px_30px_rgba(2,132,199,0.12)]',
    },
  ];

  return (
    <section
      id="story"
      aria-label="Watch Our Story & Supportive Philosophy"
      className="relative py-16 sm:py-22 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto my-8 rounded-[36px] bg-gradient-to-b from-[#FAF8FE] via-[#FCFAFF] to-[#F5F1FA] border border-[#EBDFF8] overflow-hidden shadow-xs"
    >
      {/* Gentle Ambient Glows & Flowing Gradient Shapes in Background */}
      <div className="absolute inset-0 pointer-events-none -z-10 overflow-hidden rounded-[36px]">
        {/* Soft purple/lavender glow — Top Left */}
        <div className="absolute -top-20 -left-20 w-[420px] h-[420px] rounded-full bg-gradient-to-br from-purple-200/40 via-lavender-100/25 to-transparent blur-3xl" />
        
        {/* Soft teal/mint glow — Bottom Right */}
        <div className="absolute -bottom-20 -right-20 w-[440px] h-[440px] rounded-full bg-gradient-to-tl from-teal-200/35 via-emerald-100/20 to-transparent blur-3xl" />

        {/* Ambient center-right lavender wash */}
        <div className="absolute top-1/3 right-1/4 w-80 h-80 rounded-full bg-purple-100/30 blur-3xl" />

        {/* Subtle decorative botanical leaves outline in background */}
        <svg
          className="absolute -right-8 top-12 w-36 h-36 text-purple-200/40 pointer-events-none transform rotate-12"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M80 80 C80 45 55 20 20 20 C20 55 45 80 80 80 Z"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <path
            d="M80 80 Q50 50 20 20"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
        </svg>
      </div>

      {/* Spacious Two-Column Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center relative z-10">
        
        {/* =========================================================================
            LEFT COLUMN — Watch Our Story (Video Preview with Peaceful Sunset Scene)
            ========================================================================= */}
        <div className="lg:col-span-6 xl:col-span-7 space-y-5">
          {/* Small Purple Pill Label: "Our Approach" */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C5CFA] text-[11px] font-bold uppercase tracking-wider shadow-2xs">
            <Sparkles className="w-3.5 h-3.5 text-[#7C5CFA]" />
            <span>OUR APPROACH</span>
          </div>

          {/* Heading: "Watch Our Story" with "Our Story" in Purple Gradient */}
          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-black text-[#0F172A] tracking-tight leading-tight">
            Watch{' '}
            <span className="bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#A855F7] bg-clip-text text-transparent">
              Our Story
            </span>
          </h2>

          {/* Description */}
          <p className="text-sm sm:text-[15px] text-[#475569] leading-relaxed max-w-xl font-normal">
            {storyData.description}
          </p>

          {/* Large Rounded Meditation Video Preview Card with Soft Purple Shadow */}
          <div
            onClick={handleOpenModal}
            className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden bg-slate-900 border-4 border-white shadow-[0_20px_50px_rgba(124,92,250,0.18)] group aspect-video max-w-xl mt-6 cursor-pointer select-none transition-transform duration-500 hover:scale-[1.01]"
          >
            {/* Peaceful Sunset/Mountain Meditation Scene */}
            <img
              src={storyData.thumbnailUrl}
              alt="Peaceful sunset and mountain meditation scene for CalmSense AI story"
              className="w-full h-full object-cover object-center filter brightness-[0.92] group-hover:scale-105 transition-transform duration-700"
            />

            {/* Ambient Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent pointer-events-none" />

            {/* Duration Badge & "Mindful Overview" at Top */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-bold text-[#0F172A] shadow-md border border-white/80">
              <Clock className="w-3.5 h-3.5 text-[#7C5CFA]" />
              <span>{storyData.videoDuration}</span>
              <span className="text-slate-300 font-bold">&bull;</span>
              <span className="text-[#7C3AED] font-semibold">{storyData.videoBadge}</span>
            </div>

            {/* Prominent Circular Purple-Gradient Play Button with Subtle Glow */}
            <button
              type="button"
              onClick={handleOpenModal}
              className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#7C3AED] via-[#8B5CF6] to-[#A855F7] text-white flex items-center justify-center shadow-[0_12px_40px_rgba(124,92,250,0.55)] group-hover:shadow-[0_16px_50px_rgba(124,92,250,0.75)] group-hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer z-20"
              aria-label="Play CalmSense AI Story Video"
            >
              <div className="absolute inset-0 rounded-full bg-[#7C5CFA]/30 animate-ping pointer-events-none" />
              <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-white text-white drop-shadow-md" />
            </button>

            {/* Video Title and Playback Controls Preview at Bottom */}
            <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent z-10 flex items-center justify-between text-white text-xs">
              <div className="flex items-center gap-2.5">
                <span className="w-2 h-2 rounded-full bg-[#2DD4BF] animate-pulse" />
                <span className="font-semibold drop-shadow-sm text-xs sm:text-sm">
                  A Mindful Journey to Self-Awareness
                </span>
              </div>
              <div className="flex items-center gap-2 text-[11px] text-white/90">
                <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-white/15 backdrop-blur-xs font-medium">
                  Click to play
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =========================================================================
            RIGHT COLUMN — Supportive Philosophy & 3 Glass Cards
            ========================================================================= */}
        <div className="lg:col-span-6 xl:col-span-5 space-y-6">
          {/* Teal Pill Label: "Supportive Philosophy" */}
          <div className="space-y-2.5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#E6FFFA] border border-[#99F6E4] text-[#0D9488] text-[11px] font-bold uppercase tracking-wider shadow-2xs">
              <Heart className="w-3.5 h-3.5 text-[#0D9488]" />
              <span>SUPPORTIVE PHILOSOPHY</span>
            </div>

            {/* Heading: "Transforming Daily Tension into Balanced Self-Presence" */}
            <h3 className="text-2xl sm:text-3xl lg:text-[32px] font-black text-[#0F172A] tracking-tight leading-snug">
              Transforming Daily Tension into{' '}
              <span className="bg-gradient-to-r from-[#7C3AED] via-[#6366F1] to-[#0D9488] bg-clip-text text-transparent">
                Balanced Self-Presence
              </span>
            </h3>

            {/* Short Supporting Description */}
            <p className="text-xs sm:text-sm text-[#475569] leading-relaxed font-normal">
              We designed CalmSense AI around a foundational premise: self-awareness should feel kind, restorative, and non-demanding.
            </p>
          </div>

          {/* Three Premium Glass-like Cards */}
          <div className="space-y-3.5 sm:space-y-4">
            {philosophyPillars.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <div
                  key={idx}
                  className={`group bg-white/90 backdrop-blur-md rounded-[22px] sm:rounded-[24px] p-4.5 sm:p-5 border border-[#ECECF3] ${pillar.borderHover} shadow-[0_4px_20px_rgba(15,23,42,0.04)] ${pillar.shadowHover} transition-all duration-300 ease-out hover:-translate-y-1 flex items-start gap-4 cursor-default`}
                >
                  {/* Unique Pastel Icon Container */}
                  <div
                    className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl ${pillar.iconContainer} flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform duration-300 mt-0.5`}
                  >
                    <PillarIcon className="w-5 h-5 sm:w-5.5 sm:h-5.5" strokeWidth={2.2} />
                  </div>

                  {/* Title & Description */}
                  <div className="flex-1 min-w-0 pr-1">
                    <h4 className="text-sm sm:text-[15px] font-bold text-[#0F172A] group-hover:text-[#7C3AED] transition-colors tracking-tight">
                      {pillar.title}
                    </h4>
                    <p className="text-xs sm:text-[13px] text-[#64748B] leading-relaxed mt-1 font-normal">
                      {pillar.description}
                    </p>
                  </div>

                  {/* Small Circular Arrow Button */}
                  <div
                    className={`w-7 h-7 sm:w-8 sm:h-8 rounded-full ${pillar.arrowBg} flex items-center justify-center shrink-0 self-center transition-all duration-300 group-hover:translate-x-0.5`}
                  >
                    <ChevronRight className="w-4 h-4" strokeWidth={2.5} />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Privacy Footer: Teal Shield Icon + Privacy Text */}
          <div className="pt-2">
            <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-xs text-[#0F766E] font-medium shadow-2xs">
              <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" strokeWidth={2.2} />
              <span>Client-side, non-diagnostic reflection. 100% private to your device.</span>
            </div>
          </div>
        </div>
      </div>

      {/* Fully Functional HTML5 Video Modal */}
      <VideoPlayerModal
        isOpen={modalOpen}
        onClose={handleCloseModal}
        videoSrc={storyData.videoUrl || '/videos/calmsense-story.mp4'}
        videoWebmSrc={storyData.videoWebmUrl || '/videos/calmsense-story.webm'}
        poster={storyData.thumbnailUrl}
        title="Watch Our Story — CalmSense AI"
      />
    </section>
  );
}
