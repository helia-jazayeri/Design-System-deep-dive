import type { ButtonHTMLAttributes, Ref } from 'react';
import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './Button.module.css';

export interface ButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color'> {
  ref?: Ref<HTMLButtonElement>;
  /**
   * `filled` = solid background (Figma "Fill"), `outlined` = border only (Figma "outline"),
   * `ghost` = no background until hover, for icon actions inside rows.
   */
  variant?: 'filled' | 'outlined' | 'ghost';
  /** Colour role. Only one `primary` button per area. */
  color?: 'primary' | 'secondary';
  /** Height: sm 32 · md 40 · lg 48. */
  size?: 'sm' | 'md' | 'lg';
  /**
   * `fab` is a 48px circle and `icon` is a square sized by `size` (e.g. the table-toolbar filter button).
   * Both hold only an icon and need an `aria-label`.
   */
  shape?: 'default' | 'fab' | 'icon';
  /** Leading icon (inline-start). */
  icon?: IconName;
  /** Stretches the button to the full width of its container. */
  isFullWidth?: boolean;
}

export function Button({
  variant = 'filled',
  color = 'primary',
  size = 'md',
  shape = 'default',
  icon,
  isFullWidth = false,
  type = 'button',
  className,
  children,
  ...rest
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cx(styles.button, isFullWidth && styles.fullWidth, className)}
      data-variant={variant}
      data-color={color}
      data-size={size}
      data-shape={shape}
      {...rest}
    >
      {icon ? <Icon name={icon} size={shape === 'default' ? 18 : 20} /> : null}
      {children}
    </button>
  );
}
