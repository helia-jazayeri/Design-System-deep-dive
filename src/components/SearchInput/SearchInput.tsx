import { useId, useMemo, useRef, useState, type ChangeEvent, type InputHTMLAttributes } from 'react';
import { useT } from '../../i18n';
import { Icon } from '../Icon';
import { cx } from '../../utils/cx';
import { SuggestionList, useSuggestionBox, type SearchSuggestion } from './Suggestions';
import styles from './SearchInput.module.css';

const MAX_SUGGESTIONS = 6;

export interface SearchInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type'> {
  /** Message under the field, e.g. "no results". Shown in the warning colour when `isInvalid` is set. */
  message?: string;
  /** "Nothing found" state (Figma "Error"): shows `message` and mutes the icon. */
  isInvalid?: boolean;
  /**
   * Names the person might want to search for, such as customers. A list opens under the field: the first few while it
   * is empty, the matching ones while typing. Picking one searches for it (submits the surrounding form) unless the
   * item has its own `onSelect`.
   */
  suggestions?: readonly SearchSuggestion[];
}

export function SearchInput({
  message,
  isInvalid = false,
  suggestions,
  placeholder,
  disabled,
  id,
  className,
  onChange,
  onFocus,
  onBlur,
  onKeyDown,
  ...rest
}: SearchInputProps) {
  const t = useT();
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const messageId = `${inputId}-message`;
  const inputRef = useRef<HTMLInputElement>(null);
  const [typed, setText] = useState(String(rest.defaultValue ?? ''));
  const text = rest.value !== undefined ? String(rest.value) : typed;

  const shown = useMemo(() => {
    if (!suggestions?.length) return [];
    const term = text.trim().toLowerCase();
    const list = term ? suggestions.filter((item) => `${item.label} ${item.hint ?? ''}`.toLowerCase().includes(term) && item.label.toLowerCase() !== term) : suggestions;
    return list.slice(0, MAX_SUGGESTIONS);
  }, [suggestions, text]);

  const box = useSuggestionBox(shown, (item) => {
    if (item.onSelect) {
      item.onSelect();
      return;
    }
    const input = inputRef.current;
    if (!input) return;
    // Put the name in the field, then search like a seller who pressed Enter.
    input.value = item.label;
    setText(item.label);
    input.form?.requestSubmit();
  });
  const hasSuggestions = Boolean(suggestions?.length);
  const comboProps = hasSuggestions ? box.inputProps : undefined;

  return (
    <div className={cx(styles.root, className)} data-invalid={isInvalid || undefined} data-disabled={disabled || undefined}>
      <div className={styles.control}>
        <Icon name="search" className={styles.icon} />
        <input
          ref={inputRef}
          id={inputId}
          type="search"
          className={styles.input}
          placeholder={placeholder ?? t('ui.search')}
          disabled={disabled}
          aria-invalid={isInvalid || undefined}
          aria-describedby={message ? messageId : undefined}
          {...rest}
          {...comboProps}
          onChange={(event: ChangeEvent<HTMLInputElement>) => {
            setText(event.target.value);
            if (hasSuggestions) box.onTextChange();
            onChange?.(event);
          }}
          onFocus={(event) => {
            comboProps?.onFocus();
            onFocus?.(event);
          }}
          onBlur={(event) => {
            comboProps?.onBlur();
            onBlur?.(event);
          }}
          onKeyDown={(event) => {
            comboProps?.onKeyDown(event);
            onKeyDown?.(event);
          }}
        />
        {box.isVisible ? (
          <SuggestionList
            id={box.listId}
            label={t('ui.suggest.label')}
            heading={text.trim() ? undefined : t('ui.suggest.try')}
            items={shown}
            active={box.active}
            onPick={box.pick}
            onHover={box.setActive}
          />
        ) : null}
      </div>
      {message ? (
        <p id={messageId} className={styles.message}>
          {message}
        </p>
      ) : null}
    </div>
  );
}
