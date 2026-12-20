import { Icon, type IconName } from '../../components';
import { useI18n } from '../../i18n';
import { icons } from '../../components/Icon/icons';
import { allTokens } from '../tokens';
import { componentNames, guides } from '../docs';
import meta from '../meta.json';
import { guideKey, useSiteT } from '../messages';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

interface Tile {
  href: string;
  icon: IconName;
  title: string;
  text: string;
}

function TileLink({ tile }: { tile: Tile }) {
  return (
    <a className={styles.tileLink} href={tile.href}>
      <span className={styles.tileIcon}>
        <Icon name={tile.icon} size={20} />
      </span>
      <span className={styles.tileTitle}>{tile.title}</span>
      <span className={styles.tileText}>{tile.text}</span>
      <Icon name="arrowRight" size={18} className={styles.tileGo} />
    </a>
  );
}

export function Overview() {
  const t = useSiteT();
  const { locale } = useI18n();
  const number = new Intl.NumberFormat(locale);
  const foundations: Tile[] = [
    { href: '#/colors', icon: 'eye', title: t('nav.colors'), text: t('overview.colorsText') },
    { href: '#/typography', icon: 'edit', title: t('nav.typography'), text: t('overview.typographyText') },
    { href: '#/spacing', icon: 'sliders', title: t('overview.spacingTitle'), text: t('overview.spacingText') },
    { href: '#/icons', icon: 'search', title: t('nav.icons'), text: t('overview.iconsText') },
    { href: '#/brand', icon: 'badge24', title: t('nav.brand'), text: t('overview.brandText') },
  ];
  const build: Tile[] = [
    { href: '#/components', icon: 'transfers', title: t('nav.live'), text: t('overview.liveText') },
    { href: '#/docs/README', icon: 'documentDownload', title: t('overview.docsTitle'), text: t('overview.docsText') },
    ...guides.map<Tile>((guide) => ({ href: `#/guide/${guide.slug}`, icon: guide.slug === 'i18n' ? 'share' : 'receipt', title: t(guideKey(guide.slug, 'title')), text: t(guideKey(guide.slug, 'summary')) })),
  ];
  const colorTokens = allTokens.filter((token) => token.name.startsWith('--Color-')).length;
  return (
    <Page title={t('overview.title')} description={t('overview.text')}>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <h2 className={styles.heroTitle}>{t('overview.heroTitle')}</h2>
          <p className={styles.heroLead}>{t('overview.heroLead')}</p>
          <div className={styles.heroActions}>
            <a className={styles.heroAction} href="#/components">
              {t('nav.live')}
            </a>
            <a className={styles.heroAction} data-quiet href="#/colors">
              {t('nav.colors')}
            </a>
          </div>
        </div>
        <dl className={styles.heroFigures}>
          <div className={styles.heroFigure}>
            <dt>{t('overview.components')}</dt>
            <dd>{number.format(componentNames.length)}</dd>
          </div>
          <div className={styles.heroFigure}>
            <dt>{t('overview.icons')}</dt>
            <dd>{number.format(Object.keys(icons).length)}</dd>
          </div>
          <div className={styles.heroFigure}>
            <dt>{t('overview.tokens')}</dt>
            <dd>{number.format(allTokens.length)}</dd>
          </div>
          <div className={styles.heroFigure}>
            <dt>{t('overview.colours')}</dt>
            <dd>{number.format(colorTokens)}</dd>
          </div>
        </dl>
      </div>

      <div className={styles.lists}>
        <PageSection title={t('overview.foundations')}>
          <div className={styles.linkList}>
            {foundations.map((tile) => (
              <TileLink key={tile.href} tile={tile} />
            ))}
          </div>
        </PageSection>

        <PageSection title={t('overview.build')}>
          <div className={styles.linkList}>
            {build.map((tile) => (
              <TileLink key={tile.href} tile={tile} />
            ))}
          </div>
        </PageSection>
      </div>

      <p className={styles.sync} dir="ltr" lang="en">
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
