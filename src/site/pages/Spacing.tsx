import { allTokens } from '../tokens';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

const SCALE = ['--Spacing-1', '--Spacing-2', '--Spacing-3', '--Spacing-4', '--Spacing-6', '--Spacing-8', '--Spacing-10', '--Spacing-12', '--Spacing-16'];
const SEMANTIC = ['--Gap-xxs', '--Gap-xs', '--Gap-SM', '--Gap-MD', '--Gap-LG', '--Gap-XL'];

const RADII: { token: string; use: string }[] = [
  { token: '--sm', use: 'Checkbox, small icon button, segmented option' },
  { token: '--Radius-2_5', use: 'Inputs, menu items, search, tooltip' },
  { token: '--md', use: 'Buttons, radio cards, menu popup' },
  { token: '--lg', use: 'Cards, dialog, customer payment card' },
  { token: '--Full', use: 'Badges, switches, avatars' },
];

const MOTION: { what: string; value: string }[] = [
  { what: 'Colour and size changes (hover, focus)', value: '120–160 ms · ease' },
  { what: 'Menus, calendar, select lists, suggestions', value: '160–180 ms · drop in' },
  { what: 'Modals', value: '220 ms · rise and scale in, fade out' },
  { what: 'Page sections', value: '460 ms · slide down 16 px, 70 ms apart' },
];

const valueOf = (name: string): string => allTokens.find((token) => token.name === name)?.value ?? '';

/** `var(--Spacing-4)` written as the step it points at, so the semantic list reads as "Gap-LG = Spacing-4". */
const stepOf = (name: string): string => valueOf(name).replace(/^var\(--(Spacing-[\d_]+)\)$/, '$1');

export function Spacing() {
  return (
    <Page title="Spacing, radius and elevation" description="A 4px base. Use the semantic Gap tokens in components; the raw scale is for layout.">
      <PageSection title="Spacing scale" note="Raw steps from Figma. Heights: buttons 32 / 40 / 48, inputs 40, menu items 40, table rows 64, badges 24.">
        <div>
          {SCALE.map((token) => (
            <div key={token} className={styles.spacingRow}>
              <span className={styles.tokenName}>{token}</span>
              <span className={styles.tokenValue}>{valueOf(token)}</span>
              <span className={styles.spacingBar} style={{ inlineSize: `var(${token})` }} />
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title="Semantic gaps" note="Use these inside components: icon to text, label to field, between buttons, between related blocks, between cards.">
        <div>
          {SEMANTIC.map((token) => (
            <div key={token} className={styles.spacingRow}>
              <span className={styles.tokenName}>{token}</span>
              <span className={styles.tokenValue}>{stepOf(token)}</span>
              <span className={styles.spacingBar} style={{ inlineSize: `var(${token})` }} />
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title="Radius">
        <div className={styles.grid}>
          {RADII.map((radius) => (
            <div key={radius.token} className={styles.cell}>
              <div className={styles.radiusSample} style={{ borderRadius: `var(${radius.token})` }}>
                {stepOf(radius.token) || 'pill'}
              </div>
              <span className={styles.tokenName}>{radius.token}</span>
              <span className={styles.caption}>{radius.use}</span>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection
        title="Elevation"
        note="Approved with the December redesign but not in Figma yet, so components write them as a colour-mix on black. Hairlines do most of the work: one pixel of shadow on cards, a soft lift on floating surfaces."
      >
        <div className={styles.grid}>
          <div className={styles.cell}>
            <div className={styles.shadowSample} style={{ boxShadow: '0 1px 2px color-mix(in srgb, var(--Color-black) 6%, transparent)' }}>
              Card
            </div>
            <span className={styles.tokenName}>--Shadow-SM (approved)</span>
            <span className={styles.caption}>0 1px 2px, black 6% · Card, Stat, customer payment card</span>
          </div>
          <div className={styles.cell}>
            <div className={styles.shadowSample} style={{ boxShadow: '0 8px 24px color-mix(in srgb, var(--Color-black) 8%, transparent)' }}>
              Floating
            </div>
            <span className={styles.tokenName}>--Shadow-MD (approved)</span>
            <span className={styles.caption}>0 8px 24px, black 8% · Menu, calendar, preview frame</span>
          </div>
        </div>
      </PageSection>

      <PageSection title="Motion" note="Opacity and transform only. All of it stops under prefers-reduced-motion.">
        <div className={styles.grid}>
          {MOTION.map((item) => (
            <div key={item.what} className={styles.cell}>
              <span className={styles.specimenName}>{item.value}</span>
              <span className={styles.caption}>{item.what}</span>
            </div>
          ))}
        </div>
      </PageSection>
    </Page>
  );
}
