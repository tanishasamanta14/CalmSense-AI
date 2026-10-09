import React from 'react';

export default function Badge({
  children,
  variant = 'default',
  size = 'md',
  className = '',
  dot = false,
}) {
  const sizeStyles = {
    sm: 'text-[11px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-medium',
    lg: 'text-sm px-3 py-1.5 font-medium'
  };

  const variantStyles = {
    default: 'bg-slate-100 text-slate-700 border-slate-200',
    sample: 'bg-purple-50 text-purple-700 border-purple-200',
    healthy: 'bg-teal-50 text-teal-800 border-teal-200',
    mint: 'bg-emerald-50 text-emerald-800 border-emerald-200',
    warning: 'bg-amber-50 text-amber-800 border-amber-200',
    alert: 'bg-rose-50 text-rose-800 border-rose-200',
    outline: 'bg-transparent text-slate-600 border-slate-200'
  };

  const dotColors = {
    default: 'bg-slate-400',
    sample: 'bg-purple-500',
    healthy: 'bg-teal-500',
    mint: 'bg-emerald-500',
    warning: 'bg-amber-500',
    alert: 'bg-rose-500',
    outline: 'bg-slate-400'
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
}
