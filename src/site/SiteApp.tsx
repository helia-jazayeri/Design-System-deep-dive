import { useEffect, useState } from 'react';
import { Icon, Logo, SegmentedControl, ToastProvider, type IconName } from '../components';
import { LANGS, LangBoundary, useI18n, type Lang } from '../i18n';
import { useTheme, type ThemePreference } from '../theme';
import { componentNames, guides } from './docs';
import { usePath } from './router';
import { Brand } from './pages/Brand';
import { Colors } from './pages/Colors';
import { ComponentsPage } from './pages/ComponentsPage';
import { ComponentDoc, Guide, NotFound } from './pages/DocPages';
import { IconsPage } from './pages/IconsPage';
import { Overview } from './pages/Overview';
import { Spacing } from './pages/Spacing';
import { Typography } from './pages/Typography';
import styles from './SiteApp.module.css';

interface NavItem {
  path: string;
  label: string;
  icon?: IconName;
}

interface NavGroup {
  title: string;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  { title: 'Start', items: [{ path: '/', label: 'Overview', icon: 'home' }] },
  {
    title: 'Foundations',
    items: [
      { path: '/colors', label: 'Colour', icon: 'dashboard' },
      { path: '/typography', label: 'Typography', icon: 'documentDownload' },
      { path: '/spacing', label: 'Spacing and radius', icon: 'sliders' },
      { path: '/icons', label: 'Icons', icon: 'search' },
      { path: '/brand', label: 'Brand', icon: 'badge24' },
    ],
  },
  {
    title: 'Components',
    items: [
      { path: '/components', label: 'Live components', icon: 'transfers' },
      { path: '/docs/README', label: 'Docs index', icon: 'receipt' },
    ],
  },
  { title: 'Guidelines', items: guides.map((guide) => ({ path: `/guide/${guide.slug}`, label: guide.title, icon: 'help' as const })) },
];

function renderPage(path: string) {
  switch (path) {
    case '/':
      return <Overview />;
    case '/colors':
      return <Colors />;
    case '/typography':
      return <Typography />;
    case '/spacing':
      return <Spacing />;
    case '/icons':
      return <IconsPage />;
    case '/brand':
      return <Brand />;
    case '/components':
      return <ComponentsPage />;
    default: {
      const doc = /^\/docs\/([\w-]+)$/.exec(path);
      if (doc) return <ComponentDoc name={doc[1]} />;
      const guide = /^\/guide\/([\w-]+)$/.exec(path);
      if (guide) return <Guide slug={guide[1]} />;
      return <NotFound what={path} />;
    }
  }
}

function pageTitle(path: string): string {
  const own = NAV.flatMap((group) => group.items).find((item) => item.path === path);
  const doc = /^\/docs\/([\w-]+)$/.exec(path);
  return `${own?.label ?? (doc ? doc[1] : 'Not found')} · Paylo Design System`;
}

function Controls() {
  const { lang, setLang } = useI18n();
  const { preference, setPreference } = useTheme();
  return (
    <div className={styles.controls}>
      <SegmentedControl<Lang> label="Language" value={lang} onChange={setLang} options={(Object.keys(LANGS) as Lang[]).map((value) => ({ value, label: LANGS[value].nativeName }))} />
      <SegmentedControl<ThemePreference>
        label="Theme"
        value={preference}
        onChange={setPreference}
        options={[
          { value: 'light', label: 'Light', icon: 'sun', isIconOnly: true },
          { value: 'dark', label: 'Dark', icon: 'moon', isIconOnly: true },
          { value: 'system', label: 'Device', icon: 'monitor', isIconOnly: true },
        ]}
      />
    </div>
  );
}

function SiteLayout() {
  const path = usePath();
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    setIsNavOpen(false);
    window.scrollTo({ top: 0 });
    document.title = pageTitle(path);
  }, [path]);

  useEffect(() => {
    if (!isNavOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setIsNavOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isNavOpen]);

  const inDocs = path.startsWith('/docs/');

  return (
    <div className={styles.layout} dir="ltr" lang="en">
      <a className={styles.skip} href="#content" onClick={(event) => (event.preventDefault(), document.getElementById('content')?.focus())}>
        Skip to content
      </a>
      <header className={styles.topbar}>
        <button type="button" className={styles.menuButton} aria-label="Menu" aria-expanded={isNavOpen} aria-controls="site-nav" onClick={() => setIsNavOpen((open) => !open)}>
          <Icon name="menu" size={20} />
        </button>
        <a className={styles.brand} href="#/">
          <Logo size={28} />
          <span>Paylo</span>
          <span className={styles.brandSub}>Design System</span>
        </a>
        <Controls />
      </header>

      <nav id="site-nav" className={styles.nav} data-open={isNavOpen || undefined} aria-label="Design system">
        {NAV.map((group) => (
          <div key={group.title} className={styles.group}>
            <p className={styles.groupTitle}>{group.title}</p>
            {group.items.map((item) => (
              <a key={item.path} href={`#${item.path}`} className={styles.link} aria-current={item.path === path || (item.path === '/docs/README' && inDocs && path === '/docs/README') ? 'page' : undefined}>
                {item.icon ? <Icon name={item.icon} size={18} /> : null}
                {item.label}
              </a>
            ))}
          </div>
        ))}
        <div className={styles.group}>
          <p className={styles.groupTitle}>Component docs</p>
          {componentNames.map((name) => (
            <a key={name} href={`#/docs/${name}`} className={styles.link} data-plain aria-current={path === `/docs/${name}` ? 'page' : undefined}>
              {name}
            </a>
          ))}
        </div>
      </nav>
      {isNavOpen ? <button type="button" className={styles.scrim} aria-label="Close menu" onClick={() => setIsNavOpen(false)} /> : null}

      <div id="content" className={styles.content} tabIndex={-1}>
        <LangBoundary>{renderPage(path)}</LangBoundary>
      </div>
    </div>
  );
}

export function SiteApp() {
  return (
    <ToastProvider>
      <SiteLayout />
    </ToastProvider>
  );
}
