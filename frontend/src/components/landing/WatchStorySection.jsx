import React, { useState, useEffect } from 'react';
import { Play, X, Clock, Sparkles, CheckCircle2, ShieldCheck, Heart, Volume2 } from 'lucide-react';
import { storyData } from '../../data/landingData';

export default function WatchStorySection() {
  const [modalOpen, setModalOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && modalOpen) {
        setModalOpen(false);
        setIsPlaying(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen]);

  const handleOpenModal = () => {
    setModalOpen(true);
    setIsPlaying(true);
  };

  const handleCloseModal = () => {
    setModalOpen(false);
    setIsPlaying(false);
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

      {/* Accessible Video Modal */}
      {modalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="video-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={handleCloseModal}
        >
          <div
            className="bg-white rounded-[28px] overflow-hidden max-w-3xl w-full shadow-2xl border border-[#ECECF5] relative animate-in zoom-in-95 duration-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between bg-[#FAF8FE]">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-[#7C5CFA]" />
                <h3 id="video-modal-title" className="text-sm font-bold text-[#0F172A]">
                  Watch Our Story — CalmSense AI
                </h3>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="p-1.5 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
                aria-label="Close video dialog"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Video Player Preview / Embed */}
            <div className="relative aspect-video bg-slate-950 flex flex-col items-center justify-center p-6 text-center text-white">
              {storyData.videoUrl ? (
                <iframe
                  src={storyData.videoUrl}
                  title="CalmSense AI Story"
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <div className="space-y-4 max-w-md">
                  <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center mx-auto text-[#7C5CFA] border border-white/20">
                    <Play className="w-7 h-7 ml-0.5 fill-current text-white" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-white">
                      CalmSense AI — Platform Story Preview
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      "Understanding your emotional signals, personalizing mindful routines, and cultivating sustainable peace in modern life."
                    </p>
                  </div>
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 text-[11px] text-white/90 border border-white/20">
                    <Volume2 className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    <span>Phase 1 Interactive Media Preview</span>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="px-6 py-3.5 bg-[#FAF8FE] border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#64748B]">
              <span className="flex items-center gap-1.5">
                <Heart className="w-3.5 h-3.5 text-[#EC4899] fill-[#EC4899]" />
                Non-clinical wellness reflection designed for everyday life.
              </span>
              <button
                onClick={handleCloseModal}
                className="text-xs font-semibold text-[#7C5CFA] hover:text-[#6D44ED] cursor-pointer"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
