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
    title: 'Beyond the Prompt: Reclaiming Cognitive Mastery and Human Judgment in the Algorithmic Age',
    summary:
      'As AI commoditises routine execution, institutions must shift from procedural output to deep mental models, adversarial critique, and ethical accountability.',
    date: 'November 12, 2026',
    minutes: 8,
    body: beyondThePrompt,
  },
  {
    slug: 'thermodynamic-imperative',
    title: 'The Thermodynamic Imperative: From Stellar Furnaces to the Informational Architecture of Life',
    summary:
      'How inert matter, driven by energy gradients and statistical mechanics, crosses the threshold into self-replicating life.',
    date: 'November 10, 2026',
    minutes: 9,
    body: thermodynamicImperative,
  },
];
