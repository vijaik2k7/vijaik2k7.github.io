import React, { useEffect, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export const Header: React.FC<HeaderProps> = ({ theme, onToggleTheme }) => {
  const isDark = theme === 'dark';
  const location = useLocation();
  const navigate = useNavigate();
  const isHomePage = location.pathname === '/';
  const isWriting = location.pathname.startsWith('/writing');
  const [scrolledPastHero, setScrolledPastHero] = useState(false);

  useEffect(() => {
    if (!isHomePage) {
      setScrolledPastHero(true);
      return;
    }

    const updateVisibility = () => {
      if (window.scrollY <= 0) {
        setScrolledPastHero(false);
        return;
      }

      const heroHeading = document.getElementById('hero-heading');
      if (heroHeading) {
        const rect = heroHeading.getBoundingClientRect();
        if (rect.height > 0) {
          setScrolledPastHero(rect.bottom <= 64);
          return;
        }
      }

      setScrolledPastHero(window.scrollY > 100);
    };

    updateVisibility();
    window.addEventListener('scroll', updateVisibility, { passive: true });
    window.addEventListener('resize', updateVisibility, { passive: true });

    return () => {
      window.removeEventListener('scroll', updateVisibility);
      window.removeEventListener('resize', updateVisibility);
    };
  }, [isHomePage]);

  const showBrand = !isHomePage || scrolledPastHero;

  const scrollToSection = (id: string) => {
    if (!isHomePage) {
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
      return;
    }
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const navLinkClass = (active: boolean) =>
    `text-xs sm:text-sm font-sans font-medium transition-colors px-2.5 py-1.5 rounded-lg ${
      active
        ? isDark
          ? 'text-[#EA832B]'
          : 'text-[#D6721C]'
        : isDark
          ? 'text-zinc-400 hover:text-white hover:bg-zinc-900/60'
          : 'text-stone-600 hover:text-stone-900 hover:bg-[#e4ddd0]/60'
    }`;

  return (
    <header
      className={`border-b sticky top-0 z-40 transition-colors duration-300 backdrop-blur-md ${
        isDark
          ? 'border-zinc-800/80 bg-[#09090b]/85'
          : 'border-[#d8cfbe]/80 bg-[#eee8dd]/85'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 py-3 sm:px-8 flex items-center justify-between gap-4">
        <Link
          to="/"
          onClick={() => {
            if (isHomePage) {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          aria-hidden={!showBrand}
          tabIndex={showBrand ? 0 : -1}
          className={`flex items-center gap-2.5 group shrink-0 transition-all duration-200 ${
            showBrand
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 -translate-y-1 pointer-events-none'
          }`}
        >
          <div className="w-7 h-7 rounded-full overflow-hidden border border-[#EA832B]/40 shadow-sm group-hover:border-[#EA832B] transition-colors shrink-0">
            <img src="/profile.png" alt="Vijai Rangan" className="w-full h-full object-cover" />
          </div>
          <span
            className={`font-serif font-semibold text-base sm:text-lg tracking-tight group-hover:text-[#EA832B] transition-colors ${
              isDark ? 'text-white' : 'text-stone-900'
            }`}
          >
            Vijai Rangan
          </span>
        </Link>

        <nav aria-label="Primary" className="flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={() => scrollToSection('writing')}
            className={navLinkClass(isWriting)}
          >
            Writing
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('github-projects')}
            className={navLinkClass(false)}
          >
            Projects
          </button>

          <button
            type="button"
            onClick={() => scrollToSection('projects')}
            className={navLinkClass(false)}
          >
            Utilities
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            className={`ml-1 sm:ml-2 p-2 border rounded-xl transition-colors ${
              isDark
                ? 'bg-zinc-900 hover:bg-zinc-800 border-zinc-800 text-amber-400'
                : 'bg-[#f4efe6] hover:bg-[#e4ddd0] border-[#d8cfbe] text-stone-700 shadow-sm'
            }`}
            title={isDark ? 'Switch to Light Theme' : 'Switch to Dark Theme'}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>
        </nav>
      </div>
    </header>
  );
};
