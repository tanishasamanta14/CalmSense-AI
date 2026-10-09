import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  LayoutDashboard,
  ClipboardCheck,
  FileText,
  MessageSquareHeart,
  Wind,
  History,
  TrendingUp,
  User,
  Settings,
  Activity,
  HeartHandshake
} from 'lucide-react';
import Badge from '../common/Badge';

export default function Sidebar({ isOpen, onClose }) {
  const mainNavItems = [
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Self-Reflection', path: '/assessment', icon: ClipboardCheck },
    { name: 'Latest Results', path: '/results/res-101', icon: FileText },
    { name: 'AI Companion', path: '/support', icon: MessageSquareHeart },
    { name: 'Wellness Exercises', path: '/exercises', icon: Wind },
    { name: 'Assessment History', path: '/history', icon: History },
    { name: 'Trends & Analytics', path: '/analytics', icon: TrendingUp },
  ];

  const userNavItems = [
    { name: 'Profile', path: '/profile', icon: User },
    { name: 'Settings', path: '/settings', icon: Settings },
  ];

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-slate-900/30 backdrop-blur-2xs z-40 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar container */}
      <aside
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-white border-r border-slate-100 flex flex-col transition-transform duration-300 ease-in-out
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Brand Header */}
        <div className="h-16 flex items-center justify-between px-6 border-b border-slate-100">
          <Link to="/dashboard" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-tr from-teal-600 to-purple-600 flex items-center justify-center text-white shadow-2xs">
              <Activity className="w-4 h-4" />
            </div>
            <div>
              <span className="text-sm font-bold tracking-tight text-slate-900">
                CalmSense <span className="text-teal-600">AI</span>
              </span>
              <span className="block text-[10px] text-purple-600 font-medium">
                Phase 1 Demo
              </span>
            </div>
          </Link>
        </div>

        {/* Navigation Sections */}
        <div className="flex-1 overflow-y-auto px-4 py-5 space-y-6">
          <div>
            <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Wellness Platform
            </div>
            <nav className="space-y-1">
              {mainNavItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose && onClose()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-teal-50 text-teal-800 font-semibold shadow-2xs'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4 shrink-0 text-current" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </nav>
          </div>

          <div>
            <div className="px-3 mb-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Account & System
            </div>
            <nav className="space-y-1">
              {userNavItems.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => onClose && onClose()}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3 py-2 rounded-xl text-xs font-medium transition-all duration-150 ${
                      isActive
                        ? 'bg-teal-50 text-teal-800 font-semibold'
                        : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4 shrink-0 text-current" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </div>

        {/* Support & Crisis Reassurance card */}
        <div className="p-4 border-t border-slate-100">
          <div className="bg-gradient-to-br from-purple-50 to-teal-50/50 rounded-xl p-3 border border-purple-100/60">
            <div className="flex items-center gap-2 mb-1.5">
              <HeartHandshake className="w-4 h-4 text-purple-700 shrink-0" />
              <span className="text-xs font-semibold text-purple-950">Immediate Support?</span>
            </div>
            <p className="text-[11px] text-slate-600 leading-relaxed mb-2">
              In deep distress? Free, confidential support is available 24/7.
            </p>
            <div className="flex items-center justify-between text-[11px] font-semibold text-purple-700">
              <span>988 Lifeline</span>
              <Badge variant="sample" size="sm">24/7 Free</Badge>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
