import { useId, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** Text next to the checkbox. Leave empty for the label-less ("Empty") variant and pass `aria-label`. */
  label?: string;
  /** Muted line under the label. */
  description?: string;
  /** Extra controls shown under the label while checked, such as an expiry picker. */
  children?: ReactNode;
}

export function Checkbox({ label, description, children, className, id, ...rest }: CheckboxProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = description ? `${inputId}-description` : undefined;

  return (
    <div className={cx(styles.wrap, className)}>
      <label className={styles.root} htmlFor={inputId}>
        <input id={inputId} type="checkbox" className={styles.input} aria-describedby={descriptionId} {...rest} />
        <span className={styles.control} aria-hidden="true">
          <svg className={styles.check} viewBox="0 0 12 12" fill="none">
            <path d="M2.5 6.25 5 8.5l4.5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        {label || description ? (
          <span className={styles.text}>
            {label ? <span className={styles.label}>{label}</span> : null}
            {description ? (
              <span id={descriptionId} className={styles.description}>
                {description}
              </span>
            ) : null}
          </span>
        ) : null}
      </label>
      {children && rest.checked ? <div className={styles.extra}>{children}</div> : null}
    </div>
  );
}
