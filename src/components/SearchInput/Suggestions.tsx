import { useId, useState, type KeyboardEvent } from 'react';
import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './Suggestions.module.css';

export interface SearchSuggestion {
  id: string;
  /** What is shown, and what is searched for when the item is picked without `onSelect`. */
  label: string;
  /** Muted second line, such as the customer or the amount. */
  hint?: string;
  icon?: IconName;
  /** Items with the same group sit under one small heading. Keep each group together. */
  group?: string;
  /** Opens the result directly instead of searching for `label`. */
  onSelect?: () => void;
}

/**
 * Open state and keyboard handling for a text field with a list of suggestions (the combobox pattern).
 * Arrow keys move through the list, Enter picks the highlighted item, Escape closes it.
 */
export function useSuggestionBox(items: readonly SearchSuggestion[], onPick: (item: SearchSuggestion) => void) {
  const listId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const isVisible = isOpen && items.length > 0;

  const onKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (!items.length) return;
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      if (!isVisible) {
        setIsOpen(true);
        return;
      }
      const step = event.key === 'ArrowDown' ? 1 : -1;
      setActive((index) => (index === -1 ? (step === 1 ? 0 : items.length - 1) : (index + step + items.length) % items.length));
    } else if (event.key === 'Enter' && isVisible && active >= 0 && items[active]) {
      event.preventDefault();
      setIsOpen(false);
      onPick(items[active]);
    } else if (event.key === 'Escape' && isVisible) {
      event.preventDefault();
      event.stopPropagation();
      setIsOpen(false);
    }
  };

  return {
    isVisible,
    active,
    listId,
    close: () => setIsOpen(false),
    /** Spread on the `<input>`. */
    inputProps: {
      role: 'combobox' as const,
      'aria-autocomplete': 'list' as const,
      'aria-expanded': isVisible,
      'aria-controls': isVisible ? listId : undefined,
      'aria-activedescendant': isVisible && active >= 0 ? `${listId}-${active}` : undefined,
      autoComplete: 'off',
      onFocus: () => setIsOpen(true),
      onBlur: () => {
        setIsOpen(false);
        setActive(-1);
      },
      onKeyDown,
    },
    /** Call when the text changes: reopen the list and drop the highlight. */
    onTextChange: () => {
      setIsOpen(true);
      setActive(-1);
    },
    pick: (item: SearchSuggestion) => {
      setIsOpen(false);
      onPick(item);
    },
    setActive,
  };
}

export interface SuggestionListProps {
  id: string;
  label: string;
  items: readonly SearchSuggestion[];
  /** Index of the highlighted item (keyboard or pointer), or -1. */
  active: number;
  /** Small heading above the whole list, such as "Try searching for". */
  heading?: string;
  onPick: (item: SearchSuggestion) => void;
  onHover?: (index: number) => void;
  className?: string;
}

/** The popup under a search field. Clicks do not take focus from the field, so it stays open while typing. */
export function SuggestionList({ id, label, items, active, heading, onPick, onHover, className }: SuggestionListProps) {
  return (
    <div className={cx(styles.popup, className)} onMouseDown={(event) => event.preventDefault()}>
      {heading ? <p className={styles.heading}>{heading}</p> : null}
      <ul id={id} role="listbox" aria-label={label} className={styles.list}>
        {items.map((item, index) => (
          <li key={item.id} role="none" className={styles.entry}>
            {item.group && item.group !== items[index - 1]?.group ? <span className={styles.group}>{item.group}</span> : null}
            <span
              id={`${id}-${index}`}
              role="option"
              aria-selected={index === active}
              className={styles.option}
              data-active={index === active || undefined}
              onClick={() => onPick(item)}
              onMouseMove={() => onHover?.(index)}
            >
              {item.icon ? (
                <span className={styles.icon} aria-hidden="true">
                  <Icon name={item.icon} size={16} />
                </span>
              ) : null}
              <span className={styles.text}>
                <span className={styles.label} title={item.label}>
                  {item.label}
                </span>
                {item.hint ? (
                  <span className={styles.hint} title={item.hint}>
                    {item.hint}
                  </span>
                ) : null}
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
