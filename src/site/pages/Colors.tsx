import { useMemo } from 'react';
import { useTheme } from '../../theme';
import { colorFamilies, tokensByPrefix, useResolvedColors } from '../tokens';
import { useCopy } from '../copy';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

const SEMANTIC_GROUPS: { title: string; note: string; prefixes: string[] }[] = [
  { title: 'Surfaces and backgrounds', note: 'What things sit on: the page, a card, a tile inside a card, a hover fill.', prefixes: ['--Background-', '--Surface-'] },
  { title: 'Text and icons', note: 'Text, icon and disabled colours. Text on a brand fill is always --Text-inverse.', prefixes: ['--Text-', '--Icon-'] },
  { title: 'Borders and buttons', note: 'Hairlines, field borders, the focus ring and button states.', prefixes: ['--Border-', '--Button-'] },
];

function Swatch({ name, value }: { name: string; value?: string }) {
  const copy = useCopy();
  return (
    <button type="button" className={styles.swatch} onClick={() => copy(`var(${name})`, `Copied var(${name})`)} aria-label={`${name}, ${value ?? ''}. Copy`}>
      <span className={styles.chip} style={{ background: `var(${name})` }} />
      <span className={styles.tokenName}>{name}</span>
      <span className={styles.tokenValue}>{value ?? ' '}</span>
    </button>
  );
}

function Step({ name, value }: { name: string; value?: string }) {
  const copy = useCopy();
  const step = name.replace(/^.*-/, '');
  return (
    <button type="button" className={styles.step} onClick={() => copy(`var(${name})`, `Copied var(${name})`)} aria-label={`${name}, ${value ?? ''}. Copy`} title={`${name}  ${value ?? ''}`}>
      <span className={styles.stepChip} style={{ background: `var(${name})` }} />
      <span className={styles.stepLabel}>{step}</span>
    </button>
  );
}

export function Colors() {
  const { theme } = useTheme();
  const groups = useMemo(() => SEMANTIC_GROUPS.map((group) => ({ ...group, tokens: tokensByPrefix(...group.prefixes) })), []);
  const brand = useMemo(() => [...tokensByPrefix('--Brand-'), ...tokensByPrefix('--Netural-')], []);
  const families = useMemo(() => colorFamilies(), []);
  const names = useMemo(
    () => [...groups.flatMap((group) => group.tokens.map((token) => token.name)), ...brand.map((token) => token.name), ...families.flatMap((family) => family.steps.map((step) => step.name))],
    [groups, brand, families],
  );
  const resolved = useResolvedColors(names, theme);

  return (
    <Page title="Colour" description={`Values below are resolved for the ${theme} theme. Switch the theme in the top bar to compare. Click any swatch to copy its variable.`}>
      <PageSection
        title="Brand and neutral"
        note={
          <>
            Brand blue is the only accent: primary buttons, the active menu pill, selected tabs, the focus ring. <code>--Brand-800</code> is the fill, <code>--Brand-50</code> the tint. The neutral scale
            (spelled <code>Netural</code> in Figma, and kept that way) carries every grey.
          </>
        }
      >
        <div className={styles.swatchGrid}>
          {brand.map((token) => (
            <Swatch key={token.name} name={token.name} value={resolved[token.name]} />
          ))}
        </div>
      </PageSection>

      {groups.map((group) => (
        <PageSection key={group.title} title={group.title} note={group.note}>
          <div className={styles.swatchGrid}>
            {group.tokens.map((token) => (
              <Swatch key={token.name} name={token.name} value={resolved[token.name]} />
            ))}
          </div>
        </PageSection>
      ))}

      <PageSection
        title="Palette"
        note="The primitive scales from Figma. Components reach for a semantic token first and use a primitive only when no semantic one fits (soft status tints use the 100 step). In the dark theme some steps are re-valued, so these swatches change with it."
      >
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
