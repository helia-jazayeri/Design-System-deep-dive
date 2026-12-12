import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties, type KeyboardEvent } from 'react';
import { createPortal } from 'react-dom';
import { Button } from '../Button';
import { useT } from '../../i18n';
import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './Menu.module.css';

export interface MenuItem {
  id: string;
  label: string;
  icon?: IconName;
  /** Red text for actions that take something away, such as Turn off link. */
  isDanger?: boolean;
  onSelect: () => void;
}

export interface MenuProps {
  items: readonly MenuItem[];
  /** Accessible name of the trigger button. */
  label?: string;
  /** Size of the ⋯ button. It follows the buttons next to it: `sm` in table rows, `md` in a page header. */
  size?: 'sm' | 'md';
  className?: string;
}

/** Gap between the button and the popup, and the closest the popup may come to the window edge. */
const GAP = 4;
const EDGE = 8;

/** The ⋯ button with a short list of secondary actions. Arrow keys move, Escape closes. */
export function Menu({ items, label, size = 'sm', className }: MenuProps) {
  const t = useT();
  const name = label ?? t('ui.moreActions');
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();
  // The popup is drawn on <body>, so a table cell or a scrolling card around the button can never cut it off.
  // `position` is where it goes in window coordinates; it is measured before the first paint.
  const [position, setPosition] = useState<CSSProperties>();

  useLayoutEffect(() => {
    if (!isOpen) {
      setPosition(undefined);
      return;
    }
    const place = () => {
      const trigger = triggerRef.current?.getBoundingClientRect();
      const list = listRef.current;
      if (!trigger || !list) return;
      const height = list.offsetHeight;
      const width = list.offsetWidth;
      const below = window.innerHeight - trigger.bottom - GAP - EDGE;
      const opensUp = height > below && trigger.top - GAP - EDGE > below;
      const top = opensUp ? Math.max(EDGE, trigger.top - GAP - height) : trigger.bottom + GAP;
      // The popup lines up with the end edge of the button: its right edge in English, its left edge in Persian.
      const isRtl = getComputedStyle(triggerRef.current as Element).direction === 'rtl';
      const left = isRtl ? trigger.left : trigger.right - width;
      setPosition({ top, left: Math.min(Math.max(EDGE, left), window.innerWidth - width - EDGE), transformOrigin: `${opensUp ? 'bottom' : 'top'} ${isRtl ? 'left' : 'right'}` });
    };
    place();
    window.addEventListener('resize', place);
    // Scrolling anywhere (the page, a card) moves the button away from the popup, so the popup simply closes.
    const onScroll = () => setIsOpen(false);
    window.addEventListener('scroll', onScroll, true);
    return () => {
      window.removeEventListener('resize', place);
      window.removeEventListener('scroll', onScroll, true);
    };
  }, [isOpen]);

  const focusItem = (index: number) => {
    const buttons = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
    if (!buttons?.length) return;
    buttons[(index + buttons.length) % buttons.length].focus();
  };

  useEffect(() => {
    if (!isOpen) return;
    focusItem(0);
    const onPointer = (event: PointerEvent) => {
      const target = event.target as Node;
      if (!rootRef.current?.contains(target) && !listRef.current?.contains(target)) setIsOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    return () => document.removeEventListener('pointerdown', onPointer);
  }, [isOpen]);

  const close = (returnFocus = true) => {
    setIsOpen(false);
    if (returnFocus) triggerRef.current?.focus();
  };

  const onListKey = (event: KeyboardEvent<HTMLUListElement>) => {
    const buttons = [...(listRef.current?.querySelectorAll<HTMLButtonElement>('[role="menuitem"]') ?? [])];
    const current = buttons.indexOf(document.activeElement as HTMLButtonElement);
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      focusItem(current + 1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      focusItem(current - 1);
    } else if (event.key === 'Home') {
      event.preventDefault();
      focusItem(0);
    } else if (event.key === 'End') {
      event.preventDefault();
      focusItem(buttons.length - 1);
    } else if (event.key === 'Escape') {
      event.preventDefault();
      close();
    } else if (event.key === 'Tab') {
      close(false);
    }
  };

  return (
    <div ref={rootRef} className={cx(styles.root, className)}>
      <Button
        ref={triggerRef}
        variant="ghost"
        shape="icon"
        size={size}
        icon="more"
        aria-label={name}
        aria-haspopup="menu"
        aria-expanded={isOpen}
        aria-controls={isOpen ? menuId : undefined}
        onClick={() => setIsOpen((value) => !value)}
      />
      {isOpen
        ? createPortal(
        <ul id={menuId} ref={listRef} role="menu" aria-label={name} className={styles.menu} style={position ?? { top: 0, left: 0 }} onKeyDown={onListKey}>
          {items.map((item) => (
            <li key={item.id} role="none">
              <button
                type="button"
                role="menuitem"
                className={styles.item}
                data-danger={item.isDanger || undefined}
                onClick={() => {
                  close();
                  item.onSelect();
                }}
              >
                {item.icon ? <Icon name={item.icon} size={16} /> : null}
                <span className={styles.label} title={item.label}>
                  {item.label}
                </span>
              </button>
            </li>
          ))}
        </ul>,
        document.body,
      )
        : null}
    </div>
  );
}
