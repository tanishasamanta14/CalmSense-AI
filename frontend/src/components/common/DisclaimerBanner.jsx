import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';

export default function DisclaimerBanner({ dismissible = true, compact = false }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  if (compact) {
    return (
      <div className="bg-[#F8F6FE] border-b border-[#ECE7FC] px-4 py-1.5 text-[11px] text-[#475569] flex items-center justify-between">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
          <ShieldCheck className="w-3.5 h-3.5 text-[#7C5CFA] shrink-0" />
          <span className="truncate">
            <strong className="font-semibold text-[#7C5CFA]">Important Non-Diagnostic Notice:</strong> CalmSense AI provides exploratory behavioral self-awareness cues and supportive wellness interventions.
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#FAF7FF] border-b border-[#EFEAFF] px-4 py-2 text-xs text-[#475569] transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <ShieldCheck className="w-4 h-4 text-[#7C5CFA] shrink-0" />
          <p className="text-[11px] sm:text-xs leading-normal truncate sm:whitespace-normal">
            <strong className="font-bold text-[#7C5CFA]">Important Non-Diagnostic Notice:</strong>{' '}
            <span className="text-[#475569]">
              CalmSense AI provides exploratory behavioral self-awareness cues and supportive wellness interventions. It is not a medical diagnostic device and does not treat psychiatric conditions.
            </span>
          </p>
        </div>

        {dismissible && (
          <button
            onClick={() => setDismissed(true)}
            className="text-[#94A3B8] hover:text-[#475569] p-0.5 rounded-md hover:bg-[#F3EEFF] transition-colors shrink-0 cursor-pointer"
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
