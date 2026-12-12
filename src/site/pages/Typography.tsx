import type { CSSProperties } from 'react';
import { useSiteT, type SiteKey } from '../messages';
import { rich } from '../rich';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

interface TypeStyle {
  name: SiteKey;
  size: string;
  leading: string;
  weight: string;
  summary: string | SiteKey;
  use: SiteKey;
  sample: string;
  extra?: CSSProperties;
}

const MONO = "'Geist Mono', var(--Family-mono), monospace";

const STYLES: TypeStyle[] = [
  { name: 'type.pageTitle', size: '--size-3xl', leading: '--leading-6', weight: '--weight-semibold', summary: '30 / 36 · 600', use: 'type.pageUse', sample: 'Payment links', extra: { letterSpacing: '-0.02em' } },
  { name: 'type.sectionTitle', size: '--size-lg', leading: '--leading-4', weight: '--weight-semibold', summary: '18 / 28 · 600', use: 'type.sectionUse', sample: 'Where your money comes from' },
  { name: 'type.body', size: '--size-sm', leading: '--leading-2', weight: '--weight-normal', summary: '14 / 20 · 400–500', use: 'type.bodyUse', sample: 'Share the link in any chat. Your customer pays on a secure page.' },
  { name: 'type.caption', size: '--size-xs', leading: '--leading-1', weight: '--weight-normal', summary: '12 / 16 · 400', use: 'type.captionUse', sample: 'Created Nov 26, 2026 · 3 payments' },
  {
    name: 'type.label',
    size: '--size-xs',
    leading: '--leading-1',
    weight: '--weight-medium',
    summary: 'type.labelSummary',
    use: 'type.labelUse',
    sample: 'Money in',
    extra: { textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)' },
  },
  { name: 'type.idUrl', size: '--size-sm', leading: '--leading-2', weight: '--weight-normal', summary: 'Geist Mono 14 / 20', use: 'type.idUrlUse', sample: 'TX-9F3A21 · paylo.example/p/running-shoes', extra: { fontFamily: MONO } },
];

const SCALE = ['--size-xs', '--size-sm', '--size-base', '--size-lg', '--size-xl', '--size-2xl', '--size-3xl'];

export function Typography() {
  const t = useSiteT();
  return (
    <Page title={t('nav.typography')} description={t('type.description')}>
      <PageSection title={t('type.familiesTitle')} note={rich(t('type.familiesNote'), { inter: <strong>Inter</strong>, mono: <strong>Geist Mono</strong>, dana: <strong>Dana</strong> })}>
        <div className={styles.grid}>
          <div className={styles.cell}>
            <span className={styles.caption}>{t('type.interCaption')}</span>
            <span style={{ fontSize: 'var(--size-3xl)', lineHeight: 'var(--leading-6)', fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>Aa 0123</span>
            <span className={styles.caption}>Abcdefghijklmnopqrstuvwxyz</span>
          </div>
          <div className={styles.cell}>
            <span className={styles.caption}>{t('type.monoCaption')}</span>
            <span style={{ fontSize: 'var(--size-3xl)', lineHeight: 'var(--leading-6)', fontFamily: MONO }}>TX-9F3A</span>
            <span className={styles.caption}>0123456789 / – _ .</span>
          </div>
          <div className={styles.cell}>
            <span className={styles.caption}>{t('type.danaCaption')}</span>
            <span style={{ fontSize: 'var(--size-3xl)', lineHeight: 'var(--leading-6)', fontFamily: "'Dana', sans-serif", fontWeight: 600 }} dir="rtl" lang="fa">
              لینک پرداخت
            </span>
            <span className={styles.caption} dir="rtl" lang="fa">
              ۰۱۲۳۴۵۶۷۸۹
            </span>
          </div>
        </div>
      </PageSection>

      <PageSection title={t('type.stylesTitle')}>
        <div>
          {STYLES.map((style) => (
            <div key={style.name} className={styles.specimen}>
              <div className={styles.specimenMeta}>
                <span className={styles.specimenName}>{t(style.name)}</span>
                <span className={styles.caption}>{style.summary.startsWith('type.') ? t(style.summary as SiteKey) : style.summary}</span>
                <span className={styles.caption}>{t(style.use)}</span>
              </div>
              <span
                className={styles.specimenText}
                dir="ltr"
                lang="en"
                style={{
                  fontSize: `var(${style.size})`,
                  lineHeight: `var(${style.leading})`,
                  fontWeight: `var(${style.weight})`,
                  fontFamily: "'Inter', sans-serif",
                  ...style.extra,
                }}
              >
                {style.sample}
              </span>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title={t('type.scaleTitle')} note={t('type.scaleNote')}>
        <div>
          {SCALE.map((token) => (
            <div key={token} className={styles.specimen}>
              <div className={styles.specimenMeta}>
                <span className={styles.specimenName}>{token}</span>
              </div>
              <span className={styles.specimenText} style={{ fontSize: `var(${token})`, lineHeight: 1.3 }} dir="ltr" lang="en">
                Take payments from a chat
              </span>
            </div>
          ))}
        </div>
      </PageSection>
    </Page>
  );
}
