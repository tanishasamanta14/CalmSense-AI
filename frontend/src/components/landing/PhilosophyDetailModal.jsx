import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  X,
  Brain,
  Wind,
  ShieldCheck,
  Play,
  Pause,
  RotateCcw,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Eye,
  Hand,
  Volume2,
  Coffee,
  Heart,
  ExternalLink,
  ChevronRight,
  Shield,
  Lock,
  Cpu,
  Trash2,
} from 'lucide-react';

/**
 * PhilosophyDetailModal Component
 *
 * Provides deep, interactive, and beautifully styled explanations for the
 * three Supportive Philosophy pillars in CalmSense AI:
 *
 * 1. Gentle Signal Awareness (Emotional, physical, behavioral cues + interactive signal check-in)
 * 2. Immediate Somatic Interventions (Interactive box breathing pacer + 5-4-3-2-1 grounding stepper)
 * 3. Private & Autonomous (Verified client-side privacy, user autonomy, zero monetization)
 */
export default function PhilosophyDetailModal({ isOpen, onClose, initialPillarId }) {
  const navigate = useNavigate();
  const [activePillarId, setActivePillarId] = useState(initialPillarId || 'signal-awareness');

  // Interactive State for Card 1 (Signal Awareness)
  const [selectedSignals, setSelectedSignals] = useState([]);

  // Interactive State for Card 2 (Somatic Interventions)
  const [somaticTab, setSomaticTab] = useState('breathing'); // 'breathing' | 'grounding'
  // Breathing Pacer state
  const [isBreathingActive, setIsBreathingActive] = useState(false);
  const [breathingPhaseIndex, setBreathingPhaseIndex] = useState(0); // 0: Inhale, 1: Hold In, 2: Exhale, 3: Hold Out
  const [breathingSecondsLeft, setBreathingSecondsLeft] = useState(4);
  const [breathingCycles, setBreathingCycles] = useState(0);
  // Grounding Stepper state
  const [groundingStep, setGroundingStep] = useState(5); // 5 -> 4 -> 3 -> 2 -> 1

  // Update active pillar when initialPillarId prop changes
  useEffect(() => {
    if (initialPillarId) {
      setActivePillarId(initialPillarId);
    }
  }, [initialPillarId]);

  // Handle Box Breathing Timer
  useEffect(() => {
    let timer;
    if (isBreathingActive) {
      timer = setInterval(() => {
        setBreathingSecondsLeft((prev) => {
          if (prev > 1) {
            return prev - 1;
          } else {
            setBreathingPhaseIndex((currPhase) => {
              const next = (currPhase + 1) % 4;
              if (next === 0) {
                setBreathingCycles((c) => c + 1);
              }
              return next;
            });
            return 4;
          }
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isBreathingActive]);

  // Reset breathing pacer
  const handleResetBreathing = () => {
    setIsBreathingActive(false);
    setBreathingPhaseIndex(0);
    setBreathingSecondsLeft(4);
    setBreathingCycles(0);
  };

  // Keyboard accessibility: Escape key closes modal & lock background scroll
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = '';
      setIsBreathingActive(false);
    }

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Toggle signal selection in Card 1
  const toggleSignal = (sig) => {
    setSelectedSignals((prev) =>
      prev.includes(sig) ? prev.filter((s) => s !== sig) : [...prev, sig]
    );
  };

  // Breathing phases configuration
  const breathingPhases = [
    {
      name: 'Inhale Slowly',
      instruction: 'Breathe in deeply and gently through your nose',
      color: 'text-teal-600 bg-teal-50 border-teal-200',
      ringColor: 'border-teal-400',
      scale: 'scale-110',
    },
    {
      name: 'Hold Gently',
      instruction: 'Pause softly with relaxed shoulders and jaw',
      color: 'text-purple-600 bg-purple-50 border-purple-200',
      ringColor: 'border-purple-400',
      scale: 'scale-110',
    },
    {
      name: 'Exhale Easefully',
      instruction: 'Release all air smoothly through mouth or nose',
      color: 'text-emerald-600 bg-emerald-50 border-emerald-200',
      ringColor: 'border-emerald-400',
      scale: 'scale-90',
    },
    {
      name: 'Hold at Rest',
      instruction: 'Rest in quiet stillness before the next gentle breath',
      color: 'text-slate-600 bg-slate-100 border-slate-200',
      ringColor: 'border-slate-300',
      scale: 'scale-90',
    },
  ];

  const currentBreathingPhase = breathingPhases[breathingPhaseIndex];

  // Grounding steps configuration
  const groundingSteps = [
    {
      count: 5,
      label: '5 Things You Can See',
      icon: Eye,
      color: 'text-[#8B5CF6] bg-[#F5EDFF]',
      description:
        'Look around your space. Notice 5 distinct visual objects: a shadow, a plant leaf, a color, or a reflection.',
      examples: ['A pattern on the wall', 'Soft daylight through a window', 'A mug or pen on your desk'],
    },
    {
      count: 4,
      label: '4 Things You Can Physically Feel',
      icon: Hand,
      color: 'text-[#0D9488] bg-[#E6F9F3]',
      description:
        'Bring sensory awareness to physical contact: the chair under your thighs, feet on the floor, or clothing on your skin.',
      examples: ['Feet grounded on the floor', 'Warmth of your hands', 'Texture of your sleeve'],
    },
    {
      count: 3,
      label: '3 Sounds You Can Hear',
      icon: Volume2,
      color: 'text-[#0284C7] bg-[#E0F2FE]',
      description:
        'Tune your ears outward: distant traffic, computer fan, birds outside, or the quiet sound of your own breath.',
      examples: ['Gentle hum of room airflow', 'Distant voices or birdsong', 'Subtle cadence of breathing'],
    },
    {
      count: 2,
      label: '2 Scents You Can Smell',
      icon: Sparkles,
      color: 'text-[#DB2777] bg-[#FFF0F5]',
      description:
        'Inhale gently. Notice any subtle fragrance around you: coffee, crisp outdoor air, soap, or clean fabric.',
      examples: ['A fresh warm drink', 'A subtle herbal or outdoor scent'],
    },
    {
      count: 1,
      label: '1 Taste You Can Experience',
      icon: Coffee,
      color: 'text-[#D97706] bg-[#FEF3C7]',
      description:
        'Notice any lingering taste, take a slow grounding sip of water, or press your tongue gently to the roof of your mouth.',
      examples: ['A sip of cool water', 'Lingering mint or tea taste'],
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="philosophy-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-6 overflow-y-auto bg-slate-950/60 backdrop-blur-sm animate-fade-in"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      {/* Modal Dialog Card */}
      <div className="relative w-full max-w-2xl bg-white rounded-3xl sm:rounded-[32px] border border-purple-100 shadow-[0_25px_60px_rgba(15,23,42,0.22)] overflow-hidden my-auto animate-scale-up">
        {/* Top Decorative Ambient Glow */}
        <div className="absolute top-0 right-0 w-80 h-36 bg-gradient-to-bl from-purple-200/40 via-teal-100/25 to-transparent rounded-bl-full pointer-events-none -z-0" />
        <div className="absolute -bottom-8 -left-8 w-60 h-40 bg-gradient-to-tr from-teal-100/30 via-purple-100/20 to-transparent rounded-tr-full pointer-events-none -z-0" />

        {/* Header Bar */}
        <div className="relative z-10 px-5 sm:px-7 pt-5 sm:pt-6 pb-4 border-b border-slate-100 flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Themed Icon */}
            <div
              className={`w-11 h-11 sm:w-12 sm:h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xs ${
                activePillarId === 'signal-awareness'
                  ? 'bg-[#F5EDFF] text-[#8B5CF6]'
                  : activePillarId === 'somatic-interventions'
                  ? 'bg-[#E6F9F3] text-[#10B981]'
                  : 'bg-[#FFF0F3] text-[#F43F5E]'
              }`}
            >
              {activePillarId === 'signal-awareness' && (
                <Brain className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.2} />
              )}
              {activePillarId === 'somatic-interventions' && (
                <Wind className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.2} />
              )}
              {activePillarId === 'private-autonomous' && (
                <ShieldCheck className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={2.2} />
              )}
            </div>

            <div>
              {/* Category Pill */}
              <span
                className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold uppercase tracking-wider mb-1 ${
                  activePillarId === 'signal-awareness'
                    ? 'bg-[#F5EDFF] text-[#7C3AED]'
                    : activePillarId === 'somatic-interventions'
                    ? 'bg-[#E6F9F3] text-[#0D9488]'
                    : 'bg-[#FFF0F3] text-[#E11D48]'
                }`}
              >
                {activePillarId === 'signal-awareness' && 'Early Cue Recognition'}
                {activePillarId === 'somatic-interventions' && 'Real-Time Somatic Practice'}
                {activePillarId === 'private-autonomous' && 'Privacy & User Agency'}
              </span>

              {/* Title */}
              <h3
                id="philosophy-modal-title"
                className="text-lg sm:text-xl font-bold text-[#0F172A] tracking-tight leading-snug"
              >
                {activePillarId === 'signal-awareness' && 'Gentle Signal Awareness'}
                {activePillarId === 'somatic-interventions' && 'Immediate Somatic Interventions'}
                {activePillarId === 'private-autonomous' && 'Private & Autonomous Journey'}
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

        {/* Pillar Switcher Tabs (allow easy switching between the 3 pillars right inside the modal) */}
        <div className="relative z-10 px-5 sm:px-7 pt-3 pb-1 border-b border-slate-100/80 bg-slate-50/50 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setActivePillarId('signal-awareness')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              activePillarId === 'signal-awareness'
                ? 'bg-white text-[#7C3AED] shadow-xs border border-purple-100'
                : 'text-slate-500 hover:text-slate-800 hover:bg-white/60'
            }`}
          >
            <Brain className="w-3.5 h-3.5" />
            <span>Signal Awareness</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePillarId('somatic-interventions')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              activePillarId === 'somatic-interventions'
                ? 'bg-white text-[#0D9488] shadow-xs border border-teal-100'
                : 'text-slate-500 hover:text-slate-800 hover:bg-white/60'
            }`}
          >
            <Wind className="w-3.5 h-3.5" />
            <span>Somatic Interventions</span>
          </button>

          <button
            type="button"
            onClick={() => setActivePillarId('private-autonomous')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
              activePillarId === 'private-autonomous'
                ? 'bg-white text-[#E11D48] shadow-xs border border-rose-100'
                : 'text-slate-500 hover:text-slate-800 hover:bg-white/60'
            }`}
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Private & Autonomous</span>
          </button>
        </div>

        {/* Scrollable Body Content */}
        <div className="relative z-10 p-5 sm:p-7 max-h-[68vh] overflow-y-auto space-y-5 text-slate-700 text-xs sm:text-sm leading-relaxed">
          {/* =========================================================================
              CARD 1: GENTLE SIGNAL AWARENESS
              ========================================================================= */}
          {activePillarId === 'signal-awareness' && (
            <div className="space-y-5 animate-fade-in">
              {/* Core Concept Overview */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FAF7FF] via-[#F6F0FE] to-[#F3EAFF] border border-[#E9DEFF]">
                <p className="text-[#334155] font-normal leading-relaxed">
                  Tension rarely arrives all at once. It whispers in subtle physical contractions,
                  drifting concentration, and cognitive loops long before developing into full
                  emotional overwhelm. CalmSense AI helps you recognize these gentle whispers early,
                  giving you time to respond with kindness.
                </p>
              </div>

              {/* Three Signal Categories */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5">
                  Three Core Signal Domains
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {/* Cognitive */}
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center">
                      <Brain className="w-4 h-4" />
                    </div>
                    <div className="font-bold text-slate-800 text-xs sm:text-sm">Cognitive & Mental</div>
                    <ul className="text-[11px] text-slate-500 space-y-1 list-disc list-inside">
                      <li>Racing thoughts</li>
                      <li>Repetitive rumination</li>
                      <li>Difficulty concentrating</li>
                      <li>Decision hesitation</li>
                    </ul>
                  </div>

                  {/* Physical */}
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-teal-50 text-teal-600 flex items-center justify-center">
                      <Heart className="w-4 h-4" />
                    </div>
                    <div className="font-bold text-slate-800 text-xs sm:text-sm">Physical & Somatic</div>
                    <ul className="text-[11px] text-slate-500 space-y-1 list-disc list-inside">
                      <li>Jaw or shoulder tension</li>
                      <li>Shallow chest breathing</li>
                      <li>Clenched fists or teeth</li>
                      <li>Elevated heart rate</li>
                    </ul>
                  </div>

                  {/* Behavioral */}
                  <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs space-y-2">
                    <div className="w-8 h-8 rounded-xl bg-pink-50 text-pink-600 flex items-center justify-center">
                      <Sparkles className="w-4 h-4" />
                    </div>
                    <div className="font-bold text-slate-800 text-xs sm:text-sm">Behavioral Habits</div>
                    <ul className="text-[11px] text-slate-500 space-y-1 list-disc list-inside">
                      <li>Restless fidgeting</li>
                      <li>Compulsive phone checking</li>
                      <li>Procrastination cycles</li>
                      <li>Social withdrawal</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Interactive Signal Check-in Tool */}
              <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/70 space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#8B5CF6]" />
                    <span className="font-bold text-xs sm:text-sm text-slate-800">
                      Interactive Micro-Check: What are you noticing right now?
                    </span>
                  </div>
                  {selectedSignals.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setSelectedSignals([])}
                      className="text-[11px] text-purple-600 hover:text-purple-800 font-medium cursor-pointer"
                    >
                      Clear
                    </button>
                  )}
                </div>
                <p className="text-[11px] text-slate-500">
                  Tap any signals present in your body or mind to reflect without self-criticism:
                </p>

                {/* Signal Pills */}
                <div className="flex flex-wrap gap-2">
                  {[
                    'Racing Thoughts',
                    'Tense Shoulders / Neck',
                    'Shallow Breathing',
                    'Restlessness',
                    'Difficulty Concentrating',
                    'Jaw Clenched',
                    'Feeling Rushed',
                    'Quiet & Centered',
                  ].map((signal) => {
                    const isSelected = selectedSignals.includes(signal);
                    return (
                      <button
                        key={signal}
                        type="button"
                        onClick={() => toggleSignal(signal)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                          isSelected
                            ? 'bg-[#8B5CF6] text-white shadow-xs'
                            : 'bg-white text-slate-600 border border-slate-200 hover:border-purple-300 hover:bg-purple-50/50'
                        }`}
                      >
                        {isSelected && '✓ '}
                        {signal}
                      </button>
                    );
                  })}
                </div>

                {/* Gentle Insight Feedback */}
                {selectedSignals.length > 0 && (
                  <div className="mt-3 p-3 rounded-xl bg-purple-50/80 border border-purple-200 text-xs text-purple-900 flex items-start gap-2.5 animate-fade-in">
                    <CheckCircle2 className="w-4 h-4 text-[#7C3AED] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-semibold text-purple-950">
                        {selectedSignals.includes('Quiet & Centered')
                          ? 'Beautiful acknowledgment. Savor this grounded state.'
                          : 'Validating your awareness:'}
                      </p>
                      <p className="text-purple-800 text-[11px] mt-0.5 leading-relaxed">
                        Acknowledging signals early weakens their momentum. You don’t need to force
                        these feelings away—simply notice them as temporary waves.
                      </p>
                    </div>
                  </div>
                )}
              </div>

              {/* Practical Self-Awareness Tips */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
                  Practical Self-Awareness Tips
                </h4>
                <div className="space-y-2">
                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-100">
                    <span className="w-5 h-5 rounded-full bg-purple-100 text-[#7C3AED] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      1
                    </span>
                    <div>
                      <span className="font-bold text-slate-800 text-xs sm:text-sm">
                        The 3-Second Posture Scan
                      </span>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Twice a day, pause to silently ask: "Where am I holding extra tension?"
                        Softening the jaw and tongue immediately lowers autonomic arousal.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 p-3 rounded-xl bg-white border border-slate-100">
                    <span className="w-5 h-5 rounded-full bg-teal-100 text-[#0D9488] flex items-center justify-center font-bold text-xs shrink-0 mt-0.5">
                      2
                    </span>
                    <div>
                      <span className="font-bold text-slate-800 text-xs sm:text-sm">
                        Neutral Descriptive Labeling
                      </span>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Replace judgmental conclusions ("I’m losing control") with neutral facts
                        ("My heart rate is elevated right now"). This shifts neural activity from the
                        amygdala to the prefrontal cortex.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* =========================================================================
              CARD 2: IMMEDIATE SOMATIC INTERVENTIONS
              ========================================================================= */}
          {activePillarId === 'somatic-interventions' && (
            <div className="space-y-5 animate-fade-in">
              {/* Concept Overview */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#F0FDF8] via-[#E6F9F2] to-[#DEF7EC] border border-[#A7F3D0]">
                <p className="text-[#334155] font-normal leading-relaxed">
                  When anxiety is acute, cognitive reasoning often fails because the nervous system
                  is prioritizing defense. Somatic interventions speak directly to your physiology
                  via the vagus nerve, providing immediate grounding and physical safety cues.
                </p>
              </div>

              {/* Sub-Tabs: Box Breathing vs 5-4-3-2-1 Grounding */}
              <div className="flex rounded-2xl bg-slate-100 p-1 gap-1">
                <button
                  type="button"
                  onClick={() => setSomaticTab('breathing')}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    somaticTab === 'breathing'
                      ? 'bg-white text-emerald-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Wind className="w-4 h-4" />
                  <span>4-4-4-4 Box Breathing</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-emerald-100 text-emerald-800 text-[10px]">
                    2–3 min
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setSomaticTab('grounding')}
                  className={`flex-1 py-2 px-3 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
                    somaticTab === 'grounding'
                      ? 'bg-white text-purple-700 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Sparkles className="w-4 h-4" />
                  <span>5-4-3-2-1 Sensory Grounding</span>
                  <span className="px-1.5 py-0.2 rounded-full bg-purple-100 text-purple-800 text-[10px]">
                    3–5 min
                  </span>
                </button>
              </div>

              {/* --- TAB 1: BOX BREATHING PACER --- */}
              {somaticTab === 'breathing' && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">
                        Interactive Box Breathing Pacer
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Follow the rhythmic 4-second cadence to activate the parasympathetic brake.
                      </p>
                    </div>

                    {breathingCycles > 0 && (
                      <span className="px-2.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-semibold">
                        {breathingCycles} {breathingCycles === 1 ? 'cycle' : 'cycles'} done
                      </span>
                    )}
                  </div>

                  {/* Pulsing Visual Pacer */}
                  <div className="flex flex-col items-center justify-center py-4 sm:py-6">
                    <div
                      className={`relative w-36 h-36 sm:w-44 sm:h-44 rounded-full border-4 ${currentBreathingPhase.ringColor} bg-white flex flex-col items-center justify-center shadow-md transition-all duration-1000 ease-in-out ${
                        isBreathingActive ? currentBreathingPhase.scale : 'scale-100'
                      }`}
                    >
                      {/* Counter Number */}
                      <span className="text-3xl sm:text-4xl font-extrabold text-slate-800 font-mono">
                        {breathingSecondsLeft}
                      </span>
                      {/* Phase Label */}
                      <span className="text-xs sm:text-sm font-bold text-slate-700 mt-1">
                        {currentBreathingPhase.name}
                      </span>
                    </div>

                    {/* Instruction text */}
                    <div
                      className={`mt-4 px-4 py-1.5 rounded-full border text-xs font-medium text-center transition-all ${currentBreathingPhase.color}`}
                    >
                      {currentBreathingPhase.instruction}
                    </div>
                  </div>

                  {/* Pacer Controls */}
                  <div className="flex items-center justify-center gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsBreathingActive(!isBreathingActive)}
                      className={`px-5 py-2.5 rounded-full font-bold text-xs flex items-center gap-2 shadow-sm transition-all cursor-pointer ${
                        isBreathingActive
                          ? 'bg-amber-500 hover:bg-amber-600 text-white'
                          : 'bg-[#10B981] hover:bg-[#059669] text-white'
                      }`}
                    >
                      {isBreathingActive ? (
                        <>
                          <Pause className="w-4 h-4" />
                          <span>Pause Exercise</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-4 h-4 fill-white" />
                          <span>Start Breathing Exercise</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleResetBreathing}
                      className="p-2.5 rounded-full bg-white hover:bg-slate-100 text-slate-500 border border-slate-200 shadow-2xs transition-colors cursor-pointer"
                      title="Reset Pacer"
                      aria-label="Reset Breathing Pacer"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                  </div>

                  {/* Link to Full Breathing Studio */}
                  <div className="pt-2 text-center">
                    <button
                      type="button"
                      onClick={() => {
                        onClose();
                        navigate('/exercises/breathing');
                      }}
                      className="inline-flex items-center gap-1.5 text-xs text-emerald-700 hover:text-emerald-900 font-semibold underline underline-offset-4 cursor-pointer"
                    >
                      <span>Open full dedicated Breathing Studio</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* --- TAB 2: 5-4-3-2-1 GROUNDING STEPPER --- */}
              {somaticTab === 'grounding' && (
                <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-4 animate-fade-in">
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-bold text-slate-800 text-sm">
                        5-4-3-2-1 Sensory Grounding Technique
                      </h4>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Step through the senses to re-anchor your awareness to the present moment.
                      </p>
                    </div>

                    <span className="text-xs font-bold text-purple-700 bg-purple-100 px-2.5 py-1 rounded-full">
                      Step {6 - groundingStep} of 5
                    </span>
                  </div>

                  {/* Step Selector Buttons */}
                  <div className="flex gap-1.5">
                    {[5, 4, 3, 2, 1].map((step) => (
                      <button
                        key={step}
                        type="button"
                        onClick={() => setGroundingStep(step)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                          groundingStep === step
                            ? 'bg-[#7C3AED] text-white shadow-xs'
                            : groundingStep < step
                            ? 'bg-purple-100 text-purple-800 font-semibold'
                            : 'bg-white text-slate-500 border border-slate-200'
                        }`}
                      >
                        {step}
                      </button>
                    ))}
                  </div>

                  {/* Active Step Card */}
                  {(() => {
                    const activeStepData = groundingSteps.find((s) => s.count === groundingStep);
                    const StepIcon = activeStepData.icon;
                    return (
                      <div className="p-4 rounded-2xl bg-white border border-purple-100 shadow-2xs space-y-3">
                        <div className="flex items-center gap-2.5">
                          <div
                            className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${activeStepData.color}`}
                          >
                            <StepIcon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                              Sensory Anchor
                            </span>
                            <h5 className="font-bold text-slate-900 text-sm">
                              {activeStepData.label}
                            </h5>
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed font-normal">
                          {activeStepData.description}
                        </p>

                        <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                          <span className="text-[11px] font-bold text-slate-700 block mb-1">
                            Helpful Prompts:
                          </span>
                          <div className="flex flex-wrap gap-1.5">
                            {activeStepData.examples.map((ex, i) => (
                              <span
                                key={i}
                                className="px-2.5 py-0.5 rounded-md bg-white border border-slate-200 text-[11px] text-slate-600"
                              >
                                {ex}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Navigation between steps */}
                        <div className="flex items-center justify-between pt-2">
                          <button
                            type="button"
                            disabled={groundingStep === 5}
                            onClick={() => setGroundingStep((prev) => Math.min(5, prev + 1))}
                            className="text-xs text-slate-500 hover:text-slate-800 disabled:opacity-30 disabled:cursor-not-allowed font-medium cursor-pointer"
                          >
                            ← Previous Sense
                          </button>

                          {groundingStep > 1 ? (
                            <button
                              type="button"
                              onClick={() => setGroundingStep((prev) => Math.max(1, prev - 1))}
                              className="px-4 py-1.5 rounded-full bg-[#7C3AED] hover:bg-[#6D28D9] text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                            >
                              <span>Next Sense</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setGroundingStep(5)}
                              className="px-4 py-1.5 rounded-full bg-[#10B981] hover:bg-[#059669] text-white text-xs font-bold flex items-center gap-1.5 shadow-2xs transition-colors cursor-pointer"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              <span>Exercise Completed! Start Over</span>
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })()}
                </div>
              )}
            </div>
          )}

          {/* =========================================================================
              CARD 3: PRIVATE & AUTONOMOUS
              ========================================================================= */}
          {activePillarId === 'private-autonomous' && (
            <div className="space-y-5 animate-fade-in">
              {/* Concept Overview */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-[#FFF1F2] via-[#FFE4E6] to-[#FED7AA]/30 border border-[#FECDD3]">
                <p className="text-[#334155] font-normal leading-relaxed">
                  Personal wellness reflections are intimately sacred. CalmSense AI is engineered with
                  a zero-compromise privacy architecture: your words, scores, and emotional cues belong
                  to you alone, remaining safeguarded on your own client device.
                </p>
              </div>

              {/* Supported Privacy Pillars */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Verified Data Ethics in Current Implementation
                </h4>

                {/* Pillar 1: Client-Side Reflection */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-rose-50 text-rose-600 flex items-center justify-center shrink-0 mt-0.5">
                    <Cpu className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs sm:text-sm">
                      Client-Side Exploration & Local Sessions
                    </h5>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed font-normal">
                      Reflection assessments, prosody checks, and pacing questionnaires execute
                      locally in your browser session. Your journals are never fed into public
                      generative foundation models or commercial advertising profiles.
                    </p>
                  </div>
                </div>

                {/* Pillar 2: Zero Data Monetization */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-purple-50 text-[#7C3AED] flex items-center justify-center shrink-0 mt-0.5">
                    <Lock className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs sm:text-sm">
                      Zero Advertising & No Data Monetization
                    </h5>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed font-normal">
                      CalmSense AI does not include third-party tracking pixels, ad networks, or data
                      broker integrations. We never sell, rent, or lease your vulnerability.
                    </p>
                  </div>
                </div>

                {/* Pillar 3: User Control & Deletion */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-teal-50 text-[#0D9488] flex items-center justify-center shrink-0 mt-0.5">
                    <Trash2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs sm:text-sm">
                      Full User Agency & One-Click Purge
                    </h5>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed font-normal">
                      You maintain full sovereignty over your history. At any time in your Settings,
                      you can review your past reflections or wipe your local session cache with a
                      single click.
                    </p>
                  </div>
                </div>

                {/* Pillar 4: Non-Diagnostic Education */}
                <div className="p-3.5 rounded-2xl bg-white border border-slate-200/80 shadow-2xs flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                    <Shield className="w-4 h-4" />
                  </div>
                  <div>
                    <h5 className="font-bold text-slate-900 text-xs sm:text-sm">
                      Educational & Wellness-First Framework
                    </h5>
                    <p className="text-xs text-slate-500 mt-0.5 leading-relaxed font-normal">
                      CalmSense AI is designed as a supportive self-awareness companion, not a clinical
                      diagnostic authority. We collect zero medical insurance codes or clinical health
                      identifiers.
                    </p>
                  </div>
                </div>
              </div>

              {/* Action Buttons for Privacy Settings */}
              <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                <div className="flex items-center gap-2 text-xs text-slate-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Privacy controls are readily available in your account.</span>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigate('/settings');
                  }}
                  className="w-full sm:w-auto px-4 py-2 rounded-xl bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                >
                  <span>Review Privacy Settings</span>
                  <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="relative z-10 px-5 sm:px-7 py-4 border-t border-slate-100 bg-slate-50/70 flex items-center justify-between gap-3">
          <div className="text-[11px] text-slate-400">
            CalmSense AI &bull; Supportive Philosophy
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold transition-all shadow-xs cursor-pointer hover:shadow-md"
            >
              Got it
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
