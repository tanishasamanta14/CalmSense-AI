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
      {/* Botanical / Lotus Icon */}
      <svg
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0 drop-shadow-2xs`}
      >
        <defs>
          <linearGradient id="centerPetal" x1="24" y1="6" x2="24" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#7C5CFA" />
            <stop offset="1" stopColor="#5B50E8" />
          </linearGradient>
          <linearGradient id="leftPetal" x1="14" y1="14" x2="24" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#27B8B0" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id="rightPetal" x1="34" y1="14" x2="24" y2="40" gradientUnits="userSpaceOnUse">
            <stop stopColor="#27B8B0" />
            <stop offset="1" stopColor="#3B82F6" />
          </linearGradient>
          <linearGradient id="farLeftPetal" x1="6" y1="22" x2="20" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#0284C7" />
          </linearGradient>
          <linearGradient id="farRightPetal" x1="42" y1="22" x2="28" y2="38" gradientUnits="userSpaceOnUse">
            <stop stopColor="#38BDF8" />
            <stop offset="1" stopColor="#0284C7" />
          </linearGradient>
        </defs>

        {/* Center Main Petal */}
        <path
          d="M24 6C24 6 19 18 19 28C19 33.5 21.2 38 24 39C26.8 38 29 33.5 29 28C29 18 24 6 24 6Z"
          fill="url(#centerPetal)"
        />

        {/* Inner Left Petal */}
        <path
          d="M23 16C23 16 13 22 13 30C13 35 17 38.5 21 39C22.2 35 22.8 28 23 16Z"
          fill="url(#leftPetal)"
          fillOpacity="0.95"
        />

        {/* Inner Right Petal */}
        <path
          d="M25 16C25 16 35 22 35 30C35 35 31 38.5 27 39C25.8 35 25.2 28 25 16Z"
          fill="url(#rightPetal)"
          fillOpacity="0.95"
        />

        {/* Outer Left Petal */}
        <path
          d="M17 26C17 26 8 30 8 35C8 37.5 12 40 18 39.5C18.2 36 17.8 31 17 26Z"
          fill="url(#farLeftPetal)"
          fillOpacity="0.85"
        />

        {/* Outer Right Petal */}
        <path
          d="M31 26C31 26 40 30 40 35C40 37.5 36 40 30 39.5C29.8 36 30.2 31 31 26Z"
          fill="url(#farRightPetal)"
          fillOpacity="0.85"
        />

        {/* Base Lotus Water Drop */}
        <ellipse cx="24" cy="40" rx="6" ry="2" fill="#7C5CFA" fillOpacity="0.3" />
      </svg>

      {/* Brand Text */}
      {showText && (
        <span className={`font-extrabold tracking-tight text-[#11182E] ${textSizes[size]}`}>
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
