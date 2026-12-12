/**
 * All formatting goes through Intl in the current language (en-US or fa-IR): amounts in the store's currency and Gregorian dates.
 * Formatters are built once per language and rebuilt when the language changes.
 */
import { getLocale, t } from '../i18n/core';
import { CURRENCIES, getCurrency, type CurrencyCode } from './currency';

function perLocale<T>(make: (locale: string) => T): () => T {
  const cache = new Map<string, T>();
  return () => {
    const locale = getLocale();
    let value = cache.get(locale);
    if (value === undefined) {
      value = make(locale);
      cache.set(locale, value);
    }
    return value;
  };
}

/** Like `perLocale`, and also rebuilt when the store's currency changes. */
function perLocaleAndCurrency<T>(make: (locale: string, currency: CurrencyCode) => T): () => T {
  const cache = new Map<string, T>();
  return () => {
    const locale = getLocale();
    const code = getCurrency();
    const key = `${locale}|${code}`;
    let value = cache.get(key);
    if (value === undefined) {
      value = make(locale, code);
      cache.set(key, value);
    }
    return value;
  };
}

const currency = perLocaleAndCurrency((l, c) => new Intl.NumberFormat(l, { style: 'currency', currency: c }));
const currencyWhole = perLocaleAndCurrency((l, c) => new Intl.NumberFormat(l, { style: 'currency', currency: c, maximumFractionDigits: 0 }));
const currencyCompact = perLocaleAndCurrency((l, c) => new Intl.NumberFormat(l, { style: 'currency', currency: c, notation: 'compact', maximumFractionDigits: 1 }));
const number = perLocale((l) => new Intl.NumberFormat(l));
const percent = perLocale((l) => new Intl.NumberFormat(l, { style: 'percent', maximumFractionDigits: 0 }));
const percentOne = perLocale((l) => new Intl.NumberFormat(l, { style: 'percent', minimumFractionDigits: 1, maximumFractionDigits: 1 }));
const dayMonth = perLocale((l) => new Intl.DateTimeFormat(l, { month: 'short', day: 'numeric' }));
const dayMonthYear = perLocale((l) => new Intl.DateTimeFormat(l, { month: 'short', day: 'numeric', year: 'numeric' }));
const monthName = perLocale((l) => new Intl.DateTimeFormat(l, { month: 'long' }));
const monthShort = perLocale((l) => new Intl.DateTimeFormat(l, { month: 'short' }));
const time = perLocale((l) => new Intl.DateTimeFormat(l, { hour: 'numeric', minute: '2-digit' }));
const weekday = perLocale((l) => new Intl.DateTimeFormat(l, { weekday: 'long' }));

/** Money. Data is in US dollars: these show it in the store's currency (see `currency.ts`), so `$8,240.50` or `€7,581.26`. */
const inStoreCurrency = (usd: number) => usd * CURRENCIES[getCurrency()].rate;
export const formatMoney = (value: number) => currency().format(inStoreCurrency(value));
export const formatMoneyWhole = (value: number) => currencyWhole().format(inStoreCurrency(value));
/** `$10.4K` for tight spaces such as chart labels. Small amounts stay whole (`$433`). */
export const formatMoneyShort = (value: number) => (Math.abs(inStoreCurrency(value)) >= 10000 ? currencyCompact().format(inStoreCurrency(value)) : currencyWhole().format(inStoreCurrency(value)));
export const formatCount = (value: number) => number().format(value);
/** One decimal, for rates that move slowly (`80.5%`). */
export const formatPercentPrecise = (value: number) => percentOne().format(value);
export const formatPercent = (value: number) => percent().format(value);
export const formatDay = (date: Date) => dayMonth().format(date);
export const formatDate = (date: Date) => dayMonthYear().format(date);
export const formatMonth = (date: Date) => monthName().format(date);
export const formatMonthShort = (date: Date) => monthShort().format(date);
export const formatTime = (date: Date) => time().format(date);
export const formatWeekday = (date: Date) => weekday().format(date);

