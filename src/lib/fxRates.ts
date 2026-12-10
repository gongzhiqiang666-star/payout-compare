import type { CurrencyCode } from './currencies';

export type UsdRateMap = Record<CurrencyCode, number>;

export interface FxRateSnapshot {
  /** Mid-market exchange rates relative to 1 USD */
  usdRates: UsdRateMap;
  /** Whether these rates were fetched live from Frankfurter (ECB) or come from the built-in fallback table */
  source: 'live' | 'fallback';
  /** ISO date string (YYYY-MM-DD) for the rate snapshot */
  asOfDate: string;
}

/**
 * Realistic mid-market fallback snapshot (1 USD -> currency).
 * Used immediately during SSR / initial paint and whenever offline or if Frankfurter API is unreachable.
 */
export const FALLBACK_USD_RATES: UsdRateMap = {
  USD: 1.0,
  EUR: 0.92,
  GBP: 0.79,
  CAD: 1.38,
  AUD: 1.54,
  INR: 85.5,
  PHP: 57.8,
  BRL: 5.75,
  MXN: 19.8,
  CNY: 7.25,
  JPY: 152.0,
};

export const FALLBACK_RATE_DATE = '2026-03-01';

export function getFallbackSnapshot(): FxRateSnapshot {
  return {
    usdRates: { ...FALLBACK_USD_RATES },
    source: 'fallback',
    asOfDate: FALLBACK_RATE_DATE,
  };
}

/**
 * Compute mid-market conversion rate from `from` -> `to` using USD-anchored rates.
 */
export function getMidMarketRate(
  from: CurrencyCode,
  to: CurrencyCode,
  usdRates: UsdRateMap = FALLBACK_USD_RATES,
): number {
  if (from === to) return 1;
  const fromPerUsd = usdRates[from];
  const toPerUsd = usdRates[to];
  if (!fromPerUsd || !toPerUsd || fromPerUsd <= 0 || toPerUsd <= 0) {
    throw new Error(`Invalid currency rate for pair ${from}->${to}`);
  }
  return toPerUsd / fromPerUsd;
}

/**
 * Convert an amount in USD into `targetCurrency` using the mid-market rate.
 */
export function convertUsdToCurrency(
  usdAmount: number,
  targetCurrency: CurrencyCode,
  usdRates: UsdRateMap = FALLBACK_USD_RATES,
): number {
  return usdAmount * getMidMarketRate('USD', targetCurrency, usdRates);
}

const FRANKFURTER_TARGETS = ['EUR', 'GBP', 'CAD', 'AUD', 'INR', 'PHP', 'BRL', 'MXN', 'CNY', 'JPY'];
const FRANKFURTER_URL = `https://api.frankfurter.app/latest?from=USD&to=${FRANKFURTER_TARGETS.join(',')}`;

interface FrankfurterResponse {
  amount: number;
  base: string;
  date: string;
  rates: Partial<Record<CurrencyCode, number>>;
}

let cachedSnapshot: { data: FxRateSnapshot; fetchedAt: number } | null = null;
const CACHE_TTL_MS = 15 * 60 * 1000;

export function clearFxRateCache(): void {
  cachedSnapshot = null;
}

export async function fetchLiveFxRates(
  fetchImpl: typeof fetch = fetch,
  timeoutMs = 4500,
): Promise<FxRateSnapshot> {
  if (cachedSnapshot && Date.now() - cachedSnapshot.fetchedAt < CACHE_TTL_MS) {
    return cachedSnapshot.data;
  }

  const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
  const timeoutId = controller
    ? setTimeout(() => {
        controller.abort();
      }, timeoutMs)
    : null;

  try {
    const response = await fetchImpl(FRANKFURTER_URL, {
      signal: controller?.signal,
      headers: { Accept: 'application/json' },
    });

    if (!response.ok) {
      return getFallbackSnapshot();
    }

    const payload = (await response.json()) as Partial<FrankfurterResponse>;
    if (!payload || !payload.rates || typeof payload.rates !== 'object') {
      return getFallbackSnapshot();
    }

    const mergedRates: UsdRateMap = { ...FALLBACK_USD_RATES };
    let validLiveCount = 0;

    for (const code of FRANKFURTER_TARGETS as CurrencyCode[]) {
      const rate = payload.rates[code];
      if (typeof rate === 'number' && Number.isFinite(rate) && rate > 0) {
        mergedRates[code] = rate;
        validLiveCount += 1;
      }
    }

    if (validLiveCount === 0) {
      return getFallbackSnapshot();
    }

    const snapshot: FxRateSnapshot = {
      usdRates: mergedRates,
      source: 'live',
      asOfDate: typeof payload.date === 'string' && payload.date ? payload.date : FALLBACK_RATE_DATE,
    };

    cachedSnapshot = { data: snapshot, fetchedAt: Date.now() };
    return snapshot;
  } catch {
    return getFallbackSnapshot();
  } finally {
    if (timeoutId !== null) {
      clearTimeout(timeoutId);
    }
  }
}
