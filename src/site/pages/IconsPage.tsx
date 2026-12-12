import { useMemo, useState } from 'react';
import { Icon, SearchInput, type IconName } from '../../components';
import { icons } from '../../components/Icon/icons';
import { useCopy } from '../copy';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

const NAMES = Object.keys(icons).sort((a, b) => a.localeCompare(b)) as IconName[];

export function IconsPage() {
  const [query, setQuery] = useState('');
  const copy = useCopy();
  const shown = useMemo(() => NAMES.filter((name) => name.toLowerCase().includes(query.trim().toLowerCase())), [query]);

  return (
    <Page title="Icons" description={`${NAMES.length} stroke icons in one colour. They take the colour of the text around them.`}>
      <PageSection
        title="Library"
        note={
          <>
            Add new icons to <code>icons.ts</code>, never as inline SVG in a component. Icons that point along the reading direction (<code>chevronLeft</code>, <code>arrowRight</code>,{' '}
            <code>external</code>…) flip by themselves in right-to-left pages. Switch to Persian in the top bar to see it.
          </>
        }
      >
        <div className={styles.searchBox}>
          <SearchInput placeholder="Search icons" value={query} onChange={(event) => setQuery(event.target.value)} aria-label="Search icons" />
        </div>
        {shown.length === 0 ? (
          <p className={styles.note}>No icon is called “{query}”.</p>
        ) : (
          <div className={styles.iconGrid}>
            {shown.map((name) => (
              <button key={name} type="button" className={styles.iconTile} onClick={() => copy(`<Icon name="${name}" />`, `Copied <Icon name="${name}" />`)} aria-label={`${name}. Copy usage`}>
                <Icon name={name} size={24} />
                <span className={styles.iconName}>{name}</span>
              </button>
            ))}
          </div>
        )}
      </PageSection>
    </Page>
  );
}
