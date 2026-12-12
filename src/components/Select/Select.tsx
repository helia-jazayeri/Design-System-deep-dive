import { useId, type SelectHTMLAttributes } from 'react';
import { Icon } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './Select.module.css';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  options: readonly SelectOption[];
  /** Visible label above the field. Without it, pass `aria-label`. */
  label?: string;
  /** Hint under the field. */
  helperText?: string;
}

/** Native select with the Input look, so keyboard and screen reader behaviour come for free. */
export function Select({ options, label, helperText, id, className, ...rest }: SelectProps) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const helperId = `${selectId}-helper`;

  return (
    <div className={cx(styles.field, className)}>
      {label ? (
        <label className={styles.label} htmlFor={selectId}>
          {label}
        </label>
      ) : null}
      <div className={styles.control}>
        <select id={selectId} className={styles.select} aria-describedby={helperText ? helperId : undefined} {...rest}>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        <Icon name="chevronDown" size={16} className={styles.chevron} />
      </div>
      {helperText ? (
        <p id={helperId} className={styles.helper}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
