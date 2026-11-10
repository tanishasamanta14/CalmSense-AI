import React from 'react';
import { Outlet, Link, Navigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, Lock } from 'lucide-react';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import Logo from '../components/common/Logo';
import { useAuth } from '../hooks/useAuth';

export default function AuthLayout() {
  const { isAuthenticated, isLoading } = useAuth();

  // If already authenticated and not loading, redirect to dashboard
  if (!isLoading && isAuthenticated) {
    return <Navigate to="/dashboard" replace />;
  }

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

          <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2.5 py-1 rounded-full border border-teal-200/70 flex items-center gap-1">
            <Lock className="w-3 h-3 text-teal-600" />
            <span>Supabase Cloud Auth</span>
          </span>
        </div>

        {/* Center Card Container */}
        <div className="w-full max-w-md bg-white rounded-3xl border border-indigo-50 shadow-xl shadow-indigo-900/5 p-6 sm:p-8">
          {/* Logo Header */}
          <div className="text-center mb-6 flex flex-col items-center justify-center">
            <Logo size="md" variant="full" to="/" />
          </div>

          <Outlet />
        </div>

        {/* Footer note */}
        <div className="w-full max-w-md mt-6 text-center text-[11px] text-slate-400">
          <p className="flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-teal-600" />
            <span>End-to-End Secure • Row-Level Data Isolation (RLS)</span>
          </p>
        </div>
      </div>
    </div>
  );
}
