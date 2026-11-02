import React, { useState } from 'react';
import { Play, Clock, Sparkles, CheckCircle2, ShieldCheck } from 'lucide-react';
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

  return (
    <section id="story" className="py-16 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-[#F1F1F8]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left Side: Heading, Description & Video Thumbnail */}
        <div className="lg:col-span-7 space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F3EEFF] border border-[#E9DEFF] text-[#7C5CFA] text-[11px] font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-[#7C5CFA]" />
            <span>OUR APPROACH</span>
          </div>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight leading-tight">
            {storyData.heading}
          </h2>

          <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed max-w-xl">
            {storyData.description}
          </p>

          {/* Video Thumbnail Card with Play Button & Duration Badge */}
          <div className="relative rounded-[32px] overflow-hidden bg-slate-900 border-4 border-white shadow-xl shadow-purple-950/8 group aspect-video max-w-xl mt-4">
            <img
              src={storyData.thumbnailUrl}
              alt="CalmSense AI story overview video preview"
              className="w-full h-full object-cover object-center filter brightness-[0.9] group-hover:scale-105 transition-transform duration-700"
            />

            {/* Ambient Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent pointer-events-none" />

            {/* Video Duration Badge */}
            <div className="absolute top-4 left-4 z-10 flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/95 backdrop-blur-md text-[11px] font-semibold text-[#0F172A] shadow-xs">
              <Clock className="w-3.5 h-3.5 text-[#7C5CFA]" />
              <span>{storyData.videoDuration}</span>
              <span className="text-slate-400 font-bold">&bull;</span>
              <span className="text-[#7C5CFA] font-medium">{storyData.videoBadge}</span>
            </div>

            {/* Prominent Circular Play Button */}
            <button
              type="button"
              onClick={handleOpenModal}
              className="absolute inset-0 m-auto w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-white/95 text-[#7C5CFA] flex items-center justify-center shadow-2xl shadow-purple-900/40 hover:scale-110 active:scale-95 transition-all duration-300 group-hover:bg-[#7C5CFA] group-hover:text-white cursor-pointer z-20"
              aria-label="Play CalmSense AI Story Video"
            >
              <div className="absolute inset-0 rounded-full bg-[#7C5CFA]/20 animate-ping pointer-events-none" />
              <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
            </button>

            {/* Bottom Caption Overlay */}
            <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-white text-xs">
              <span className="font-semibold drop-shadow-sm">A Mindful Journey to Self-Awareness</span>
              <span className="text-[11px] text-white/80 hidden sm:inline">Click to watch preview</span>
            </div>
          </div>
        </div>

        {/* Right Side: Supporting Content explaining CalmSense AI approach */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0D9488] bg-[#E6FFFA] px-3.5 py-1 rounded-full border border-[#B2F5EA]">
              SUPPORTIVE PHILOSOPHY
            </span>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F172A] tracking-tight">
              Transforming Daily Tension into Balanced Self-Presence
            </h3>
            <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
              We designed CalmSense AI around a foundational premise: self-awareness should feel kind, restorative, and non-demanding.
            </p>
          </div>

          {/* Pillars List */}
          <div className="space-y-4">
            {storyData.pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white rounded-[22px] p-5 border border-[#ECECF3] shadow-xs hover:border-[#7C5CFA]/30 transition-all flex items-start gap-3.5 group"
              >
                <div className="w-8 h-8 rounded-xl bg-[#F5EDFF] text-[#7C5CFA] flex items-center justify-center shrink-0 mt-0.5 group-hover:scale-105 transition-transform">
                  <CheckCircle2 className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0F172A] group-hover:text-[#7C5CFA] transition-colors">
                    {pillar.title}
                  </h4>
                  <p className="text-xs text-[#64748B] leading-relaxed mt-1">
                    {pillar.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="pt-1 flex items-center gap-2 text-[11px] text-[#64748B]">
            <ShieldCheck className="w-4 h-4 text-[#0D9488] shrink-0" />
            <span>Client-side, non-diagnostic reflection. 100% private to your device.</span>
          </div>
        </div>
      </div>

      {/* Accessible & Fully Functional HTML5 Video Modal */}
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
