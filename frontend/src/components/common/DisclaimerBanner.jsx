import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export default function DisclaimerBanner({ dismissible = true, compact = false }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  if (compact) {
    return (
      <div className="bg-[#EFE8FE] border-b border-[#E2D5FC] px-4 py-1.5 text-[11px] text-[#334155] flex items-center justify-between">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
          <ShieldCheck className="w-3.5 h-3.5 text-[#7C5CFA] shrink-0" />
          <span className="truncate">
            <strong className="font-semibold text-[#6D44ED]">Important Non-Diagnostic Notice:</strong> CalmSense AI provides exploratory behavioral self-awareness cues and supportive wellness interventions.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#EDE5FE] border-b border-[#E0D3FA] px-4 py-2 text-xs text-[#334155] transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 text-[#7C5CFA] shrink-0" />
          <p className="text-[11px] sm:text-xs leading-normal truncate sm:whitespace-normal">
            <strong className="font-bold text-[#6D44ED]">Important Non-Diagnostic Notice:</strong>{' '}
            <span className="text-[#334155]">
              CalmSense AI provides exploratory behavioral self-awareness cues and supportive wellness interventions. It is not a medical diagnostic device and does not treat psychiatric conditions.
            </span>
          </p>
        </div>

        {dismissible && (
          <button
            onClick={() => setDismissed(true)}
            className="text-[#64748B] hover:text-[#0F172A] p-0.5 rounded-md hover:bg-[#E3D7FB] transition-colors shrink-0 cursor-pointer"
            title="Dismiss notice"
            aria-label="Dismiss announcement banner"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        )}
      </div>
    </div>
  );
}
