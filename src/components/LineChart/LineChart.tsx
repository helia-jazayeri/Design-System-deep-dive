import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent, type PointerEvent } from 'react';
import { useI18n } from '../../i18n';
import { cx } from '../../utils/cx';
import { monotonePath, niceScale, type Point } from './chartMath';
import styles from './LineChart.module.css';

export interface LineSeries {
  id: string;
  label: string;
  /** One value per x label. `null` leaves a gap, e.g. days that have not happened yet. */
  values: readonly (number | null)[];
  /** `primary` = brand line with a soft area, `compare` = dashed grey line. */
  variant: 'primary' | 'compare';
}

export interface LineChartProps {
  series: readonly LineSeries[];
  /** Label of each x position, shown in the tooltip ("Nov 21"). */
  labels: readonly string[];
  /** Positions that get an x-axis tick, with their tick text. */
  ticks: readonly { index: number; label: string }[];
  formatValue: (value: number) => string;
  /** Short value for y-axis ticks ("$400"). Defaults to `formatValue`. */
  formatTick?: (value: number) => string;
  /** Index to mark when nothing is hovered, such as the best day. */
  highlightIndex?: number;
  /** Text shown in the marker at `highlightIndex`, e.g. "Nov 21 · 9 payments". */
  highlightNote?: string;
  /** Extra tooltip line for a position, e.g. the payment count. */
  describe?: (index: number) => string | undefined;
  /** Accessible summary of what the chart shows. */
  summary: string;
  height?: number;
  className?: string;
}

const PAD = { top: 16, right: 8, bottom: 28, left: 52 };

/**
 * Smooth line chart with a hover and keyboard tooltip. Use one primary series and at most one comparison;
 * always offer the same numbers as a table next to it.
 */
