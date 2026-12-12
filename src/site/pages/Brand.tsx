import { Logo } from '../../components';
import { useSiteT } from '../messages';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

const SIZES = [24, 32, 40, 48, 64, 96];

export function Brand() {
  const t = useSiteT();
  return (
    <Page title={t('nav.brand')} description={t('brand.description')}>
      <PageSection title={t('brand.markTitle')} note={t('brand.markNote')}>
        <div className={styles.panel}>
          <span className={styles.lockup}>
            <Logo size={40} />
            Paylo
          </span>
          <span className={styles.lockup} style={{ fontSize: 'var(--size-base)' }}>
            <Logo size={28} />
            Paylo
          </span>
        </div>
      </PageSection>

      <PageSection title={t('brand.sizesTitle')} note={t('brand.sizesNote')}>
        <div className={styles.panel}>
          {SIZES.map((size) => (
            <div key={size} className={styles.logoSize}>
              <Logo size={size} title="Paylo" />
              <span className={styles.caption} dir="ltr">{size}px</span>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title={t('brand.backgroundsTitle')} note={t('brand.backgroundsNote')}>
        <div className={styles.grid}>
          <div className={styles.panel} data-bg="surface">
            <Logo size={48} title={t('brand.onSurface')} />
            <span className={styles.caption}>{t('brand.surface')}</span>
          </div>
          <div className={styles.panel} data-bg="page">
            <Logo size={48} title={t('brand.onPage')} />
            <span className={styles.caption}>{t('brand.page')}</span>
          </div>
          <div className={styles.panel} data-bg="brand">
            <Logo size={48} title={t('brand.onBrand')} />
            <span className={styles.caption}>{t('brand.brandBlue')}</span>
          </div>
          <div className={styles.panel} data-bg="black">
            <Logo size={48} title={t('brand.onBlack')} />
            <span className={styles.caption}>{t('brand.black')}</span>
          </div>
        </div>
      </PageSection>
    </Page>
  );
}
