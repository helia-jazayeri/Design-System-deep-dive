import { useId } from 'react';
import { cx } from '../../utils/cx';
import styles from './Logo.module.css';

export interface LogoProps {
  /** Width and height in px. Default 40. */
  size?: number;
  /** Accessible name. Without it the logo is decorative (`aria-hidden`), which is right next to the product name. */
  title?: string;
  className?: string;
}

/**
 * The Paylo mark: a chat bubble with a check mark on a brand-blue tile. It is a brand asset, not a UI icon,
 * so it lives here and not in `Icon`. Next to it, set the name "Paylo" as text (semibold, `--Text-Primary`).
 */
export function Logo({ size = 40, title, className }: LogoProps) {
  const gradient = useId();
  return (
    <svg
      className={cx(styles.logo, className)}
      width={size}
      height={size}
      viewBox="0 0 48 48"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
    >
      <defs>
        <linearGradient id={gradient} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" className={styles.from} />
          <stop offset="1" className={styles.to} />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="13" fill={`url(#${gradient})`} />
      <path className={styles.bubble} d="M14 11H34A5 5 0 0 1 39 16V28A5 5 0 0 1 34 33H25L17.5 39.5V33H14A5 5 0 0 1 9 28V16A5 5 0 0 1 14 11Z" />
      <path className={styles.check} d="M17.5 22.5L22.2 27.2L30.8 18" />
    </svg>
  );
}