export function startOfDay(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth(), date.getDate());
}

export function addDays(date: Date, days: number): Date {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

export function isSameDay(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
}

/** "Today, 2:02 PM", "Yesterday, 9:12 AM" or "Nov 24, 4:31 PM". */
export function formatWhen(date: Date, now: Date): string {
  if (isSameDay(date, now)) return t('format.whenToday', { time: formatTime(date) });
  if (isSameDay(date, addDays(now, -1))) return t('format.whenYesterday', { time: formatTime(date) });
  return t('format.whenOther', { day: formatDay(date), time: formatTime(date) });
}

/** "Today", "Yesterday" or "Nov 24". */
export function formatRelativeDay(date: Date, now: Date): string {
  if (isSameDay(date, now)) return t('format.today');
  if (isSameDay(date, addDays(now, -1))) return t('format.yesterday');
  if (isSameDay(date, addDays(now, 1))) return t('format.tomorrow');
  return formatDay(date);
}

/** Same as formatRelativeDay, for use inside a sentence: "Arrives tomorrow", "Sent Nov 24". */
export function formatRelativeDayInline(date: Date, now: Date): string {
  if (isSameDay(date, now)) return t('format.todayInline');
  if (isSameDay(date, addDays(now, -1))) return t('format.yesterdayInline');
  if (isSameDay(date, addDays(now, 1))) return t('format.tomorrowInline');
  return formatDay(date);
}

/** Short duration for "paid in": "4 min", "2 h", "3 days". */
export function formatDuration(ms: number): string {
  const minutes = Math.max(1, Math.round(ms / 60000));
  if (minutes < 60) return t('format.minutes', { count: minutes });
  const hours = Math.round(minutes / 60);
  if (hours < 48) return t('format.hours', { count: hours });
  return t('format.days', { count: Math.round(hours / 24) });
}

/** "Mina R." → "MR", "Sample Store" → "SS". Works for any script (Persian names give their first letters). */
export function initials(name: string | undefined): string {
  if (!name) return '?';
  const letters = name
    .split(/\s+/)
    .map((part) => Array.from(part.replace(/[^\p{L}]/gu, ''))[0] ?? '')
    .join('');
  return Array.from(letters).slice(0, 2).join('').toUpperCase() || '?';
}

/** "Today", "Yesterday" or "Wednesday, Nov 25", for day headings. */
export function formatDayHeading(date: Date, now: Date): string {
  if (isSameDay(date, now)) return t('format.dayHeadingToday', { day: formatDay(date) });
  if (isSameDay(date, addDays(now, -1))) return t('format.dayHeadingYesterday', { day: formatDay(date) });
  return t('format.dayHeadingOther', { weekday: formatWeekday(date), day: formatDay(date) });
}

/**
 * English-only helper kept for old call sites: "1 link" / "3 links".
 * New code writes a plural message instead (`{ one: '{count} link', other: '{count} links' }`).
 */
export function pluralize(count: number, singular: string, plural = `${singular}s`): string {
  return `${formatCount(count)} ${count === 1 ? singular : plural}`;
}

/** "Saturday, Nov 28, 2026 at 5:00 PM": when an in-person order is handed over. */
export function formatDeliveryTime(date: Date): string {
  return t('delivery.when', { weekday: formatWeekday(date), date: formatDate(date), time: formatTime(date) });
}

const pad = (value: number) => String(value).padStart(2, '0');

/** A Date as the value of `<input type="datetime-local">` (`2026-11-28T17:00`, local time). */
export function toDateTimeInput(date: Date): string {
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

/** The value of `<input type="datetime-local">` as a Date, or `undefined` when it is empty or not a real date. */
export function fromDateTimeInput(value: string): Date | undefined {
  if (!value) return undefined;
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? undefined : date;
}
