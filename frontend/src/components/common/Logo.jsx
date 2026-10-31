import React from 'react';
import { Link } from 'react-router-dom';

export default function Logo({ size = 'md', showText = true, className = '', to = '/' }) {
  const iconSizes = {
    sm: 'w-6 h-6',
    md: 'w-7 h-7 sm:w-8 sm:h-8',
    lg: 'w-9 h-9 sm:w-10 sm:h-10',
    xl: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-sm',
    md: 'text-base sm:text-lg',
    lg: 'text-lg sm:text-xl',
    xl: 'text-2xl',
  };

  const content = (
    <div className={`inline-flex items-center gap-2.5 ${className}`}>
      {/* Botanical Lotus Emblem matching design reference */}
      <svg
        viewBox="0 0 36 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0 drop-shadow-xs`}
        aria-hidden="true"
      >
        {/* Center Petal */}
        <path
          d="M18 3 C15 9 15 18 18 24 C21 18 21 9 18 3 Z"
          fill="#5EEAD4"
          fillOpacity="0.35"
          stroke="#0D9488"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Inner Left Petal */}
        <path
          d="M16 10 C10.5 14 9.5 20 14 25 C15.5 21 16 16 16 10 Z"
          fill="#5EEAD4"
          fillOpacity="0.3"
          stroke="#0D9488"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Inner Right Petal */}
        <path
          d="M20 10 C25.5 14 26.5 20 22 25 C20.5 21 20 16 20 10 Z"
          fill="#5EEAD4"
          fillOpacity="0.3"
          stroke="#0D9488"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Outer Left Petal */}
        <path
          d="M13 17 C6.5 19 4.5 24 10 27 C12 24 12.5 21 13 17 Z"
          fill="#5EEAD4"
          fillOpacity="0.25"
          stroke="#0D9488"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Outer Right Petal */}
        <path
          d="M23 17 C29.5 19 31.5 24 26 27 C24 24 23.5 21 23 17 Z"
          fill="#5EEAD4"
          fillOpacity="0.25"
          stroke="#0D9488"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        {/* Base Cradle Petal */}
        <path
          d="M7 24.5 C13 29.5 23 29.5 29 24.5 C24 28.5 12 28.5 7 24.5 Z"
          fill="#0D9488"
          fillOpacity="0.8"
          stroke="#0D9488"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Brand Text */}
      {showText && (
        <span className={`font-extrabold tracking-tight text-[#0F172A] ${textSizes[size]}`}>
          CalmSense <span className="text-[#7C5CFA] font-bold">AI</span>
        </span>
      )}
    </div>
  );

  if (to) {
    return <Link to={to} className="hover:opacity-90 transition-opacity inline-flex items-center">{content}</Link>;
  }

  return content;
}
