import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ThemeMode } from '../types';
import { posts } from '../writing/posts';

interface WritingProps {
  theme: ThemeMode;
}

function EssayGlyph({ slug, isDark }: { slug: string; isDark: boolean }) {
  const strokeMuted = isDark ? '#71717a' : '#78716c';
  const accent = '#EA832B';

  if (slug === 'thermodynamic-imperative') {
    return (
      <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
        <path
          d="M3 16c2.5-6 5.5-6 8 0s5.5 6 10-4"
          stroke={strokeMuted}
          strokeWidth="1.4"
          strokeLinecap="round"
          opacity="0.45"
        />
        <g className="widget-anim-drift-a">
          <circle cx="7" cy="9" r="1.9" fill={accent} />
          <circle cx="12" cy="14" r="1.5" fill={accent} opacity="0.75" />
        </g>
        <g className="widget-anim-drift-b">
          <circle cx="17.5" cy="8.5" r="2" fill={accent} />
          <circle cx="15" cy="16.5" r="1.3" fill={strokeMuted} />
        </g>
      </svg>
    );
  }

  // Default / beyond-the-prompt: animated signal/judgment focus bars
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
      <rect x="3" y="4" width="18" height="16" rx="3" stroke={strokeMuted} strokeWidth="1.5" />
      <path d="M7 9.5h6M7 13h10" stroke={strokeMuted} strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
      <circle cx="16.5" cy="9.5" r="1.8" fill={accent} className="widget-anim-dot-2" />
      <rect x="7" y="15.5" width="4.5" height="1.6" rx="0.8" fill={accent} className="widget-anim-blink" />
    </svg>
  );
}

export const Writing: React.FC<WritingProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section
      id="writing"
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
          Writing
        </h2>
        <p className={`text-xs sm:text-sm font-mono mt-1 ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
          Essays on AI, systems, and human judgment — drafted with AI, edited by hand.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3.5">
        {posts.map((post) => (
          <Link
            key={post.slug}
            to={`/writing/${post.slug}`}
            className={`project-widget group flex items-start gap-4 rounded-2xl border p-4 sm:p-5 text-left focus:outline-none ${
              isDark
                ? 'project-widget-dark bg-[#121215] hover:bg-[#18181c] border-zinc-800 hover:border-[#EA832B]/60'
                : 'project-widget-beige bg-[#f5f0e6] hover:bg-[#eee7d8] border-[#d8cfbe] hover:border-[#EA832B]'
            }`}
          >
            <div
              className={`w-10 h-10 rounded-xl shrink-0 flex items-center justify-center border transition-colors mt-0.5 ${
                isDark
                  ? 'bg-zinc-900 border-zinc-800 group-hover:border-[#EA832B]/40'
                  : 'bg-[#e8e2d4] border-[#d8cfbe] group-hover:border-[#EA832B]/50'
              }`}
            >
              <EssayGlyph slug={post.slug} isDark={isDark} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <h3
                  className={`font-display font-semibold text-base sm:text-lg leading-snug group-hover:text-[#EA832B] transition-colors ${
                    isDark ? 'text-white' : 'text-stone-900'
                  }`}
                >
                  {post.title}
                </h3>
                <ArrowUpRight
                  className={`w-4 h-4 shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EA832B] ${
                    isDark ? 'text-zinc-500' : 'text-stone-400'
                  }`}
                />
              </div>

              <p
                className={`text-sm leading-relaxed font-sans mt-1.5 max-w-2xl ${
                  isDark ? 'text-zinc-400' : 'text-stone-700'
                }`}
              >
                {post.summary}
              </p>

              <div className="flex items-center gap-2 mt-3">
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border ${
                    isDark
                      ? 'bg-zinc-900/90 border-zinc-800 text-zinc-400'
                      : 'bg-[#e8e2d4]/80 border-[#d8cfbe] text-stone-700'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA832B]" />
                  {post.minutes} min read
                </span>
                <span className={`text-[11px] font-mono ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
                  {post.date}
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};
