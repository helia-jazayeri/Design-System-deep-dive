/**
 * The store's currency. All data is kept in US dollars; the chosen currency only changes how amounts are shown and typed
 * (`format.ts` converts on the way out, `fromDisplayAmount` on the way in). Rates are fixed demo values, not live ones.
 * No React in here, like `src/i18n/core.ts`: `useCurrency` in `./useCurrency.ts` is the hook.
 */
import { readStorage, writeStorage } from '../utils/storage';

export type CurrencyCode = 'USD' | 'EUR';

export interface CurrencyInfo {
  symbol: string;
  /** How much of this currency one US dollar buys (demo value). */
  rate: number;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyInfo> = {
  USD: { symbol: '$', rate: 1 },
  EUR: { symbol: '€', rate: 0.92 },
};

export const CURRENCY_CODES = Object.keys(CURRENCIES) as CurrencyCode[];
export const CURRENCY_KEY = 'paylo.currency';

function detectCurrency(): CurrencyCode {
  const saved = readStorage(CURRENCY_KEY);
  return saved === 'USD' || saved === 'EUR' ? saved : 'USD';
}

let current: CurrencyCode = detectCurrency();
const listeners = new Set<() => void>();

export const getCurrency = (): CurrencyCode => current;

export function setCurrency(code: CurrencyCode, options: { persist?: boolean } = {}) {
  if (code === current) return;
  current = code;
  if (options.persist !== false) writeStorage(CURRENCY_KEY, code);
  listeners.forEach((listener) => listener());
}

export function subscribeCurrency(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The currency after this one, so one button can step through them all. */
export const nextCurrency = (code: CurrencyCode = current): CurrencyCode => CURRENCY_CODES[(CURRENCY_CODES.indexOf(code) + 1) % CURRENCY_CODES.length];

const round = (value: number) => Math.round(value * 100) / 100;

/** A dollar amount in the store's currency, rounded to cents. */
export const toDisplayAmount = (usd: number): number => round(usd * CURRENCIES[current].rate);

/** An amount typed in the store's currency, as dollars (what the data keeps), rounded to cents. */
export const fromDisplayAmount = (value: number): number => round(value / CURRENCIES[current].rate);
