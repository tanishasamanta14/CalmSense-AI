import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { assessmentService } from '../../services/assessmentService';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import Notification from '../../components/common/Notification';
import {
  Mic,
  MicOff,
  ArrowLeft,
  Volume2
} from 'lucide-react';

export default function VoiceAssessmentPage() {
  const navigate = useNavigate();
  const [prompts, setPrompts] = useState([]);
  const [activePromptIndex, setActivePromptIndex] = useState(0);
  const [isRecording, setIsRecording] = useState(false);
  const [recordedSeconds, setRecordedSeconds] = useState(0);
  const [audioMeterLevels, setAudioMeterLevels] = useState([30, 45, 60, 40, 75, 55, 65, 35, 50, 40]);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    assessmentService.getVoicePrompts().then(setPrompts);
  }, []);

  // Simulated visual audio cadence animation during active recording
  useEffect(() => {
    let interval;
    if (isRecording) {
      interval = setInterval(() => {
        setRecordedSeconds((prev) => prev + 1);
        setAudioMeterLevels(
          Array.from({ length: 12 }, () => Math.floor(Math.random() * 65) + 20)
        );
      }, 500);
    } else {
      setRecordedSeconds(0);
    }
    return () => clearInterval(interval);
  }, [isRecording]);

  const handleStartSimulatedRecording = () => {
    setIsRecording(true);
  };

  const handleStopRecordingAndSubmit = async () => {
    setIsRecording(false);
    setIsSubmitting(true);

    try {
      const result = await assessmentService.submitAssessment({
        modality: 'voice',
        calculatedScore: 78,
        reflectionNotes: `Prompt: ${currentPrompt.title} - ${currentPrompt.prompt}`,
        summary: 'Vocal pacing was measured and steady. Pause intervals reflected conscious self-grounding and autonomic ease.'
      });
      navigate(`/results/${result.id}`);
    } catch (err) {
      console.error('[VoiceAssessment] Submission error:', err);
      setIsSubmitting(false);
    }
  };

  const currentPrompt = prompts[activePromptIndex] || {
    title: 'Describe Your Safe Haven',
    prompt: 'Spend 45–60 seconds describing a physical or imagined place where you feel completely safe, undisturbed, and at ease.'
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header & Back Link */}
      <div className="flex items-center justify-between">
        <Link
          to="/assessment"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Assessment Choices</span>
        </Link>
        <Badge variant="sample" size="sm">Optional Sensor</Badge>
      </div>

      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Vocal Expression & Prosody Check-In
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Explore acoustic breathing rhythm, pitch dynamics, and pause cadence through gentle speech.
        </p>
      </div>

      {/* Mandatory Privacy and Voluntary Notice */}
      <Notification
        type="info"
        title="100% Optional • Zero Audio Uploaded or Stored"
        message="Microphone usage is completely voluntary. No audio is ever recorded, stored on servers, or shared. All cues are processed client-side in Phase 1 demo mode."
      />

      {/* Prompt Card */}
      <Card className="p-6 sm:p-8 space-y-6 text-center border-slate-100">
        <div className="max-w-md mx-auto space-y-2">
          <Badge variant="healthy" size="md">
            Reflection Prompt #{activePromptIndex + 1}
          </Badge>
          <h3 className="text-lg font-semibold text-slate-900">
            {currentPrompt.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed pt-2">
            "{currentPrompt.prompt}"
          </p>
        </div>

        {/* Audio Meter Visualizer */}
        <div className="p-6 rounded-2xl bg-slate-50 border border-slate-100 max-w-md mx-auto">
          <div className="h-16 flex items-center justify-center gap-1.5 px-4">
            {audioMeterLevels.map((lvl, idx) => (
              <div
                key={idx}
                className={`w-2 rounded-full transition-all duration-300 ${
                  isRecording
                    ? 'bg-gradient-to-t from-teal-500 to-purple-500'
                    : 'bg-slate-200'
                }`}
                style={{ height: `${isRecording ? lvl : 16}%` }}
              />
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 mt-4 pt-3 border-t border-slate-200/60">
            <span className="flex items-center gap-1.5 font-medium">
              <Volume2 className="w-3.5 h-3.5 text-slate-400" />
              <span>Status: {isRecording ? 'Listening (Demo Meter)' : 'Inactive'}</span>
            </span>
            <span className="font-mono text-xs">
              00:{recordedSeconds.toString().padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
          {!isRecording ? (
            <Button
              variant="primary"
              size="lg"
              icon={Mic}
              onClick={handleStartSimulatedRecording}
            >
              Start Optional Voice Check-In
            </Button>
          ) : (
            <Button
              variant="danger"
              size="lg"
              icon={MicOff}
              onClick={handleStopRecordingAndSubmit}
              isLoading={isSubmitting}
            >
              Stop & Review Reflection
            </Button>
          )}

          <Link to="/assessment/text">
            <Button variant="outline" size="lg">
              Switch to Text Journaling
            </Button>
          </Link>
        </div>

        <p className="text-[11px] text-slate-400 max-w-sm mx-auto">
          Tip: You can speak naturally without worrying about mistakes. Vocal pace is observed only for self-awareness.
        </p>
      </Card>
    </div>
  );
}
