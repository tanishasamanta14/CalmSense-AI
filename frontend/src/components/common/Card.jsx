import React from 'react';

export default function Card({
  children,
  className = '',
  hoverEffect = false,
  glass = false,
  padding = 'p-6',
  onClick,
  ...props
}) {
  const baseStyles = 'rounded-2xl border transition-all duration-200';
  const glassStyles = glass 
    ? 'bg-white/80 backdrop-blur-md border-slate-100 shadow-sm' 
    : 'bg-white border-slate-100 shadow-sm';
  const hoverStyles = hoverEffect 
    ? 'hover:shadow-md hover:border-slate-200 hover:-translate-y-0.5 cursor-pointer' 
    : '';

  return (
    <div
      onClick={onClick}
      className={`${baseStyles} ${glassStyles} ${hoverStyles} ${padding} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
