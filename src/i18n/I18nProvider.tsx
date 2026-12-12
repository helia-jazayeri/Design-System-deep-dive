import { Fragment, createContext, useCallback, useContext, useLayoutEffect, useMemo, useSyncExternalStore, type ReactNode } from 'react';
import { LANGS, getLang, setLang as setCoreLang, subscribeLang, t, type Lang } from './core';

interface I18nApi {
  lang: Lang;
  dir: 'ltr' | 'rtl';
  locale: string;
  setLang: (lang: Lang) => void;
  t: typeof t;
}

const I18nContext = createContext<I18nApi | null>(null);

/**
 * Holds the language and keeps `<html lang dir>` in step with it.
 * Wrap the screens in `<LangBoundary>` so everything redraws (and re-formats dates and amounts) when the language changes.
 */
export function I18nProvider({ children }: { children: ReactNode }) {
  const lang = useSyncExternalStore(subscribeLang, getLang, () => 'en' as Lang);
  const { dir, locale } = LANGS[lang];

  useLayoutEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang, dir]);

  const setLang = useCallback((next: Lang) => setCoreLang(next), []);
  const api = useMemo<I18nApi>(() => ({ lang, dir, locale, setLang, t }), [lang, dir, locale, setLang]);
  return <I18nContext.Provider value={api}>{children}</I18nContext.Provider>;
}

const fallback: I18nApi = { lang: 'en', dir: 'ltr', locale: LANGS.en.locale, setLang: setCoreLang, t };

/** Language, direction and `t`. Works without a provider (English), so components can be tested alone. */
export function useI18n(): I18nApi {
  return useContext(I18nContext) ?? fallback;
}

/** `const t = useT(); t('home.title')` */
export function useT(): typeof t {
  return useI18n().t;
}

/** Remounts its children when the language changes, so every formatted date, amount and label is rebuilt. */
export function LangBoundary({ children }: { children: ReactNode }) {
  const { lang } = useI18n();
  return <Fragment key={lang}>{children}</Fragment>;
}
