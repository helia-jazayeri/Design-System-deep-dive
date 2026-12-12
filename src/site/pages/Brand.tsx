import { Logo } from '../../components';
import { Page, PageSection } from './Page';
import styles from './Pages.module.css';

const SIZES = [24, 32, 40, 48, 64, 96];

export function Brand() {
  return (
    <Page title="Brand" description="Paylo: a chat bubble with a check on a brand-blue tile. It is a brand asset, not a UI icon.">
      <PageSection title="Mark and wordmark" note="Next to the name, the mark is decorative. Set “Paylo” as text in semibold, never baked into an image.">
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

      <PageSection title="Sizes" note="Alone, the mark gets an accessible name. 24px is the smallest it should be drawn.">
        <div className={styles.panel}>
          {SIZES.map((size) => (
            <div key={size} className={styles.logoSize}>
              <Logo size={size} title="Paylo" />
              <span className={styles.caption}>{size}px</span>
            </div>
          ))}
        </div>
      </PageSection>

      <PageSection title="On backgrounds" note="The tile carries its own colour, so the mark works on white, grey, brand blue and black.">
        <div className={styles.grid}>
          <div className={styles.panel} data-bg="surface">
            <Logo size={48} title="Paylo on a white surface" />
            <span className={styles.caption}>Surface</span>
          </div>
          <div className={styles.panel} data-bg="page">
            <Logo size={48} title="Paylo on the page grey" />
            <span className={styles.caption}>Page</span>
          </div>
          <div className={styles.panel} data-bg="brand">
            <Logo size={48} title="Paylo on brand blue" />
            <span className={styles.caption}>Brand blue</span>
          </div>
          <div className={styles.panel} data-bg="black">
            <Logo size={48} title="Paylo on black" />
            <span className={styles.caption}>Black</span>
          </div>
        </div>
      </PageSection>
    </Page>
  );
}
