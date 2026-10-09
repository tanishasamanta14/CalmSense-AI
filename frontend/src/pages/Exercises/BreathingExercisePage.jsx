import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import {
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  Sparkles
} from 'lucide-react';

export default function BreathingExercisePage() {
  const [isActive, setIsActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0); // 0: Inhale, 1: Hold In, 2: Exhale, 3: Hold Out
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);

  const phases = [
    { name: 'Inhale Slowly', instruction: 'Breathe in gently through the nose', color: 'text-teal-700 bg-teal-50 border-teal-200' },
    { name: 'Hold Gently', instruction: 'Pause with soft shoulders and relaxed jaw', color: 'text-purple-700 bg-purple-50 border-purple-200' },
    { name: 'Exhale Easefully', instruction: 'Release all air steadily through mouth or nose', color: 'text-emerald-700 bg-emerald-50 border-emerald-200' },
    { name: 'Hold at Rest', instruction: 'Rest in quiet stillness before next breath', color: 'text-slate-700 bg-slate-100 border-slate-200' }
  ];

  useEffect(() => {
    let timer;
    if (isActive) {
      timer = setInterval(() => {
        setSecondsLeft((prev) => {
          if (prev > 1) {
            return prev - 1;
          } else {
            // Next phase
            setPhaseIndex((currPhase) => {
              const next = (currPhase + 1) % 4;
              if (next === 0) {
                setCompletedCycles((c) => c + 1);
              }
              return next;
            });
            return 4;
          }
        });
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isActive]);

  const handleReset = () => {
    setIsActive(false);
    setPhaseIndex(0);
    setSecondsLeft(4);
    setCompletedCycles(0);
  };

  const currentPhase = phases[phaseIndex];

  // Circle animation scale based on phase
  const getCircleScale = () => {
    if (!isActive) return 'scale-100';
    if (phaseIndex === 0) return 'scale-125'; // Inhale expanding
    if (phaseIndex === 1) return 'scale-125'; // Hold expanded
    if (phaseIndex === 2) return 'scale-90';  // Exhale contracting
    return 'scale-90';                       // Hold contracted
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header & Back Link */}
      <div className="flex items-center justify-between">
        <Link
          to="/exercises"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>All Wellness Exercises</span>
        </Link>
        <Badge variant="sample" size="sm">Guided Somatic Reset</Badge>
      </div>

      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Box Breathing (Square Respiration)
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          4-second cycles for calming the autonomic nervous system and stimulating vagal tone.
        </p>
      </div>

      {/* Main Breathing Center Circle */}
      <Card className="p-8 sm:p-12 text-center space-y-8 border-slate-100 bg-gradient-to-b from-white via-slate-50/40 to-teal-50/30">
        {/* Animated Visual Circle */}
        <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
          {/* Subtle Outer Pulse Ring */}
          <div
            className={`absolute inset-0 rounded-full border-2 border-teal-200/50 transition-all duration-1000 ease-in-out ${getCircleScale()}`}
          />
          {/* Middle Glow Ring */}
          <div
            className={`absolute inset-4 rounded-full bg-gradient-to-tr from-teal-100/60 via-purple-100/50 to-emerald-100/60 blur-md transition-all duration-1000 ease-in-out ${getCircleScale()}`}
          />
          {/* Center Orb */}
          <div
            className={`relative z-10 w-44 h-44 rounded-full bg-white shadow-lg border border-teal-100/80 flex flex-col items-center justify-center p-4 transition-all duration-1000 ease-in-out ${getCircleScale()}`}
          >
            <span className="text-3xl font-extrabold text-slate-900 font-mono">
              {secondsLeft}s
            </span>
            <span className={`text-[11px] font-semibold mt-1 px-2.5 py-0.5 rounded-full border ${currentPhase.color}`}>
              {currentPhase.name}
            </span>
          </div>
        </div>

        {/* Phase Instruction & Cycle Count */}
        <div className="space-y-1">
          <p className="text-xs sm:text-sm font-medium text-slate-700">
            {currentPhase.instruction}
          </p>
          <p className="text-xs text-slate-400">
            Completed Cycles: <strong className="text-slate-700">{completedCycles}</strong>
          </p>
        </div>

        {/* Playback Controls */}
        <div className="flex items-center justify-center gap-3 pt-2">
          <Button
            variant={isActive ? 'secondary' : 'primary'}
            size="lg"
            icon={isActive ? Pause : Play}
            onClick={() => setIsActive(!isActive)}
          >
            {isActive ? 'Pause Exercise' : 'Begin Breathing'}
          </Button>

          <Button
            variant="outline"
            size="lg"
            icon={RotateCcw}
            onClick={handleReset}
          >
            Reset
          </Button>
        </div>
      </Card>

      {/* Physiology Reassurance Note */}
      <Card className="p-6 bg-purple-50/40 border-purple-100/60 space-y-2">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-700" />
          <h4 className="text-xs font-semibold text-purple-950 uppercase tracking-wider">
            Why Box Breathing Works
          </h4>
        </div>
        <p className="text-xs text-slate-600 leading-relaxed">
          Paced square respiration regulates carbon dioxide and oxygen balance, signaling to the amygdala that physical safety has been restored. Practicing 3 to 5 minutes gently reduces pulse rate and mental chatter.
        </p>
      </Card>
    </div>
  );
}
