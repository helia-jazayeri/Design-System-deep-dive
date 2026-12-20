import { allTokens } from '../tokens';
import { useSiteT, type SiteKey } from '../messages';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

const SCALE = ['--Spacing-1', '--Spacing-2', '--Spacing-3', '--Spacing-4', '--Spacing-6', '--Spacing-8', '--Spacing-10', '--Spacing-12', '--Spacing-16'];
const SEMANTIC = ['--Gap-xxs', '--Gap-xs', '--Gap-SM', '--Gap-MD', '--Gap-LG', '--Gap-XL'];

const RADII: { token: string; use: SiteKey }[] = [
  { token: '--sm', use: 'spacing.radiusSm' },
  { token: '--Radius-2_5', use: 'spacing.radiusInput' },
  { token: '--md', use: 'spacing.radiusMd' },
  { token: '--lg', use: 'spacing.radiusLg' },
  { token: '--Full', use: 'spacing.radiusFull' },
];

const MOTION: { what: SiteKey; value: SiteKey }[] = [
  { what: 'spacing.motionColour', value: 'spacing.motionColourValue' },
  { what: 'spacing.motionMenus', value: 'spacing.motionMenusValue' },
  { what: 'spacing.motionModals', value: 'spacing.motionModalsValue' },
  { what: 'spacing.motionSections', value: 'spacing.motionSectionsValue' },
];

const valueOf = (name: string): string => allTokens.find((token) => token.name === name)?.value ?? '';

/** `var(--Spacing-4)` written as the step it points at, so the semantic list reads as "Gap-LG = Spacing-4". */
const stepOf = (name: string): string => valueOf(name).replace(/^var\(--(Spacing-[\d_]+)\)$/, '$1');

/** The radius as a number of pixels (`10px`), whether the token holds a pixel value or points at another token. */
const radiusLabel = (name: string): string => {
  const raw = valueOf(name);
  const pointed = /^var\((--[\w-]+)\)$/.exec(raw);
  const value = pointed ? valueOf(pointed[1]) : raw;
  return /^\d+px$/.test(value) && parseInt(value, 10) < 100 ? value : '';
};

export function Spacing() {
  const t = useSiteT();
  return (
    <Page title={t('spacing.title')} description={t('spacing.description')}>
      <PageSection title={t('spacing.scaleTitle')} note={t('spacing.scaleNote')}>
        <div className={styles.spacingRows}>
          {SCALE.map((token) => (
            <div key={token} className={styles.spacingRow}>
              <span className={styles.tokenName}>{token}</span>
              <span className={styles.tokenValue}>{valueOf(token)}</span>
              <span className={styles.spacingBar} style={{ inlineSize: `var(${token})` }} />
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title={t('spacing.gapsTitle')} note={t('spacing.gapsNote')}>
        <div className={styles.spacingRows}>
          {SEMANTIC.map((token) => (
            <div key={token} className={styles.spacingRow}>
              <span className={styles.tokenName}>{token}</span>
              <span className={styles.tokenValue}>{stepOf(token)}</span>
              <span className={styles.spacingBar} style={{ inlineSize: `var(${token})` }} />
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title={t('spacing.radiusTitle')}>
        <div className={styles.grid}>
          {RADII.map((radius) => (
            <div key={radius.token} className={styles.cell}>
              <div className={styles.radiusSample} style={{ borderRadius: `var(${radius.token})` }}>
                {radiusLabel(radius.token) || t('spacing.radiusPill')}
              </div>
              <span className={styles.tokenName}>{radius.token}</span>
              <span className={styles.caption}>{t(radius.use)}</span>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title={t('spacing.elevationTitle')} note={t('spacing.elevationNote')}>
        <div className={styles.grid}>
          <div className={styles.cell}>
            <div className={styles.shadowSample} style={{ boxShadow: '0 1px 2px color-mix(in srgb, var(--Color-black) 6%, transparent)' }}>
              {t('spacing.card')}
            </div>
            <span className={styles.tokenName}>{t('spacing.shadowSm', { token: '--Shadow-SM' })}</span>
            <span className={styles.caption}>{t('spacing.shadowSmUse')}</span>
          </div>
          <div className={styles.cell}>
            <div className={styles.shadowSample} style={{ boxShadow: '0 8px 24px color-mix(in srgb, var(--Color-black) 8%, transparent)' }}>
              {t('spacing.floating')}
            </div>
            <span className={styles.tokenName}>{t('spacing.shadowSm', { token: '--Shadow-MD' })}</span>
            <span className={styles.caption}>{t('spacing.shadowMdUse')}</span>
          </div>
        </div>
      </PageSection>

      <PageSection title={t('spacing.motionTitle')} note={t('spacing.motionNote')}>
        <div className={styles.grid}>
          {MOTION.map((item) => (
            <div key={item.what} className={styles.cell}>
              <span className={styles.specimenName}>{t(item.value)}</span>
              <span className={styles.caption}>{t(item.what)}</span>
            </div>
          ))}
        </div>
      </PageSection>
    </Page>
  );
}
