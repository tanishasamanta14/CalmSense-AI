import React, { useEffect, useCallback } from 'react';
import {
  X,
  Brain,
  Wind,
  ShieldCheck,
  CheckCircle2,
  Sparkles,
  Eye,
  Hand,
  Volume2,
  Lock,
  Cpu,
  Trash2,
  ShieldAlert,
} from 'lucide-react';

/**
 * PhilosophyDetailModal Component
 *
 * Clean, elegant, purely informational modal for the Supportive Philosophy section.
 * - Displays ONLY the selected card's detailed content.
 * - No timers, no pause controls, no carousels, no tabs, no complex interactive exercises.
 * - Closes on backdrop click, Escape key, or close buttons.
 */
export default function PhilosophyDetailModal({ isOpen, onClose, pillar }) {
  // Keyboard accessibility: Escape key closes modal & lock background scroll
  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    },
    [onClose]
  );

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, handleKeyDown]);

  if (!isOpen || !pillar) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="philosophy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto bg-slate-950/50 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-xl bg-white rounded-3xl sm:rounded-[32px] border border-purple-200/80 shadow-[0_20px_50px_rgba(124,92,250,0.16)] overflow-hidden my-auto animate-scale-up">
        {/* Top-Right Decorative Ambient Glow */}
        <div className="absolute top-0 right-0 w-72 h-36 bg-gradient-to-bl from-purple-200/40 via-lavender-100/25 to-transparent rounded-bl-full pointer-events-none -z-0" />

        {/* Header Bar */}
        <div className="relative z-10 px-6 sm:px-7 pt-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            {/* Themed Icon Container */}
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${pillar.iconContainer}`}
            >
              {pillar.id === 'signal-awareness' && (
                <Brain className="w-6 h-6" strokeWidth={2.2} />
              )}
              {pillar.id === 'somatic-interventions' && (
                <Wind className="w-6 h-6" strokeWidth={2.2} />
              )}
              {pillar.id === 'private-autonomous' && (
                <ShieldCheck className="w-6 h-6" strokeWidth={2.2} />
              )}
            </div>

            <div>
              {/* Category Pill */}
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider mb-1 ${
                  pillar.id === 'signal-awareness'
                    ? 'bg-[#F5EDFF] text-[#7C3AED]'
                    : pillar.id === 'somatic-interventions'
                    ? 'bg-[#E6F9F3] text-[#0D9488]'
                    : 'bg-[#FFF0F3] text-[#E11D48]'
                }`}
              >
                {pillar.id === 'signal-awareness' && 'Early Cue Recognition'}
                {pillar.id === 'somatic-interventions' && 'Somatic Wellness'}
                {pillar.id === 'private-autonomous' && 'Privacy & User Agency'}
              </span>

              {/* Title */}
              <h3
                id="philosophy-modal-title"
                className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight leading-snug"
              >
                {pillar.title}
              </h3>
            </div>
          </div>

          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-800 flex items-center justify-center transition-colors cursor-pointer shrink-0"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="relative z-10 p-6 sm:p-7 max-h-[70vh] overflow-y-auto space-y-4 text-slate-700 text-xs sm:text-sm leading-relaxed">
          {/* =========================================================================
              PANEL 1: GENTLE SIGNAL AWARENESS
              ========================================================================= */}
          {pillar.id === 'signal-awareness' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FAF7FF] via-[#F6F0FE] to-[#F3EAFF] border border-[#E9DEFF]">
                <p className="text-[#334155] font-normal leading-relaxed">
                  CalmSense AI helps users recognize emotional, physical, and cognitive patterns
                  through guided self-reflection and early behavioral signals. Rather than waiting
                  for tension to culminate in acute overwhelm, you learn to spot subtle cues when
                  they are easiest to address.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Key Signal Domains
                </h4>

                {/* Cognitive Patterns */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
                  <div className="flex items-center gap-2">
                    <Brain className="w-4 h-4 text-[#8B5CF6]" />
                    <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                      Cognitive & Mental Patterns
                    </h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    Recognizing recurring mental loops, racing thoughts, difficulty concentrating on
                    routine tasks, and heightened self-criticism.
                  </p>
                </div>

                {/* Physical Cues */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#0D9488]" />
                    <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                      Physical & Somatic Cues
                    </h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    Noticing subtle bodily indicators such as jaw clenching, elevated shoulders,
                    shallow chest breathing, or mild muscle tightness.
                  </p>
                </div>

                {/* Behavioral Signals */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#F43F5E]" />
                    <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                      Behavioral Indicators
                    </h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    Observing everyday changes such as restless fidgeting, impulsive digital checks,
                    procrastination, or withdrawal from conversations.
                  </p>
                </div>
              </div>

              {/* Informational Takeaway */}
              <div className="p-3.5 rounded-xl bg-purple-50/70 border border-purple-100 text-xs text-purple-900 leading-relaxed">
                <span className="font-semibold text-purple-950 block mb-0.5">
                  Mindful Reflection Principle:
                </span>
                Early signal awareness allows you to pause and reset kindly, cultivating lasting
                self-trust without judgment or forced positivity.
              </div>
            </div>
          )}

          {/* =========================================================================
              PANEL 2: IMMEDIATE SOMATIC INTERVENTIONS
              ========================================================================= */}
          {pillar.id === 'somatic-interventions' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#F0FDF8] via-[#E6F9F2] to-[#DEF7EC] border border-[#A7F3D0]">
                <p className="text-[#334155] font-normal leading-relaxed">
                  Somatic interventions provide gentle physiological grounding when cognitive
                  reasoning feels difficult. By directly engaging bodily sensations and breath
                  rhythms, these methods support nervous system equilibrium.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Core Calming Modalities
                </h4>

                {/* Box Breathing */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Wind className="w-4 h-4 text-[#10B981]" />
                      <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                        4-4-4-4 Box Breathing
                      </h5>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">
                      Cadenced Rhythm
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    A steady four-part breath cycle: inhale for 4 seconds, hold gently for 4 seconds,
                    exhale smoothly for 4 seconds, and rest for 4 seconds. This cadence stimulates
                    the vagus nerve to promote calm and focus.
                  </p>
                </div>

                {/* 5-4-3-2-1 Sensory Grounding */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Eye className="w-4 h-4 text-[#0D9488]" />
                      <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                        5-4-3-2-1 Sensory Grounding
                      </h5>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">
                      Sensory Anchoring
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    A grounding technique that redirects attention to the present environment by
                    identifying 5 things you see, 4 things you can physically touch, 3 sounds you
                    hear, 2 scents you notice, and 1 taste you experience.
                  </p>
                </div>

                {/* Somatic Posture Re-centering */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Hand className="w-4 h-4 text-[#7C3AED]" />
                      <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                        Somatic Re-centering & Postural Ease
                      </h5>
                    </div>
                    <span className="text-[11px] font-medium text-slate-400">
                      Physical Release
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    Releasing unconscious muscle contractions by dropping the shoulders, softening
                    the jaw, and feeling the ground beneath your feet to cue immediate safety.
                  </p>
                </div>
              </div>

              {/* Informational Takeaway */}
              <div className="p-3.5 rounded-xl bg-teal-50/70 border border-teal-100 text-xs text-teal-900 leading-relaxed">
                <span className="font-semibold text-teal-950 block mb-0.5">
                  Restorative Purpose:
                </span>
                These practices are non-demanding tools designed to restore equilibrium anytime
                during a busy or stressful day.
              </div>
            </div>
          )}

          {/* =========================================================================
              PANEL 3: PRIVATE & AUTONOMOUS
              ========================================================================= */}
          {pillar.id === 'private-autonomous' && (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FFF1F2] via-[#FFE4E6] to-[#FED7AA]/30 border border-[#FECDD3]">
                <p className="text-[#334155] font-normal leading-relaxed">
                  CalmSense AI is built around user sovereignty and privacy-first principles. Your
                  personal reflections and emotional patterns belong exclusively to you, maintained
                  safely within your own device session.
                </p>
              </div>

              <div className="space-y-2.5 pt-1">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Our Privacy Standards
                </h4>

                {/* Client-Side Exploration */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
                  <div className="flex items-center gap-2">
                    <Cpu className="w-4 h-4 text-[#F43F5E]" />
                    <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                      Privacy-First Client-Side Reflection
                    </h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    Reflective inputs, questionnaires, and prosody exploration run within your local
                    browser session. Private journal reflections are not fed into public commercial
                    models.
                  </p>
                </div>

                {/* Zero Monetization */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
                  <div className="flex items-center gap-2">
                    <Lock className="w-4 h-4 text-[#7C3AED]" />
                    <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                      Zero Advertising & No Data Monetization
                    </h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    CalmSense AI has zero third-party tracking pixels or ad networks. Your wellness
                    journey is never packaged or sold to advertisers or data brokers.
                  </p>
                </div>

                {/* User Control */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
                  <div className="flex items-center gap-2">
                    <Trash2 className="w-4 h-4 text-[#0D9488]" />
                    <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                      User Control & Local Data Management
                    </h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    You have full authority over your data. You can review your past reflection logs
                    or clear your local session cache at any time through application settings.
                  </p>
                </div>

                {/* Non-Diagnostic Platform */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-1">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-amber-600" />
                    <h5 className="font-bold text-slate-800 text-xs sm:text-sm">
                      Non-Diagnostic Educational Framework
                    </h5>
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-normal">
                    CalmSense AI is an educational self-awareness companion, not a clinical diagnostic
                    system. It does not replace medical advice, diagnoses, or mental health therapy.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="relative z-10 px-6 sm:px-7 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3">
          <div className="text-[11px] text-slate-400">
            CalmSense AI &bull; Supportive Philosophy
          </div>

          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:shadow-md"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
