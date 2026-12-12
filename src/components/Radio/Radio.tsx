import type { InputHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './Radio.module.css';

export interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Text next to the radio. Leave empty for the label-less ("Empty") variant and pass `aria-label`. */
  label?: string;
  /** Muted line under the label. */
  description?: string;
  /** `card` draws a bordered tile that turns brand when selected, for short either-or choices. */
  variant?: 'default' | 'card';
}

export function Radio({ label, description, variant = 'default', className, ...rest }: RadioProps) {
  return (
    <label className={cx(styles.root, className)} data-variant={variant}>
      <input type="radio" className={styles.input} {...rest} />
      <span className={styles.control} aria-hidden="true" />
      {label || description ? (
        <span className={styles.text}>
          {label ? <span className={styles.label}>{label}</span> : null}
          {description ? <span className={styles.description}>{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}
