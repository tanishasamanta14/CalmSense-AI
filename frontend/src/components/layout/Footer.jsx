import React from 'react';
import { Link } from 'react-router-dom';
import { ShieldCheck, Heart } from 'lucide-react';
import Logo from '../common/Logo';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-indigo-50 text-slate-600 text-xs">
      {/* Top Banner Notice */}
      <div className="bg-indigo-50/40 border-b border-indigo-50 py-3 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left text-[11px] text-slate-500">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-indigo-600 shrink-0" />
            <span>
              <strong>Ethical Notice:</strong> CalmSense AI is an exploratory behavioral reflection prototype. Not a diagnostic tool or substitute for medical care.
            </span>
          </div>
          <div>
            Need urgent help? Call or text <strong>988</strong> (USA) or your local emergency number.
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-3">
            <Logo size="md" to="/" />
            <p className="text-xs text-slate-500 max-w-sm leading-relaxed mt-2">
              Empowering self-awareness and emotional equilibrium through non-invasive behavioral signal reflection, gentle grounding protocols, and private, client-side exploration.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-3 text-xs uppercase tracking-wider">
              Navigation
            </h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-indigo-600 transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <a href="#features" className="hover:text-indigo-600 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="#how-it-works" className="hover:text-indigo-600 transition-colors">
                  How It Works
                </a>
              </li>
              <li>
                <Link to="/dashboard" className="hover:text-indigo-600 transition-colors">
                  Demo Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Safety & Legal */}
          <div>
            <h4 className="font-semibold text-slate-900 mb-3 text-xs uppercase tracking-wider">
              Safety & Ethics
            </h4>
            <ul className="space-y-2 text-slate-500">
              <li>Non-Diagnostic Standard</li>
              <li>Local-First Sensor Policy</li>
              <li>Zero Audio/Video Recorded</li>
              <li>Phase 1 Mock Implementation</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-slate-400">
          <p>© 2026 CalmSense AI. Phase 1 Frontend UI/UX Foundation.</p>
          <p className="flex items-center gap-1">
            Designed with care for peaceful digital spaces <Heart className="w-3 h-3 text-indigo-400 fill-indigo-400" />
          </p>
        </div>
      </div>
    </footer>
  );
}
