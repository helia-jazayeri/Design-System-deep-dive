import { useState } from 'react';
import { formatCount } from '../../data/format';
import { useT } from '../../i18n';
import { cx } from '../../utils/cx';
import { Button } from '../Button';
import { Checkbox } from '../Checkbox';
import { Dialog } from '../Dialog';
import { Icon } from '../Icon';
import styles from './Filter.module.css';

export interface FilterOption {
  id: string;
  label: string;
  /** Muted count next to the label, already formatted. */
  count?: string;
  /** A small coloured dot before the label, as in `Tabs`. The label always stays. */
  tone?: 'brand' | 'success' | 'warning' | 'error';
}

export interface FilterProps {
  /** Title of the window, e.g. "Filter links". */
  title: string;
  /** One line under the title. Defaults to "Tick what you want to see. Leave everything unticked to see all." */
  description?: string;
  options: readonly FilterOption[];
  /** `id`s that are ticked now. Empty means nothing is filtered out. */
  value: readonly string[];
  onChange: (ids: string[]) => void;
  className?: string;
}

/**
 * A filter button for the bar above a list. It opens a window with a tick box for each thing the list can show; the
 * ticked ones are kept and the rest are hidden. What is applied stays visible next to the button as small chips,
 * each with an × to take it off again. Nothing ticked shows everything.
 */
export function Filter({ title, description, options, value, onChange, className }: FilterProps) {
  const t = useT();
  const [isOpen, setIsOpen] = useState(false);
  const [draft, setDraft] = useState<readonly string[]>(value);

  // Keep the order of `options`, and drop ids the list does not know.
  const normalise = (ids: readonly string[]) => options.filter((option) => ids.includes(option.id)).map((option) => option.id);
  const active = options.filter((option) => value.includes(option.id));

  const open = () => {
    setDraft(value);
    setIsOpen(true);
  };
  const toggle = (id: string) => setDraft((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
  const apply = () => {
    onChange(normalise(draft));
    setIsOpen(false);
  };

  return (
    <div className={cx(styles.root, className)}>
      <Button
        variant="outlined"
        color="secondary"
        icon="filter"
        className={styles.trigger}
        aria-haspopup="dialog"
        aria-label={active.length ? t('ui.filter.buttonActive', { count: active.length }) : undefined}
        onClick={open}
      >
        {t('ui.filter.button')}
        {active.length ? (
          <span className={styles.badge} aria-hidden="true">
            {formatCount(active.length)}
          </span>
        ) : null}
      </Button>

      {active.length ? (
        <ul className={styles.chips} aria-label={t('ui.filter.applied')}>
          {active.map((option) => (
            <li key={option.id}>
              <button type="button" className={styles.chip} aria-label={t('ui.filter.remove', { label: option.label })} onClick={() => onChange(normalise(value.filter((id) => id !== option.id)))}>
                {option.tone ? <span className={styles.dot} data-tone={option.tone} aria-hidden="true" /> : null}
                <span className={styles.chipLabel}>{option.label}</span>
                <Icon name="close" size={14} />
              </button>
            </li>
          ))}
        </ul>
      ) : null}

      <Dialog
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title={title}
        description={description ?? t('ui.filter.hint')}
        actions={
          <>
            <Button variant="ghost" color="secondary" className={styles.clear} disabled={draft.length === 0} onClick={() => setDraft([])}>
              {t('ui.filter.clear')}
            </Button>
            <Button onClick={apply}>{t('ui.filter.apply')}</Button>
          </>
        }
      >
        <ul className={styles.list}>
          {options.map((option) => (
            <li key={option.id} className={styles.option}>
              <Checkbox className={styles.check} label={option.label} checked={draft.includes(option.id)} onChange={() => toggle(option.id)} />
              {option.tone ? <span className={styles.dot} data-tone={option.tone} aria-hidden="true" /> : null}
              {option.count !== undefined ? <span className={styles.count}>{option.count}</span> : null}
            </li>
          ))}
        </ul>
      </Dialog>
    </div>
  );
}
