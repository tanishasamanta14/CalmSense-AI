import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import { useAuth } from '../hooks/useAuth';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isAuthenticated, isLoading } = useAuth();
  const location = useLocation();

  // 1. Session verification loading state (prevents premature redirects on refresh)
  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-[#FAF9FE] text-slate-600">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 border-3 border-[#7C5CFA] border-t-transparent rounded-full animate-spin" />
          <p className="text-xs font-semibold text-slate-600 tracking-wide">
            Verifying your secure session...
          </p>
        </div>
      </div>
    );
  }

  // 2. Strict route protection: unauthenticated users cannot enter the app/workspace
  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        state={{
          from: location,
          message: 'Please sign in to access your personal CalmSense AI workspace.'
        }}
        replace
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50/60 font-sans text-slate-800">
      {/* Top Disclaimer for safety and ethics */}
      <DisclaimerBanner dismissible={true} />

      <div className="flex-1 flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          <Header onMenuClick={() => setSidebarOpen(true)} />

          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            <Outlet />
          </main>
        </div>
      </div>
    </div>
  );
}
