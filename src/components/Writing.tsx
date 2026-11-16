import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { ThemeMode } from '../types';
import { posts } from '../writing/posts';

interface WritingProps {
  theme: ThemeMode;
}

export const Writing: React.FC<WritingProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section
      id="writing"
      className={`py-10 sm:py-12 px-4 sm:px-8 max-w-4xl mx-auto border-t ${
        isDark ? 'border-zinc-800/60' : 'border-[#d8cfbe]'
      }`}
    >
      <div className="mb-6">
        <h2
          className={`text-2xl sm:text-3xl font-serif font-semibold tracking-tight ${
            isDark ? 'text-white' : 'text-stone-900'
          }`}
        >
          Writings (with AI)
        </h2>
        <p className={`text-xs sm:text-sm font-mono mt-1 ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
          Essays on AI, systems, and human judgment.
        </p>
      </div>

      <ul className={`divide-y ${isDark ? 'divide-zinc-800/70' : 'divide-[#d8cfbe]'}`}>
        {posts.map((post) => (
          <li key={post.slug}>
            <Link
              to={`/writing/${post.slug}`}
              className="group block py-5 first:pt-2 last:pb-2 transition-colors"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-1.5">
                  <h3
                    className={`font-serif font-semibold text-lg sm:text-xl leading-snug group-hover:text-[#EA832B] transition-colors ${
                      isDark ? 'text-white' : 'text-stone-900'
                    }`}
                  >
                    {post.title}
                  </h3>
                  <p
                    className={`text-sm leading-relaxed font-sans max-w-2xl ${
                      isDark ? 'text-zinc-400' : 'text-stone-700'
                    }`}
                  >
                    {post.summary}
                  </p>
                  <p className={`text-xs font-mono pt-1 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
                    {post.date} • {post.minutes} min read
                  </p>
                </div>
                <ArrowUpRight
                  className={`w-4 h-4 shrink-0 mt-1.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#EA832B] ${
                    isDark ? 'text-zinc-600' : 'text-stone-400'
                  }`}
                />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
};
