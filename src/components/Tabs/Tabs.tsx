import { useRef, type KeyboardEvent } from 'react';
import { cx } from '../../utils/cx';
import { horizontalStep } from '../../utils/direction';
import styles from './Tabs.module.css';

export interface TabItem {
  id: string;
  label: string;
  /** Muted count after the label, already formatted. */
  count?: string;
  /** A small coloured dot before the label, so statuses can be told apart at a glance (never the only cue: the label stays). */
  tone?: 'brand' | 'success' | 'warning' | 'error';
}

export interface TabsProps {
  items: readonly TabItem[];
  /** `id` of the selected tab. */
  value: string;
  onChange: (id: string) => void;
  /** Accessible name of the tab list. */
  label: string;
  /** `id` of the element the tabs control, usually the table. */
  controls?: string;
  className?: string;
}

/** Underlined tabs. Left and right arrows move between tabs (following the reading direction), Home and End jump to the ends. */
export function Tabs({ items, value, onChange, label, controls, className }: TabsProps) {
  const listRef = useRef<HTMLDivElement>(null);

  const move = (event: KeyboardEvent<HTMLDivElement>) => {
    const index = items.findIndex((item) => item.id === value);
    let next = index;
    const step = horizontalStep(event.key);
    if (step !== 0) next = (index + step + items.length) % items.length;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = items.length - 1;
    else return;
    event.preventDefault();
    onChange(items[next].id);
    listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[next]?.focus();
  };

  return (
    <div ref={listRef} role="tablist" aria-label={label} className={cx(styles.tabs, className)} onKeyDown={move}>
      {items.map((item) => {
        const isSelected = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={isSelected}
            aria-controls={controls}
            tabIndex={isSelected ? 0 : -1}
            className={styles.tab}
            title={item.label}
            onClick={() => onChange(item.id)}
          >
            {item.tone ? <span className={styles.dot} data-tone={item.tone} aria-hidden="true" /> : null}
            <span className={styles.label}>{item.label}</span>
            {item.count !== undefined ? <span className={styles.count}>{item.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}
