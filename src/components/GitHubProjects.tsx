import React from 'react';
import { ArrowUpRight, Github } from 'lucide-react';
import { ThemeMode } from '../types';

interface GitHubProjectsProps {
  theme: ThemeMode;
}

type WidgetGlyph =
  | 'orbit'
  | 'terminal'
  | 'video'
  | 'ocr'
  | 'pipeline'
  | 'sequence'
  | 'sensor'
  | 'clusters';

interface RepoWidget {
  id: string;
  name: string;
  oneLiner: string;
  repoUrl: string;
  language: string;
  year: string;
  glyph: WidgetGlyph;
}

const REPO_WIDGETS: RepoWidget[] = [
  {
    id: 'osviewr',
    name: 'OSViewr',
    oneLiner: '3D live Earth globe overlaying 22k satellites, flights, quakes, and fires.',
    repoUrl: 'https://github.com/vijaik2k7/OSViewr',
    language: 'TypeScript',
    year: '2026',
    glyph: 'orbit',
  },
  {
    id: 'deepseek-chat-app',
    name: 'DeepSeek R1 Chat',
    oneLiner: 'Local DeepSeek R1 (1.5B) chat interface built with Streamlit and Ollama.',
    repoUrl: 'https://github.com/vijaik2k7/deepseek_chat_app',
    language: 'Python',
    year: '2025',
    glyph: 'terminal',
  },
  {
    id: 'genai-text-videos',
    name: 'GenAI Lecture Videos',
    oneLiner: 'Notebook pipeline that turns text topics into narrated lecture videos.',
    repoUrl: 'https://github.com/vijaik2k7/genai-text-videos',
    language: 'Jupyter',
    year: '2024',
    glyph: 'video',
  },
  {
    id: 'google-vision-handwriting',
    name: 'Vision OCR Benchmark',
    oneLiner: 'Testing Cloud Vision OCR across clean, cursive, and smudged handwriting.',
    repoUrl: 'https://github.com/vijaik2k7/google_vision_handwriting_test',
    language: 'Python',
    year: '2020',
    glyph: 'ocr',
  },
  {
    id: 'custom-transformer-estimator',
    name: 'Custom Sklearn Estimator',
    oneLiner: 'Custom scikit-learn transformers and estimators served through a Flask API.',
    repoUrl: 'https://github.com/vijaik2k7/custom_transformer_estimator',
    language: 'Jupyter',
    year: '2019',
    glyph: 'pipeline',
  },
  {
    id: 'lstm-email-generation',
    name: 'LSTM Email Generator',
    oneLiner: 'Seq2seq LSTM tutorial contrasting RNNs vs. LSTMs for conversational text.',
    repoUrl: 'https://github.com/vijaik2k7/lstm_for_email_text_generation',
    language: 'Jupyter',
    year: '2019',
    glyph: 'sequence',
  },
  {
    id: 'activity-user-lstm',
    name: 'Activity User ID (LSTM)',
    oneLiner: 'Identifying walkers from accelerometer streams with a TensorFlow RNN-LSTM.',
    repoUrl: 'https://github.com/vijaik2k7/tf-predict-user-from-activity-lstm',
    language: 'Jupyter',
    year: '2018',
    glyph: 'sensor',
  },
  {
    id: 'gower-tsne',
    name: 'Gower + t-SNE Clustering',
    oneLiner: 'Clustering mixed numeric and categorical data with Gower distance and t-SNE.',
    repoUrl: 'https://github.com/vijaik2k7/gower-tSNE',
    language: 'R / HTML',
    year: '2017',
    glyph: 'clusters',
  },
];

