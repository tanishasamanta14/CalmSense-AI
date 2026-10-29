import React, { useState } from 'react';
import { ShieldCheck, X } from 'lucide-react';
import { MEDICAL_DISCLAIMER } from '../../utils/disclaimers';

export default function DisclaimerBanner({ dismissible = true, compact = false }) {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  if (compact) {
    return (
      <div className="bg-[#F0EBFF] border-b border-[#ECECF5] px-4 py-2 text-[11px] text-[#11182E] flex items-center justify-between">
        <div className="flex items-center gap-2 max-w-7xl mx-auto w-full">
          <ShieldCheck className="w-3.5 h-3.5 text-[#7C5CFA] shrink-0" />
          <span className="truncate">
            <strong className="font-semibold text-[#11182E]">Important Non-Diagnostic Notice:</strong> {MEDICAL_DISCLAIMER.short}
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F6FE] border-b border-[#ECECF5] px-4 py-2 text-xs text-[#11182E] transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="p-1 rounded-md bg-[#F0EBFF] text-[#7C5CFA] shrink-0">
            <ShieldCheck className="w-3.5 h-3.5" />
          </span>
          <p className="text-xs leading-normal truncate sm:whitespace-normal">
            <strong className="font-bold text-[#11182E]">Important Non-Diagnostic Notice:</strong>{' '}
            <span className="text-[#64718B]">
              CalmSense AI supports self-awareness and emotional wellness, but does not diagnose or treat medical conditions.
            </span>
          </p>
        </div>

        {dismissible && (
          <button
            onClick={() => setDismissed(true)}
            className="text-[#64718B] hover:text-[#11182E] p-1 rounded-md hover:bg-[#F0EBFF] transition-colors shrink-0 cursor-pointer"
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
