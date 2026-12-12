import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useI18n } from '../../i18n';
import { formatCount } from '../../data/format';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { cx } from '../../utils/cx';
import { horizontalStep } from '../../utils/direction';
import styles from './DateRangePicker.module.css';

/** A span of whole days, both ends included. */
export interface DayRange {
  from: Date;
  to: Date;
}

export interface DateRangePreset extends DayRange {
  label: string;
}

export interface DateRangePickerProps {
  /** The range applied now. The picker opens on it. */
  value?: DayRange | null;
  /** First and last day that can be picked. Days outside are dimmed and cannot be chosen. */
  min: Date;
  max: Date;
  /** Marks this day with a dot ("today"). */
  today?: Date;
  /** Shortcuts on the inline-start side, such as "Last 7 days". */
  presets?: readonly DateRangePreset[];
  /** Called with the chosen range when the person presses Apply. */
  onApply: (range: DayRange) => void;
  /** Called on Cancel and on Escape. */
  onCancel: () => void;
  /** Accessible name of the dialog. */
  label?: string;
  /** Moves focus to a day when the panel mounts. On by default; turn off for a panel that is always on the page. */
  autoFocus?: boolean;
  className?: string;
}

/** Week order of the grid, Monday first. The short names are messages (`Mo` / `د`), the long names come from `Intl`. */
const WEEKDAYS = [
  { id: 'mon', key: 'ui.range.weekday.mon' },
  { id: 'tue', key: 'ui.range.weekday.tue' },
  { id: 'wed', key: 'ui.range.weekday.wed' },
  { id: 'thu', key: 'ui.range.weekday.thu' },
  { id: 'fri', key: 'ui.range.weekday.fri' },
  { id: 'sat', key: 'ui.range.weekday.sat' },
  { id: 'sun', key: 'ui.range.weekday.sun' },
] as const;

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const addMonths = (date: Date, months: number) => new Date(date.getFullYear(), date.getMonth() + months, 1);
const key = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
const same = (a: Date | null, b: Date | null) => Boolean(a && b && key(a) === key(b));
const clamp = (date: Date, lo: Date, hi: Date) => (date < lo ? lo : date > hi ? hi : date);
const weekdayIndex = (date: Date) => (date.getDay() + 6) % 7;
const dayCount = (from: Date, to: Date) => Math.round((to.getTime() - from.getTime()) / 86400000) + 1;

/**
 * A calendar in a popover for choosing a range of days: one month with arrows, shortcuts at the start, and
 * Apply / Cancel at the bottom. Click a first day, then a last day (the same day twice picks a single day).
 * Arrow keys move by day and week, Page Up / Page Down by month, Escape cancels.
 *
 * It renders only the panel; the caller positions it and closes it when the person clicks elsewhere.
 */
