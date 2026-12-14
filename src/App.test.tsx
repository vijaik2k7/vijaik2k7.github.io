import { describe, it, expect } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import App from './App';

describe('App Profile Component', () => {
  it('renders Vijai Rangan heading', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(screen.getAllByText('Vijai Rangan').length).toBeGreaterThan(0);
  });

  it('hides the header brand at the top of the home page and reveals it on scroll', () => {
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
    render(
      <MemoryRouter initialEntries={['/']}>
        <App />
      </MemoryRouter>
    );

    const headerBrand = document.querySelector('header a[href="/"]');
    expect(headerBrand).toBeTruthy();
    expect(headerBrand?.getAttribute('aria-hidden')).toBe('true');
    expect(headerBrand?.className).toContain('opacity-0');

    Object.defineProperty(window, 'scrollY', { value: 200, writable: true, configurable: true });
    fireEvent.scroll(window);

    expect(headerBrand?.getAttribute('aria-hidden')).toBe('false');
    expect(headerBrand?.className).toContain('opacity-100');

    Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
    fireEvent.scroll(window);

    expect(headerBrand?.getAttribute('aria-hidden')).toBe('true');
  });

  it('shows the header brand immediately on subpages', () => {
    Object.defineProperty(window, 'scrollY', { value: 0, writable: true, configurable: true });
    render(
      <MemoryRouter initialEntries={['/writing/thermodynamic-imperative']}>
        <App />
      </MemoryRouter>
    );

    const headerBrand = document.querySelector('header a[href="/"]');
    expect(headerBrand).toBeTruthy();
    expect(headerBrand?.getAttribute('aria-hidden')).toBe('false');
    expect(headerBrand?.className).toContain('opacity-100');
  });

  it('renders Web Utilities section', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(screen.getAllByText('Web Utilities').length).toBeGreaterThan(0);
  });

  it('renders Projects section with GitHub repo widgets', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Projects' })).toBeTruthy();
    expect(screen.getByText('OSViewr')).toBeTruthy();
    expect(screen.getByText('DeepSeek R1 Chat')).toBeTruthy();
  });

  it('renders Writing section with the essays', () => {
    render(
      <MemoryRouter>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 2, name: 'Writing' })).toBeTruthy();
    expect(screen.getByText(/Beyond the Prompt: Training Judgment When First Drafts Are Free/)).toBeTruthy();
    expect(screen.getByText(/The Thermodynamic Imperative/)).toBeTruthy();
  });

  it('renders the Thermodynamic Imperative essay page', () => {
    render(
      <MemoryRouter initialEntries={['/writing/thermodynamic-imperative']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /The Thermodynamic Imperative/ })).toBeTruthy();
    expect(screen.getByText(/how the universe spends its free energy/)).toBeTruthy();
  });

  it('renders the Beyond the Prompt essay page', () => {
    render(
      <MemoryRouter initialEntries={['/writing/beyond-the-prompt']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /Beyond the Prompt/ })).toBeTruthy();
    expect(screen.getByText(/The Paradox of Skipping the Reps/)).toBeTruthy();
    expect(screen.getByText(/Four Changes Worth Making/)).toBeTruthy();
  });

  it('renders The AUC Trap interactive simulation page', () => {
    render(
      <MemoryRouter initialEntries={['/projects/auc-trap']}>
        <App />
      </MemoryRouter>
    );
    expect(screen.getByRole('heading', { level: 1, name: /The AUC Trap/ })).toBeTruthy();
    expect(screen.getByText(/Reliability Diagram \(10 Deciles\)/)).toBeTruthy();
    expect(screen.getByText(/Why AUC Never Notices When You Break Bidding/)).toBeTruthy();
  });
});

describe('AUC Trap simulation math', () => {
  it('keeps ROC-AUC invariant under 10x downsampling while net profit drops and recovers with prior fix', async () => {
    const { DEFAULT_DATASET, BASELINE_PARAMS, evaluateSimulation } = await import('./auc-trap/simulation');
    const base = evaluateSimulation(DEFAULT_DATASET, BASELINE_PARAMS);
    const downsampled = evaluateSimulation(DEFAULT_DATASET, {
      ...BASELINE_PARAMS,
      downsampleFactor: 10,
      applyPriorCorrection: false,
    });
    const fixed = evaluateSimulation(DEFAULT_DATASET, {
      ...BASELINE_PARAMS,
      downsampleFactor: 10,
      applyPriorCorrection: true,
    });

    expect(downsampled.rocAuc).toBeCloseTo(base.rocAuc, 5);
    expect(downsampled.netProfit).toBeLessThan(0);
    expect(base.netProfit).toBeGreaterThan(0);
    expect(fixed.netProfit).toBeCloseTo(base.netProfit, 5);
  });
});
