import { useEffect, useState } from 'react';
import { Icon, Logo, SegmentedControl, ToastProvider, type IconName } from '../components';
import { LANGS, LangBoundary, useI18n, type Lang } from '../i18n';
import { guideKey, useSiteT, type SiteKey, type SiteT } from './messages';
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
  label: SiteKey;
  icon?: IconName;
}

interface NavGroup {
  title: SiteKey;
  items: NavItem[];
}

const NAV: NavGroup[] = [
  { title: 'nav.start', items: [{ path: '/', label: 'nav.overview', icon: 'home' }] },
  {
    title: 'nav.foundations',
    items: [
      { path: '/colors', label: 'nav.colors', icon: 'eye' },
      { path: '/typography', label: 'nav.typography', icon: 'edit' },
      { path: '/spacing', label: 'nav.spacing', icon: 'sliders' },
      { path: '/icons', label: 'nav.icons', icon: 'search' },
      { path: '/brand', label: 'nav.brand', icon: 'badge24' },
    ],
  },
  {
    title: 'nav.components',
    items: [
      { path: '/components', label: 'nav.live', icon: 'transfers' },
      { path: '/docs/README', label: 'nav.docsIndex', icon: 'documentDownload' },
    ],
  },
  { title: 'nav.guidelines', items: guides.map((guide) => ({ path: `/guide/${guide.slug}`, label: guideKey(guide.slug, 'title') })) },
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

function pageTitle(path: string, t: SiteT): string {
  const own = NAV.flatMap((group) => group.items).find((item) => item.path === path);
  const doc = /^\/docs\/([\w-]+)$/.exec(path);
  const guide = /^\/guide\/([\w-]+)$/.exec(path);
  const title = own ? t(own.label) : doc ? doc[1] : guide ? t(guideKey(guide[1], 'title')) : t('site.notFoundTitle');
  return `${title} · ${t('site.titleSuffix')}`;
}

function Controls() {
  const { lang, setLang } = useI18n();
  const { preference, setPreference } = useTheme();
  const t = useSiteT();
  return (
    <div className={styles.controls}>
      <SegmentedControl<Lang> label={t('controls.language')} value={lang} onChange={setLang} options={(Object.keys(LANGS) as Lang[]).map((value) => ({ value, label: LANGS[value].nativeName }))} />
      <SegmentedControl<ThemePreference>
        label={t('controls.theme')}
        value={preference}
        onChange={setPreference}
        options={[
          { value: 'light', label: t('controls.light'), icon: 'sun', isIconOnly: true },
          { value: 'dark', label: t('controls.dark'), icon: 'moon', isIconOnly: true },
          { value: 'system', label: t('controls.device'), icon: 'monitor', isIconOnly: true },
        ]}
      />
    </div>
  );
}

function SiteLayout() {
  const path = usePath();
  const { lang, dir } = useI18n();
  const t = useSiteT();
  const [isNavOpen, setIsNavOpen] = useState(false);

  useEffect(() => {
    setIsNavOpen(false);
    window.scrollTo({ top: 0 });
    document.title = pageTitle(path, t);
  }, [path, lang]);

  useEffect(() => {
    if (!isNavOpen) return;
    const onKey = (event: KeyboardEvent) => event.key === 'Escape' && setIsNavOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isNavOpen]);

  const inDocs = path.startsWith('/docs/');

  return (
    <div className={styles.layout} dir={dir} lang={lang}>
      <a className={styles.skip} href="#content" onClick={(event) => (event.preventDefault(), document.getElementById('content')?.focus())}>
        {t('site.skip')}
      </a>
      <header className={styles.topbar}>
        <button type="button" className={styles.menuButton} aria-label={t('site.menu')} aria-expanded={isNavOpen} aria-controls="site-nav" onClick={() => setIsNavOpen((open) => !open)}>
          <Icon name="menu" size={20} />
        </button>
        <a className={styles.brand} href="#/">
          <Logo size={28} />
          <span>Paylo</span>
          <span className={styles.brandSub}>{t('site.brandSub')}</span>
        </a>
        <Controls />
      </header>

      <nav id="site-nav" className={styles.nav} data-open={isNavOpen || undefined} aria-label={t('site.navLabel')}>
        {NAV.map((group) => (
          <div key={group.title} className={styles.group}>
            <p className={styles.groupTitle}>{t(group.title)}</p>
            {group.items.map((item) => (
              <a key={item.path} href={`#${item.path}`} className={styles.link} aria-current={item.path === path || (item.path === '/docs/README' && inDocs && path === '/docs/README') ? 'page' : undefined}>
                {item.icon ? <Icon name={item.icon} size={18} /> : null}
                {t(item.label)}
              </a>
            ))}
          </div>
        ))}
        <details className={styles.group} open={inDocs || undefined}>
          <summary className={styles.groupSummary}>
            <span>{t('nav.componentDocs')}</span>
            <span className={styles.groupCount}>{componentNames.length}</span>
            <Icon name="chevronDown" size={16} />
          </summary>
          {componentNames.map((name) => (
            <a key={name} href={`#/docs/${name}`} className={styles.link} dir="ltr" data-plain aria-current={path === `/docs/${name}` ? 'page' : undefined}>
              {name}
            </a>
          ))}
        </details>
      </nav>
      {isNavOpen ? <button type="button" className={styles.scrim} aria-label={t('site.closeMenu')} onClick={() => setIsNavOpen(false)} /> : null}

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
