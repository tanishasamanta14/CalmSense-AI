import React, { useState } from 'react';
import { Menu, ShieldAlert, User, LogOut, ChevronDown } from 'lucide-react';
import { useAuthDemo } from '../../hooks/useAuthDemo';
import { Link, useNavigate } from 'react-router-dom';
import Badge from '../common/Badge';
import Modal from '../common/Modal';
import { MEDICAL_DISCLAIMER } from '../../utils/disclaimers';

export default function Header({ onMenuClick }) {
  const { currentUser, logoutDemo } = useAuthDemo();
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [crisisModalOpen, setCrisisModalOpen] = useState(false);
  const navigate = useNavigate();

  const handleDemoLogout = () => {
    logoutDemo();
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-30 bg-white/80 backdrop-blur-md border-b border-slate-100 h-16 flex items-center justify-between px-4 sm:px-6">
      {/* Left: Mobile Toggle & Demo Badge */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden p-2 text-slate-600 hover:text-slate-900 rounded-lg hover:bg-slate-100"
          aria-label="Open sidebar"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2">
          <Badge variant="sample" size="md" dot>
            Phase 1 UI Prototype
          </Badge>
          <span className="text-xs text-slate-400 hidden sm:inline">
            • Mock Data Only
          </span>
        </div>
      </div>

      {/* Right: Crisis Quick Access, Notifications & User Menu */}
      <div className="flex items-center gap-3">
        {/* Crisis Support Pill */}
        <button
          onClick={() => setCrisisModalOpen(true)}
          className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors"
        >
          <ShieldAlert className="w-3.5 h-3.5 text-rose-600" />
          <span>Crisis Resources</span>
        </button>

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setUserDropdownOpen(!userDropdownOpen)}
            className="flex items-center gap-2.5 p-1.5 rounded-xl hover:bg-slate-100 transition-colors"
          >
            <img
              src={currentUser.avatarUrl}
              alt={currentUser.name}
              className="w-8 h-8 rounded-full object-cover ring-2 ring-purple-100"
            />
            <div className="hidden md:block text-left text-xs">
              <span className="block font-semibold text-slate-800">{currentUser.name}</span>
              <span className="block text-[10px] text-slate-400">{currentUser.role}</span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden md:block" />
          </button>

          {userDropdownOpen && (
            <div className="absolute right-0 mt-2 w-52 bg-white rounded-2xl shadow-lg border border-slate-100 py-1.5 text-xs text-slate-700 z-50">
              <div className="px-4 py-2 border-b border-slate-100">
                <p className="font-semibold text-slate-900">{currentUser.name}</p>
                <p className="text-[11px] text-slate-500 truncate">{currentUser.email}</p>
              </div>

              <Link
                to="/profile"
                onClick={() => setUserDropdownOpen(false)}
                className="flex items-center gap-2 px-4 py-2 hover:bg-slate-50 text-slate-700"
              >
                <User className="w-3.5 h-3.5 text-slate-400" />
                <span>My Profile</span>
              </Link>

              <button
                onClick={() => {
                  setUserDropdownOpen(false);
                  handleDemoLogout();
                }}
                className="w-full flex items-center gap-2 px-4 py-2 text-rose-600 hover:bg-rose-50 text-left"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>Sign Out (Demo)</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Crisis Resources Modal */}
      <Modal
        isOpen={crisisModalOpen}
        onClose={() => setCrisisModalOpen(false)}
        title="Confidential Crisis Helplines"
        subtitle="Free, 24/7 compassionate support from certified counselors"
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-600 leading-relaxed">
            {MEDICAL_DISCLAIMER.full}
          </p>

          <div className="space-y-2 pt-2">
            {MEDICAL_DISCLAIMER.crisisHelplines.map((line, idx) => (
              <div key={idx} className="p-3 bg-purple-50/60 rounded-xl border border-purple-100 flex items-center justify-between">
                <div>
                  <h6 className="text-xs font-semibold text-purple-950">{line.name}</h6>
                  <p className="text-[11px] text-purple-700 font-medium">{line.contact}</p>
                </div>
                <span className="text-[10px] uppercase font-bold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full border border-teal-200">
                  Available Now
                </span>
              </div>
            ))}
          </div>
        </div>
      </Modal>
    </header>
  );
}
