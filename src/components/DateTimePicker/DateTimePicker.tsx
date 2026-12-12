import { useEffect, useId, useMemo, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type Ref } from 'react';
import { useI18n } from '../../i18n';
import { formatCount, formatDate, formatTime, fromDateTimeInput, toDateTimeInput } from '../../data/format';
import { Button } from '../Button';
import { Icon } from '../Icon';
import { cx } from '../../utils/cx';
import { horizontalStep } from '../../utils/direction';
import styles from './DateTimePicker.module.css';

export interface DateTimePickerProps {
  ref?: Ref<HTMLButtonElement>;
  /** Visible label above the field. */
  label?: string;
  /** Local date and time as `YYYY-MM-DDTHH:mm` (the format of `<input type="datetime-local">`), or `''` when empty. */
  value: string;
  onChange: (value: string) => void;
  /** First day that can be picked. Earlier days are dimmed. */
  min?: Date;
  /** Marks this day with a dot ("today"). */
  today?: Date;
  /** Hint under the field. Turns red when `isInvalid` is set. */
  helperText?: string;
  isInvalid?: boolean;
  /** Adds a muted "(optional)" after the label. */
  isOptional?: boolean;
  required?: boolean;
  disabled?: boolean;
  id?: string;
  className?: string;
}

type Step = 'day' | 'time';
type Mode = 'hour' | 'minute';
type Meridiem = 'AM' | 'PM';

/** Week order of the grid, Monday first (same short names as the date range picker). */
const WEEKDAYS = [
  { id: 'mon', key: 'ui.range.weekday.mon' },
  { id: 'tue', key: 'ui.range.weekday.tue' },
  { id: 'wed', key: 'ui.range.weekday.wed' },
  { id: 'thu', key: 'ui.range.weekday.thu' },
  { id: 'fri', key: 'ui.range.weekday.fri' },
  { id: 'sat', key: 'ui.range.weekday.sat' },
  { id: 'sun', key: 'ui.range.weekday.sun' },
] as const;

const HOURS = Array.from({ length: 12 }, (_, index) => index + 1);
const MINUTE_MARKS = Array.from({ length: 12 }, (_, index) => index * 5);

/** Numbers sit on a circle of this radius, as a share of the clock's width. The hand reaches the middle of a number. */
const RING = 39;

