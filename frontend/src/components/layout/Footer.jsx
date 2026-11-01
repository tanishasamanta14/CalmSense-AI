import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart, ArrowUpRight } from 'lucide-react';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#ECECF5] text-[#64718B] text-xs">
      {/* Top Banner Notice: Ethical and Crisis Notice */}
      <div className="bg-[#FAF9FF] border-b border-[#ECECF5] py-3.5 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left text-[11px] text-[#64718B]">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#7C5CFA] shrink-0" />
            <span>
              <strong className="text-[#11182E] font-semibold">Important Notice:</strong>{' '}CalmSense AI is an exploratory behavioral reflection platform. It does not provide medical diagnoses or replace clinical therapy.
            </span>
          </div>
          <div className="flex items-center gap-1.5 font-medium text-[#11182E]">
            <span>Immediate crisis support:</span>
            <span className="inline-flex items-center font-bold text-[#7C5CFA] bg-[#F0EBFF] px-2 py-0.5 rounded-full">
              Call or text 988 (USA)
            </span>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <Logo size="md" variant="full" to="/" />
            <p className="text-xs text-[#64718B] max-w-sm leading-relaxed">
              Empowering self-awareness and emotional equilibrium through non-invasive behavioral signal reflection, gentle grounding protocols, and private, client-side exploration.
            </p>
            <div className="flex items-center gap-2 text-[11px] text-[#7C5CFA] font-medium pt-1">
              <span className="w-2 h-2 rounded-full bg-[#27B8B0] animate-pulse" />
              <span>Phase 1 Frontend UI/UX Preview</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="font-bold text-[#11182E] mb-3 text-xs uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/" className="hover:text-[#7C5CFA] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-[#7C5CFA] transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-[#7C5CFA] transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#resources" className="hover:text-[#7C5CFA] transition-colors">
                  Resources
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#7C5CFA] transition-colors">
                  About & Ethics
                </a>
              </li>
            </ul>
          </div>

          {/* Wellness Tools */}
          <div>
            <h4 className="font-bold text-[#11182E] mb-3 text-xs uppercase tracking-wider">
              Wellness Tools
            </h4>
            <ul className="space-y-2.5">
              <li>
                <Link to="/exercises" className="hover:text-[#7C5CFA] transition-colors flex items-center gap-1">
                  Box Breathing
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </Link>
              </li>
              <li>
                <Link to="/exercises" className="hover:text-[#7C5CFA] transition-colors flex items-center gap-1">
                  4-7-8 Relaxation
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </Link>
              </li>
              <li>
                <Link to="/chat" className="hover:text-[#7C5CFA] transition-colors flex items-center gap-1">
                  AI Support Companion
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-[#7C5CFA] transition-colors flex items-center gap-1">
                  Live Dashboard Demo
                  <ArrowUpRight className="w-3 h-3 text-slate-400" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Legal */}
          <div>
            <h4 className="font-bold text-[#11182E] mb-3 text-xs uppercase tracking-wider">
              Safety & Ethics
            </h4>
            <ul className="space-y-2.5 text-[#64718B]">
              <li>Non-Diagnostic Standard</li>
              <li>Local-First Sensor Policy</li>
              <li>Zero Audio/Video Recorded</li>
              <li>Voluntary & Mindful Use</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-[#ECECF5] flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#64718B]">
          <p>&copy; 2026 CalmSense AI. Phase 1 Frontend UI/UX Foundation.</p>
          <p className="flex items-center gap-1 text-[#64718B]">
            Designed with care for peaceful digital spaces{' '}
            <Heart className="w-3.5 h-3.5 text-[#7C5CFA] fill-[#7C5CFA]" />
          </p>
        </div>
      </div>
    </footer>
  );
}
