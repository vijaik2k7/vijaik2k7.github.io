import React, { useEffect, useMemo, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { marked } from 'marked';
import { ArrowLeft, ArrowRight, Check, Link2 } from 'lucide-react';
import { ThemeMode } from '../types';
import { posts } from '../writing/posts';

interface PostPageProps {
  theme: ThemeMode;
}

export const PostPage: React.FC<PostPageProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const navigate = useNavigate();
  const { slug } = useParams<{ slug: string }>();
  const postIndex = posts.findIndex((p) => p.slug === slug);
  const post = postIndex >= 0 ? posts[postIndex] : undefined;
  const prevPost = postIndex > 0 ? posts[postIndex - 1] : undefined;
  const nextPost = postIndex >= 0 && postIndex < posts.length - 1 ? posts[postIndex + 1] : undefined;

  const [progress, setProgress] = useState(0);
  const [copied, setCopied] = useState(false);

  const html = useMemo(() => (post ? (marked.parse(post.body, { async: false }) as string) : ''), [post]);

  useEffect(() => {
    try {
      window.scrollTo(0, 0);
    } catch {
      // Ignore in test environments without scrollTo
    }
    setProgress(0);
    if (post) document.title = `${post.title} — Vijai Rangan`;
    return () => {
      document.title = 'Vijai Rangan';
    };
  }, [post]);

  useEffect(() => {
    if (!post) return;
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      const pct = Math.min(100, Math.max(0, (window.scrollY / docHeight) * 100));
      setProgress(pct);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [post]);

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  const handleBackToWriting = () => {
    navigate('/');
    setTimeout(() => {
      document.getElementById('writing')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const backLink = (
    <button
      type="button"
      onClick={handleBackToWriting}
      className={`inline-flex items-center gap-2 text-xs font-mono font-semibold px-3.5 py-2 rounded-xl border transition-all group ${
        isDark
          ? 'bg-zinc-900/60 hover:bg-zinc-800 border-zinc-800 hover:border-[#EA832B]/50 text-zinc-300 hover:text-white'
          : 'bg-[#f4efe6] hover:bg-[#e4ddd0] border-[#d8cfbe] hover:border-[#EA832B] text-stone-700 hover:text-stone-900 shadow-sm'
      }`}
    >
      <ArrowLeft className="w-3.5 h-3.5 text-[#EA832B] group-hover:-translate-x-0.5 transition-transform" />
      <span>All Writing</span>
    </button>
  );

  if (!post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center gap-6 px-4 py-20 max-w-3xl mx-auto text-center">
        <p className={`text-lg font-mono ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>Not found.</p>
        {backLink}
      </div>
    );
  }

  return (
    <>
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-0.5 z-50 pointer-events-none bg-transparent"
      >
        <div
          className="h-full bg-[#EA832B] transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      <article className="px-4 sm:px-8 py-10 sm:py-14 max-w-3xl mx-auto animate-fade-in">
        <div className="mb-8">{backLink}</div>

        <h1
          className={`text-3xl sm:text-4xl font-serif font-semibold tracking-tight leading-tight mb-4 ${
            isDark ? 'text-white' : 'text-stone-900'
          }`}
        >
          {post.title}
        </h1>

        <div
          className={`flex flex-wrap items-center justify-between gap-3 text-xs font-mono mb-10 pb-6 border-b ${
            isDark ? 'text-zinc-400 border-zinc-800/60' : 'text-stone-600 border-[#d8cfbe]'
          }`}
        >
          <span>
            {post.date} • {post.minutes} min read
          </span>

          <button
            type="button"
            onClick={handleCopyLink}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border transition-colors ${
              isDark
                ? 'border-zinc-800 hover:border-[#EA832B]/50 text-zinc-400 hover:text-white'
                : 'border-[#d8cfbe] hover:border-[#EA832B] text-stone-600 hover:text-stone-900 bg-[#f4efe6]'
            }`}
            aria-label="Copy link to article"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#EA832B]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" />
                <span>Copy link</span>
              </>
            )}
          </button>
        </div>

        <div
          className={`markdown-content article ${isDark ? 'text-zinc-300' : 'text-stone-800'}`}
          dangerouslySetInnerHTML={{ __html: html }}
        />

        {(prevPost || nextPost) && (
          <nav
            aria-label="More essays"
            className={`mt-14 pt-8 border-t grid grid-cols-1 sm:grid-cols-2 gap-4 ${
              isDark ? 'border-zinc-800/60' : 'border-[#d8cfbe]'
            }`}
          >
            {prevPost ? (
              <Link
                to={`/writing/${prevPost.slug}`}
                className={`p-4 rounded-xl border transition-colors group ${
                  isDark
                    ? 'bg-[#121215] border-zinc-800 hover:border-[#EA832B]/50'
                    : 'bg-[#f5f0e6] border-[#d8cfbe] hover:border-[#EA832B]'
                }`}
              >
                <span className={`inline-flex items-center gap-1 text-[11px] font-mono mb-1 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
                  <ArrowLeft className="w-3 h-3" /> Newer
                </span>
                <p className={`font-serif font-semibold text-sm leading-snug group-hover:text-[#EA832B] transition-colors ${isDark ? 'text-white' : 'text-stone-900'}`}>
                  {prevPost.title}
                </p>
              </Link>
            ) : (
              <div />
            )}

            {nextPost && (
              <Link
                to={`/writing/${nextPost.slug}`}
                className={`p-4 rounded-xl border transition-colors group sm:text-right ${
                  isDark
                    ? 'bg-[#121215] border-zinc-800 hover:border-[#EA832B]/50'
                    : 'bg-[#f5f0e6] border-[#d8cfbe] hover:border-[#EA832B]'
                }`}
              >
                <span className={`inline-flex items-center gap-1 text-[11px] font-mono mb-1 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
                  Older <ArrowRight className="w-3 h-3" />
                </span>
                <p className={`font-serif font-semibold text-sm leading-snug group-hover:text-[#EA832B] transition-colors ${isDark ? 'text-white' : 'text-stone-900'}`}>
                  {nextPost.title}
                </p>
              </Link>
            )}
          </nav>
        )}

        <div className={`mt-8 pt-6 border-t ${isDark ? 'border-zinc-800/60' : 'border-[#d8cfbe]'}`}>
          {backLink}
        </div>
      </article>
    </>
  );
};
