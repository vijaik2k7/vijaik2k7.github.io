import React from 'react';
import { ArrowUpRight, Github, Scissors, Activity, Lock, Dumbbell, ScanLine } from 'lucide-react';
import { ThemeMode, ProjectItem } from '../types';

interface ProjectsProps {
  theme: ThemeMode;
}

export const Projects: React.FC<ProjectsProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  const projects: ProjectItem[] = [
    {
      id: 'food-analyzer',
      name: 'Food Analyzer',
      badge: 'Nutrition',
      category: 'web',
      description: 'Snap a photo or paste ingredients to get a nutrition grade (A–F) and breakdown.',
      url: 'https://vijaik2k7.github.io/food-analyzer/',
      githubUrl: 'https://github.com/vijaik2k7/food-analyzer',
      tags: ['Gemini API', 'Camera API', 'Browser'],
      icon: 'scan',
    },
    {
      id: 'kinetic-routine',
      name: 'Kinetic Routine',
      badge: 'Fitness',
      category: 'web',
      description: 'Twice-weekly full-body workout tracker with form guides, rest timers, and set logging.',
      url: 'https://vijaik2k7.github.io/kinetic-routine/',
      githubUrl: 'https://github.com/vijaik2k7/kinetic-routine',
      tags: ['Day A/B Split', 'Rest Timer', 'Workout Log'],
      icon: 'dumbbell',
    },
    {
      id: 'hushcut',
      name: 'HushCut',
      badge: 'Audio',
      category: 'web',
      description: 'Trim silent pauses and crop audio locally in the browser; exports MP3 or WAV.',
      url: 'https://vijaik2k7.github.io/hushcut/',
      githubUrl: 'https://github.com/vijaik2k7/hushcut',
      tags: ['Web Audio API', 'MP3 / WAV', 'Browser'],
      icon: 'scissors',
    },
    {
      id: 'pulse-metronome',
      name: 'Pulse Metronome',
      badge: 'Music',
      category: 'web',
      description: 'Web metronome with tap tempo, custom beat accents, and time signatures.',
      url: 'https://vijaik2k7.github.io/pulse-metronome/',
      githubUrl: 'https://github.com/vijaik2k7/pulse-metronome',
      tags: ['Web Audio API', 'Tap Tempo', 'Time Signatures'],
      icon: 'activity',
    },
    {
      id: 'pdf-redactor',
      name: 'PDFRedact',
      badge: 'PDF',
      category: 'web',
      description: 'Draw redaction boxes or match patterns (emails, SSNs) and export flattened PDFs.',
      url: 'https://vijaik2k7.github.io/pdf-redactor/',
      githubUrl: 'https://github.com/vijaik2k7/pdf-redactor',
      tags: ['pdf-lib', 'Pattern Match', 'Browser'],
      icon: 'lock',
    },
  ];

  const renderIcon = (iconName: string) => {
    const iconClass = 'w-5 h-5 text-[#EA832B] transition-transform duration-200 group-hover:scale-110';
    switch (iconName) {
      case 'scan':
        return <ScanLine className={iconClass} />;
      case 'dumbbell':
        return <Dumbbell className={iconClass} />;
      case 'scissors':
        return <Scissors className={iconClass} />;
      case 'activity':
        return <Activity className={iconClass} />;
      case 'lock':
        return <Lock className={iconClass} />;
      default:
        return null;
    }
  };

  return (
    <section
      id="projects"
      className={`scroll-mt-16 py-10 sm:py-12 px-4 sm:px-8 max-w-4xl mx-auto border-t ${
        isDark ? 'border-zinc-800/60' : 'border-[#d8cfbe]'
      }`}
    >
      <div className="mb-8">
        <h2
          className={`text-2xl sm:text-3xl font-display font-bold tracking-tight ${
            isDark ? 'text-white' : 'text-stone-900'
          }`}
        >
          Web Utilities
        </h2>
        <p className={`text-xs sm:text-sm font-mono mt-1 ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
          Browser tools that run locally on your device.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {projects.map((proj) => (
          <div
            key={proj.id}
            className={`project-widget group flex items-start gap-3.5 rounded-2xl border p-4 text-left ${
              isDark
                ? 'project-widget-dark bg-[#121215] hover:bg-[#18181c] border-zinc-800 hover:border-[#EA832B]/60'
                : 'project-widget-beige bg-[#f5f0e6] hover:bg-[#eee7d8] border-[#d8cfbe] hover:border-[#EA832B]'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center border transition-colors ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 group-hover:border-[#EA832B]/40'
                  : 'bg-[#e8e2d4] border-[#d8cfbe] group-hover:border-[#EA832B]/50'
              }`}
            >
              {renderIcon(proj.icon)}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3
                  className={`font-display font-semibold text-sm sm:text-[15px] leading-snug truncate group-hover:text-[#EA832B] transition-colors ${
                    isDark ? 'text-white' : 'text-stone-900'
                  }`}
                >
                  {proj.url ? (
                    <a
                      href={proj.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="after:absolute after:inset-0 focus:outline-none"
                    >
                      {proj.name}
                    </a>
                  ) : (
                    proj.name
                  )}
                </h3>
                <ArrowUpRight
                  className={`w-3.5 h-3.5 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EA832B] ${
                    isDark ? 'text-zinc-500' : 'text-stone-400'
                  }`}
                />
              </div>

              <p
                className={`text-xs sm:text-[13px] leading-relaxed mt-1 line-clamp-2 ${
                  isDark ? 'text-zinc-400' : 'text-stone-700'
                }`}
              >
                {proj.description}
              </p>

              <div className="flex items-center justify-between gap-2 mt-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border ${
                    isDark
                      ? 'bg-zinc-900/90 border-zinc-800 text-zinc-400'
                      : 'bg-[#e8e2d4]/80 border-[#d8cfbe] text-stone-700'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA832B]" />
                  {proj.badge}
                </span>

                {proj.githubUrl && (
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`relative z-10 p-1 rounded-md transition-colors ${
                      isDark ? 'text-zinc-500 hover:text-white' : 'text-stone-500 hover:text-stone-900'
                    }`}
                    title="View Source on GitHub"
                    aria-label={`${proj.name} source on GitHub`}
                  >
                    <Github className="w-3.5 h-3.5" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
