import React from 'react';
import { Outlet, Link } from 'react-router-dom';
import { Activity, ArrowLeft, Sparkles, ShieldCheck } from 'lucide-react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';

export default function AuthLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <DisclaimerBanner compact={true} />

      <div className="flex-1 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
        {/* Back Link */}
        <div className="w-full max-w-md mb-6 flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-500 hover:text-slate-800 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to Landing</span>
          </Link>

          <span className="text-[11px] font-semibold text-purple-700 bg-purple-50 px-2.5 py-1 rounded-full border border-purple-200">
            Phase 1 Demo Access
          </span>
        </div>

        {/* Center Card Container */}
        <div className="w-full max-w-md bg-white rounded-3xl border border-slate-100 shadow-xl shadow-slate-200/50 p-6 sm:p-8">
          {/* Logo Header */}
          <div className="text-center mb-6">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-tr from-teal-600 via-teal-500 to-purple-600 text-white shadow-sm mb-3">
              <Activity className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold text-slate-900 tracking-tight">CalmSense AI</h1>
            <p className="text-xs text-slate-500 mt-1">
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
