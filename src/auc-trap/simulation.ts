export interface Impression {
  id: number;
  baseLogit: number;
  trueProb: number;
  clicked: 0 | 1;
  marketBid: number; // Competing highest bid in a second-price auction ($)
}

export interface SimulationParams {
  downsampleFactor: number; // 1 to 20 (1 = no negative downsampling, 10 = keep 10% of negatives)
  applyPriorCorrection: boolean;
  temperature: number; // 0.35 to 2.5
  logitShift: number; // -2.0 to +2.0 (simulates traffic/seasonal CTR drift)
}

export interface CalibrationBin {
  index: number;
  count: number;
  avgPred: number;
  avgActual: number;
}

export interface RocPoint {
  fpr: number;
  tpr: number;
}

export interface SimulationMetrics {
  rocAuc: number;
  baselineRocAuc: number;
  logLoss: number;
  normalizedEntropy: number; // Log-loss divided by baseline entropy of actual CTR
  avgPredictedCtr: number;
  actualCtr: number;
  calibrationRatio: number; // avgPredictedCtr / actualCtr (1.00 = ideal)
  ece: number; // Expected Calibration Error
  winRate: number;
  wins: number;
  totalImpressions: number;
  totalValue: number; // Expected true value of won impressions ($)
  totalSpend: number; // Second-price spend paid on won impressions ($)
  netProfit: number; // totalValue - totalSpend ($)
  baselineProfit: number; // Net profit of a perfectly calibrated model ($)
  roi: number; // netProfit / totalSpend (or 0 if spend == 0)
  bins: CalibrationBin[];
  rocCurve: RocPoint[];
}

export const CLICK_VALUE = 2.5; // $2.50 true value per click

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function boxMuller(rand: () => number): number {
  const u1 = Math.max(1e-10, rand());
  const u2 = rand();
  return Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
}

export function sigmoid(z: number): number {
  if (z >= 0) {
    const ez = Math.exp(-z);
    return 1 / (1 + ez);
  }
  const ez = Math.exp(z);
  return ez / (1 + ez);
}

function clampProb(p: number): number {
  return Math.min(1 - 1e-7, Math.max(1e-7, p));
}

export function generateDataset(count = 2400, seed = 4207): Impression[] {
  const rand = mulberry32(seed);
  const impressions: Impression[] = [];

  for (let i = 0; i < count; i++) {
    // True latent log-odds centered around ~5% average CTR with realistic spread
    const trueLogit = -3.35 + 1.35 * boxMuller(rand);
    const trueProb = sigmoid(trueLogit);
    const clicked: 0 | 1 = rand() < trueProb ? 1 : 0;

    // Competing market bid in a second-price auction: log-normal around true expected value
    const trueValue = trueProb * CLICK_VALUE;
    const marketNoise = Math.exp(0.05 + 0.55 * boxMuller(rand));
    const marketBid = Math.max(0.002, trueValue * marketNoise);

    impressions.push({
      id: i,
      baseLogit: trueLogit,
      trueProb,
      clicked,
      marketBid,
    });
  }

  return impressions;
}

export function computePredictedProb(baseLogit: number, params: SimulationParams): number {
  const effectiveDownsample = params.applyPriorCorrection ? 1 : params.downsampleFactor;
  const downsampledLogit = baseLogit + Math.log(effectiveDownsample);
  const scaledLogit = downsampledLogit / params.temperature + params.logitShift;
  return clampProb(sigmoid(scaledLogit));
}

function computeRoc(scored: { pred: number; clicked: 0 | 1 }[]): { auc: number; curve: RocPoint[] } {
  // Sort descending by predicted score
  const sorted = [...scored].sort((a, b) => b.pred - a.pred);
  let totalPos = 0;
  for (const item of sorted) {
    if (item.clicked === 1) totalPos++;
  }
  const totalNeg = sorted.length - totalPos;
  if (totalPos === 0 || totalNeg === 0) {
    return { auc: 0.5, curve: [{ fpr: 0, tpr: 0 }, { fpr: 1, tpr: 1 }] };
  }

  let tp = 0;
  let fp = 0;
  let prevTpr = 0;
  let prevFpr = 0;
  let auc = 0;

  const curve: RocPoint[] = [{ fpr: 0, tpr: 0 }];
  const sampleStep = Math.max(1, Math.floor(sorted.length / 60));

  for (let i = 0; i < sorted.length; i++) {
    if (sorted[i].clicked === 1) tp++;
    else fp++;

    const tpr = tp / totalPos;
    const fpr = fp / totalNeg;
    auc += (fpr - prevFpr) * (tpr + prevTpr) * 0.5;
    prevTpr = tpr;
    prevFpr = fpr;

    if ((i + 1) % sampleStep === 0 || i === sorted.length - 1) {
      curve.push({ fpr, tpr });
    }
  }

  return { auc, curve };
}

