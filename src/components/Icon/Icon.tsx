import type { SVGAttributes } from 'react';
import { icons, type IconName } from './icons';
import styles from './Icon.module.css';

export interface IconProps extends Omit<SVGAttributes<SVGSVGElement>, 'children' | 'name'> {
  /** Which icon to draw. */
  name: IconName;
  /** Width and height in px. Defaults to the icon's intrinsic size. */
  size?: number;
  /** Accessible name. Without it the icon is decorative (`aria-hidden`). */
  title?: string;
  /** Always flips the icon horizontally (a left chevron used as "next"). Reading-direction flipping is `data-mirror`, below. */
  mirrored?: boolean;
  /**
   * Flip in right-to-left pages. On by default for icons that point along the reading direction
   * (`chevronLeft`, `arrowRight`, `external` ...). Pass `false` for an arrow that means a fixed screen direction.
   */
  isDirectional?: boolean;
  /** A heavier stroke for small marks (the tick in a progress dot) that would look hairline at 14px. */
  isBold?: boolean;
}

const DIRECTIONAL: ReadonlySet<IconName> = new Set<IconName>(['chevronLeft', 'doubleChevronLeft', 'arrowLeft', 'arrowRight', 'external', 'logout']);

export function Icon({ name, size, title, mirrored = false, isDirectional, isBold = false, className, ...rest }: IconProps) {
  const def = icons[name];
  const px = size ?? def.size;
  const classes = [styles.icon, mirrored ? styles.mirrored : '', className ?? ''].filter(Boolean).join(' ');

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={px}
      height={px}
      viewBox={def.viewBox}
      fill="none"
      role={title ? 'img' : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
      data-mirror={(isDirectional ?? DIRECTIONAL.has(name)) || undefined}
      data-bold={isBold || undefined}
      className={classes}
      {...rest}
    >
      {title ? <title>{title}</title> : null}
      {def.paths.map((path, index) => {
        const isFilled = 'filled' in path && path.filled;
        const isSecondary = 'tone' in path && path.tone === 'secondary';
        const strokeWidth = 'strokeWidth' in path ? path.strokeWidth : undefined;
        return (
          <path
            key={index}
            d={path.d}
            className={isSecondary ? styles.secondary : undefined}
            {...(isFilled
              ? { fill: 'currentColor' }
              : {
                  stroke: 'currentColor',
                  strokeWidth: strokeWidth ?? 1.5,
                  strokeLinecap: 'round' as const,
                  strokeLinejoin: 'round' as const,
                })}
          />
        );
      })}
    </svg>
  );
}
