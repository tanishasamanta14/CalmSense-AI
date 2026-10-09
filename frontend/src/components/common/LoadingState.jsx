import React from 'react';
import { Loader2 } from 'lucide-react';

export default function LoadingState({
  message = 'Reflecting and centering...',
  description = 'Please take a gentle breath while CalmSense AI prepares your view.',
  className = '',
}) {
  return (
    <div className={`flex flex-col items-center justify-center p-12 text-center ${className}`}>
      <div className="relative mb-4">
        <div className="w-12 h-12 rounded-full border-2 border-purple-200 border-t-teal-600 animate-spin" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-2 h-2 rounded-full bg-teal-600" />
        </div>
      </div>
      <h4 className="text-sm font-semibold text-slate-800">{message}</h4>
      {description && <p className="text-xs text-slate-500 mt-1 max-w-sm">{description}</p>}
    </div>
  );
}
