import React from 'react';
import { AlertCircle, CheckCircle2, Info, AlertTriangle, X } from 'lucide-react';

export default function Notification({
  type = 'info',
  title,
  message,
  onClose,
  className = '',
}) {
  const icons = {
    info: Info,
    success: CheckCircle2,
    warning: AlertTriangle,
    error: AlertCircle,
    demo: Info,
  };

  const Icon = icons[type] || Info;

  const styles = {
    info: 'bg-teal-50 border-teal-200 text-teal-900',
    success: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    warning: 'bg-amber-50 border-amber-200 text-amber-900',
    error: 'bg-rose-50 border-rose-200 text-rose-900',
    demo: 'bg-purple-50 border-purple-200 text-purple-900',
  };

  const iconColors = {
    info: 'text-teal-600',
    success: 'text-emerald-600',
    warning: 'text-amber-600',
    error: 'text-rose-600',
    demo: 'text-purple-600',
  };

  return (
    <div className={`flex items-start gap-3 p-4 rounded-xl border text-sm ${styles[type]} ${className}`}>
      <Icon className={`w-5 h-5 shrink-0 mt-0.5 ${iconColors[type]}`} />
      <div className="flex-1 min-w-0">
        {title && <h5 className="font-semibold text-xs uppercase tracking-wider mb-0.5">{title}</h5>}
        {message && <div className="text-xs leading-relaxed opacity-90">{message}</div>}
      </div>
      {onClose && (
        <button
          onClick={onClose}
          className="p-1 rounded-md hover:bg-black/5 text-current transition-colors shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