function AnimatedGlyph({ glyph, isDark }: { glyph: WidgetGlyph; isDark: boolean }) {
  const strokeMuted = isDark ? '#71717a' : '#78716c';
  const accent = '#EA832B';

  switch (glyph) {
    case 'orbit':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="5" stroke={strokeMuted} strokeWidth="1.5" />
          <ellipse cx="12" cy="12" rx="10" ry="4.5" stroke={strokeMuted} strokeWidth="1.2" opacity="0.55" transform="rotate(-24 12 12)" />
          <g className="widget-anim-orbit">
            <circle cx="12" cy="2.6" r="2" fill={accent} />
          </g>
        </svg>
      );
    case 'terminal':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect x="2.5" y="4" width="19" height="16" rx="3" stroke={strokeMuted} strokeWidth="1.5" />
          <path d="M7 9.5L10 12L7 14.5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="12" y="13.2" width="5" height="1.8" rx="0.8" fill={accent} className="widget-anim-blink" />
        </svg>
      );
    case 'video':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <rect x="2.5" y="4.5" width="19" height="15" rx="3" stroke={strokeMuted} strokeWidth="1.5" />
          <rect x="7" y="9" width="2.4" height="7" rx="1" fill={accent} className="widget-anim-bar-1" />
          <rect x="10.8" y="8" width="2.4" height="8" rx="1" fill={accent} className="widget-anim-bar-2" />
          <rect x="14.6" y="10" width="2.4" height="6" rx="1" fill={accent} className="widget-anim-bar-3" />
        </svg>
      );
    case 'ocr':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path d="M5 8V5.5A1.5 1.5 0 0 1 6.5 4H9M15 4h2.5A1.5 1.5 0 0 1 19 5.5V8M19 16v2.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H6.5A1.5 1.5 0 0 1 5 18.5V16" stroke={strokeMuted} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M8 10.5h8M8 14h5.5" stroke={strokeMuted} strokeWidth="1.3" strokeLinecap="round" opacity="0.65" />
          <line x1="6" y1="6.5" x2="18" y2="6.5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" className="widget-anim-scan" />
        </svg>
      );
    case 'pipeline':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path d="M6.5 12H17.5" stroke={accent} strokeWidth="1.7" strokeLinecap="round" className="widget-anim-flow" />
          <circle cx="5" cy="12" r="2.5" stroke={strokeMuted} strokeWidth="1.5" fill={isDark ? '#18181b' : '#f5f0e6'} />
          <circle cx="12" cy="12" r="2.5" stroke={accent} strokeWidth="1.5" fill={isDark ? '#18181b' : '#f5f0e6'} />
          <circle cx="19" cy="12" r="2.5" stroke={strokeMuted} strokeWidth="1.5" fill={isDark ? '#18181b' : '#f5f0e6'} />
        </svg>
      );
    case 'sequence':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path d="M7.5 12h2M14.5 12h2" stroke={strokeMuted} strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="5" cy="12" r="2.3" fill={accent} className="widget-anim-dot-1" />
          <circle cx="12" cy="12" r="2.3" fill={accent} className="widget-anim-dot-2" />
          <circle cx="19" cy="12" r="2.3" fill={accent} className="widget-anim-dot-3" />
        </svg>
      );
    case 'sensor':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <path d="M2.5 13h4l2.2-6 3.1 11 2.5-7 2.2 2h5" stroke={strokeMuted} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round" opacity="0.35" />
          <path d="M2.5 13h4l2.2-6 3.1 11 2.5-7 2.2 2h5" stroke={accent} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="widget-anim-ecg" />
        </svg>
      );
    case 'clusters':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" aria-hidden="true">
          <g className="widget-anim-drift-a">
            <circle cx="7" cy="8" r="2" fill={accent} />
            <circle cx="10.5" cy="6.5" r="1.4" fill={accent} opacity="0.7" />
            <circle cx="8" cy="11.5" r="1.4" fill={accent} opacity="0.85" />
          </g>
          <g className="widget-anim-drift-b">
            <circle cx="16.5" cy="15.5" r="2" fill={strokeMuted} />
            <circle cx="13.5" cy="17.5" r="1.4" fill={strokeMuted} opacity="0.75" />
            <circle cx="18" cy="12.2" r="1.4" fill={accent} opacity="0.8" />
          </g>
        </svg>
      );
  }
}

export const GitHubProjects: React.FC<GitHubProjectsProps> = ({ theme }) => {
  const isDark = theme === 'dark';

  return (
    <section
      id="github-projects"
      className={`py-10 sm:py-12 px-4 sm:px-8 max-w-4xl mx-auto border-t ${
        isDark ? 'border-zinc-800/60' : 'border-[#d8cfbe]'
      }`}
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-8">
        <div>
          <h2
            className={`text-2xl sm:text-3xl font-serif font-semibold tracking-tight ${
              isDark ? 'text-white' : 'text-stone-900'
            }`}
          >
            Projects
          </h2>
          <p className={`text-xs sm:text-sm font-mono mt-1 ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
            Public GitHub experiments in ML, geospatial viz, and AI tooling.
          </p>
        </div>

        <a
          href="https://github.com/vijaik2k7?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-1.5 text-xs font-mono transition-colors shrink-0 ${
            isDark
              ? 'text-zinc-400 hover:text-[#EA832B]'
              : 'text-stone-600 hover:text-[#D6721C]'
          }`}
        >
          <Github className="w-3.5 h-3.5" />
          <span>All repositories</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
        {REPO_WIDGETS.map((repo) => (
          <a
            key={repo.id}
            href={repo.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={`project-widget group flex items-start gap-3.5 rounded-2xl border p-4 text-left focus:outline-none ${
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
              <AnimatedGlyph glyph={repo.glyph} isDark={isDark} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3
                  className={`font-display font-semibold text-sm sm:text-[15px] leading-snug truncate group-hover:text-[#EA832B] transition-colors ${
                    isDark ? 'text-white' : 'text-stone-900'
                  }`}
                >
                  {repo.name}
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
                {repo.oneLiner}
              </p>

              <div className="flex items-center gap-2 mt-2.5">
                <span
                  className={`inline-flex items-center gap-1.5 text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border ${
                    isDark
                      ? 'bg-zinc-900/90 border-zinc-800 text-zinc-400'
                      : 'bg-[#e8e2d4]/80 border-[#d8cfbe] text-stone-700'
                  }`}
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#EA832B]" />
                  {repo.language}
                </span>
                <span className={`text-[10px] font-mono ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
                  {repo.year}
                </span>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
};
