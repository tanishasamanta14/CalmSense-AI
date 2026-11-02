import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  Volume1,
  VolumeX,
  Maximize2,
  Minimize2,
  X,
  Sparkles,
  Heart,
  CircleAlert,
  RefreshCw,
} from 'lucide-react';

/**
 * Format seconds to MM:SS string
 */
function formatTime(seconds) {
  if (isNaN(seconds) || seconds < 0) return '0:00';
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
}

export default function VideoPlayerModal({
  isOpen,
  onClose,
  videoSrc = '/videos/calmsense-story.mp4',
  videoWebmSrc = '/videos/calmsense-story.webm',
  poster = '',
  title = 'Watch Our Story — CalmSense AI',
}) {
  const videoRef = useRef(null);
  const containerRef = useRef(null);
  const controlsTimeoutRef = useRef(null);
  const progressBarRef = useRef(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [buffered, setBuffered] = useState(0);
  const [volume, setVolume] = useState(0.85);
  const [isMuted, setIsMuted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [showControls, setShowControls] = useState(true);
  const [isEnded, setIsEnded] = useState(false);
  const [hasError, setHasError] = useState(false);
  const [centerIconAnim, setCenterIconAnim] = useState(null); // 'play' | 'pause' | null

  // Lock background scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Handle Autoplay & Initialization when opened
  useEffect(() => {
    if (isOpen && videoRef.current) {
      setHasError(false);
      setIsEnded(false);
      const v = videoRef.current;
      v.currentTime = 0;
      v.volume = volume;
      v.muted = isMuted;

      const playPromise = v.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            setIsPlaying(true);
          })
          .catch(() => {
            // Browser blocked unmuted autoplay: start muted or paused gracefully
            setIsPlaying(false);
          });
      }
    } else if (!isOpen && videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  }, [isOpen]);

  // Auto-hide controls after inactivity during active playback
  const triggerControlsActivity = useCallback(() => {
    setShowControls(true);
    if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    if (isPlaying && !isEnded) {
      controlsTimeoutRef.current = setTimeout(() => {
        setShowControls(false);
      }, 2600);
    }
  }, [isPlaying, isEnded]);

  useEffect(() => {
    if (!isPlaying || isEnded) {
      setShowControls(true);
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    } else {
      triggerControlsActivity();
    }
    return () => {
      if (controlsTimeoutRef.current) clearTimeout(controlsTimeoutRef.current);
    };
  }, [isPlaying, isEnded, triggerControlsActivity]);

  // Keyboard accessibility: Escape, Space, Mute, Fullscreen, Seeking
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!isOpen) return;

      if (e.key === 'Escape') {
        if (document.fullscreenElement) {
          document.exitFullscreen();
        } else {
          onClose();
        }
      } else if (e.key === ' ' || e.key === 'k') {
        e.preventDefault();
        togglePlayPause();
      } else if (e.key === 'm') {
        e.preventDefault();
        toggleMute();
      } else if (e.key === 'f') {
        e.preventDefault();
        toggleFullscreen();
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        seekRelative(5);
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        seekRelative(-5);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, isPlaying, isMuted, isFullscreen, onClose]);

  // Fullscreen change listener
  useEffect(() => {
    const onFullscreenChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', onFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', onFullscreenChange);
  }, []);

  const togglePlayPause = () => {
    if (!videoRef.current) return;
    triggerControlsActivity();
    if (videoRef.current.paused || videoRef.current.ended) {
      if (isEnded) {
        videoRef.current.currentTime = 0;
        setIsEnded(false);
      }
      videoRef.current.play();
      setIsPlaying(true);
      showCenterFeedback('play');
    } else {
      videoRef.current.pause();
      setIsPlaying(false);
      showCenterFeedback('pause');
    }
  };

  const showCenterFeedback = (type) => {
    setCenterIconAnim(type);
    setTimeout(() => {
      setCenterIconAnim(null);
    }, 600);
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    triggerControlsActivity();
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    videoRef.current.muted = nextMuted;
  };

  const handleVolumeChange = (e) => {
    const val = parseFloat(e.target.value);
    setVolume(val);
    if (videoRef.current) {
      videoRef.current.volume = val;
      if (val === 0) {
        setIsMuted(true);
        videoRef.current.muted = true;
      } else if (isMuted) {
        setIsMuted(false);
        videoRef.current.muted = false;
      }
    }
    triggerControlsActivity();
  };

  const seekRelative = (delta) => {
    if (!videoRef.current) return;
    triggerControlsActivity();
    const newTime = Math.max(0, Math.min(videoRef.current.duration || 0, videoRef.current.currentTime + delta));
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const handleProgressBarClick = (e) => {
    if (!progressBarRef.current || !videoRef.current || !duration) return;
    triggerControlsActivity();
    const rect = progressBarRef.current.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const ratio = Math.max(0, Math.min(1, clickX / rect.width));
    const newTime = ratio * duration;
    videoRef.current.currentTime = newTime;
    setCurrentTime(newTime);
    if (isEnded) setIsEnded(false);
  };

  const toggleFullscreen = () => {
    triggerControlsActivity();
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
    } else {
      document.exitFullscreen().catch(() => {});
    }
  };

  const handleReplay = () => {
    if (!videoRef.current) return;
    setIsEnded(false);
    setHasError(false);
    videoRef.current.currentTime = 0;
    videoRef.current.play();
    setIsPlaying(true);
    triggerControlsActivity();
  };

  // Video event handlers
  const handleTimeUpdate = () => {
    if (!videoRef.current) return;
    setCurrentTime(videoRef.current.currentTime);

    // Update buffered amount
    const b = videoRef.current.buffered;
    if (b.length > 0 && duration > 0) {
      setBuffered((b.end(b.length - 1) / duration) * 100);
    }
  };

  const handleLoadedMetadata = () => {
    if (!videoRef.current) return;
    setDuration(videoRef.current.duration);
    setHasError(false);
  };

  const handleVideoEnded = () => {
    setIsEnded(true);
    setIsPlaying(false);
    setShowControls(true);
  };

  const handleVideoError = () => {
    setHasError(true);
    setIsPlaying(false);
  };

  if (!isOpen) return null;

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-300 select-none"
      onClick={onClose}
    >
      {/* Modal Dialog Card */}
      <div
        ref={containerRef}
        className="bg-slate-900 rounded-[28px] overflow-hidden max-w-4xl w-full shadow-[0_25px_70px_rgba(0,0,0,0.5)] border border-slate-700/60 relative animate-in zoom-in-95 duration-200 flex flex-col group/player"
        onClick={(e) => e.stopPropagation()}
        onMouseMove={triggerControlsActivity}
      >
        {/* Modal Top Header Bar */}
        <div className="px-5 py-3.5 bg-slate-950/90 border-b border-white/10 flex items-center justify-between text-white z-30">
          <div className="flex items-center gap-2.5">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-[#7C3AED] to-[#2DD4BF] flex items-center justify-center text-white shadow-xs">
              <Sparkles className="w-3.5 h-3.5" />
            </div>
            <div>
              <h3 id="video-modal-title" className="text-xs sm:text-sm font-bold text-white tracking-tight">
                {title}
              </h3>
              <p className="text-[10px] text-slate-400 hidden sm:block">
                36-second guided overview of emotional self-awareness & mindfulness tools
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-flex items-center text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/10 text-purple-200 border border-white/10">
              Interactive Story
            </span>
            <button
              type="button"
              onClick={onClose}
              className="p-1.5 rounded-full text-slate-300 hover:text-white hover:bg-white/15 transition-colors cursor-pointer focus:outline-hidden focus-visible:ring-2 focus-visible:ring-purple-400"
              aria-label="Close video dialog"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Video Canvas / Player Area */}
        <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
          {/* HTML5 Video Element */}
          {!hasError && (
            <video
              ref={videoRef}
              poster={poster}
              playsInline
              preload="auto"
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onEnded={handleVideoEnded}
              onError={handleVideoError}
              onClick={togglePlayPause}
              className="w-full h-full object-contain cursor-pointer"
            >
              <source src={videoSrc} type="video/mp4" />
              <source src={videoWebmSrc} type="video/webm" />
              Your browser does not support HTML5 video.
            </video>
          )}

          {/* Quick Center Tap Feedback Icon */}
          {centerIconAnim && (
            <div className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/60 backdrop-blur-md text-white flex items-center justify-center pointer-events-none animate-ping">
              {centerIconAnim === 'play' ? (
                <Play className="w-8 h-8 fill-current ml-1" />
              ) : (
                <Pause className="w-8 h-8 fill-current" />
              )}
            </div>
          )}

          {/* Replay Overlay when video completes */}
          {isEnded && (
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center text-white z-20 animate-in fade-in duration-300">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-tr from-[#7C3AED] to-[#2DD4BF] flex items-center justify-center shadow-2xl mb-4 transform hover:scale-110 active:scale-95 transition-transform cursor-pointer"
                   onClick={handleReplay}>
                <RotateCcw className="w-8 h-8 text-white" strokeWidth={2.5} />
              </div>

              <h4 className="text-lg sm:text-2xl font-bold tracking-tight">
                Thank You for Watching Our Story
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mt-1.5 leading-relaxed">
                Understand your emotional signals, practice grounding exercises, and cultivate sustainable peace with CalmSense AI.
              </p>

              <div className="flex items-center gap-3 mt-6">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="px-6 py-2.5 rounded-full bg-gradient-to-r from-[#7C3AED] to-[#2DD4BF] text-white font-semibold text-xs sm:text-sm shadow-lg shadow-purple-500/25 hover:opacity-95 transition-all cursor-pointer flex items-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  <span>Replay Video</span>
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm border border-white/20 transition-colors cursor-pointer"
                >
                  Close Story
                </button>
              </div>
            </div>
          )}

          {/* Fallback View if Video Asset is Unavailable */}
          {hasError && (
            <div className="absolute inset-0 bg-slate-900 flex flex-col items-center justify-center p-6 text-center text-white z-20">
              <div className="w-14 h-14 rounded-full bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-3">
                <CircleAlert className="w-7 h-7" />
              </div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                Video Story Currently Unavailable
              </h4>
              <p className="text-xs text-slate-400 max-w-sm mt-1 mb-5 leading-relaxed">
                The video stream could not be loaded at this moment. You can still explore all interactive CalmSense AI features and self-reflection tools.
              </p>
              <button
                type="button"
                onClick={handleReplay}
                className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Retry Loading</span>
              </button>
            </div>
          )}

          {/* Custom On-Screen Video Controls Bar */}
          {!hasError && (
            <div
              className={`absolute bottom-0 left-0 right-0 p-3 sm:p-4 bg-gradient-to-t from-black/90 via-black/60 to-transparent transition-opacity duration-300 z-20 ${
                showControls || !isPlaying ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
              }`}
            >
              {/* Progress Scrubber Bar */}
              <div
                ref={progressBarRef}
                onClick={handleProgressBarClick}
                className="relative w-full h-2.5 sm:h-3 group/bar flex items-center cursor-pointer mb-2.5"
                role="slider"
                aria-label="Video timeline scrubber"
                aria-valuemin={0}
                aria-valuemax={duration || 100}
                aria-valuenow={currentTime}
              >
                {/* Track background */}
                <div className="w-full h-1.5 group-hover/bar:h-2 bg-white/20 rounded-full overflow-hidden transition-all relative">
                  {/* Buffered Bar */}
                  <div
                    className="absolute top-0 bottom-0 left-0 bg-white/30 rounded-full"
                    style={{ width: `${buffered}%` }}
                  />
                  {/* Progress Fill Bar */}
                  <div
                    className="absolute top-0 bottom-0 left-0 bg-gradient-to-r from-[#7C3AED] via-[#38BDF8] to-[#2DD4BF] rounded-full"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>

                {/* Scrubber Knob Handle */}
                <div
                  className="absolute w-3.5 h-3.5 sm:w-4 sm:h-4 bg-white rounded-full shadow-md shadow-black/40 border-2 border-[#7C3AED] transform -translate-x-1/2 scale-0 group-hover/bar:scale-100 transition-transform pointer-events-none"
                  style={{ left: `${progressPercent}%` }}
                />
              </div>

              {/* Bottom Controls Row: Play/Pause, Volume, Time, Fullscreen */}
              <div className="flex items-center justify-between text-white text-xs">
                {/* Left Controls: Play/Pause, Volume, Time */}
                <div className="flex items-center gap-2 sm:gap-3.5">
                  {/* Play / Pause Toggle Button */}
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    className="p-1.5 sm:p-2 rounded-lg hover:bg-white/15 text-white transition-colors cursor-pointer focus:outline-hidden"
                    aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  >
                    {isPlaying ? (
                      <Pause className="w-4 h-4 sm:w-5 sm:h-5 fill-current" />
                    ) : (
                      <Play className="w-4 h-4 sm:w-5 sm:h-5 fill-current ml-0.5" />
                    )}
                  </button>

                  {/* Volume Button & Slider */}
                  <div className="flex items-center gap-1.5 group/volume">
                    <button
                      type="button"
                      onClick={toggleMute}
                      className="p-1.5 rounded-lg hover:bg-white/15 text-white transition-colors cursor-pointer focus:outline-hidden"
                      aria-label={isMuted || volume === 0 ? 'Unmute' : 'Mute'}
                    >
                      {isMuted || volume === 0 ? (
                        <VolumeX className="w-4 h-4 sm:w-4.5 sm:h-4.5 text-red-400" />
                      ) : volume < 0.5 ? (
                        <Volume1 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                      ) : (
                        <Volume2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                      )}
                    </button>
                    <input
                      type="range"
                      min="0"
                      max="1"
                      step="0.05"
                      value={isMuted ? 0 : volume}
                      onChange={handleVolumeChange}
                      aria-label="Volume slider"
                      className="w-14 sm:w-20 h-1 accent-[#7C3AED] bg-white/20 rounded-lg cursor-pointer"
                    />
                  </div>

                  {/* Live Time Display */}
                  <span className="font-mono text-[11px] sm:text-xs text-slate-300 ml-1">
                    {formatTime(currentTime)} / {formatTime(duration)}
                  </span>
                </div>

                {/* Right Controls: Fullscreen */}
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={toggleFullscreen}
                    className="p-1.5 sm:p-2 rounded-lg hover:bg-white/15 text-white transition-colors cursor-pointer focus:outline-hidden"
                    aria-label={isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'}
                  >
                    {isFullscreen ? (
                      <Minimize2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    ) : (
                      <Maximize2 className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Bottom Footer / Caption Note */}
        <div className="px-5 py-3 bg-slate-950/95 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-slate-400">
          <span className="flex items-center gap-1.5 text-[11px] sm:text-xs text-slate-300">
            <Heart className="w-3.5 h-3.5 text-[#EC4899] fill-[#EC4899]" />
            Non-clinical exploratory wellness reflection designed for everyday life.
          </span>
          <div className="flex items-center gap-4 text-[11px]">
            <span className="text-slate-400">Controls: Space/K to Play, M to Mute, F for Fullscreen</span>
            <button
              onClick={onClose}
              className="text-[#A78BFA] hover:text-[#C4B5FD] font-semibold cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
