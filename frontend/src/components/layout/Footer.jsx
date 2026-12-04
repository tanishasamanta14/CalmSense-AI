import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="relative bg-[#FAF8FE] text-[#475569] text-xs overflow-hidden">
      {/* Soft Lavender Wave Background System */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden" aria-hidden="true">
        {/* Top Multi-Layer Organic Lavender Waves */}
        <svg
          viewBox="0 0 1440 420"
          preserveAspectRatio="none"
          className="absolute inset-0 w-full h-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="footerWaveOuter" x1="0" y1="0" x2="1440" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E6D6FE" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#F2EBFF" stopOpacity="0.65" />
              <stop offset="100%" stopColor="#E4D3FD" stopOpacity="0.55" />
            </linearGradient>
            <linearGradient id="footerWaveMain" x1="0" y1="20" x2="0" y2="420" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E7D8FE" stopOpacity="0.95" />
              <stop offset="45%" stopColor="#F4EEFF" stopOpacity="0.98" />
              <stop offset="100%" stopColor="#FAF7FF" stopOpacity="1" />
            </linearGradient>
            <linearGradient id="footerBottomWave" x1="0" y1="0" x2="1440" y2="0" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#E0CCFE" stopOpacity="0.55" />
              <stop offset="50%" stopColor="#EFE6FF" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#DEC8FE" stopOpacity="0.6" />
            </linearGradient>
          </defs>

          {/* Back Translucent Lavender Crest */}
          <path
            d="M0,48 C140,8 290,14 430,44 C590,78 760,12 950,36 C1130,58 1290,14 1440,34 L1440,420 L0,420 Z"
            fill="url(#footerWaveOuter)"
          />

          {/* Primary Smooth Lavender Wave Surface */}
          <path
            d="M0,72 C170,18 320,34 480,68 C650,104 820,24 1010,50 C1180,74 1320,28 1440,52 L1440,420 L0,420 Z"
            fill="url(#footerWaveMain)"
          />

          {/* Delicate Bottom Corner Lavender Swirls */}
          <path
            d="M0,360 C190,320 340,400 560,395 C780,390 1040,415 1230,365 C1330,338 1395,310 1440,295 L1440,420 L0,420 Z"
            fill="url(#footerBottomWave)"
          />
          <path
            d="M0,385 C220,355 390,415 620,408 C880,400 1180,395 1440,335 L1440,420 L0,420 Z"
            fill="#E5D4FE"
            opacity="0.35"
          />
        </svg>

        {/* Soft Ambient Corner Glows matching lavender palette */}
        <div className="hidden sm:block absolute top-14 -left-16 w-72 h-72 rounded-full bg-[#DEC9FE]/30 blur-3xl" />
        <div className="hidden sm:block absolute top-16 -right-16 w-80 h-72 rounded-full bg-[#DFCBFE]/30 blur-3xl" />
      </div>

      {/* Footer Content Container */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 sm:pt-20 pb-8 sm:pb-10">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 lg:gap-8 items-start">
          {/* Brand Column with Subtle Vertical Divider on Desktop */}
          <div className="sm:col-span-2 lg:col-span-4 lg:pr-8 lg:border-r lg:border-[#DFD1F6]/80 space-y-3.5">
            <Logo size="md" variant="full" to="/" />
            <p className="text-[12.5px] sm:text-[13px] text-[#475569] max-w-xs leading-relaxed">
              Empowering self-awareness and emotional equilibrium through non-invasive behavioral signal reflection, gentle grounding protocols, and private, client-side exploration.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="lg:col-span-2 lg:pl-4">
            <h4 className="font-bold text-[#16133E] mb-3.5 text-xs sm:text-[13px] uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-[13px] text-[#475569]">
              <li>
                <Link to="/" className="hover:text-[#7C3AED] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#7C3AED] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#7C3AED] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-[#7C3AED] transition-colors">
                  Resources
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#7C3AED] transition-colors">
                  About &amp; Ethics
                </a>
              </li>
            </ul>
          </div>

          {/* Wellness Tools */}
          <div className="lg:col-span-3 lg:pl-8">
            <h4 className="font-bold text-[#16133E] mb-3.5 text-xs sm:text-[13px] uppercase tracking-wider">
              Wellness Tools
            </h4>
            <ul className="space-y-2.5 text-[13px] text-[#475569]">
              <li>
                <Link to="/exercises" className="hover:text-[#7C3AED] transition-colors">
                  Box Breathing
                </Link>
              </li>
              <li>
                <Link to="/exercises" className="hover:text-[#7C3AED] transition-colors">
                  4-7-8 Relaxation
                </Link>
              </li>
              <li>
                <Link to="/chat" className="hover:text-[#7C3AED] transition-colors">
                  AI Support Companion
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#7C3AED] transition-colors">
                  Live Dashboard Demo
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Ethics */}
          <div className="lg:col-span-3 lg:pl-4">
            <h4 className="font-bold text-[#16133E] mb-3.5 text-xs sm:text-[13px] uppercase tracking-wider">
              Safety &amp; Ethics
            </h4>
            <ul className="space-y-2.5 text-[13px] text-[#475569]">
              <li>Non-Diagnostic Standard</li>
              <li>Local-First Sensor Policy</li>
              <li>Zero Audio/Video Recorded</li>
              <li>Voluntary &amp; Mindful Use</li>
            </ul>
          </div>
        </div>

        {/* Bottom Horizontal Divider & Copyright Bar */}
        <div className="mt-10 sm:mt-12 pt-6 border-t border-[#D8C8F6]/75 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11.5px] sm:text-xs text-[#475569]">
          <p>&copy; 2026 CalmSense AI. Phase 1 Frontend UI/UX Foundation.</p>
          <p className="flex items-center gap-1.5 text-[#475569]">
            <span>Designed with care for peaceful digital spaces</span>
            <Heart className="w-3.5 h-3.5 text-[#8B5CF6] fill-[#8B5CF6] shrink-0" />
          </p>
        </div>
      </div>
    </footer>
  );
}
