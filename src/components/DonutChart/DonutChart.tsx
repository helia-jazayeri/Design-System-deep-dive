import { useState } from 'react';
import { formatPercent } from '../../data/format';
import { cx } from '../../utils/cx';
import styles from './DonutChart.module.css';

export interface DonutSlice {
  id: string;
  label: string;
  value: number;
  /** Quiet second line in the legend, e.g. "12 payments". */
  note?: string;
}

export interface DonutChartProps {
  /** Largest first. Up to five slices; put the rest in one "Other" slice, which is drawn grey. */
  slices: readonly DonutSlice[];
  /** `id` of a slice to draw grey, usually "other". */
  otherId?: string;
  formatValue: (value: number) => string;
  /** Small line in the middle, above the total ("This month"). */
  centerLabel: string;
  /** Accessible summary; the legend next to the ring holds every number as text. */
  summary: string;
  /** Makes a legend row and its slice of the ring a link, e.g. to the links behind that slice. Return `undefined` to leave a slice plain. Give every slice one, "Other" included, so the ring behaves the same everywhere. */
  getHref?: (slice: DonutSlice) => string | undefined;
  size?: number;
  /** `row` puts the legend beside the ring, `stacked` puts it under the ring for a tall, narrow panel. */
  layout?: 'row' | 'stacked';
  className?: string;
}

/**
 * A ring that shows how a total splits, with a legend that lists every slice, its value and its share.
 * Hovering or focusing a slice or a legend row lifts the slice and shows it in the middle of the ring.
 */
export function DonutChart({ slices, otherId, formatValue, centerLabel, summary, getHref, size = 200, layout = 'row', className }: DonutChartProps) {
  const [active, setActive] = useState<string | null>(null);
  const total = slices.reduce((sum, slice) => sum + slice.value, 0);
  const stroke = Math.round(size * 0.14);
  const radius = (size - stroke) / 2 - 4;
  const circumference = 2 * Math.PI * radius;
  const gap = slices.length > 1 ? 3 : 0;

  let offset = 0;
  const arcs = slices.map((slice, index) => {
    const length = total > 0 ? (slice.value / total) * circumference : 0;
    const arc = { ...slice, index, share: total > 0 ? slice.value / total : 0, length: Math.max(0, length - gap), offset };
    offset += length;
    return arc;
  });
  const current = arcs.find((arc) => arc.id === active);
  const sliceKey = (arc: (typeof arcs)[number]) => (arc.id === otherId ? 'other' : arc.index);

  return (
    <div className={cx(styles.root, className)} data-layout={layout} role="group" aria-label={summary}>
      <div className={styles.ring} style={{ inlineSize: size, blockSize: size }}>
        <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true" className={styles.svg}>
          <circle className={styles.track} cx={size / 2} cy={size / 2} r={radius} strokeWidth={stroke} />
          {arcs.map((arc) => {
            const link = getHref?.(arc);
            const circle = (
              <circle
                className={styles.arc}
                data-slice={sliceKey(arc)}
                data-dim={active !== null && active !== arc.id ? true : undefined}
                data-link={link ? true : undefined}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                strokeWidth={active === arc.id ? stroke + 6 : stroke}
                strokeDasharray={`${arc.length} ${circumference - arc.length}`}
                strokeDashoffset={-arc.offset}
                onPointerEnter={() => setActive(arc.id)}
                onPointerLeave={() => setActive(null)}
              />
            );
            // The ring is hidden from assistive technology (the legend holds the same links), so its links stay out of the tab order.
            return link ? (
              <a key={arc.id} href={link} tabIndex={-1}>
                {circle}
              </a>
            ) : (
              <g key={arc.id}>{circle}</g>
            );
          })}
        </svg>
        <div className={styles.center} aria-hidden="true">
          {current ? (
            <>
              <span className={styles.centerShare} data-slice={sliceKey(current)}>
                {formatPercent(current.share)}
              </span>
              <span className={styles.centerValue}>{formatValue(current.value)}</span>
              <span className={styles.centerLabel} data-is-slice>
                {current.label}
              </span>
            </>
          ) : (
            <>
              <span className={styles.centerLabel}>{centerLabel}</span>
              <span className={styles.centerValue}>{formatValue(total)}</span>
            </>
          )}
        </div>
      </div>
      <ul className={styles.legend}>
        {arcs.map((arc) => {
          const link = getHref?.(arc);
          const content = (
            <>
              <span className={styles.swatch} aria-hidden="true" />
              <span className={styles.text}>
                <span className={styles.label}>{arc.label}</span>
                {arc.note ? <span className={styles.note}>{arc.note}</span> : null}
              </span>
              <span className={styles.values}>
                <span className={styles.value}>{formatValue(arc.value)}</span>
                <span className={styles.share}>{formatPercent(arc.share)}</span>
              </span>
              <span className={styles.bar} aria-hidden="true">
                <span className={styles.barFill} style={{ inlineSize: `${arc.share * 100}%` }} />
              </span>
            </>
          );
          return (
            <li
              key={arc.id}
              className={styles.item}
              data-slice={sliceKey(arc)}
              data-active={active === arc.id || undefined}
              tabIndex={link ? undefined : 0}
              onPointerEnter={() => setActive(arc.id)}
              onPointerLeave={() => setActive(null)}
              onFocus={() => setActive(arc.id)}
              onBlur={() => setActive(null)}
            >
              {link ? (
                <a className={styles.row} href={link}>
                  {content}
                </a>
              ) : (
                <span className={styles.row}>{content}</span>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
