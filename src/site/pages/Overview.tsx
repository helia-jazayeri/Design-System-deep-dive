import { Icon, Logo, type IconName } from '../../components';
import { icons } from '../../components/Icon/icons';
import { allTokens } from '../tokens';
import { componentNames, guides } from '../docs';
import meta from '../meta.json';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

interface Tile {
  href: string;
  icon: IconName;
  title: string;
  text: string;
}

const foundations: Tile[] = [
  { href: '#/colors', icon: 'dashboard', title: 'Colour', text: 'Semantic roles and the full palette, resolved for the theme you are viewing.' },
  { href: '#/typography', icon: 'documentDownload', title: 'Typography', text: 'Inter for text, Geist Mono for IDs and URLs, Dana for Persian. The type scale.' },
  { href: '#/spacing', icon: 'sliders', title: 'Spacing, radius and elevation', text: 'The 4px scale, corner radii, shadows and motion.' },
  { href: '#/icons', icon: 'search', title: 'Icons', text: 'Every icon in the library. Click one to copy its usage.' },
  { href: '#/brand', icon: 'badge24', title: 'Brand', text: 'The Paylo mark and wordmark on light, dark and brand backgrounds.' },
];

const build: Tile[] = [
  { href: '#/components', icon: 'transfers', title: 'Live components', text: 'Every component and state, running in your theme and language. Switch to Persian to see RTL.' },
  { href: '#/docs/README', icon: 'receipt', title: 'Component docs', text: 'Props, states, accessibility and RTL notes for each component.' },
  ...guides.map<Tile>((guide) => ({ href: `#/guide/${guide.slug}`, icon: guide.slug === 'i18n' ? 'share' : 'help', title: guide.title, text: guide.summary })),
];

function TileLink({ tile }: { tile: Tile }) {
  return (
    <a className={styles.tileLink} href={tile.href}>
      <span className={styles.tileIcon}>
        <Icon name={tile.icon} size={20} />
      </span>
      <span className={styles.tileTitle}>{tile.title}</span>
      <span className={styles.tileText}>{tile.text}</span>
    </a>
  );
}

export function Overview() {
  const colorTokens = allTokens.filter((token) => token.name.startsWith('--Color-')).length;
  return (
    <Page title="Design system" description="The tokens, components and rules behind the Paylo payment link dashboard.">
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <Logo size={48} />
          <h2 className={styles.heroTitle}>One system, English and Persian, light and dark.</h2>
          <p className={styles.heroLead}>
            Everything on this site is the real code of the product: the same components, the same tokens, the same translations. Use the controls in the top bar to see any page in Persian
            (right to left) or in the dark theme.
          </p>
        </div>
        <dl className={styles.heroFigures}>
          <div className={styles.heroFigure}>
            <dt>Components</dt>
            <dd>{componentNames.length}</dd>
          </div>
          <div className={styles.heroFigure}>
            <dt>Icons</dt>
            <dd>{Object.keys(icons).length}</dd>
          </div>
          <div className={styles.heroFigure}>
            <dt>Tokens</dt>
            <dd>{allTokens.length}</dd>
          </div>
          <div className={styles.heroFigure}>
            <dt>Colours</dt>
            <dd>{colorTokens}</dd>
          </div>
        </dl>
      </div>

      <PageSection title="Foundations">
        <div className={styles.grid}>
          {foundations.map((tile) => (
            <TileLink key={tile.href} tile={tile} />
          ))}
        </div>
      </PageSection>

      <PageSection title="Build with it">
        <div className={styles.grid}>
          {build.map((tile) => (
            <TileLink key={tile.href} tile={tile} />
          ))}
        </div>
      </PageSection>

      <p className={styles.sync}>
        <span>
          Built from the app at commit <code>{meta.commit || 'unknown'}</code>
          {meta.date ? ` (${meta.date})` : ''}.
        </span>
        {meta.subject ? <span>“{meta.subject}”</span> : null}
        {meta.hasLocalChanges ? <span>The app had uncommitted changes when this was synced.</span> : null}
        <span>
          Synced on {meta.syncedAt} with <code>npm run sync</code>.
        </span>
      </p>
    </Page>
  );
}
