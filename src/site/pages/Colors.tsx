import { useMemo } from 'react';
import { useTheme } from '../../theme';
import { colorFamilies, tokensByPrefix, useResolvedColors } from '../tokens';
import { useCopy } from '../copy';
import { useSiteT, type SiteKey } from '../messages';
import { rich } from '../rich';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

const SEMANTIC_GROUPS: { title: SiteKey; note: SiteKey; prefixes: string[] }[] = [
  { title: 'colors.surfacesTitle', note: 'colors.surfacesNote', prefixes: ['--Background-', '--Surface-'] },
  { title: 'colors.textTitle', note: 'colors.textNote', prefixes: ['--Text-', '--Icon-'] },
  { title: 'colors.bordersTitle', note: 'colors.bordersNote', prefixes: ['--Border-', '--Button-'] },
];

function Swatch({ name, value }: { name: string; value?: string }) {
  const copy = useCopy();
  const t = useSiteT();
  return (
    <button type="button" className={styles.swatch} onClick={() => copy(`var(${name})`, t('colors.copied', { name }))} aria-label={t('colors.copyAria', { name, value: value ?? '' })}>
      <span className={styles.chip} style={{ background: `var(${name})` }} />
      <span className={styles.tokenName}>{name}</span>
      <span className={styles.tokenValue}>{value ?? ' '}</span>
    </button>
  );
}

function Step({ name, value }: { name: string; value?: string }) {
  const copy = useCopy();
  const t = useSiteT();
  const step = name.replace(/^.*-/, '');
  return (
    <button type="button" className={styles.step} onClick={() => copy(`var(${name})`, t('colors.copied', { name }))} aria-label={t('colors.copyAria', { name, value: value ?? '' })} title={`${name}  ${value ?? ''}`}>
      <span className={styles.stepChip} style={{ background: `var(${name})` }} />
      <span className={styles.stepLabel}>{step}</span>
    </button>
  );
}

export function Colors() {
  const { theme } = useTheme();
  const t = useSiteT();
  const groups = useMemo(() => SEMANTIC_GROUPS.map((group) => ({ ...group, tokens: tokensByPrefix(...group.prefixes) })), []);
  const brand = useMemo(() => [...tokensByPrefix('--Brand-'), ...tokensByPrefix('--Netural-')], []);
  const families = useMemo(() => colorFamilies(), []);
  const names = useMemo(
    () => [...groups.flatMap((group) => group.tokens.map((token) => token.name)), ...brand.map((token) => token.name), ...families.flatMap((family) => family.steps.map((step) => step.name))],
    [groups, brand, families],
  );
  const resolved = useResolvedColors(names, theme);

  return (
    <Page title={t('nav.colors')} description={t('colors.description', { theme: t(theme === 'dark' ? 'colors.themeDark' : 'colors.themeLight') })}>
      <PageSection
        title={t('colors.brandTitle')}
        note={rich(t('colors.brandNote'), { fill: <code>--Brand-800</code>, tint: <code>--Brand-50</code>, spelling: <code>Netural</code> })}
      >
        <div className={styles.swatchGrid}>
          {brand.map((token) => (
            <Swatch key={token.name} name={token.name} value={resolved[token.name]} />
          ))}
        </div>
      </PageSection>

      {groups.map((group) => (
        <PageSection key={group.title} title={t(group.title)} note={rich(t(group.note), { token: <code>--Text-inverse</code> })}>
          <div className={styles.swatchGrid}>
            {group.tokens.map((token) => (
              <Swatch key={token.name} name={token.name} value={resolved[token.name]} />
            ))}
          </div>
        </PageSection>
      ))}

      <PageSection title={t('colors.paletteTitle')} note={t('colors.paletteNote')}>
        {families.map((family) => (
          <div key={family.family} className={styles.family}>
            <span className={styles.familyName}>{family.family}</span>
            {family.steps.map((step) => (
              <Step key={step.name} name={step.name} value={resolved[step.name]} />
            ))}
          </div>
        ))}
      </PageSection>
    </Page>
  );
}
