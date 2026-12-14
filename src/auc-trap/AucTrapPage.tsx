import React, { useEffect, useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Check, Github, Link2, RotateCcw } from 'lucide-react';
import { ThemeMode } from '../types';
import {
  BASELINE_METRICS,
  BASELINE_PARAMS,
  CLICK_VALUE,
  DEFAULT_DATASET,
  SimulationParams,
  evaluateSimulation,
} from './simulation';

interface AucTrapPageProps {
  theme: ThemeMode;
}

interface Preset {
  id: string;
  label: string;
  params: SimulationParams;
}

const PRESETS: Preset[] = [
  {
    id: 'baseline',
    label: 'Calibrated',
    params: { downsampleFactor: 1, applyPriorCorrection: false, temperature: 1.0, logitShift: 0.0 },
  },
  {
    id: 'downsample-bug',
    label: '10× Downsampled (No Fix)',
    params: { downsampleFactor: 10, applyPriorCorrection: false, temperature: 1.0, logitShift: 0.0 },
  },
  {
    id: 'downsample-fixed',
    label: '10× Downsampled (Fixed)',
    params: { downsampleFactor: 10, applyPriorCorrection: true, temperature: 1.0, logitShift: 0.0 },
  },
  {
    id: 'overconfident',
    label: 'Overconfident (T = 0.45)',
    params: { downsampleFactor: 1, applyPriorCorrection: false, temperature: 0.45, logitShift: 0.0 },
  },
  {
    id: 'underbid-drift',
    label: 'Underbidding Drift',
    params: { downsampleFactor: 1, applyPriorCorrection: false, temperature: 1.0, logitShift: -1.1 },
  },
];

function formatMoney(val: number): string {
  const sign = val < 0 ? '-' : val > 0 ? '+' : '';
  return `${sign}$${Math.abs(val).toFixed(2)}`;
}

