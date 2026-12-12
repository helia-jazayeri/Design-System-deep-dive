import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { useT } from '../../i18n';
import { Icon } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './AppShell.module.css';

export interface AppShellProps {
  /** Usually a `Sidebar`. */
  sidebar: ReactNode;
  /** Bar above the page: search, quick actions and the primary button. It stays in view while the page scrolls. */
  topbar?: ReactNode;
  children: ReactNode;
  className?: string;
}

/**
 * Page layout: a white menu at inline-start, then a top bar and a grey, scrolling page of white cards.
 * Under 1100px the menu becomes a drawer that a button in the top bar opens.
 */
export function AppShell({ sidebar, topbar, children, className }: AppShellProps) {
  const t = useT();
  const [isOpen, setIsOpen] = useState(false);
  const menuId = useId();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const isOpenRef = useRef(false);
  isOpenRef.current = isOpen;

  // Escape closes the drawer and gives focus back to the button that opened it.
  useEffect(() => {
    if (!isOpen) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        buttonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen]);

  // Going to another page (hash change) closes the drawer too.
  useEffect(() => {
    const close = () => setIsOpen(false);
    window.addEventListener('hashchange', close);
    return () => window.removeEventListener('hashchange', close);
  }, []);

  const open = () => {
    setIsOpen(true);
    // Wait for the drawer to become visible before moving focus into it.
    // Skip it if the menu was closed again before the next frame (Escape right after opening).
    requestAnimationFrame(() => {
      if (isOpenRef.current) drawerRef.current?.querySelector<HTMLElement>('a, button')?.focus();
    });
  };

  return (
    <div className={cx(styles.shell, className)} data-menu-open={isOpen || undefined}>
      <a className={styles.skip} href="#main">
        {t('ui.skipToContent')}
      </a>
      <div id={menuId} ref={drawerRef} className={styles.sidebar} onClick={(event) => (event.target as HTMLElement).closest('a') && setIsOpen(false)}>
        {sidebar}
      </div>
      <div className={styles.scrim} aria-hidden="true" onClick={() => setIsOpen(false)} />
      <div className={styles.column}>
        <div className={styles.topbar}>
          <button
            ref={buttonRef}
            type="button"
            className={styles.menuButton}
            aria-label={t('ui.menu')}
            aria-expanded={isOpen}
            aria-controls={menuId}
            onClick={() => (isOpen ? setIsOpen(false) : open())}
          >
            <Icon name="menu" size={20} />
          </button>
          {topbar}
        </div>
        <main id="main" className={styles.main} tabIndex={-1}>
          <div className={styles.content}>{children}</div>
        </main>
      </div>
    </div>
  );
}
