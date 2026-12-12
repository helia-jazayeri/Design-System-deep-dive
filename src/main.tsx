import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './styles/global.css';
import { I18nProvider } from './i18n';
import { ThemeProvider } from './theme';
import { SiteApp } from './site/SiteApp';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <I18nProvider>
        <SiteApp />
      </I18nProvider>
    </ThemeProvider>
  </StrictMode>,
);
