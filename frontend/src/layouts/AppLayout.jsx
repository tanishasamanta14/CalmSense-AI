import React, { useState } from 'react';
import { Outlet, Navigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/layout/Sidebar';
import Header from '../components/layout/Header';
import DisclaimerBanner from '../components/common/DisclaimerBanner';
import { useAuthDemo } from '../hooks/useAuthDemo';

export default function AppLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { isDemoAuthenticated } = useAuthDemo();
  const location = useLocation();

  // Strict route protection: unauthenticated users cannot enter the app/workspace
  if (!isDemoAuthenticated) {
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
