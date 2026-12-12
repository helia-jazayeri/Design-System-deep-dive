import { useMemo, useState } from 'react';
import { Icon, SearchInput, type IconName } from '../../components';
import { icons } from '../../components/Icon/icons';
import { useCopy } from '../copy';
import { useSiteT } from '../messages';
import { rich } from '../rich';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

const NAMES = Object.keys(icons).sort((a, b) => a.localeCompare(b)) as IconName[];

export function IconsPage() {
  const [query, setQuery] = useState('');
  const copy = useCopy();
  const t = useSiteT();
  const shown = useMemo(() => NAMES.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase())), [query]);

  return (
    <Page title={t('nav.icons')} description={t('icons.description', { count: NAMES.length })}>
      <PageSection
        title={t('icons.libraryTitle')}
        note={rich(t('icons.libraryNote'), { file: <code>icons.ts</code>, a: <code>chevronLeft</code>, b: <code>arrowRight</code>, c: <code>external</code> })}
      >
        <div className={styles.searchBox}>
          <SearchInput placeholder={t('icons.search')} value={query} onChange={(event) => setQuery(event.target.value)} aria-label={t('icons.search')} />
        </div>
        {shown.length === 0 ? (
          <p className={styles.note}>{t('icons.none', { query })}</p>
        ) : (
          <div className={styles.iconGrid}>
            {shown.map((name) => (
              <button key={name} type="button" className={styles.iconTile} onClick={() => copy(`<Icon name="${name}" />`, t('icons.copied', { usage: `<Icon name="${name}" />` }))} aria-label={t('icons.copyAria', { name })}>
                <Icon name={name} size={24} />
                <span className={styles.iconName} dir="ltr">{name}</span>
              </button>
            ))}
          </div>
        )}
      </PageSection>
    </Page>
  );
}
