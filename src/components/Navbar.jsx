import React from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { NAV_LINKS } from '../assets/data';

export default function Navbar({
  scrolled,
  activeNav,
  setActiveNav,
  mobileMenuOpen,
  setMobileMenuOpen,
  scrollToSection,
  setModal,
}) {
  // ================= HEADER / NAVBAR =================
  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0B0908]/85 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 h-16 sm:h-20 flex items-center justify-between gap-4">
        <a
          href="#hero"
          onClick={(e) => {
            e.preventDefault();
            setActiveNav('Home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-2 shrink-0 group"
        >
          <span className="font-condensed font-bold uppercase tracking-wider text-lg sm:text-xl text-white">
            SHAKIB MUNSHI
          </span>
          <span className="w-2 h-2 rounded-full bg-[#E05A1E] shadow-[0_0_10px_#E05A1E] group-hover:scale-125 transition-transform" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 p-1 rounded-full glass-nav"
        >
          {NAV_LINKS.map((item) => {
            const isActive = activeNav === item;
            return (
              <button
                key={item}
                type="button"
                onClick={() => scrollToSection(item)}
                className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all duration-200 ${
                  isActive
                    ? 'bg-white text-black shadow-sm'
                    : 'text-[#A3A3A3] hover:text-white'
                }`}
              >
                {item}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setModal('hire')}
            className="btn-ember hidden sm:inline-flex items-center gap-2.5 pl-4 pr-1.5 py-1.5 rounded-full text-xs font-semibold text-white"
          >
            <span>Hire Me</span>
            <span className="w-6 h-6 rounded-full bg-white text-[#E05A1E] flex items-center justify-center">
              <ArrowUpRight className="w-3.5 h-3.5" strokeWidth={2.5} />
            </span>
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Toggle Menu"
            className="md:hidden w-9 h-9 rounded-full glass-nav flex items-center justify-center text-white"
          >
            {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden px-4 pb-4">
          <div className="glass-nav rounded-2xl p-3 flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => scrollToSection(item)}
                className={`text-left px-4 py-2 rounded-xl text-sm font-medium transition-colors ${
                  activeNav === item
                    ? 'bg-white text-black'
                    : 'text-[#A3A3A3] hover:text-white hover:bg-white/10'
                }`}
              >
                {item}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                setModal('hire');
              }}
              className="btn-ember mt-2 py-2.5 rounded-xl text-sm font-semibold text-white"
            >
              Hire Me
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
