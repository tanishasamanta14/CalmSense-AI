import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Search, LayoutDashboard, LogOut, ArrowRight, Activity, Wind, MessageSquareHeart, BarChart3, ShieldCheck } from 'lucide-react';
import Logo from '../common/Logo';
import Button from '../common/Button';
import { useAuth } from '../../hooks/useAuth';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchModalOpen, setSearchModalOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();
  const { isAuthenticated, logout } = useAuth();

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Resources', href: '#resources' },
    { name: 'About', href: '#about' },
  ];

  const searchableItems = [
    { name: 'Self-Reflection Assessment', category: 'Check-In', path: '/assessment', icon: Activity },
    { name: 'Box Breathing (4-4-4-4)', category: 'Grounding Exercise', path: '/exercises/breathing', icon: Wind },
    { name: 'AI Companion Chat', category: 'Support', path: '/support', icon: MessageSquareHeart },
    { name: 'Emotional Trends & Calm Index', category: 'Analytics', path: '/analytics', icon: BarChart3 },
    { name: 'Wellness Exercises Library', category: 'Resources', path: '/exercises', icon: Wind },
    { name: 'Personalized Dashboard', category: 'Workspace', path: '/dashboard', icon: LayoutDashboard },
  ];

  const filteredSearchItems = searchQuery.trim() === ''
    ? searchableItems
    : searchableItems.filter((item) =>
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.category.toLowerCase().includes(searchQuery.toLowerCase())
      );

  // Observe active section on scroll
  useEffect(() => {
    if (location.pathname !== '/') return;

    const handleScroll = () => {
      const scrollPos = window.scrollY + 120;
      const sections = ['about', 'resources', 'how-it-works', 'features'];
      let current = 'home';

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId);
        if (el && el.offsetTop <= scrollPos) {
          current = sectionId;
          break;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const handleNavClick = (href) => {
    setMobileMenuOpen(false);
    if (href === '#') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      setActiveSection('home');
      return;
    }
    const targetId = href.replace('#', '');
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      const navOffset = 84;
      const elementTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementTop - navOffset),
        behavior: 'smooth',
      });
      setActiveSection(targetId);
    }
  };

  const handleSearchSelect = (path) => {
    setSearchModalOpen(false);
    setSearchQuery('');
    navigate(path);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav id="main-navbar" data-calmsense-navbar="true" className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#ECEBF5] shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[68px] flex items-center justify-between">
          {/* Brand Logo with Botanical / Lotus Emblem */}
          <Logo size="md" to="/" />

          {/* Center Desktop Links */}
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {navLinks.map((link) => {
              const isHome = link.href === '#';
              const isActive = isHome ? activeSection === 'home' : activeSection === link.href.replace('#', '');

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className={`transition-colors py-1 relative ${
                    isActive
                      ? 'text-[#7C5CFA] font-semibold'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <span className="absolute -bottom-2 left-0 right-0 h-0.5 bg-[#7C5CFA] rounded-full" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action Buttons: Search Icon & Auth Controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Functional Search Icon Button */}
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="p-2 text-[#475569] hover:text-[#7C5CFA] rounded-full hover:bg-white/80 border border-transparent hover:border-[#E0D5F7] transition-all cursor-pointer"
              title="Quick Search Tools & Exercises"
              aria-label="Search tools"
            >
              <Search className="w-4 h-4" />
            </button>

            {isAuthenticated ? (
              // Authenticated User Controls
              <div className="flex items-center gap-2.5">
                <Link to="/dashboard">
                  <Button
                    variant="primary"
                    size="sm"
                    pill
                    className="font-semibold text-white px-5 py-2 text-xs sm:text-sm bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5558EE] hover:to-[#7C4EF4] shadow-sm shadow-[#7C5CFA]/20 flex items-center gap-1.5"
                  >
                    <LayoutDashboard className="w-3.5 h-3.5" />
                    <span>Dashboard</span>
                  </Button>
                </Link>
                <button
                  onClick={handleLogout}
                  className="p-2 text-[#64748B] hover:text-rose-600 rounded-full hover:bg-white/80 transition-colors cursor-pointer"
                  title="Sign Out"
                  aria-label="Sign Out"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              // Unauthenticated Visitor Controls
              <div className="flex items-center gap-3">
                <Link to="/login">
                  <Button
                    variant="outline"
                    size="sm"
                    pill
                    className="font-medium text-[#0F172A] border-[#E0D5F7] hover:border-[#7C5CFA] hover:text-[#7C5CFA] px-5 py-1.5 text-xs sm:text-sm bg-white shadow-xs"
                  >
                    Login
                  </Button>
                </Link>

                <Link to="/signup">
                  <Button
                    variant="primary"
                    size="sm"
                    pill
                    className="font-semibold text-white px-5 py-2 text-xs sm:text-sm bg-gradient-to-r from-[#6366F1] to-[#8B5CF6] hover:from-[#5558EE] hover:to-[#7C4EF4] shadow-sm shadow-[#7C5CFA]/20"
                  >
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Buttons */}
          <div className="flex md:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setSearchModalOpen(true)}
              className="p-1.5 text-[#475569] hover:text-[#0F172A] rounded-full hover:bg-white/80"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#475569] hover:text-[#0F172A] hover:bg-white/80 rounded-lg transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#FAF7FE] border-b-2 border-[#D1C0F4] px-4 pt-3 pb-6 space-y-4 shadow-lg animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col space-y-3">
              {navLinks.map((link) => {
                const isHome = link.href === '#';
                const isActive = isHome ? activeSection === 'home' : activeSection === link.href.replace('#', '');
                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(link.href);
                    }}
                    className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-[#F0EBFF] text-[#7C5CFA] font-semibold'
                        : 'text-[#475569] hover:bg-slate-50'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            <div className="pt-4 border-t border-[#E8DEF8] flex flex-col gap-2.5">
              {isAuthenticated ? (
                <>
                  <Link to="/dashboard" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="primary" size="sm" pill className="w-full text-center bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">
                      Enter Dashboard
                    </Button>
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full py-2 text-xs text-rose-600 font-semibold hover:bg-rose-50 rounded-lg transition-colors"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="outline" size="sm" pill className="w-full text-center border-[#E0D5F7] bg-white">
                      Login
                    </Button>
                  </Link>
                  <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
                    <Button variant="primary" size="sm" pill className="w-full text-center bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* Interactive Quick Search Modal */}
      {searchModalOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-slate-900/40 backdrop-blur-xs animate-in fade-in duration-150">
          <div className="bg-white rounded-3xl border border-[#ECECF5] shadow-2xl max-w-lg w-full overflow-hidden animate-in zoom-in-95 duration-150">
            {/* Search Input Bar */}
            <div className="p-4 border-b border-slate-100 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#7C5CFA] shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tools, breathwork, assessment, or AI..."
                className="w-full text-sm font-medium text-slate-800 placeholder-slate-400 focus:outline-none bg-transparent"
                autoFocus
              />
              <button
                onClick={() => setSearchModalOpen(false)}
                className="p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
                aria-label="Close search"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Filtered Search Results */}
            <div className="p-3 max-h-80 overflow-y-auto space-y-1">
              {filteredSearchItems.length > 0 ? (
                filteredSearchItems.map((item, idx) => {
                  const ItemIcon = item.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => handleSearchSelect(item.path)}
                      className="w-full flex items-center justify-between p-3 rounded-2xl hover:bg-[#FAF8FE] text-left transition-colors group cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-xl bg-[#F0EBFF] text-[#7C5CFA] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                          <ItemIcon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-semibold text-slate-800 group-hover:text-[#7C5CFA] transition-colors">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-slate-400 font-medium">
                            {item.category}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-300 group-hover:text-[#7C5CFA] group-hover:translate-x-0.5 transition-all" />
                    </button>
                  );
                })
              ) : (
                <div className="py-8 text-center text-xs text-slate-400">
                  No matches found for "{searchQuery}". Try "breathing", "assessment", or "chat".
                </div>
              )}
            </div>

            {/* Quick Helper Footer */}
            <div className="px-4 py-2.5 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <span>Click any tool to navigate</span>
              <button
                onClick={() => setSearchModalOpen(false)}
                className="hover:text-slate-600 cursor-pointer"
              >
                ESC to close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
