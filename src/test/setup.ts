import '@testing-library/jest-dom/vitest';
import { setCurrency } from '../data/currency';
import { setLang } from '../i18n';

/** Every test starts in English, USD, with nothing saved. */
beforeEach(() => {
  window.localStorage.clear();
  window.location.hash = '';
  setLang('en');
  setCurrency('USD');
});
