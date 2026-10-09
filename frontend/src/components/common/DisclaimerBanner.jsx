import React, { useState } from 'react';
import { ShieldCheck, HeartPulse, X } from 'lucide-react';
import { MEDICAL_DISCLAIMER } from '../../utils/disclaimers';

export default function DisclaimerBanner({ dismissible = true, compact = false }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  if (compact) {
    return (
      <div className="bg-purple-50/80 border-b border-purple-100/80 px-4 py-2 text-[11px] text-purple-900 flex items-center justify-between">
        <div className="flex items-center gap-2 max-w-5xl mx-auto w-full">
          <HeartPulse className="w-3.5 h-3.5 text-purple-600 shrink-0" />
          <span className="truncate">
            <strong>Wellness & Educational Tool:</strong> {MEDICAL_DISCLAIMER.short}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gradient-to-r from-purple-50/90 via-teal-50/70 to-emerald-50/90 border-b border-purple-100/60 px-4 py-2.5 text-xs text-slate-700">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <span className="p-1 rounded-md bg-purple-100 text-purple-700 shrink-0">
            <ShieldCheck className="w-4 h-4" />
          </span>
          <p className="leading-snug">
            <strong className="text-purple-900 font-medium">Important Non-Diagnostic Notice:</strong>{' '}
            CalmSense AI provides exploratory behavioral self-awareness cues and supportive wellness interventions.{' '}
            <span className="text-slate-500 hidden md:inline">
              It is not a medical diagnostic device and does not treat psychiatric conditions.
            </span>
          </p>
        </div>

        {dismissible && (
          <button
            onClick={() => setDismissed(true)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded hover:bg-black/5 shrink-0"
            title="Dismiss notice"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
