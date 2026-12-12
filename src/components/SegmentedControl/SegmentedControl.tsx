import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './SegmentedControl.module.css';

export interface SegmentedOption<Value extends string> {
  value: Value;
  /** Visible text. With `icon` and no visible text, pass `isIconOnly` and this becomes the accessible name. */
  label: string;
  icon?: IconName;
  isIconOnly?: boolean;
  /** This option opens a popup (a calendar, say) instead of switching the view. Pair with `isExpanded`. */
  hasPopup?: boolean;
  /** Whether that popup is open now. */
  isExpanded?: boolean;
}

export interface SegmentedControlProps<Value extends string> {
  options: readonly SegmentedOption<Value>[];
  value: Value;
  onChange: (value: Value) => void;
  /** Accessible name of the group, e.g. "Chart period". */
  label: string;
  className?: string;
}

/** A small group of toggle buttons for switching a view, such as Daily / Weekly / Monthly. */
export function SegmentedControl<Value extends string>({ options, value, onChange, label, className }: SegmentedControlProps<Value>) {
  return (
    <div role="group" aria-label={label} className={cx(styles.group, className)}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          className={styles.option}
          aria-pressed={option.value === value}
          aria-label={option.isIconOnly ? option.label : undefined}
          aria-haspopup={option.hasPopup ? 'dialog' : undefined}
          aria-expanded={option.hasPopup ? Boolean(option.isExpanded) : undefined}
          data-icon-only={option.isIconOnly || undefined}
          title={option.label}
          onClick={() => onChange(option.value)}
        >
          {option.icon ? <Icon name={option.icon} size={16} /> : null}
          {option.isIconOnly ? null : <span className={styles.label}>{option.label}</span>}
        </button>
      ))}
    </div>
  );
}