export function DateRangePicker({ value, min, max, today, presets = [], onApply, onCancel, label, autoFocus = true, className }: DateRangePickerProps) {
  const { t, locale } = useI18n();
  const { monthTitle, fullDate, shortDate, weekdayLong } = useMemo(
    () => ({
      monthTitle: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }),
      fullDate: new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
      shortDate: new Intl.DateTimeFormat(locale, { month: 'short', day: 'numeric', year: 'numeric' }),
      weekdayLong: new Intl.DateTimeFormat(locale, { weekday: 'long' }),
    }),
    [locale],
  );
  const lo = useMemo(() => startOfDay(min), [min]);
  const hi = useMemo(() => startOfDay(max), [max]);

  const [from, setFrom] = useState<Date | null>(value ? startOfDay(value.from) : null);
  const [to, setTo] = useState<Date | null>(value ? startOfDay(value.to) : null);
  const [hover, setHover] = useState<Date | null>(null);
  const [focusDay, setFocusDay] = useState<Date>(() => clamp(value ? startOfDay(value.from) : hi, lo, hi));
  const [view, setView] = useState<Date>(() => {
    const latest = startOfMonth(hi);
    const wanted = value ? startOfMonth(value.from) : latest;
    const first = startOfMonth(lo);
    return wanted > latest ? latest : wanted < first ? first : wanted;
  });

  const rootRef = useRef<HTMLDivElement>(null);
  const shouldFocus = useRef(autoFocus);

  // Focus the day on open, and give focus back to whatever opened the picker when it closes.
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    return () => previous?.focus?.();
  }, []);

  useEffect(() => {
    if (!shouldFocus.current) return;
    shouldFocus.current = false;
    rootRef.current?.querySelector<HTMLButtonElement>(`[data-day="${key(focusDay)}"]`)?.focus();
  }, [focusDay, view]);

  const showMonth = (date: Date) => {
    const latest = startOfMonth(hi);
    const first = startOfMonth(lo);
    const wanted = startOfMonth(date);
    setView(wanted > latest ? latest : wanted < first ? first : wanted);
  };

  const pick = (day: Date) => {
    setFocusDay(day);
    if (!from || to) {
      setFrom(day);
      setTo(null);
    } else if (day < from) {
      setFrom(day);
    } else {
      setTo(day);
    }
  };

  const move = (event: KeyboardEvent<HTMLButtonElement>, day: Date) => {
    let next: Date | null = null;
    // Left and right follow the visual direction: in a right-to-left page the next day is on the left.
    const step = horizontalStep(event.key);
    if (step !== 0) next = addDays(day, step);
    else if (event.key === 'ArrowUp') next = addDays(day, -7);
    else if (event.key === 'ArrowDown') next = addDays(day, 7);
    else if (event.key === 'Home') next = addDays(day, -weekdayIndex(day));
    else if (event.key === 'End') next = addDays(day, 6 - weekdayIndex(day));
    else if (event.key === 'PageUp') next = new Date(day.getFullYear(), day.getMonth() - 1, day.getDate());
    else if (event.key === 'PageDown') next = new Date(day.getFullYear(), day.getMonth() + 1, day.getDate());
    if (!next) return;
    event.preventDefault();
    next = clamp(next, lo, hi);
    shouldFocus.current = true;
    setFocusDay(next);
    if (next < view) setView(startOfMonth(next));
    else if (next >= addMonths(view, 1)) setView(startOfMonth(next));
  };

  // While the first day is chosen, the days up to the pointer are shown as the range-to-be.
  const end = to ?? hover;
  const shownFrom = from && end && end < from ? end : from;
  const shownTo = from && end ? (end < from ? from : end) : from;

  const stateOf = (day: Date) => {
    if (!shownFrom || !shownTo) return undefined;
    if (same(day, shownFrom) && same(day, shownTo)) return 'single';
    if (same(day, shownFrom)) return 'start';
    if (same(day, shownTo)) return 'end';
    return day > shownFrom && day < shownTo ? 'between' : undefined;
  };

  const renderMonth = (month: Date) => {
    const total = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
    const lead = weekdayIndex(month);
    const cells: (Date | null)[] = [...Array.from({ length: lead }, () => null), ...Array.from({ length: total }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
    while (cells.length % 7) cells.push(null);
    const weeks = Array.from({ length: cells.length / 7 }, (_, i) => cells.slice(i * 7, i * 7 + 7));
    const title = monthTitle.format(month);

    return (
      <div className={styles.month} key={key(month)}>
        <table className={styles.grid} role="grid" aria-label={title}>
          <caption className={styles.caption}>{title}</caption>
          <thead>
            <tr>
              {WEEKDAYS.map((weekday, index) => (
                <th key={weekday.id} scope="col" abbr={weekdayLong.format(new Date(2026, 10, 2 + index))} className={styles.weekday}>
                  {t(weekday.key)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {weeks.map((week, index) => (
              <tr key={index}>
                {week.map((day, column) => {
                  if (!day) return <td key={column} className={styles.empty} />;
                  const isDisabled = day < lo || day > hi;
                  const state = stateOf(day);
                  const isPicked = state === 'start' || state === 'end' || state === 'single';
                  return (
                    <td key={column} className={styles.cell} data-state={state}>
                      <button
                        type="button"
                        className={styles.day}
                        data-day={key(day)}
                        data-state={state}
                        data-today={same(day, today ?? null) || undefined}
                        disabled={isDisabled}
                        tabIndex={same(day, focusDay) ? 0 : -1}
                        aria-label={fullDate.format(day)}
                        aria-pressed={isPicked}
                        onClick={() => pick(day)}
                        onKeyDown={(event) => move(event, day)}
                        onPointerEnter={() => setHover(day)}
                        onPointerLeave={() => setHover(null)}
                        onFocus={() => setFocusDay(day)}
                      >
                        {formatCount(day.getDate())}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  const canGoBack = view > startOfMonth(lo);
  const canGoForward = view < startOfMonth(hi);
  const summary =
    from && to
      ? t('ui.range.summary', { from: shortDate.format(from), to: shortDate.format(to), days: t('ui.range.days', { count: dayCount(from, to) }) })
      : from
        ? t('ui.range.pickLast', { from: shortDate.format(from) })
        : t('ui.range.pickFirst');

  return (
    <div
      ref={rootRef}
      className={cx(styles.root, className)}
      role="dialog"
      aria-label={label ?? t('ui.range.label')}
      onKeyDown={(event) => {
        if (event.key === 'Escape') {
          event.stopPropagation();
          onCancel();
        }
      }}
    >
      <div className={styles.body}>
        {presets.length ? (
          <ul className={styles.presets} aria-label={t('ui.range.shortcuts')}>
            {presets.map((preset) => {
              const isActive = same(from, startOfDay(preset.from)) && same(to, startOfDay(preset.to));
              return (
                <li key={preset.label}>
                  <button
                    type="button"
                    className={styles.preset}
                    aria-pressed={isActive}
                    onClick={() => {
                      const first = clamp(startOfDay(preset.from), lo, hi);
                      setFrom(first);
                      setTo(clamp(startOfDay(preset.to), lo, hi));
                      setFocusDay(first);
                      showMonth(preset.to);
                    }}
                  >
                    {preset.label}
                  </button>
                </li>
              );
            })}
          </ul>
        ) : null}

        <div className={styles.months}>
          <button type="button" className={styles.nav} data-direction="back" aria-label={t('ui.range.previousMonth')} disabled={!canGoBack} onClick={() => setView(addMonths(view, -1))}>
            <Icon name="chevronLeft" size={18} />
          </button>
          <button type="button" className={styles.nav} data-direction="forward" aria-label={t('ui.range.nextMonth')} disabled={!canGoForward} onClick={() => setView(addMonths(view, 1))}>
            <Icon name="chevronLeft" size={18} mirrored />
          </button>
          {renderMonth(view)}
        </div>
      </div>

      <div className={styles.footer}>
        <span className={styles.summary} aria-live="polite">
          {summary}
        </span>
        <div className={styles.buttons}>
          <Button variant="outlined" color="secondary" size="sm" onClick={onCancel}>
            {t('common.cancel')}
          </Button>
          <Button size="sm" disabled={!from} onClick={() => from && onApply({ from, to: to ?? from })}>
            {t('ui.range.apply')}
          </Button>
        </div>
      </div>
    </div>
  );
}