const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());
const startOfMonth = (date: Date) => new Date(date.getFullYear(), date.getMonth(), 1);
const addDays = (date: Date, days: number) => new Date(date.getFullYear(), date.getMonth(), date.getDate() + days);
const addMonths = (date: Date, months: number) => new Date(date.getFullYear(), date.getMonth() + months, 1);
const key = (date: Date) => `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
const same = (a: Date | null, b: Date | null) => Boolean(a && b && key(a) === key(b));
const weekdayIndex = (date: Date) => (date.getDay() + 6) % 7;
const wrap = (value: number, size: number) => ((value % size) + size) % size;

/** Where a number sits on the clock face, as percentages from the top and the start of the face. */
function spot(turn: number) {
  const radians = (turn / 12) * Math.PI * 2;
  return { insetInlineStart: `${50 + RING * Math.sin(radians)}%`, insetBlockStart: `${50 - RING * Math.cos(radians)}%` };
}

/**
 * A field that opens a small panel in two steps: first the day on a calendar, then the time on a round clock.
 * Picking a day moves straight to the clock; drag the blue hand to the hour, then to the minute, and press Set time.
 * The value is a local `YYYY-MM-DDTHH:mm` string, so it is a drop-in for `<input type="datetime-local">`.
 *
 * Calendar: arrow keys move by day and week, Page Up / Page Down by month. Clock: arrow keys change the value,
 * Enter goes from the hours to the minutes, Escape closes the panel.
 */
export function DateTimePicker({ ref, label, value, onChange, min, today, helperText, isInvalid = false, isOptional = false, required, disabled, id, className }: DateTimePickerProps) {
  const { t, locale } = useI18n();
  const generatedId = useId();
  const fieldId = id ?? generatedId;
  const helperId = `${fieldId}-helper`;
  const { monthTitle, fullDate, weekdayLong, twoDigits } = useMemo(
    () => ({
      monthTitle: new Intl.DateTimeFormat(locale, { month: 'long', year: 'numeric' }),
      fullDate: new Intl.DateTimeFormat(locale, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' }),
      weekdayLong: new Intl.DateTimeFormat(locale, { weekday: 'long' }),
      twoDigits: new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 }),
    }),
    [locale],
  );
  const lo = useMemo(() => (min ? startOfDay(min) : null), [min]);

  const parsed = fromDateTimeInput(value);
  const [isOpen, setIsOpen] = useState(false);
  const [step, setStep] = useState<Step>('day');
  const [day, setDay] = useState<Date | null>(null);
  const [view, setView] = useState<Date>(() => startOfMonth(today ?? new Date()));
  const [focusDay, setFocusDay] = useState<Date>(() => startOfDay(today ?? new Date()));
  const [hour, setHour] = useState(12);
  const [minute, setMinute] = useState(0);
  const [meridiem, setMeridiem] = useState<Meridiem>('PM');
  const [mode, setMode] = useState<Mode>('hour');
  const [isDragging, setIsDragging] = useState(false);

  const wrapRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const faceRef = useRef<HTMLDivElement>(null);
  const shouldFocusDay = useRef(false);
  // The hand turns by the shortest way: 11 to 12 goes on clockwise instead of back round the whole face.
  const handAngle = useRef(0);

  const setTrigger = (node: HTMLButtonElement | null) => {
    triggerRef.current = node;
    if (typeof ref === 'function') ref(node);
    else if (ref) ref.current = node;
  };

  const open = () => {
    const start = parsed ? startOfDay(parsed) : null;
    setDay(start);
    const focus = start ?? startOfDay(today ?? new Date());
    setFocusDay(focus);
    setView(startOfMonth(focus));
    if (parsed) {
      const h = parsed.getHours();
      setHour(h % 12 || 12);
      setMinute(parsed.getMinutes());
      setMeridiem(h >= 12 ? 'PM' : 'AM');
    } else {
      setHour(12);
      setMinute(0);
      setMeridiem('PM');
    }
    setMode('hour');
    setStep('day');
    shouldFocusDay.current = true;
    setIsOpen(true);
  };

  const close = () => {
    setIsOpen(false);
    triggerRef.current?.focus();
  };

  // A click anywhere outside the field and its panel closes the panel.
  useEffect(() => {
    if (!isOpen) return;
    const onPointerDown = (event: globalThis.PointerEvent) => {
      if (!wrapRef.current?.contains(event.target as Node)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [isOpen]);

  // Focus follows the step: the day on the calendar, then the clock.
  useEffect(() => {
    if (!isOpen) return;
    if (step === 'time') {
      faceRef.current?.focus();
    } else if (shouldFocusDay.current) {
      shouldFocusDay.current = false;
      wrapRef.current?.querySelector<HTMLButtonElement>(`[data-day="${key(focusDay)}"]`)?.focus();
    }
  }, [isOpen, step, focusDay, view]);

  const isDisabledDay = (date: Date) => Boolean(lo && date < lo);
  const canGoBack = !lo || view > startOfMonth(lo);

  const pickDay = (date: Date) => {
    if (isDisabledDay(date)) return;
    setDay(date);
    setFocusDay(date);
    setMode('hour');
    setStep('time');
  };

  const moveDay = (event: KeyboardEvent<HTMLButtonElement>, date: Date) => {
    let next: Date | null = null;
    const horizontal = horizontalStep(event.key);
    if (horizontal !== 0) next = addDays(date, horizontal);
    else if (event.key === 'ArrowUp') next = addDays(date, -7);
    else if (event.key === 'ArrowDown') next = addDays(date, 7);
    else if (event.key === 'Home') next = addDays(date, -weekdayIndex(date));
    else if (event.key === 'End') next = addDays(date, 6 - weekdayIndex(date));
    else if (event.key === 'PageUp') next = new Date(date.getFullYear(), date.getMonth() - 1, date.getDate());
    else if (event.key === 'PageDown') next = new Date(date.getFullYear(), date.getMonth() + 1, date.getDate());
    if (!next) return;
    event.preventDefault();
    if (lo && next < lo) next = lo;
    shouldFocusDay.current = true;
    setFocusDay(next);
    if (next < view || next >= addMonths(view, 1)) setView(startOfMonth(next));
  };

  const apply = () => {
    if (!day) return;
    onChange(toDateTimeInput(new Date(day.getFullYear(), day.getMonth(), day.getDate(), (hour % 12) + (meridiem === 'PM' ? 12 : 0), minute)));
    close();
  };

  // ---- Clock ----
  const setFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const box = event.currentTarget.getBoundingClientRect();
    const dx = event.clientX - (box.left + box.width / 2);
    const dy = event.clientY - (box.top + box.height / 2);
    const angle = wrap((Math.atan2(dx, -dy) * 180) / Math.PI, 360);
    if (mode === 'hour') setHour(Math.round(angle / 30) % 12 || 12);
    else setMinute(Math.round(angle / 6) % 60);
  };

  const onFacePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setIsDragging(true);
    setFromPointer(event);
  };

  const onFacePointerUp = () => {
    if (!isDragging) return;
    setIsDragging(false);
    // The hour is set: carry straight on to the minute.
    if (mode === 'hour') setMode('minute');
  };

  const onFaceKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let delta = 0;
    if (event.key === 'ArrowUp' || event.key === 'ArrowRight') delta = 1;
    else if (event.key === 'ArrowDown' || event.key === 'ArrowLeft') delta = -1;
    else if (event.key === 'PageUp') delta = mode === 'minute' ? 5 : 1;
    else if (event.key === 'PageDown') delta = mode === 'minute' ? -5 : -1;
    else if (event.key === 'Enter') {
      event.preventDefault();
      if (mode === 'hour') setMode('minute');
      else apply();
      return;
    } else return;
    event.preventDefault();
    if (mode === 'hour') setHour((current) => wrap(current - 1 + delta, 12) + 1);
    else setMinute((current) => wrap(current + delta, 60));
  };

  const target = mode === 'hour' ? (hour % 12) * 30 : minute * 6;
  handAngle.current += wrap(target - handAngle.current + 180, 360) - 180;
  const isBetweenMarks = mode === 'minute' && minute % 5 !== 0;

  // ---- Calendar ----
  const renderMonth = () => {
    const total = new Date(view.getFullYear(), view.getMonth() + 1, 0).getDate();
    const cells: (Date | null)[] = [...Array.from({ length: weekdayIndex(view) }, () => null), ...Array.from({ length: total }, (_, index) => new Date(view.getFullYear(), view.getMonth(), index + 1))];
    while (cells.length % 7) cells.push(null);
    const weeks = Array.from({ length: cells.length / 7 }, (_, index) => cells.slice(index * 7, index * 7 + 7));
    const title = monthTitle.format(view);
    return (
      <table className={styles.grid} role="grid" aria-label={title}>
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
          {weeks.map((week, row) => (
            <tr key={row}>
              {week.map((date, column) => (
                <td key={column} className={styles.cell}>
                  {date ? (
                    <button
                      type="button"
                      className={styles.day}
                      data-day={key(date)}
                      data-selected={same(date, day) || undefined}
                      data-today={same(date, today ?? null) || undefined}
                      disabled={isDisabledDay(date)}
                      tabIndex={same(date, focusDay) ? 0 : -1}
                      aria-label={fullDate.format(date)}
                      aria-pressed={same(date, day)}
                      onClick={() => pickDay(date)}
                      onKeyDown={(event) => moveDay(event, date)}
                      onFocus={() => setFocusDay(date)}
                    >
                      {formatCount(date.getDate())}
                    </button>
                  ) : null}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  };

  const valueText = parsed ? t('ui.datetime.value', { date: formatDate(parsed), time: formatTime(parsed) }) : null;
  const marks = mode === 'hour' ? HOURS : MINUTE_MARKS;
  const selectedMark = mode === 'hour' ? hour : minute;

  return (
    <div className={cx(styles.field, className)} data-invalid={isInvalid || undefined} data-disabled={disabled || undefined}>
      {label ? (
        <label className={styles.label} htmlFor={fieldId}>
          {label}
          {required ? <span className={styles.required} aria-hidden="true"> *</span> : null}
          {isOptional ? <span className={styles.optional}> {t('ui.optional')}</span> : null}
        </label>
      ) : null}

      <div className={styles.anchor} ref={wrapRef}>
        <button
          ref={setTrigger}
          id={fieldId}
          type="button"
          className={styles.trigger}
          disabled={disabled}
          aria-haspopup="dialog"
          aria-expanded={isOpen}
          aria-invalid={isInvalid || undefined}
          aria-describedby={helperText ? helperId : undefined}
          onClick={() => (isOpen ? close() : open())}
        >
          <span className={styles.value} data-placeholder={!valueText || undefined}>
            {valueText ?? t('ui.datetime.placeholder')}
          </span>
          <Icon name="calendar" size={18} className={styles.icon} />
        </button>

        {isOpen ? (
          <div
            className={styles.panel}
            role="dialog"
            aria-label={label ?? t('ui.datetime.label')}
            onKeyDown={(event) => {
              if (event.key === 'Escape') {
                event.stopPropagation();
                close();
              }
            }}
          >
            {step === 'day' ? (
              <div className={styles.step} key="day">
                <div className={styles.head}>
                  <span className={styles.month} aria-live="polite">
                    {monthTitle.format(view)}
                  </span>
                  <div className={styles.arrows}>
                    <button type="button" className={styles.nav} aria-label={t('ui.range.previousMonth')} disabled={!canGoBack} onClick={() => setView(addMonths(view, -1))}>
                      <Icon name="chevronLeft" size={18} />
                    </button>
                    <button type="button" className={styles.nav} aria-label={t('ui.range.nextMonth')} onClick={() => setView(addMonths(view, 1))}>
                      <Icon name="chevronLeft" size={18} mirrored />
                    </button>
                  </div>
                </div>
                {renderMonth()}
                <div className={styles.footer}>
                  <span className={styles.hint}>{t('ui.datetime.pickDay')}</span>
                  <div className={styles.buttons}>
                    <Button variant="outlined" color="secondary" size="sm" onClick={close}>
                      {t('common.cancel')}
                    </Button>
                    <Button size="sm" disabled={!day} icon="clock" onClick={() => setStep('time')}>
                      {t('common.next')}
                    </Button>
                  </div>
                </div>
              </div>
            ) : (
              <div className={styles.step} key="time">
                <button type="button" className={styles.dayButton} aria-label={`${t('ui.datetime.changeDay')}: ${day ? fullDate.format(day) : ''}`} onClick={() => setStep('day')}>
                  <Icon name="chevronLeft" size={16} />
                  <span>{day ? fullDate.format(day) : ''}</span>
                </button>

                <div className={styles.readout} role="group" aria-label={t('ui.datetime.clock')}>
                  <div className={styles.digits} dir="ltr">
                    <button type="button" className={styles.digit} aria-pressed={mode === 'hour'} aria-label={t('ui.datetime.hours')} onClick={() => setMode('hour')}>
                      {twoDigits.format(hour)}
                    </button>
                    <span className={styles.colon} aria-hidden="true">
                      :
                    </span>
                    <button type="button" className={styles.digit} aria-pressed={mode === 'minute'} aria-label={t('ui.datetime.minutes')} onClick={() => setMode('minute')}>
                      {twoDigits.format(minute)}
                    </button>
                  </div>
                  <div className={styles.meridiems}>
                    {(['AM', 'PM'] as const).map((part) => (
                      <button key={part} type="button" className={styles.meridiem} aria-pressed={meridiem === part} onClick={() => setMeridiem(part)}>
                        {t(part === 'AM' ? 'ui.datetime.am' : 'ui.datetime.pm')}
                      </button>
                    ))}
                  </div>
                </div>

                {/* The clock is drawn the same way in both languages, so its own layout is left to right. */}
                <div
                  ref={faceRef}
                  dir="ltr"
                  className={styles.face}
                  data-dragging={isDragging || undefined}
                  role="slider"
                  tabIndex={0}
                  aria-label={mode === 'hour' ? t('ui.datetime.hours') : t('ui.datetime.minutes')}
                  aria-valuemin={mode === 'hour' ? 1 : 0}
                  aria-valuemax={mode === 'hour' ? 12 : 59}
                  aria-valuenow={selectedMark}
                  aria-valuetext={twoDigits.format(selectedMark)}
                  style={{ '--angle': `${handAngle.current}deg` } as CSSProperties}
                  onPointerDown={onFacePointerDown}
                  onPointerMove={(event) => isDragging && setFromPointer(event)}
                  onPointerUp={onFacePointerUp}
                  onPointerCancel={() => setIsDragging(false)}
                  onKeyDown={onFaceKeyDown}
                >
                  <span className={styles.hand} aria-hidden="true" data-between={isBetweenMarks || undefined} />
                  {marks.map((mark, index) => (
                    <span key={`${mode}-${mark}`} className={styles.mark} data-selected={mark === selectedMark || undefined} style={spot(index + (mode === 'hour' ? 1 : 0))} aria-hidden="true">
                      {formatCount(mark)}
                    </span>
                  ))}
                </div>

                <div className={styles.footer}>
                  <span className={styles.hint} aria-live="polite">
                    {day ? t('ui.datetime.value', { date: formatDate(day), time: formatTime(new Date(day.getFullYear(), day.getMonth(), day.getDate(), (hour % 12) + (meridiem === 'PM' ? 12 : 0), minute)) }) : ''}
                  </span>
                  <div className={styles.buttons}>
                    <Button variant="outlined" color="secondary" size="sm" onClick={close}>
                      {t('common.cancel')}
                    </Button>
                    <Button size="sm" disabled={!day} onClick={apply}>
                      {t('ui.datetime.set')}
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : null}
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
