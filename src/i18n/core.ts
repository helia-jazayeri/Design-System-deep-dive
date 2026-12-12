/**
 * Language core with no React in it, so `format.ts`, selectors and the store can translate too.
 * The provider in `./I18nProvider.tsx` calls `setLang` before the tree renders.
 */
import { messages, type MessageKey } from './messages';
import { readStorage, writeStorage } from '../utils/storage';

export type Lang = 'en' | 'fa';

export interface LangInfo {
  /** Name of the language in that language, shown in the language picker. */
  nativeName: string;
  dir: 'ltr' | 'rtl';
  /** BCP 47 tag for `Intl`. Dates stay Gregorian in both languages, and amounts follow the store's currency (`src/data/currency.ts`). */
  locale: string;
}

export const LANGS: Record<Lang, LangInfo> = {
  en: { nativeName: 'English', dir: 'ltr', locale: 'en-US' },
  fa: { nativeName: 'فارسی', dir: 'rtl', locale: 'fa-IR-u-ca-gregory' },
};

export const LANG_KEY = 'paylo.lang';

export type Params = Record<string, string | number>;

function detectLang(): Lang {
  const saved = readStorage(LANG_KEY);
  if (saved === 'en' || saved === 'fa') return saved;
  return typeof navigator !== 'undefined' && navigator.language?.toLowerCase().startsWith('fa') ? 'fa' : 'en';
}

let current: Lang = detectLang();
const listeners = new Set<() => void>();

export const getLang = (): Lang => current;
export const getLocale = (): string => LANGS[current].locale;
export const getDir = (): 'ltr' | 'rtl' => LANGS[current].dir;

export function setLang(lang: Lang, options: { persist?: boolean } = {}) {
  if (lang === current) return;
  current = lang;
  if (options.persist !== false) writeStorage(LANG_KEY, lang);
  listeners.forEach((listener) => listener());
}

export function subscribeLang(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

const numberFormats = new Map<string, Intl.NumberFormat>();
const pluralRules = new Map<string, Intl.PluralRules>();

function formatNumber(value: number): string {
  const locale = getLocale();
  let format = numberFormats.get(locale);
  if (!format) {
    format = new Intl.NumberFormat(locale);
    numberFormats.set(locale, format);
  }
  return format.format(value);
}

function pluralCategory(count: number): 'one' | 'other' {
  const locale = getLocale();
  let rules = pluralRules.get(locale);
  if (!rules) {
    rules = new Intl.PluralRules(locale);
    pluralRules.set(locale, rules);
  }
  return rules.select(count) === 'one' ? 'one' : 'other';
}

/**
 * Looks a message up in the current language (English when a translation is missing).
 * `{name}` placeholders are replaced from `params`; numbers are formatted for the language.
 * A message written as `{ one, other }` picks its form from `params.count`.
 */
export function t(key: MessageKey, params?: Params): string {
  const entry = messages[current][key] ?? messages.en[key];
  if (entry === undefined) return key;
  const template = typeof entry === 'string' ? entry : entry[pluralCategory(Number(params?.count ?? 0))];
  if (!params) return template;
  return template.replace(/\{(\w+)\}/g, (match, name: string) => {
    const value = params[name];
    return value === undefined ? match : typeof value === 'number' ? formatNumber(value) : value;
  });
}

export type { MessageKey };
