import type { CSSProperties } from 'react';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

interface TypeStyle {
  name: string;
  size: string;
  leading: string;
  weight: string;
  summary: string;
  use: string;
  sample: string;
  extra?: CSSProperties;
}

const MONO = "'Geist Mono', var(--Family-mono), monospace";

const STYLES: TypeStyle[] = [
  { name: 'Page title', size: '--size-3xl', leading: '--leading-6', weight: '--weight-semibold', summary: '30 / 36 · 600', use: 'Header title, Stat value', sample: 'Payment links', extra: { letterSpacing: '-0.02em' } },
  { name: 'Section title', size: '--size-lg', leading: '--leading-4', weight: '--weight-semibold', summary: '18 / 28 · 600', use: 'Card, dialog and drawer titles', sample: 'Where your money comes from' },
  { name: 'Body', size: '--size-sm', leading: '--leading-2', weight: '--weight-normal', summary: '14 / 20 · 400–500', use: 'Text, inputs, table cells, buttons', sample: 'Share the link in any chat. Your customer pays on a secure page.' },
  { name: 'Caption', size: '--size-xs', leading: '--leading-1', weight: '--weight-normal', summary: '12 / 16 · 400', use: 'Meta lines, helper text, badges', sample: 'Created Nov 26, 2026 · 3 payments' },
  {
    name: 'Label (small caps)',
    size: '--size-xs',
    leading: '--leading-1',
    weight: '--weight-medium',
    summary: '12 / 16 · 500 · wider tracking',
    use: 'Menu label, table header band, stat labels only',
    sample: 'Money in',
    extra: { textTransform: 'uppercase', letterSpacing: 'var(--tracking-wider)' },
  },
  { name: 'ID and URL', size: '--size-sm', leading: '--leading-2', weight: '--weight-normal', summary: 'Geist Mono 14 / 20', use: 'Payment IDs, link addresses', sample: 'TX-9F3A21 · paylo.example/p/running-shoes', extra: { fontFamily: MONO } },
];

const SCALE = ['--size-xs', '--size-sm', '--size-base', '--size-lg', '--size-xl', '--size-2xl', '--size-3xl'];

export function Typography() {
  return (
    <Page title="Typography" description="Three weights, four sizes in daily use, and one voice per language.">
      <PageSection
        title="Families"
        note={
          <>
            <strong>Inter</strong> for all English UI text, <strong>Geist Mono</strong> only for IDs and URLs, and <strong>Dana</strong> for the whole Persian UI so letters, digits and the Latin bits
            ($, USD, Paylo) share one voice. Fonts are self-hosted. Weights: regular 400, medium 500, semibold 600. There is no bold.
          </>
        }
      >
        <div className={styles.grid}>
          <div className={styles.cell}>
            <span className={styles.caption}>Inter · English</span>
            <span style={{ fontSize: 'var(--size-3xl)', lineHeight: 'var(--leading-6)', fontFamily: "'Inter', sans-serif", fontWeight: 600 }}>Aa 0123</span>
            <span className={styles.caption}>Abcdefghijklmnopqrstuvwxyz</span>
          </div>
          <div className={styles.cell}>
            <span className={styles.caption}>Geist Mono · IDs and URLs</span>
            <span style={{ fontSize: 'var(--size-3xl)', lineHeight: 'var(--leading-6)', fontFamily: MONO }}>TX-9F3A</span>
            <span className={styles.caption}>0123456789 / – _ .</span>
          </div>
          <div className={styles.cell}>
            <span className={styles.caption}>Dana · Persian</span>
            <span style={{ fontSize: 'var(--size-3xl)', lineHeight: 'var(--leading-6)', fontFamily: "'Dana', sans-serif", fontWeight: 600 }} dir="rtl" lang="fa">
              لینک پرداخت
            </span>
            <span className={styles.caption} dir="rtl" lang="fa">
              ۰۱۲۳۴۵۶۷۸۹
            </span>
          </div>
        </div>
      </PageSection>

      <PageSection title="Type styles">
        <div>
          {STYLES.map((style) => (
            <div key={style.name} className={styles.specimen}>
              <div className={styles.specimenMeta}>
                <span className={styles.specimenName}>{style.name}</span>
                <span className={styles.caption}>{style.summary}</span>
                <span className={styles.caption}>{style.use}</span>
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

      <PageSection title="Size scale" note="Every size token in the system. The product uses 12, 14, 18 and 30; the others are there for large figures and marketing pages.">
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
