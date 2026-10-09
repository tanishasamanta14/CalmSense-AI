import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import DisclaimerBanner from '../components/common/DisclaimerBanner';

export default function PublicLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-slate-800">
      <DisclaimerBanner dismissible={false} />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
