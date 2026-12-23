import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_LOGO_URL, NAV_LINKS } from '../data/jalsaData';

interface HeaderProps {
  onBookClick: () => void;
}

export function Header({ onBookClick }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);

      const sectionIds = NAV_LINKS.map((l) => l.href.slice(1));
      const scrollPos = window.scrollY + 140;
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el && el.offsetTop <= scrollPos) {
          setActiveHash(`#${sectionIds[i]}`);
          break;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleNavClick = () => {
    setMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-200 ${
        scrolled
          ? 'bg-[#051329]/95 backdrop-blur-md border-b border-white/10 shadow-sm'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4 sm:gap-8">
        {/* Brand Logo + Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] rounded-full pr-1"
        >
          <span className="w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden ring-1 ring-white/35 bg-[#030D1C] shrink-0">
            <img
              src={BRAND_LOGO_URL}
              alt="Jalsa Home Cleaning"
              className="w-full h-full object-cover scale-[1.02]"
            />
          </span>
          <span className="font-display text-[0.95rem] sm:text-base font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
            Jalsa Home Cleaning
          </span>
        </a>

        {/* Minimal Desktop Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                  isActive ? 'text-white' : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
                <span
                  className={`absolute left-0 -bottom-0.5 h-[1.5px] bg-[#7AEFFF] transition-all duration-200 ${
                    isActive ? 'w-full opacity-100' : 'w-0 opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Primary Action + Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white rounded-lg bg-[#0066E0] hover:bg-[#0052B8] transition-colors duration-200 cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#29E3FF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#051329]"
          >
            Book Cleaning
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-white/25 bg-[#051329]/45 text-white hover:bg-[#051329]/70 transition-colors cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <div
        className={`lg:hidden fixed inset-x-0 top-16 sm:top-[72px] bottom-0 bg-[#051329]/98 backdrop-blur-md transition-all duration-200 ease-out ${
          menuOpen
            ? 'opacity-100 translate-y-0 pointer-events-auto'
            : 'opacity-0 -translate-y-3 pointer-events-none'
        }`}
      >
        <nav
          aria-label="Mobile"
          className="flex flex-col px-6 py-8 h-full overflow-y-auto"
        >
          <div className="divide-y divide-white/10 border-t border-b border-white/10">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className={`flex items-center justify-between py-4 font-display text-xl font-semibold transition-colors ${
                  activeHash === link.href ? 'text-[#29E3FF]' : 'text-white hover:text-[#7AEFFF]'
                }`}
              >
                <span>{link.label}</span>
                <span className="text-sm text-white/40">→</span>
              </a>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onBookClick();
            }}
            className="mt-8 w-full py-4 rounded-full bg-[#0066E0] hover:bg-[#1B88FF] text-white font-semibold text-base shadow-[0_8px_24px_rgba(0,102,224,0.45)] transition-colors cursor-pointer"
          >
            Book Cleaning
          </button>
        </nav>
      </div>
    </header>
  );
}
