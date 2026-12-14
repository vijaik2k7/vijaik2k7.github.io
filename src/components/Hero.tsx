import React from 'react';
import { MapPin, Github, Mail, Linkedin } from 'lucide-react';
import { ThemeMode } from '../types';

interface HeroProps {
  theme: ThemeMode;
}

export const Hero: React.FC<HeroProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  const linkClass = `inline-flex items-center gap-1.5 text-xs font-mono transition-colors ${
    isDark
      ? 'text-zinc-400 hover:text-[#EA832B]'
      : 'text-stone-600 hover:text-[#D6721C]'
  }`;

  return (
    <section className="py-8 sm:py-12 px-4 sm:px-8 max-w-4xl mx-auto">
      <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 sm:gap-8">
        <div className="shrink-0">
          <div
            className={`w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border shadow-sm ${
              isDark ? 'border-zinc-800 bg-zinc-900' : 'border-[#d8cfbe] bg-[#f4efe6]'
            }`}
          >
            <img
              src="/profile.png"
              alt="Vijai Rangan"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <div className="flex-1 text-center sm:text-left">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 mb-2">
            <h1
              id="hero-heading"
              className={`text-3xl sm:text-4xl font-serif font-bold tracking-tight ${
                isDark ? 'text-white' : 'text-stone-900'
              }`}
            >
              Vijai Rangan
            </h1>
            <span
              className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-mono border ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 text-zinc-400'
                  : 'bg-[#f4efe6] border-[#d8cfbe] text-stone-600'
              }`}
            >
              <MapPin className="w-3 h-3 text-[#EA832B]" />
              <span>California, USA</span>
            </span>
          </div>

          <p
            className={`text-base sm:text-lg leading-relaxed mb-4 font-sans max-w-2xl ${
              isDark ? 'text-zinc-300' : 'text-stone-700'
            }`}
          >
            Data scientist building small utilities. Still a sucker for the IKEA effect.
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <a
              href="https://github.com/vijaik2k7"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
              aria-label="GitHub"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>

            <a
              href="https://www.linkedin.com/in/vijairangan"
              target="_blank"
              rel="noopener noreferrer"
              className={linkClass}
              aria-label="LinkedIn"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>

            <a
              href="mailto:vijai.kasthurirangan@gmail.com"
              className={linkClass}
              aria-label="Email"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
