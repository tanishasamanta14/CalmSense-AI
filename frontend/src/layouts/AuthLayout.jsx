import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { ArrowLeft, ShieldCheck } from 'lucide-react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import Logo from '../components/common/Logo';

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#FAF9FE]">
      <DisclaimerBanner compact={true} />

      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Back Link */}
        <div className="w-full max-w-md mb-5 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-indigo-600 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Home</span>
          </Link>

          <span className="text-[11px] font-semibold text-indigo-700 bg-indigo-50 px-2.5 py-1 rounded-full border border-indigo-200/70">
            Phase 1 Prototype
          </span>
        </div>

        {/* Center Card Container */}
        <div className="w-full max-w-md bg-white rounded-3xl border border-indigo-50 shadow-xl shadow-indigo-900/5 p-6 sm:p-8">
          {/* Logo Header */}
          <div className="text-center mb-6 flex flex-col items-center justify-center">
            <Logo size="lg" to="/" />
            <p className="text-xs text-slate-500 mt-2">
              Mindful Behavioral Signal Awareness
            </p>
          </div>

          <Outlet />
        </div>

        {/* Footer note */}
        <div className="w-full max-w-md mt-6 text-center text-[11px] text-slate-400">
          <p className="flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
            <span>Client-side UI Prototype • No passwords or credentials stored</span>
          </p>
        </div>
      </div>
    </div>
  );
}
