import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './Stat.module.css';

export interface StatProps {
  label: string;
  /** The figure, already formatted (`$8,240.50`). */
  value: string;
  /** One quiet line under the figure: a comparison, a count or a date. */
  detail?: ReactNode;
  /** Small pill before `detail`, such as a change (`+14.2%`) or a count. */
  chip?: ReactNode;
  /**
   * `plain` is a number without a box. `blue`, `green`, `amber` and `indigo` are the coloured gradient
   * cards of the dashboard: blue = money in, green = paid, amber = waiting, indigo = links and payouts.
   */
  tone?: 'plain' | 'blue' | 'green' | 'amber' | 'indigo' | 'neutral';
  /**
   * How a coloured tone is drawn. `solid` is the gradient card, kept for the dashboard only.
   * `soft` is a white card with a tinted icon tile. `metric` is a white card with the figure and its trend
   * on one line, a two-part footer and a coloured strip along the bottom edge (Payment links).
   */
  variant?: 'solid' | 'soft' | 'metric';
  /** Metric cards: the change next to the figure, such as `+12%`. */
  trend?: ReactNode;
  /** Colour of `trend`. */
  trendTone?: 'success' | 'error' | 'neutral';
  /** Metric cards: small word after the figure, such as "30 days". */
  unit?: string;
  /** Metric cards: second footer item, pushed to the end of the line. */
  aside?: ReactNode;
  /** Icon in the corner of a coloured card. */
  icon?: IconName;
  className?: string;
}

/** A headline number. Put several in a `StatGroup` to line them up. */
export function Stat({ label, value, detail, chip, tone = 'plain', variant = 'solid', trend, trendTone = 'success', unit, aside, icon, className }: StatProps) {
  return (
    <div className={cx(styles.stat, className)} data-tone={tone} data-variant={tone === 'plain' ? undefined : variant}>
      <dt className={styles.label}>{label}</dt>
      <dd className={styles.value}>{value}</dd>
      {trend || unit ? (
        <dd className={styles.valueNote}>
          {trend ? (
            <span className={styles.trend} data-tone={trendTone}>
              {trend}
            </span>
          ) : null}
          {unit ? <span className={styles.unit}>{unit}</span> : null}
        </dd>
      ) : null}
      {icon && tone !== 'plain' ? (
        <span className={styles.icon} aria-hidden="true">
          <Icon name={icon} size={22} />
        </span>
      ) : null}
      {chip || detail || aside ? (
        <dd className={styles.footer}>
          {chip ? <span className={styles.chip}>{chip}</span> : null}
          {detail ? <span className={styles.detail}>{detail}</span> : null}
          {aside ? <span className={styles.aside}>{aside}</span> : null}
        </dd>
      ) : null}
    </div>
  );
}

export function StatGroup({ children, className }: { children: ReactNode; className?: string }) {
  return <dl className={cx(styles.group, className)}>{children}</dl>;
}
