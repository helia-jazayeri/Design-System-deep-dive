import { useId, type TextareaHTMLAttributes } from 'react';
import { useT } from '../../i18n';
import { cx } from '../../utils/cx';
import styles from './Textarea.module.css';

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  /** Hint under the field. Turns red when `isInvalid` is set. */
  helperText?: string;
  isInvalid?: boolean;
  /** Adds a muted "(optional)" after the label. */
  isOptional?: boolean;
}

export function Textarea({ label, helperText, isInvalid = false, isOptional = false, id, rows = 3, className, ...rest }: TextareaProps) {
  const t = useT();
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const helperId = `${fieldId}-helper`;

  return (
    <div className={cx(styles.field, className)} data-invalid={isInvalid || undefined}>
      {label ? (
        <label className={styles.label} htmlFor={fieldId}>
          {label}
          {isOptional ? <span className={styles.optional}> {t('ui.optional')}</span> : null}
        </label>
      ) : null}
      <textarea
        id={fieldId}
        rows={rows}
        className={styles.textarea}
        aria-invalid={isInvalid || undefined}
        aria-describedby={helperText ? helperId : undefined}
        {...rest}
      />
      {helperText ? (
        <p id={helperId} className={styles.helper}>
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
