import React from 'react';
import { Loader2 } from 'lucide-react';

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  pill = true,
  isLoading = false,
  disabled = false,
  icon: Icon,
  className = '',
  type = 'button',
  onClick,
  ...props
}) {
  const baseStyles = `inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer active:scale-[0.98] ${
    pill ? 'rounded-full' : 'rounded-xl'
  }`;

  const sizeStyles = {
    sm: 'px-4 py-1.5 text-xs gap-1.5',
    md: 'px-5 py-2 text-sm gap-2',
    lg: 'px-7 py-3 text-base gap-2.5 font-semibold',
  };

  const variantStyles = {
    primary: 'bg-gradient-to-r from-[#7C5CFA] to-[#6842ED] text-white hover:opacity-95 shadow-sm shadow-[#7C5CFA]/25 focus:ring-[#7C5CFA]',
    lavender: 'bg-[#7C5CFA] text-white hover:bg-[#6842ED] shadow-sm shadow-[#7C5CFA]/25 focus:ring-[#7C5CFA]',
    teal: 'bg-[#27B8B0] text-white hover:bg-[#209F98] shadow-sm shadow-[#27B8B0]/20 focus:ring-[#27B8B0]',
    secondary: 'bg-[#FAF9FF] text-[#11182E] hover:bg-[#F0EBFF] border border-[#ECECF5] focus:ring-[#7C5CFA]',
    outline: 'border border-[#ECECF5] bg-white text-[#11182E] hover:border-[#7C5CFA] hover:text-[#7C5CFA] hover:bg-[#F0EBFF]/30 shadow-2xs focus:ring-[#7C5CFA]',
    ghost: 'text-[#64718B] hover:text-[#7C5CFA] hover:bg-[#F0EBFF]/50 focus:ring-[#7C5CFA]',
    danger: 'bg-rose-600 text-white hover:bg-rose-700 focus:ring-rose-400',
    mint: 'bg-[#E1F8F2] text-[#27B8B0] hover:bg-[#D0F2E9] border border-[#27B8B0]/20'
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin text-current" />
      ) : Icon ? (
        <Icon className="w-4 h-4 shrink-0" />
      ) : null}
      {children}
    </button>
  );
}
