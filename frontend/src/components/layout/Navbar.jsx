import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search } from 'lucide-react';
import Logo from '../common/Logo';
import Button from '../common/Button';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();

  const navLinks = [
    { name: 'Home', href: '#' },
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#how-it-works' },
    { name: 'Resources', href: '#resources' },
    { name: 'About', href: '#about' },
  ];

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
      targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setActiveSection(targetId);
    }
  };

  return (
    <nav className="sticky top-0 z-40 bg-gradient-to-r from-[#F6F1FE]/95 via-[#FAF8FE]/95 to-[#EBF8F4]/95 backdrop-blur-md border-b-2 border-[#D1C0F4] shadow-[0_4px_20px_rgba(124,92,250,0.08)] transition-all">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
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

        {/* Action Buttons: Search Icon, Login & Sign Up */}
        <div className="hidden md:flex items-center gap-4">
          <button
            type="button"
            className="p-1.5 text-[#475569] hover:text-[#0F172A] rounded-full hover:bg-white/80 transition-colors cursor-pointer"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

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

        {/* Mobile Hamburger Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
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

          <div className="pt-4 border-t border-[#ECECF5] flex flex-col gap-2.5">
            <Link to="/login" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="outline" size="sm" pill className="w-full text-center border-[#E2E8F0]">
                Login
              </Button>
            </Link>
            <Link to="/signup" onClick={() => setMobileMenuOpen(false)}>
              <Button variant="primary" size="sm" pill className="w-full text-center bg-gradient-to-r from-[#6366F1] to-[#8B5CF6]">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