export const AucTrapPage: React.FC<AucTrapPageProps> = ({ theme }) => {
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  const [params, setParams] = useState<SimulationParams>(PRESETS[1].params);
  const [hoveredBin, setHoveredBin] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      window.scrollTo(0, 0);
    } catch {
      // Ignore in test environments
    }
    document.title = 'The AUC Trap: Calibration vs. Ranking in Ads Bidding — Vijai Rangan';
    return () => {
      document.title = 'Vijai Rangan';
    };
  }, []);

  const metrics = useMemo(
    () => evaluateSimulation(DEFAULT_DATASET, params, BASELINE_METRICS.netProfit),
    [params]
  );

  const isDistorted =
    (!params.applyPriorCorrection && params.downsampleFactor !== 1) ||
    Math.abs(params.temperature - 1.0) > 0.01 ||
    Math.abs(params.logitShift) > 0.01;

  const isCalibrated = Math.abs(metrics.calibrationRatio - 1) <= 0.12 && metrics.ece <= 0.018;

  const handleBackToWriting = () => {
    navigate('/');
    setTimeout(() => {
      document.getElementById('writing')?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const handleJumpToWriteup = () => {
    document.getElementById('auc-writeup')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard errors
    }
  };

  // Reliability diagram coordinate helpers
  const maxAxisProb = useMemo(() => {
    let maxVal = 0.25;
    for (const bin of metrics.bins) {
      maxVal = Math.max(maxVal, bin.avgPred, bin.avgActual);
    }
    // Round up cleanly to nearest 0.1 or 1.0
    if (maxVal >= 0.85) return 1.0;
    return Math.min(1.0, Math.ceil(maxVal * 10) / 10);
  }, [metrics.bins]);

  const cardSurface = isDark
    ? 'bg-[#121215] border-zinc-800'
    : 'bg-[#f5f0e6] border-[#d8cfbe]';

  const subtleSurface = isDark
    ? 'bg-zinc-900/80 border-zinc-800'
    : 'bg-[#ebe4d6] border-[#d8cfbe]';

  const maxBarValue = Math.max(metrics.totalValue, metrics.totalSpend, 1);

  return (
    <article className="px-4 sm:px-8 py-10 sm:py-12 max-w-4xl mx-auto animate-fade-in">
      {/* Top nav row */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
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

        <div className="flex items-center gap-2">
          <a
            href="https://github.com/vijaik2k7/auc-trap"
            target="_blank"
            rel="noopener noreferrer"
            className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-2 rounded-xl border transition-colors ${
              isDark
                ? 'border-zinc-800 hover:border-[#EA832B]/50 text-zinc-400 hover:text-white bg-zinc-900/50'
                : 'border-[#d8cfbe] hover:border-[#EA832B] text-stone-600 hover:text-stone-900 bg-[#f4efe6]'
            }`}
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub Repo</span>
          </a>

          <button
            type="button"
            onClick={handleCopyLink}
            className={`inline-flex items-center gap-1.5 text-xs font-mono px-3 py-2 rounded-xl border transition-colors ${
              isDark
                ? 'border-zinc-800 hover:border-[#EA832B]/50 text-zinc-400 hover:text-white bg-zinc-900/50'
                : 'border-[#d8cfbe] hover:border-[#EA832B] text-stone-600 hover:text-stone-900 bg-[#f4efe6]'
            }`}
            aria-label="Copy link to simulation"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#EA832B]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Link2 className="w-3.5 h-3.5" />
                <span>Share</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Header */}
      <header className="mb-8">
        <div className="flex flex-wrap items-center gap-2 mb-3">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-medium px-2.5 py-0.5 rounded-full border ${
              isDark
                ? 'bg-zinc-900 border-zinc-800 text-zinc-300'
                : 'bg-[#e8e2d4] border-[#d8cfbe] text-stone-800'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-[#EA832B]" />
            Interactive Simulation + Write-Up
          </span>
          <span className={`text-xs font-mono ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
            Ads &amp; ML Systems • 4 min read
          </span>
          <button
            type="button"
            onClick={handleJumpToWriteup}
            className={`text-xs font-mono underline underline-offset-4 transition-colors ${
              isDark ? 'text-[#EA832B] hover:text-amber-400' : 'text-[#D6721C] hover:text-[#EA832B]'
            }`}
          >
            Jump to write-up ↓
          </button>
        </div>

        <h1
          className={`text-3xl sm:text-4xl font-display font-bold tracking-tight leading-tight mb-3 ${
            isDark ? 'text-white' : 'text-stone-900'
          }`}
        >
          The AUC Trap: Calibration vs. Ranking in Ads Bidding
        </h1>

        <p className={`text-base sm:text-lg leading-relaxed max-w-3xl ${isDark ? 'text-zinc-400' : 'text-stone-700'}`}>
          A pCTR model can keep an identical ROC-AUC while quietly losing money on every auction. Drag the sliders below
          to distort the model&apos;s probabilities and watch ranking stay frozen while profit collapses.
        </p>
      </header>

      {/* Interactive Simulation Box */}
      <section
        aria-label="Interactive Auction Calibration Simulator"
        className={`rounded-2xl border p-4 sm:p-6 mb-12 ${cardSurface}`}
      >
        {/* Presets */}
        <div className={`flex flex-wrap items-center justify-between gap-2 pb-4 mb-5 border-b ${isDark ? 'border-zinc-800' : 'border-[#d8cfbe]'}`}>
          <div className="flex flex-wrap items-center gap-1.5">
            {PRESETS.map((preset) => {
              const active =
                params.downsampleFactor === preset.params.downsampleFactor &&
                params.applyPriorCorrection === preset.params.applyPriorCorrection &&
                Math.abs(params.temperature - preset.params.temperature) < 0.01 &&
                Math.abs(params.logitShift - preset.params.logitShift) < 0.01;
              return (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => setParams(preset.params)}
                  className={`text-[11px] font-mono px-2.5 py-1.5 rounded-lg border transition-all ${
                    active
                      ? 'bg-[#EA832B] border-[#EA832B] text-white font-semibold'
                      : isDark
                        ? 'bg-zinc-900 border-zinc-800 text-zinc-300 hover:border-[#EA832B]/60'
                        : 'bg-[#eee8dd] border-[#d8cfbe] text-stone-700 hover:border-[#EA832B]'
                  }`}
                >
                  {preset.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setParams(BASELINE_PARAMS)}
            className={`inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1.5 rounded-lg border transition-colors ${
              isDark
                ? 'border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                : 'border-[#d8cfbe] text-stone-600 hover:text-stone-900 hover:border-stone-400'
            }`}
            title="Reset to calibrated baseline"
          >
            <RotateCcw className="w-3 h-3" />
            <span>Reset</span>
          </button>
        </div>

        {/* KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          {/* ROC-AUC */}
          <div className={`rounded-xl border p-3.5 ${subtleSurface}`}>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className={`text-[11px] font-mono uppercase tracking-wide whitespace-nowrap ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
                ROC-AUC
              </span>
              {isDistorted && (
                <span className="text-[9px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded bg-[#EA832B]/15 text-[#EA832B]">
                  Frozen
                </span>
              )}
            </div>
            <div className={`text-2xl font-display font-bold tabular-nums ${isDark ? 'text-white' : 'text-stone-900'}`}>
              {metrics.rocAuc.toFixed(3)}
            </div>
            <div className={`text-[11px] font-mono mt-0.5 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
              Baseline: {BASELINE_METRICS.rocAuc.toFixed(3)}
            </div>
          </div>

          {/* Calibration Ratio */}
          <div className={`rounded-xl border p-3.5 ${subtleSurface}`}>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className={`text-[11px] font-mono uppercase tracking-wide whitespace-nowrap ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
                Calibration
              </span>
              <span
                className={`text-[9px] font-mono font-semibold uppercase px-1.5 py-0.5 rounded ${
                  isCalibrated
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : 'bg-rose-500/15 text-rose-500'
                }`}
              >
                {isCalibrated ? 'Calibrated' : metrics.calibrationRatio > 1 ? 'Overbid' : 'Underbid'}
              </span>
            </div>
            <div
              className={`text-2xl font-display font-bold tabular-nums ${
                isCalibrated
                  ? isDark
                    ? 'text-emerald-400'
                    : 'text-emerald-700'
                  : isDark
                    ? 'text-rose-400'
                    : 'text-rose-700'
              }`}
            >
              {metrics.calibrationRatio.toFixed(2)}×
            </div>
            <div className={`text-[11px] font-mono mt-0.5 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
              {(metrics.avgPredictedCtr * 100).toFixed(1)}% vs {(metrics.actualCtr * 100).toFixed(1)}% CTR
            </div>
          </div>

          {/* Normalized Entropy */}
          <div className={`rounded-xl border p-3.5 ${subtleSurface}`}>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className={`text-[11px] font-mono uppercase tracking-wide ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
                Norm. Entropy
              </span>
            </div>
            <div
              className={`text-2xl font-display font-bold tabular-nums ${
                metrics.normalizedEntropy <= 0.9
                  ? isDark
                    ? 'text-white'
                    : 'text-stone-900'
                  : isDark
                    ? 'text-rose-400'
                    : 'text-rose-700'
              }`}
            >
              {metrics.normalizedEntropy.toFixed(2)}
            </div>
            <div className={`text-[11px] font-mono mt-0.5 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
              Log-loss: {metrics.logLoss.toFixed(3)}
            </div>
          </div>

          {/* Net Auction Profit */}
          <div className={`rounded-xl border p-3.5 ${subtleSurface}`}>
            <div className="flex items-center justify-between gap-1 mb-1">
              <span className={`text-[11px] font-mono uppercase tracking-wide ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
                Net Profit
              </span>
            </div>
            <div
              className={`text-2xl font-display font-bold tabular-nums ${
                metrics.netProfit >= BASELINE_METRICS.netProfit * 0.85
                  ? isDark
                    ? 'text-emerald-400'
                    : 'text-emerald-700'
                  : metrics.netProfit >= 0
                    ? 'text-[#EA832B]'
                    : isDark
                      ? 'text-rose-400'
                      : 'text-rose-700'
              }`}
            >
              {formatMoney(metrics.netProfit)}
            </div>
            <div className={`text-[11px] font-mono mt-0.5 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
              Win rate: {(metrics.winRate * 100).toFixed(0)}% (best {formatMoney(BASELINE_METRICS.netProfit)})
            </div>
          </div>
        </div>

        {/* Sliders */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          {/* Control 1: Negative Downsampling */}
          <div className={`rounded-xl border p-3.5 ${subtleSurface}`}>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="downsample-slider" className={`text-xs font-mono font-semibold ${isDark ? 'text-zinc-200' : 'text-stone-800'}`}>
                Negative Downsampling
              </label>
              <span className="text-xs font-mono font-semibold text-[#EA832B] tabular-nums">
                {params.downsampleFactor}×
              </span>
            </div>
            <input
              id="downsample-slider"
              type="range"
              min={1}
              max={20}
              step={1}
              value={params.downsampleFactor}
              onChange={(e) => setParams((p) => ({ ...p, downsampleFactor: Number(e.target.value) }))}
              className="w-full accent-[#EA832B] cursor-pointer"
            />
            <label className="mt-2.5 flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={params.applyPriorCorrection}
                onChange={(e) => setParams((p) => ({ ...p, applyPriorCorrection: e.target.checked }))}
                className="accent-[#EA832B] rounded cursor-pointer"
              />
              <span className={`text-[11px] font-mono ${isDark ? 'text-zinc-300' : 'text-stone-700'}`}>
                Apply prior fix (−ln {params.downsampleFactor})
              </span>
            </label>
          </div>

          {/* Control 2: Temperature Scaling */}
          <div className={`rounded-xl border p-3.5 ${subtleSurface}`}>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="temp-slider" className={`text-xs font-mono font-semibold ${isDark ? 'text-zinc-200' : 'text-stone-800'}`}>
                Temperature (T)
              </label>
              <span className="text-xs font-mono font-semibold text-[#EA832B] tabular-nums">
                {params.temperature.toFixed(2)}
              </span>
            </div>
            <input
              id="temp-slider"
              type="range"
              min={0.35}
              max={2.5}
              step={0.05}
              value={params.temperature}
              onChange={(e) => setParams((p) => ({ ...p, temperature: Number(e.target.value) }))}
              className="w-full accent-[#EA832B] cursor-pointer"
            />
            <p className={`text-[11px] font-mono mt-2 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
              {params.temperature < 0.95
                ? 'Sharper logits → overconfident'
                : params.temperature > 1.05
                  ? 'Flatter logits → pushes toward 50%'
                  : 'Neutral temperature (1.00)'}
            </p>
          </div>

          {/* Control 3: Traffic / Seasonal Drift */}
          <div className={`rounded-xl border p-3.5 ${subtleSurface}`}>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="drift-slider" className={`text-xs font-mono font-semibold ${isDark ? 'text-zinc-200' : 'text-stone-800'}`}>
                Logit Drift (δ)
              </label>
              <span className="text-xs font-mono font-semibold text-[#EA832B] tabular-nums">
                {params.logitShift >= 0 ? '+' : ''}
                {params.logitShift.toFixed(2)}
              </span>
            </div>
            <input
              id="drift-slider"
              type="range"
              min={-2.0}
              max={2.0}
              step={0.1}
              value={params.logitShift}
              onChange={(e) => setParams((p) => ({ ...p, logitShift: Number(e.target.value) }))}
              className="w-full accent-[#EA832B] cursor-pointer"
            />
            <p className={`text-[11px] font-mono mt-2 ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
              Simulates seasonal or traffic CTR shift
            </p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Chart 1: Reliability Diagram */}
          <div className={`rounded-xl border p-4 ${subtleSurface}`}>
            <div className="flex items-center justify-between mb-2">
              <h3 className={`text-xs font-mono font-semibold uppercase tracking-wide ${isDark ? 'text-zinc-300' : 'text-stone-700'}`}>
                Reliability Diagram (10 Deciles)
              </h3>
              <span className={`text-[11px] font-mono ${isDark ? 'text-zinc-500' : 'text-stone-500'}`}>
                ECE: {(metrics.ece * 100).toFixed(2)}%
              </span>
            </div>

            <svg viewBox="0 0 320 220" className="w-full h-auto" role="img" aria-label="Calibration reliability diagram">
              {/* Plot area: x 44..304 (260px), y 16..182 (166px) */}
              {[0, 0.25, 0.5, 0.75, 1].map((frac) => {
                const y = 182 - frac * 166;
                const x = 44 + frac * 260;
                const val = Math.round(frac * maxAxisProb * 100);
                return (
                  <g key={frac}>
                    <line
                      x1={44}
                      y1={y}
                      x2={304}
                      y2={y}
                      stroke={isDark ? '#27272a' : '#d8cfbe'}
                      strokeWidth="1"
                    />
                    <text
                      x={38}
                      y={y + 3}
                      textAnchor="end"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                      fill={isDark ? '#71717a' : '#78716c'}
                    >
                      {val}%
                    </text>
                    <text
                      x={x}
                      y={196}
                      textAnchor="middle"
                      fontSize="9"
                      fontFamily="JetBrains Mono, monospace"
                      fill={isDark ? '#71717a' : '#78716c'}
                    >
                      {val}%
                    </text>
                  </g>
                );
              })}

              {/* Perfect calibration diagonal */}
              <line
                x1={44}
                y1={182}
                x2={304}
                y2={16}
                stroke={isDark ? '#52525b' : '#a8a29e'}
                strokeWidth="1.4"
                strokeDasharray="4 4"
              />
              <text
                x={252}
                y={24}
                textAnchor="end"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                fill={isDark ? '#71717a' : '#78716c'}
              >
                Perfect calibration
              </text>

              {/* Calibration polyline */}
              <polyline
                fill="none"
                stroke="#EA832B"
                strokeWidth="2.2"
                strokeLinejoin="round"
                points={metrics.bins
                  .map((b) => {
                    const x = 44 + (Math.min(b.avgPred, maxAxisProb) / maxAxisProb) * 260;
                    const y = 182 - (Math.min(b.avgActual, maxAxisProb) / maxAxisProb) * 166;
                    return `${x.toFixed(1)},${y.toFixed(1)}`;
                  })
                  .join(' ')}
              />

              {/* Bin points */}
              {metrics.bins.map((b) => {
                const x = 44 + (Math.min(b.avgPred, maxAxisProb) / maxAxisProb) * 260;
                const y = 182 - (Math.min(b.avgActual, maxAxisProb) / maxAxisProb) * 166;
                const active = hoveredBin === b.index;
                return (
                  <circle
                    key={b.index}
                    cx={x}
                    cy={y}
                    r={active ? 5.5 : 3.8}
                    fill="#EA832B"
                    stroke={isDark ? '#121215' : '#f5f0e6'}
                    strokeWidth="1.5"
                    className="cursor-pointer transition-all"
                    onMouseEnter={() => setHoveredBin(b.index)}
                    onMouseLeave={() => setHoveredBin(null)}
                  />
                );
              })}

              {/* Axis titles */}
              <text
                x={174}
                y={213}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fill={isDark ? '#a1a1aa' : '#57534e'}
              >
                Predicted pCTR
              </text>
              <text
                x={12}
                y={99}
                textAnchor="middle"
                fontSize="9.5"
                fontFamily="JetBrains Mono, monospace"
                fill={isDark ? '#a1a1aa' : '#57534e'}
                transform="rotate(-90 12 99)"
              >
                Actual CTR
              </text>
            </svg>

            <div className={`text-[11px] font-mono mt-1 min-h-[18px] ${isDark ? 'text-zinc-400' : 'text-stone-600'}`}>
              {hoveredBin !== null ? (
                <>
                  Decile {hoveredBin + 1}: Pred{' '}
                  <strong className="text-[#EA832B]">{(metrics.bins[hoveredBin].avgPred * 100).toFixed(1)}%</strong> vs.
                  Actual <strong>{(metrics.bins[hoveredBin].avgActual * 100).toFixed(1)}%</strong>
                </>
              ) : (
                'Hover a point to inspect bin calibration.'
              )}
            </div>
          </div>

          {/* Chart 2: Frozen ROC + Spend vs Value */}
          <div className={`rounded-xl border p-4 flex flex-col justify-between ${subtleSurface}`}>
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className={`text-xs font-mono font-semibold uppercase tracking-wide ${isDark ? 'text-zinc-300' : 'text-stone-700'}`}>
                  ROC Curve (Ranking)
                </h3>
                <span className="text-[11px] font-mono text-[#EA832B] font-semibold">
                  AUC = {metrics.rocAuc.toFixed(3)}
                </span>
              </div>

              <svg viewBox="0 0 320 135" className="w-full h-auto" role="img" aria-label="ROC curve showing invariant ranking">
                {/* Plot area: x 36..304 (268px), y 10..112 (102px) */}
                <rect
                  x={36}
                  y={10}
                  width={268}
                  height={102}
                  fill="none"
                  stroke={isDark ? '#27272a' : '#d8cfbe'}
                  strokeWidth="1"
                />
                <line
                  x1={36}
                  y1={112}
                  x2={304}
                  y2={10}
                  stroke={isDark ? '#3f3f46' : '#c7bda9'}
                  strokeWidth="1"
                  strokeDasharray="3 3"
                />
                <path
                  d={
                    metrics.rocCurve
                      .map((pt, i) => {
                        const x = 36 + pt.fpr * 268;
                        const y = 112 - pt.tpr * 102;
                        return `${i === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`;
                      })
                      .join(' ') + ' L304,112 Z'
                  }
                  fill="#EA832B"
                  opacity="0.14"
                />
                <polyline
                  fill="none"
                  stroke="#EA832B"
                  strokeWidth="2.2"
                  points={metrics.rocCurve
                    .map((pt) => `${(36 + pt.fpr * 268).toFixed(1)},${(112 - pt.tpr * 102).toFixed(1)}`)
                    .join(' ')}
                />
                <text
                  x={296}
                  y={104}
                  textAnchor="end"
                  fontSize="8.5"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isDark ? '#a1a1aa' : '#57534e'}
                >
                  Order unchanged across all sliders
                </text>
                <text
                  x={170}
                  y={128}
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="JetBrains Mono, monospace"
                  fill={isDark ? '#71717a' : '#78716c'}
                >
                  False Positive Rate →
                </text>
              </svg>
            </div>

            {/* Spend vs Value Bar Comparison */}
            <div className={`mt-3 pt-3 border-t ${isDark ? 'border-zinc-800' : 'border-[#d8cfbe]'}`}>
              <div className="flex items-center justify-between text-[11px] font-mono mb-2">
                <span className={isDark ? 'text-zinc-300' : 'text-stone-700'}>
                  Second-Price Auction ({metrics.totalImpressions.toLocaleString()} imp., ${CLICK_VALUE.toFixed(2)}/click)
                </span>
              </div>

              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className={isDark ? 'text-zinc-400' : 'text-stone-600'}>True Value Won</span>
                    <span className={isDark ? 'text-emerald-400' : 'text-emerald-700'}>
                      ${metrics.totalValue.toFixed(2)}
                    </span>
                  </div>
                  <div className={`h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-zinc-800' : 'bg-[#dcd4c4]'}`}>
                    <div
                      className="h-full rounded-full bg-emerald-500 transition-all duration-200"
                      style={{ width: `${(metrics.totalValue / maxBarValue) * 100}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1">
                    <span className={isDark ? 'text-zinc-400' : 'text-stone-600'}>Ad Spend Paid</span>
                    <span
                      className={
                        metrics.totalSpend > metrics.totalValue
                          ? isDark
                            ? 'text-rose-400'
                            : 'text-rose-700'
                          : isDark
                            ? 'text-zinc-200'
                            : 'text-stone-800'
                      }
                    >
                      ${metrics.totalSpend.toFixed(2)}
                    </span>
                  </div>
                  <div className={`h-2.5 rounded-full overflow-hidden ${isDark ? 'bg-zinc-800' : 'bg-[#dcd4c4]'}`}>
                    <div
                      className={`h-full rounded-full transition-all duration-200 ${
                        metrics.totalSpend > metrics.totalValue ? 'bg-rose-500' : 'bg-[#EA832B]'
                      }`}
                      style={{ width: `${(metrics.totalSpend / maxBarValue) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Write-Up Section */}
      <div
        id="auc-writeup"
        className={`scroll-mt-20 markdown-content article ${isDark ? 'text-zinc-300' : 'text-stone-800'}`}
      >
        <h2>Why AUC Never Notices When You Break Bidding</h2>
        <p>
          If you train a click-through-rate (pCTR) or conversion-rate (pCVR) model, ROC-AUC is usually the first number
          people check. It answers a clean question: <em>if I pick one impression that got a click and one that didn&apos;t,
          how often does my model score the click higher?</em>
        </p>
        <p>
          That only tests <strong>ordering</strong>. Multiply every predicted probability by 5, compress all scores into
          the range <code>[0.49, 0.51]</code>, or shift the log-odds by +2—as long as the transformation is strictly
          increasing, not a single pair of impressions swaps places. ROC-AUC stays frozen to the last decimal.
        </p>
        <p>
          In an organic feed, ordering is often enough. In an <strong>ad auction</strong>, it isn&apos;t—because your bid
          is a dollar amount computed directly from the probability: <code>bid = pCTR × value_per_click</code>. If your
          probabilities are wrong, your bids are wrong.
        </p>

        <h2>The #1 Production Culprit: Negative Downsampling</h2>
        <p>
          Real ad logs are overwhelmingly negative—often 97% to 99.9% non-clicks. To keep training fast and cheap, teams
          routinely keep 100% of clicks and only sample <code>1 / k</code> of the non-clicks (for example, 10× negative
          downsampling keeps 10% of negatives).
        </p>
        <p>
          The model trains cleanly and logs a great ROC-AUC. The catch is that its predicted probabilities are now
          calibrated to the <em>downsampled</em> world, where clicks look roughly 10× more common than they really are.
        </p>
        <p>
          Try clicking <strong>10× Downsampled (No Fix)</strong> above: ROC-AUC doesn&apos;t budge, yet average predicted
          CTR jumps far above actual CTR and net profit flips deeply negative. Because downsampling shifts log-odds by
          exactly <code>+ln(k)</code>, Bayes&apos; rule gives a one-line fix at serving time:
        </p>
        <pre>
          <code>logit(p_calibrated) = logit(p_raw) - ln(k)</code>
        </pre>
        <p>
          Toggle <strong>Apply prior fix</strong> back on, and the reliability curve snaps right onto the 45° diagonal
          while profit immediately recovers.
        </p>

        <h2>Adverse Selection: Why Overbidding Hurts Twice</h2>
        <p>
          In a second-price auction, bidding your true expected value <code>p_true × V</code> is optimal. You only win
          when the competing market bid is below your true value, so every won impression is profitable on average.
        </p>
        <p>
          Now watch what happens when your model over-predicts pCTR by 3×:
        </p>
        <ul>
          <li>
            On impressions you were already winning, you still pay the same market price—so overbidding gives you zero
            extra margin.
          </li>
          <li>
            Every <em>new</em> impression you start winning is one where the market price sits <strong>above</strong> your
            true value and <strong>below</strong> your inflated bid. You selectively win the exact auctions that lose
            money.
          </li>
        </ul>
        <p>
          Underbidding hurts too—just more quietly. Drag <strong>Logit Drift</strong> to <code>-1.1</code> and notice
          that ROI on the few auctions you still win looks great, while total profit collapses because you walked away
          from most of the profitable inventory.
        </p>

        <h2>What Ads Teams Actually Monitor</h2>
        <p>
          Ranking metrics still matter, because a better-ordered model separates high-intent impressions from low-intent
          ones. Just never ship a bidding model on AUC alone. Pair it with three calibration checks:
        </p>
        <ul>
          <li>
            <strong>Calibration Ratio (<code>Avg Pred / Actual</code>):</strong> Should stay close to <code>1.00×</code>{' '}
            not only globally, but across key slices (campaign, placement, country, and device).
          </li>
          <li>
            <strong>Normalized Cross-Entropy (NE):</strong> Log-loss divided by the entropy of the average CTR. Unlike
            AUC, NE penalizes both bad ranking <em>and</em> bad calibration—and anything above <code>1.0</code> is worse
            than predicting a flat constant.
          </li>
          <li>
            <strong>Reliability Diagrams:</strong> Global calibration can look fine at <code>1.00×</code> while
            over-predicting high-CTR traffic and under-predicting low-CTR traffic (try the{' '}
            <strong>Overconfident</strong> preset above). Checking decile bins catches that immediately.
          </li>
        </ul>
      </div>
    </article>
  );
};