export function LineChart({
  series,
  labels,
  ticks,
  formatValue,
  formatTick = formatValue,
  highlightIndex,
  highlightNote,
  describe,
  summary,
  height = 280,
  className,
}: LineChartProps) {
  const { t } = useI18n();
  const rootRef = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(800);
  const [active, setActive] = useState<number | null>(null);
  const gradientId = useId();

  useEffect(() => {
    const node = rootRef.current;
    if (!node || typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(240, Math.round(entry.contentRect.width))));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const count = labels.length;
  const plotW = width - PAD.left - PAD.right;
  const plotH = height - PAD.top - PAD.bottom;
  const allValues = series.flatMap((s) => s.values.filter((v): v is number => v !== null));
  const scale = niceScale(Math.max(0, ...allValues));
  const x = (i: number) => PAD.left + (count <= 1 ? plotW / 2 : (i / (count - 1)) * plotW);
  const y = (v: number) => PAD.top + plotH - (v / scale.max) * plotH;

  const paths = useMemo(
    () =>
      series.map((s) => {
        const points: Point[] = [];
        s.values.forEach((v, i) => {
          if (v !== null) points.push([x(i), y(v)]);
        });
        const line = monotonePath(points);
        const area =
          s.variant === 'primary' && points.length > 1
            ? `${line} L${points[points.length - 1][0]},${y(0)} L${points[0][0]},${y(0)} Z`
            : null;
        const last = points[points.length - 1];
        return { ...s, line, area, last };
      }),
    // x and y only depend on width, height and the scale, all listed here.
    [series, width, height, scale.max],
  );

  const yTicks = Array.from({ length: Math.round(scale.max / scale.step) + 1 }, (_, i) => i * scale.step);
  const primary = series.find((s) => s.variant === 'primary');
  const primaryEnd = paths.find((p) => p.variant === 'primary')?.last;
  const shown = active ?? null;

  const indexFromPointer = (event: PointerEvent<SVGSVGElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const px = ((event.clientX - box.left) / box.width) * width;
    const i = Math.round(((px - PAD.left) / plotW) * (count - 1));
    return Math.min(count - 1, Math.max(0, i));
  };

  const lastIndexWithData = primary ? primary.values.reduce<number>((acc, v, i) => (v !== null ? i : acc), 0) : count - 1;

  const onKey = (event: KeyboardEvent<HTMLDivElement>) => {
    const current = active ?? highlightIndex ?? lastIndexWithData;
    if (event.key === 'ArrowRight') setActive(Math.min(count - 1, current + 1));
    else if (event.key === 'ArrowLeft') setActive(Math.max(0, current - 1));
    else if (event.key === 'Home') setActive(0);
    else if (event.key === 'End') setActive(count - 1);
    else if (event.key === 'Escape') setActive(null);
    else return;
    event.preventDefault();
  };

  const tooltipLeft = shown !== null ? Math.min(Math.max(x(shown), PAD.left + 80), width - 90) : 0;
  const markerIndex = shown ?? highlightIndex;
  const markerValue = markerIndex !== undefined && primary ? primary.values[markerIndex] : null;

  return (
    <div
      ref={rootRef}
      className={cx(styles.root, className)}
      // Time runs left to right in every language, so the drawing and its arrow keys stay left to right.
      dir="ltr"
      tabIndex={0}
      role="group"
      aria-label={`${summary} ${t('ui.chart.dayHint')}`}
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
        <defs>
          <linearGradient id={gradientId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" className={styles.areaStopTop} />
            <stop offset="1" className={styles.areaStopBottom} />
          </linearGradient>
        </defs>
        {yTicks.map((tick) => (
          <g key={tick}>
            <line className={tick === 0 ? styles.baseline : styles.grid} x1={PAD.left} x2={width - PAD.right} y1={y(tick)} y2={y(tick)} />
            <text className={styles.tick} x={PAD.left - 10} y={y(tick) + 4} textAnchor="end">
              {formatTick(tick)}
            </text>
          </g>
        ))}
        {ticks.map((tick, i) => (
          <text
            key={tick.index}
            className={cx(styles.tick, tick.index === highlightIndex && styles.tickStrong)}
            x={x(tick.index)}
            y={height - 8}
            textAnchor={i === 0 ? 'start' : i === ticks.length - 1 ? 'end' : 'middle'}
          >
            {tick.label}
          </text>
        ))}
        {paths.map((p) =>
          p.area ? <path key={`${p.id}-area`} d={p.area} fill={`url(#${gradientId})`} /> : null,
        )}
        {paths
          .slice()
          .sort((a) => (a.variant === 'compare' ? -1 : 1))
          .map((p) => (
            <path key={p.id} d={p.line} className={p.variant === 'primary' ? styles.primary : styles.compare} />
          ))}
        {markerIndex !== undefined && markerValue !== null && markerValue !== undefined ? (
          <>
            <line className={styles.guide} x1={x(markerIndex)} x2={x(markerIndex)} y1={y(markerValue)} y2={y(0)} />
            <circle className={styles.dot} cx={x(markerIndex)} cy={y(markerValue)} r={5} />
          </>
        ) : null}
        {primaryEnd && shown === null && lastIndexWithData !== highlightIndex ? (
          <circle className={styles.endDot} cx={primaryEnd[0]} cy={primaryEnd[1]} r={4} />
        ) : null}
      </svg>

      {shown !== null ? (
        <div className={styles.tooltip} style={{ insetInlineStart: tooltipLeft, insetBlockStart: PAD.top }}>
          <span className={styles.tooltipTitle}>{labels[shown]}</span>
          {series.map((s) => (
            <span key={s.id} className={styles.tooltipRow}>
              <span className={s.variant === 'primary' ? styles.keyPrimary : styles.keyCompare} aria-hidden="true" />
              {s.label}
              <span className={styles.tooltipValue}>{s.values[shown] === null ? '—' : formatValue(s.values[shown] as number)}</span>
            </span>
          ))}
          {describe?.(shown) ? <span className={styles.tooltipNote}>{describe(shown)}</span> : null}
        </div>
      ) : highlightIndex !== undefined && markerValue !== null && markerValue !== undefined && highlightNote ? (
        <div
          className={styles.callout}
          style={{ insetInlineStart: Math.max(PAD.left, x(highlightIndex) - 172), insetBlockStart: Math.max(0, y(markerValue) - 6) }}
        >
          <span className={styles.calloutValue}>{formatValue(markerValue)}</span>
          <span className={styles.calloutNote}>{highlightNote}</span>
        </div>
      ) : null}

      <span className={styles.live} aria-live="polite">
        {shown !== null
          ? `${labels[shown]}: ${series.map((s) => `${s.label} ${s.values[shown] === null ? t('ui.chart.noData') : formatValue(s.values[shown] as number)}`).join(', ')}`
          : ''}
      </span>
    </div>
  );
}
