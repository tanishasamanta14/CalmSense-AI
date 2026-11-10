import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from '../../components/common/Card';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import { exerciseService } from '../../services/exerciseService';
import {
  Play,
  Pause,
  RotateCcw,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  Check,
  Flame
} from 'lucide-react';

export default function BreathingExercisePage() {
  const [isActive, setIsActive] = useState(false);
  const [phaseIndex, setPhaseIndex] = useState(0); // 0: Inhale, 1: Hold In, 2: Exhale, 3: Hold Out
  const [secondsLeft, setSecondsLeft] = useState(4);
  const [completedCycles, setCompletedCycles] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [saveError, setSaveError] = useState('');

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

  const handleSaveSession = async () => {
    if (completedCycles === 0) return;
    setIsSaving(true);
    setSaveError('');

    try {
      await exerciseService.logCompletedExercise({
        exerciseId: 'box-breathing',
        exerciseTitle: 'Box Breathing (Square Respiration)',
        category: 'Breathing',
        durationSeconds: completedCycles * 16,
        cyclesCompleted,
      });
      setSaveSuccess(true);
      setIsActive(false);
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      console.error('[BreathingExercise] Save error:', err);
      setSaveError(err.message || 'Unable to record exercise session.');
    } finally {
      setIsSaving(false);
    }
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
        <Badge variant="mint" size="sm">Guided Somatic Reset</Badge>
      </div>

      <div className="text-center max-w-xl mx-auto">
        <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight">
          Box Breathing (Square Respiration)
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          4-second cycles for calming the autonomic nervous system and stimulating vagal tone.
        </p>
      </div>

      {saveSuccess && (
        <Notification
          type="success"
          title="Session Logged to Your Profile"
          message={`Completed ${completedCycles} cycle${completedCycles > 1 ? 's' : ''} (${Math.round((completedCycles * 16) / 60)} min). Your personal wellness log has been updated.`}
          onClose={() => setSaveSuccess(false)}
        />
      )}

      {saveError && (
        <Notification
          type="error"
          message={saveError}
          onClose={() => setSaveError('')}
        />
      )}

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
            Completed Cycles: <strong className="text-slate-800 font-semibold">{completedCycles}</strong>
          </p>
        </div>

        {/* Playback & Save Controls */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Button
            variant={isActive ? 'secondary' : 'primary'}
            size="lg"
            icon={isActive ? Pause : Play}
            onClick={() => setIsActive(!isActive)}
            className={!isActive ? 'bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]' : ''}
          >
            {isActive ? 'Pause Exercise' : completedCycles > 0 ? 'Resume Breathing' : 'Begin Breathing'}
          </Button>

          {completedCycles >= 1 && (
            <Button
              variant="lavender"
              size="lg"
              icon={Check}
              isLoading={isSaving}
              onClick={handleSaveSession}
            >
              Complete & Save ({completedCycles} Cycles)
            </Button>
          )}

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
