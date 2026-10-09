import React, { useState } from 'react';
import Card from '../../components/common/Card';
import Button from '../../components/common/Button';
import Notification from '../../components/common/Notification';
import {
  Lock,
  Trash2
} from 'lucide-react';

export default function SettingsPage() {
  const [reminders, setReminders] = useState(true);
  const [optionalSensors, setOptionalSensors] = useState(false);
  const [soundGuidance, setSoundGuidance] = useState('Gentle Serene Wave');
  const [notifySaved, setNotifySaved] = useState(false);
  const [cacheCleared, setCacheCleared] = useState(false);

  const handleToggle = (setter, currentVal) => {
    setter(!currentVal);
    setNotifySaved(true);
    setTimeout(() => setNotifySaved(false), 2000);
  };

  const handleClearCache = () => {
    setCacheCleared(true);
    setTimeout(() => setCacheCleared(false), 2500);
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
          Application Preferences & Privacy
        </h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-1">
          Customize your experience and configure privacy controls.
        </p>
      </div>

      {notifySaved && (
        <Notification
          type="success"
          message="Preferences saved locally."
          onClose={() => setNotifySaved(false)}
        />
      )}

      {cacheCleared && (
        <Notification
          type="info"
          message="Local browser demo cache reset successfully."
          onClose={() => setCacheCleared(false)}
        />
      )}

      {/* Wellness & Guidance Settings */}
      <Card className="p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-800">
          Mindfulness & Guidance
        </h3>

        <div className="divide-y divide-slate-100">
          <div className="py-3 flex items-center justify-between">
            <div className="space-y-0.5">
              <h4 className="text-xs font-semibold text-slate-800">
                Daily Check-In Reminder
              </h4>
              <p className="text-[11px] text-slate-500">
                Gentle morning prompt to rate your autonomic calmness
              </p>
            </div>
            <input
              type="checkbox"
              checked={reminders}
              onChange={() => handleToggle(setReminders, reminders)}
              className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 w-4 h-4 cursor-pointer"
            />
          </div>

          <div className="py-3 flex items-center justify-between">
            <div className="space-y-0.5">
              <h4 className="text-xs font-semibold text-slate-800">
                Audio Guidance Pace
              </h4>
              <p className="text-[11px] text-slate-500">
                Voice rhythm used during box breathing audio cues
              </p>
            </div>
            <select
              value={soundGuidance}
              onChange={(e) => {
                setSoundGuidance(e.target.value);
                setNotifySaved(true);
              }}
              className="text-xs border border-slate-200 rounded-xl px-3 py-1.5 bg-white text-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-600"
            >
              <option value="Gentle Serene Wave">Gentle Serene Wave</option>
              <option value="Whisper Paced">Whisper Paced</option>
              <option value="Silent (Visual Only)">Silent (Visual Only)</option>
            </select>
          </div>
        </div>
      </Card>

      {/* Privacy & Sensor Consent */}
      <Card className="p-6 space-y-4">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-purple-700" />
          <h3 className="text-sm font-semibold text-slate-800">
            Sensor Privacy & Consent
          </h3>
        </div>

        <div className="divide-y divide-slate-100">
          <div className="py-3 flex items-center justify-between">
            <div className="space-y-0.5 max-w-lg">
              <h4 className="text-xs font-semibold text-slate-800">
                Allow Optional Microphone Exploration
              </h4>
              <p className="text-[11px] text-slate-500 leading-relaxed">
                When enabled, you may choose to participate in voice pacing check-ins. No audio is ever transmitted or recorded.
              </p>
            </div>
            <input
              type="checkbox"
              checked={optionalSensors}
              onChange={() => handleToggle(setOptionalSensors, optionalSensors)}
              className="rounded border-slate-300 text-teal-600 focus:ring-teal-500 w-4 h-4 cursor-pointer"
            />
          </div>
        </div>
      </Card>

      {/* Demo Reset Card */}
      <Card className="p-6 space-y-3 bg-slate-50 border-slate-200/60">
        <h3 className="text-sm font-semibold text-slate-800">
          Prototype State Management
        </h3>
        <p className="text-xs text-slate-500 leading-relaxed">
          Reset all in-memory mock session records, test answers, and check-in scores back to initial sample values.
        </p>

        <div className="pt-2">
          <Button
            variant="outline"
            size="sm"
            icon={Trash2}
            onClick={handleClearCache}
          >
            Reset Demo Prototype Memory
          </Button>
        </div>
      </Card>
    </div>
  );
}
