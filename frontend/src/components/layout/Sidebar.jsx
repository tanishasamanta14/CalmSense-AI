import { NavLink } from 'react-router-dom';
import Logo from '../common/Logo';
import {
  LayoutDashboard,
  NotebookPen,
  ChartNoAxesColumnIncreasing,
  BotMessageSquare,
  Flower2,
  History,
  ChartNoAxesCombined,
  UserRound,
  Settings,
  HeartHandshake,
} from 'lucide-react';
import Badge from '../common/Badge';

export default function Sidebar({ isOpen, onClose }) {
  const mainNavItems = [
    {
      name: 'Dashboard',
      path: '/dashboard',
      icon: LayoutDashboard,
      iconBg: 'from-[#EDE9FE] to-[#E0E7FF]',
      gradId: 'sidebar-grad-indigo',
    },
    {
      name: 'Self-Reflection',
      path: '/assessment',
      icon: NotebookPen,
      iconBg: 'from-[#F3EEFF] to-[#E9DFFF]',
      gradId: 'sidebar-grad-violet',
    },
    {
      name: 'Latest Results',
      path: '/results/res-101',
      icon: ChartNoAxesColumnIncreasing,
      iconBg: 'from-[#EFF6FF] to-[#E0F2FE]',
      gradId: 'sidebar-grad-blue',
    },
    {
      name: 'AI Companion',
      path: '/support',
      icon: BotMessageSquare,
      iconBg: 'from-[#F5EDFF] to-[#EAE2FF]',
      gradId: 'sidebar-grad-violet',
    },
    {
      name: 'Wellness Exercises',
      path: '/exercises',
      icon: Flower2,
      iconBg: 'from-[#ECFDF7] to-[#D9F7EE]',
      gradId: 'sidebar-grad-mint',
    },
    {
      name: 'Assessment History',
      path: '/history',
      icon: History,
      iconBg: 'from-[#F0F7FF] to-[#E5EDFF]',
      gradId: 'sidebar-grad-indigo',
    },
    {
      name: 'Trends & Analytics',
      path: '/analytics',
      icon: ChartNoAxesCombined,
      iconBg: 'from-[#E6FAF5] to-[#E0F2FE]',
      gradId: 'sidebar-grad-tealblue',
    },
  ];

  const userNavItems = [
    {
      name: 'Profile',
      path: '/profile',
      icon: UserRound,
      iconBg: 'from-[#F3EEFF] to-[#E9DFFF]',
      gradId: 'sidebar-grad-violet',
    },
    {
      name: 'Settings',
      path: '/settings',
      icon: Settings,
      iconBg: 'from-[#EDE9FE] to-[#E2E8FF]',
      gradId: 'sidebar-grad-indigo',
    },
  ];

  const renderNavItem = (item) => {
    const Icon = item.icon;
    return (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={() => onClose && onClose()}
        className={({ isActive }) =>
          `group relative flex items-center gap-3 px-2.5 py-1.5 rounded-2xl text-[12.5px] transition-all duration-200 ease-out motion-reduce:transition-none ${
            isActive
              ? 'bg-gradient-to-r from-[#E6FAF5] via-[#F2F1FF] to-[#EAE0FF] text-[#11182E] font-semibold border border-[#C4B5FD]/80 border-r-[3px] border-r-[#7C3AED] shadow-[0_4px_14px_rgba(124,58,237,0.11)]'
              : 'text-[#334155] font-medium border border-transparent hover:bg-white/75 hover:text-[#11182E] hover:-translate-y-0.5 hover:shadow-[0_2px_10px_rgba(124,58,237,0.06)]'
          }`
        }
      >
        {({ isActive }) => (
          <>
            {/* Rounded Square Pastel Icon Container */}
            <span
              className={`w-8 h-8 rounded-[10px] flex items-center justify-center shrink-0 transition-all duration-200 ${
                isActive
                  ? 'bg-white shadow-[0_2px_8px_rgba(124,58,237,0.16)] ring-1 ring-[#C4B5FD]/60 scale-105'
                  : `bg-gradient-to-br ${item.iconBg} border border-white/80 shadow-[0_2px_6px_rgba(124,58,237,0.06)] group-hover:scale-105 group-hover:shadow-[0_3px_8px_rgba(124,58,237,0.12)]`
              }`}
            >
              <Icon
                className="w-[17px] h-[17px] shrink-0 transition-transform duration-200"
                stroke={`url(#${item.gradId})`}
                strokeWidth={isActive ? 2.25 : 2}
              />
            </span>

            <span className="truncate tracking-tight">{item.name}</span>
          </>
        )}
      </NavLink>
    );
  };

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
        className={`fixed lg:sticky top-0 left-0 z-40 h-screen w-64 bg-gradient-to-b from-[#FAF7FF] via-[#FCF9FF] to-[#F3ECFF] border-r border-[#EAE1FA] shadow-[4px_0_24px_rgba(124,58,237,0.04)] flex flex-col overflow-hidden transition-transform duration-300 ease-in-out motion-reduce:transition-none
          ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
        `}
      >
        {/* Shared SVG Linear Gradients for Sidebar Icons (userSpaceOnUse avoids zero-width bbox bug on vertical paths) */}
        <svg width="0" height="0" className="absolute pointer-events-none" aria-hidden="true">
          <defs>
            <linearGradient id="sidebar-grad-indigo" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#6D28D9" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
            <linearGradient id="sidebar-grad-violet" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#A855F7" />
            </linearGradient>
            <linearGradient id="sidebar-grad-blue" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#4F46E5" />
              <stop offset="100%" stopColor="#0EA5E9" />
            </linearGradient>
            <linearGradient id="sidebar-grad-mint" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#7C3AED" />
              <stop offset="100%" stopColor="#14B8A6" />
            </linearGradient>
            <linearGradient id="sidebar-grad-tealblue" gradientUnits="userSpaceOnUse" x1="2" y1="2" x2="22" y2="22">
              <stop offset="0%" stopColor="#0D9488" />
              <stop offset="100%" stopColor="#3B82F6" />
            </linearGradient>
          </defs>
        </svg>

        {/* Subtle Bottom Decorative Lavender Waves & Lotus Silhouette */}
        <div className="absolute inset-x-0 bottom-0 h-40 pointer-events-none select-none overflow-hidden z-0" aria-hidden="true">
          <svg
            viewBox="0 0 260 140"
            preserveAspectRatio="none"
            className="w-full h-full opacity-80"
            fill="none"
          >
            <defs>
              <linearGradient id="sidebarBottomWave1" x1="0" y1="0" x2="260" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#EAE0FE" stopOpacity="0.45" />
                <stop offset="100%" stopColor="#DDD0FA" stopOpacity="0.7" />
              </linearGradient>
              <linearGradient id="sidebarBottomWave2" x1="0" y1="40" x2="260" y2="140" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#E6F7F4" stopOpacity="0.4" />
                <stop offset="100%" stopColor="#DFD0FC" stopOpacity="0.8" />
              </linearGradient>
            </defs>
            {/* Subtle Lotus Leaf Accent in Bottom-Right */}
            <g opacity="0.28" transform="translate(184, 34)">
              <path d="M24 52 C14 34 16 14 24 4 C32 14 34 34 24 52 Z" fill="#C4B5FD" />
              <path d="M24 52 C10 42 4 28 6 16 C14 22 20 36 24 52 Z" fill="#DDD6FE" />
              <path d="M24 52 C38 42 44 28 42 16 C34 22 28 36 24 52 Z" fill="#DDD6FE" />
            </g>
            <path
              d="M0,92 C55,70 115,108 175,86 C215,72 240,76 260,84 L260,140 L0,140 Z"
              fill="url(#sidebarBottomWave1)"
            />
            <path
              d="M0,110 C75,92 140,126 260,96 L260,140 L0,140 Z"
              fill="url(#sidebarBottomWave2)"
            />
          </svg>
        </div>

        {/* Brand Header with Subtle Lavender Gradient & Wave */}
        <div className="relative h-17 flex items-center justify-between px-5 bg-gradient-to-br from-[#F4EEFF] via-[#FAF7FF] to-[#F0EBFF]/70 border-b border-[#EAE2FA]/80 shrink-0 overflow-hidden z-10">
          <svg
            viewBox="0 0 260 40"
            preserveAspectRatio="none"
            className="absolute bottom-0 inset-x-0 w-full h-5 pointer-events-none opacity-60"
            aria-hidden="true"
          >
            <path
              d="M0,26 C70,6 140,36 260,10 L260,40 L0,40 Z"
              fill="#FFFFFF"
              fillOpacity="0.65"
            />
          </svg>
          <div className="relative z-10 flex items-center">
            <Logo size="sm" to="/dashboard" />
          </div>
        </div>

        {/* Navigation Sections */}
        <div className="relative z-10 flex-1 overflow-y-auto px-3.5 py-4 space-y-5">
          <div>
            <div className="px-2.5 mb-2.5">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#5B5675]">
                Wellness Platform
              </span>
              <div className="mt-1.5 h-[2px] w-7 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#C4B5FD]" />
            </div>
            <nav className="space-y-1">
              {mainNavItems.map(renderNavItem)}
            </nav>
          </div>

          <div>
            <div className="px-2.5 mb-2.5">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.09em] text-[#5B5675]">
                Account &amp; System
              </span>
              <div className="mt-1.5 h-[2px] w-7 rounded-full bg-gradient-to-r from-[#7C3AED] via-[#8B5CF6] to-[#C4B5FD]" />
            </div>
            <nav className="space-y-1">
              {userNavItems.map(renderNavItem)}
            </nav>
          </div>
        </div>

        {/* Support & Crisis Reassurance card */}
        <div className="relative z-10 p-3.5 border-t border-[#EAE2FA]/70 bg-white/40 backdrop-blur-2xs shrink-0">
          <div className="bg-gradient-to-br from-white/90 via-[#F8F4FF]/90 to-[#ECFDF9]/85 rounded-2xl p-3 border border-[#E6DCFB] shadow-[0_2px_12px_rgba(124,58,237,0.06)]">
            <div className="flex items-center gap-2 mb-1">
              <HeartHandshake className="w-4 h-4 text-[#7C3AED] shrink-0" />
              <span className="text-xs font-semibold text-[#1E1B4B]">Immediate Support?</span>
            </div>
            <p className="text-[11px] text-[#475569] leading-relaxed mb-2">
              In deep distress? Free, confidential support is available 24/7.
            </p>
            <div className="flex items-center justify-between text-[11px] font-semibold text-[#7C3AED]">
              <span>988 Lifeline</span>
              <Badge variant="sample" size="sm">24/7 Free</Badge>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}
