import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useI18n } from '../../i18n';
import { cx } from '../../utils/cx';
import { monotonePath, niceScale, type Point } from '../LineChart/chartMath';
import styles from './BarChart.module.css';

export interface BarChartLine {
  label: string;
  values: readonly number[];
  /** Formats the line's values and its axis at inline-end, e.g. a payment count. */
  formatValue: (value: number) => string;
}

export interface BarChartProps {
  /** Label of each bar, shown in the tooltip ("Nov 21"). */
  labels: readonly string[];
  /** Positions that get an x-axis tick. Defaults to every bar. */
  ticks?: readonly { index: number; label: string }[];
  /** Name of the bar values, shown in the tooltip ("Money collected"). */
  barLabel: string;
  values: readonly number[];
  formatValue: (value: number) => string;
  /** Short value for y-axis ticks ("$400"). Defaults to `formatValue`. */
  formatTick?: (value: number) => string;
  /** A second measure drawn as an amber line with its own axis at inline-end. */
  line?: BarChartLine;
  /** Bar drawn in the darker brand colour when nothing is hovered, such as the best day. */
  highlightIndex?: number;
  /** Accessible summary of what the chart shows. */
  summary: string;
  height?: number;
  className?: string;
}

/**
 * Column chart, optionally with a line for a second measure (money as bars, payments as a line).
 * Hover or use the arrow keys to read each bar. Offer the same numbers as a table next to it.
 */
export function BarChart({
  labels,
  ticks,
  barLabel,
  values,
  formatValue,
  formatTick = formatValue,
  line,
  highlightIndex,
  summary,
  height = 280,
  className,
}: BarChartProps) {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  const [active, setActive] = useState<number | null>(null);

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(240, Math.round(entry.contentRect.width))));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const pad = { top: 16, right: line ? 44 : 8, bottom: 28, left: 52 };
  const count = labels.length;
  const plotW = width - pad.left - pad.right;
  const plotH = height - pad.top - pad.bottom;
  const scale = niceScale(Math.max(0, ...values));
  const steps = Math.round(scale.max / scale.step);
  // The line gets its own axis, cut into the same number of steps so its labels sit on the same grid lines.
  const lineStep = line ? niceScale(Math.max(0, ...line.values), steps).step : 1;
  const lineScale = line ? { max: lineStep * steps, step: lineStep } : null;
  const slot = plotW / Math.max(1, count);
  const barW = Math.max(4, Math.min(48, slot * 0.58));
  const cx0 = (i: number) => pad.left + slot * i + slot / 2;
  const y = (v: number) => pad.top + plotH - (v / scale.max) * plotH;
  const yLine = (v: number) => pad.top + plotH - (v / (lineScale?.max || 1)) * plotH;
  const yTicks = Array.from({ length: steps + 1 }, (_, i) => i * scale.step);
  const xTicks = ticks ?? labels.map((label, index) => ({ index, label }));

  const linePoints: Point[] = line ? line.values.map((v, i) => [cx0(i), yLine(v)] as const) : [];

  const indexFromPointer = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * width;
    return Math.min(count - 1, Math.max(0, Math.floor((px - pad.left) / slot)));
  };

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = active ?? highlightIndex ?? count - 1;
    if (event.key === 'ArrowRight') setActive(Math.min(count - 1, current + 1));
    else if (event.key === 'ArrowLeft') setActive(Math.max(0, current - 1));
    else if (event.key === 'Home') setActive(0);
    else if (event.key === 'End') setActive(count - 1);
    else if (event.key === 'Escape') setActive(null);
    else return;
    event.preventDefault();
  };

  const strong = active ?? highlightIndex;
  const tooltipLeft = active !== null ? Math.min(Math.max(cx0(active), pad.left + 80), width - 90) : 0;

  return (
    <div
      ref={rootRef}
      className={cx(styles.root, className)}
      // Time runs left to right in every language, so the drawing and its arrow keys stay left to right.
      dir="ltr"
      tabIndex={0}
      role="group"
      aria-label={`${summary} ${t('ui.chart.barHint')}`}
      onKeyDown={onKey}
      onBlur={() => setActive(null)}
    >
      <svg
        className={styles.svg}
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        aria-hidden="true"
        onPointerMove={(event) => setActive(indexFromPointer(event))}
        onPointerLeave={() => setActive(null)}
      >
        {yTicks.map((tick, i) => (
          <g key={tick}>
            <line className={tick === 0 ? styles.baseline : styles.grid} x1={pad.left} x2={width - pad.right} y1={y(tick)} y2={y(tick)} />
            <text className={styles.tick} x={pad.left - 10} y={y(tick) + 4} textAnchor="end">
              {formatTick(tick)}
            </text>
            {line && lineScale ? (
              <text className={cx(styles.tick, styles.tickLine)} x={width - pad.right + 10} y={y(tick) + 4} textAnchor="start">
                {line.formatValue(i * lineScale.step)}
              </text>
            ) : null}
          </g>
        ))}
        {active !== null ? <rect className={styles.hover} x={cx0(active) - slot / 2} y={pad.top} width={slot} height={plotH} rx={6} /> : null}
        {values.map((v, i) => {
          const top = y(v);
          const h = Math.max(v > 0 ? 2 : 0, y(0) - top);
          return (
            <rect
              key={i}
              className={cx(styles.bar, i === strong && styles.barStrong)}
              x={cx0(i) - barW / 2}
              y={y(0) - h}
              width={barW}
              height={h}
              rx={Math.min(6, barW / 3)}
            />
          );
        })}
        {line ? (
          <>
            <path className={styles.line} d={monotonePath(linePoints)} />
            {linePoints.map(([px, py], i) => (
              <circle key={i} className={cx(styles.lineDot, i === active && styles.lineDotActive)} cx={px} cy={py} r={i === active ? 4.5 : 3} />
            ))}
          </>
        ) : null}
        {xTicks.map((tick, i) => (
          <text
            key={tick.index}
            className={cx(styles.tick, tick.index === strong && styles.tickStrong)}
            x={cx0(tick.index)}
            y={height - 8}
            textAnchor={xTicks.length > 2 && i === xTicks.length - 1 && ticks ? 'end' : 'middle'}
          >
            {tick.label}
          </text>
        ))}
      </svg>

      {active !== null ? (
        <div className={styles.tooltip} style={{ insetInlineStart: tooltipLeft, insetBlockStart: pad.top }}>
          <span className={styles.tooltipTitle}>{labels[active]}</span>
          <span className={styles.tooltipRow}>
            <span className={styles.keyBar} aria-hidden="true" />
            {barLabel}
            <span className={styles.tooltipValue}>{formatValue(values[active] ?? 0)}</span>
          </span>
          {line ? (
            <span className={styles.tooltipRow}>
              <span className={styles.keyLine} aria-hidden="true" />
              {line.label}
              <span className={styles.tooltipValue}>{line.formatValue(line.values[active] ?? 0)}</span>
            </span>
          ) : null}
        </div>
      ) : null}

      <span className={styles.live} aria-live="polite">
        {active !== null
          ? `${labels[active]}: ${barLabel} ${formatValue(values[active] ?? 0)}${line ? `, ${line.label} ${line.formatValue(line.values[active] ?? 0)}` : ''}`
          : ''}
      </span>
    </div>
  );
}