export function evaluateSimulation(
  dataset: Impression[],
  params: SimulationParams,
  baselineProfitOverride?: number
): SimulationMetrics {
  const n = dataset.length;
  let sumPred = 0;
  let sumActual = 0;
  let sumLogLoss = 0;
  let wins = 0;
  let totalValue = 0;
  let totalSpend = 0;

  const scored: { pred: number; clicked: 0 | 1 }[] = new Array(n);

  for (let i = 0; i < n; i++) {
    const imp = dataset[i];
    const pred = computePredictedProb(imp.baseLogit, params);
    scored[i] = { pred, clicked: imp.clicked };

    sumPred += pred;
    sumActual += imp.clicked;
    sumLogLoss += -(imp.clicked * Math.log(pred) + (1 - imp.clicked) * Math.log(1 - pred));

    // Second-price auction: bid expected value = pred * CLICK_VALUE
    const ourBid = pred * CLICK_VALUE;
    if (ourBid >= imp.marketBid) {
      wins++;
      totalValue += imp.trueProb * CLICK_VALUE;
      totalSpend += imp.marketBid;
    }
  }

  const avgPredictedCtr = sumPred / n;
  const actualCtr = sumActual / n;
  const logLoss = sumLogLoss / n;

  const pBar = clampProb(actualCtr);
  const baselineEntropy = -(pBar * Math.log(pBar) + (1 - pBar) * Math.log(1 - pBar));
  const normalizedEntropy = baselineEntropy > 0 ? logLoss / baselineEntropy : 1;

  // Quantile (decile) calibration bins
  const sortedByPred = [...scored].sort((a, b) => a.pred - b.pred);
  const numBins = 10;
  const bins: CalibrationBin[] = [];
  let ece = 0;

  for (let b = 0; b < numBins; b++) {
    const start = Math.floor((b * n) / numBins);
    const end = Math.floor(((b + 1) * n) / numBins);
    const slice = sortedByPred.slice(start, end);
    const count = slice.length;
    let binPred = 0;
    let binActual = 0;
    for (const item of slice) {
      binPred += item.pred;
      binActual += item.clicked;
    }
    const avgPred = count > 0 ? binPred / count : 0;
    const avgActual = count > 0 ? binActual / count : 0;
    ece += (count / n) * Math.abs(avgPred - avgActual);
    bins.push({ index: b, count, avgPred, avgActual });
  }

  const { auc, curve } = computeRoc(scored);
  const netProfit = totalValue - totalSpend;
  const roi = totalSpend > 0 ? netProfit / totalSpend : 0;

  return {
    rocAuc: auc,
    baselineRocAuc: auc,
    logLoss,
    normalizedEntropy,
    avgPredictedCtr,
    actualCtr,
    calibrationRatio: actualCtr > 0 ? avgPredictedCtr / actualCtr : 1,
    ece,
    winRate: wins / n,
    wins,
    totalImpressions: n,
    totalValue,
    totalSpend,
    netProfit,
    baselineProfit: baselineProfitOverride ?? netProfit,
    roi,
    bins,
    rocCurve: curve,
  };
}

export const DEFAULT_DATASET = generateDataset(2400, 4207);

export const BASELINE_PARAMS: SimulationParams = {
  downsampleFactor: 1,
  applyPriorCorrection: false,
  temperature: 1.0,
  logitShift: 0.0,
};

export const BASELINE_METRICS = evaluateSimulation(DEFAULT_DATASET, BASELINE_PARAMS);
