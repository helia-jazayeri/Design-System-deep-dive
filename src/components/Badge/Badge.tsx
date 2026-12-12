import type { HTMLAttributes } from 'react';
import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './Badge.module.css';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /**
   * Colour role, always a soft tint with a text label. Use colour only where a state needs attention.
   * success = paid · warning = opened, expiring · error = failed · brand = new · neutral = waiting, closed · info = highlight.
   */
  tone?: 'success' | 'brand' | 'warning' | 'error' | 'info' | 'neutral';
  /** Small leading icon, such as a tick. */
  icon?: IconName;
  /** Small coloured dot before the label (`● Completed`). Wins over `icon`. */
  hasDot?: boolean;
}

export function Badge({ tone = 'success', icon, hasDot = false, className, children, ...rest }: BadgeProps) {
  return (
    <span className={cx(styles.badge, className)} data-tone={tone} title={typeof children === 'string' ? children : undefined} {...rest}>
      {hasDot ? <span className={styles.dot} aria-hidden="true" /> : icon ? <Icon name={icon} size={14} /> : null}
      {children}
    </span>
  );
}
