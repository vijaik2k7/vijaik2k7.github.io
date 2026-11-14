import thermodynamicImperative from './thermodynamic-imperative.md?raw';
import beyondThePrompt from './beyond-the-prompt.md?raw';

export interface Post {
  slug: string;
  title: string;
  date: string;
  minutes: number;
  body: string;
}

export const posts: Post[] = [
  {
    slug: 'beyond-the-prompt',
    title: 'Beyond the Prompt: Reclaiming Cognitive Mastery and Human Judgment in the Algorithmic Age',
    date: 'November 12, 2026',
    minutes: 8,
    body: beyondThePrompt,
  },
  {
    slug: 'thermodynamic-imperative',
    title: 'The Thermodynamic Imperative: From Stellar Furnaces to the Informational Architecture of Life',
    date: 'November 10, 2026',
    minutes: 9,
    body: thermodynamicImperative,
  },
];
