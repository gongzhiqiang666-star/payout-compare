export type SourceCurrency = 'USD' | 'EUR' | 'GBP';

export type TargetCurrency =
  | 'EUR'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'INR'
  | 'PHP'
  | 'BRL'
  | 'MXN'
  | 'CNY'
  | 'JPY'
  | 'USD';

export type CurrencyCode = SourceCurrency | TargetCurrency;

export interface CurrencyMeta {
  code: CurrencyCode;
  symbol: string;
  name: string;
  country: string;
  decimals: number;
  localRail: string;
}

export const SOURCE_CURRENCIES: readonly SourceCurrency[] = ['USD', 'EUR', 'GBP'] as const;

export const TARGET_CURRENCIES: readonly TargetCurrency[] = [
  'EUR',
  'GBP',
  'CAD',
  'AUD',
  'INR',
  'PHP',
  'BRL',
  'MXN',
  'CNY',
  'JPY',
  'USD',
] as const;

export const CURRENCIES: Record<CurrencyCode, CurrencyMeta> = {
  USD: {
    code: 'USD',
    symbol: '$',
    name: 'US Dollar',
    country: 'United States',
    decimals: 2,
    localRail: 'ACH / Fedwire',
  },
  EUR: {
    code: 'EUR',
    symbol: '€',
    name: 'Euro',
    country: 'Eurozone (EU)',
    decimals: 2,
    localRail: 'SEPA Instant',
  },
  GBP: {
    code: 'GBP',
    symbol: '£',
    name: 'British Pound',
    country: 'United Kingdom',
    decimals: 2,
    localRail: 'Faster Payments (FPS)',
  },
  CAD: {
    code: 'CAD',
    symbol: 'CA$',
    name: 'Canadian Dollar',
    country: 'Canada',
    decimals: 2,
    localRail: 'EFT / Interac',
  },
  AUD: {
    code: 'AUD',
    symbol: 'A$',
    name: 'Australian Dollar',
    country: 'Australia',
    decimals: 2,
    localRail: 'NPP / BSB Transfer',
  },
  INR: {
    code: 'INR',
    symbol: '₹',
    name: 'Indian Rupee',
    country: 'India',
    decimals: 2,
    localRail: 'IMPS / NEFT / UPI',
  },
  PHP: {
    code: 'PHP',
    symbol: '₱',
    name: 'Philippine Peso',
    country: 'Philippines',
    decimals: 2,
    localRail: 'InstaPay / PESONet',
  },
  BRL: {
    code: 'BRL',
    symbol: 'R$',
    name: 'Brazilian Real',
    country: 'Brazil',
    decimals: 2,
    localRail: 'PIX / TED',
  },
  MXN: {
    code: 'MXN',
    symbol: 'MX$',
    name: 'Mexican Peso',
    country: 'Mexico',
    decimals: 2,
    localRail: 'SPEI',
  },
  CNY: {
    code: 'CNY',
    symbol: '¥',
    name: 'Chinese Yuan',
    country: 'China',
    decimals: 2,
    localRail: 'UnionPay / Alipay / WeChat',
  },
  JPY: {
    code: 'JPY',
    symbol: '¥',
    name: 'Japanese Yen',
    country: 'Japan',
    decimals: 0,
    localRail: 'Zengin System',
  },
};

export const MAJOR_CURRENCIES: ReadonlySet<CurrencyCode> = new Set([
  'USD',
  'EUR',
  'GBP',
  'CAD',
  'AUD',
]);

export function formatMoney(
  amount: number,
  currency: CurrencyCode,
  options?: { compactDecimals?: boolean; showSign?: boolean },
): string {
  const meta = CURRENCIES[currency];
  const isNegative = amount < 0;
  const absAmount = Math.abs(amount);
  const decimals = options?.compactDecimals
    ? absAmount >= 1000
      ? 0
      : meta.decimals
    : meta.decimals;

  const formattedNumber = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(absAmount);

  const prefix = isNegative ? '-' : options?.showSign && amount > 0 ? '+' : '';
  return `${prefix}${meta.symbol}${formattedNumber}`;
}

export function formatRate(rate: number, targetCurrency?: CurrencyCode): string {
  if (!Number.isFinite(rate) || rate <= 0) return '—';
  if (targetCurrency === 'JPY' || rate >= 50) {
    return rate.toFixed(2);
  }
  if (rate >= 10) {
    return rate.toFixed(3);
  }
  return rate.toFixed(4);
}

export function formatPercent(value: number, decimals = 2): string {
  return `${value.toFixed(decimals)}%`;
}

export function getDefaultTargetForSource(source: SourceCurrency): TargetCurrency {
  return source === 'EUR' ? 'USD' : 'EUR';
}
