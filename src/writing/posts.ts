import thermodynamicImperative from './thermodynamic-imperative.md?raw';
import beyondThePrompt from './beyond-the-prompt.md?raw';

export interface Post {
  slug: string;
  title: string;
  summary: string;
  date: string;
  minutes: number;
  body: string;
}

export const posts: Post[] = [
  {
    slug: 'beyond-the-prompt',
    title: 'Beyond the Prompt: Training Judgment When First Drafts Are Free',
    summary:
      'When AI makes first drafts free, expertise still takes friction. Four concrete ways universities and companies can train real judgment instead of fluent novices.',
    date: 'November 12, 2026',
    minutes: 4,
    body: beyondThePrompt,
  },
  {
    slug: 'thermodynamic-imperative',
    title: 'The Thermodynamic Imperative: How Entropy Drives Matter Toward Life',
    summary:
      'Why order is often the fastest way to spread energy out—tracing one continuous thread from whirlpools and stars to kinetic traps, molecular ratchets, and living cells.',
    date: 'November 10, 2026',
    minutes: 4,
    body: thermodynamicImperative,
  },
];
