import { useCallback, useId, type InputHTMLAttributes, type Ref } from 'react';
import { useT } from '../../i18n';
import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './Input.module.css';

export interface InputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'prefix'> {
  ref?: Ref<HTMLInputElement>;
  /** Visible label above the field. */
  label?: string;
  /** Hint under the field. Turns red when `isInvalid` is set. */
  helperText?: string;
  /** Error state. Colours the helper text and sets `aria-invalid`. */
  isInvalid?: boolean;
  /** Adds a muted "(optional)" after the label. */
  isOptional?: boolean;
  /** Icon at inline-end. */
  icon?: IconName;
  /** Short text inside the field at inline-start, such as `$`. */
  prefix?: string;
  /** Short text inside the field at inline-end, such as `USD`. */
  suffix?: string;
}

/** Types whose value is Latin text or digits (addresses, numbers): they stay left to right inside a right-to-left page. */
const LTR_TYPES = new Set(['email', 'tel', 'url', 'number']);

/**
 * Chrome rewrites `dir` on a text field by itself when the keyboard layout or the "right to left" shortcut changes, which
 * pushed a typed English name to the right edge. Free-text fields follow their content (`auto`), so we put it back.
 */
function keepDirectionAuto(element: HTMLInputElement | null) {
  if (!element) return;
  const restore = () => {
    if (element.getAttribute('dir') !== 'auto') element.setAttribute('dir', 'auto');
  };
  const observer = new MutationObserver(restore);
  observer.observe(element, { attributes: true, attributeFilter: ['dir'] });
  return () => observer.disconnect();
}

export function Input({
  label,
  helperText,
  isInvalid = false,
  isOptional = false,
  icon,
  prefix,
  suffix,
  id,
  required,
  disabled,
  className,
  type,
  ref,
  dir,
  ...rest
}: InputProps) {
  const t = useT();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const helperId = `${inputId}-helper`;
  const direction = dir ?? (type && LTR_TYPES.has(type) ? 'ltr' : type === 'password' ? undefined : 'auto');
  const setRef = useCallback(
    (element: HTMLInputElement | null) => {
      if (typeof ref === 'function') ref(element);
      else if (ref) ref.current = element;
      if (direction !== 'auto') return;
      return keepDirectionAuto(element);
    },
    [ref, direction],
  );

  return (
    <div className={cx(styles.field, className)} data-invalid={isInvalid || undefined} data-disabled={disabled || undefined}>
      {label ? (
        <label className={styles.label} htmlFor={inputId}>
          {label}
          {required ? <span className={styles.required} aria-hidden="true"> *</span> : null}
          {isOptional ? <span className={styles.optional}> {t('ui.optional')}</span> : null}
        </label>
      ) : null}
      <div className={styles.control}>
        {prefix ? <span className={styles.affix} aria-hidden="true">{prefix}</span> : null}
        <input
          id={inputId}
          type={type}
          ref={setRef}
          dir={direction}
          className={styles.input}
          required={required}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          aria-describedby={helperText ? helperId : undefined}
          {...rest}
        />
        {suffix ? <span className={styles.affix} aria-hidden="true">{suffix}</span> : null}
        {icon ? <Icon name={icon} className={styles.icon} /> : null}
      </div>
      {helperText ? (
        <p id={helperId} className={styles.helper}>
          {isInvalid ? <Icon name="alertCircle" size={14} /> : null}
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
