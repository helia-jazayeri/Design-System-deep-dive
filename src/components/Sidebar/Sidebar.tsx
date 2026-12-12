import type { ReactNode } from 'react';
import { useT } from '../../i18n';
import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './Sidebar.module.css';

export interface SidebarItem {
  id: string;
  label: string;
  icon: IconName;
  /** Renders the item as a link. Without it the item is a button that calls `onSelect`. */
  href?: string;
  /** Quiet count at inline-end, such as the number of open links. */
  count?: string;
  /** Highlighted count at inline-end, such as "3 new". Wins over `count`. */
  badge?: string;
}

export interface SidebarProps {
  items: readonly SidebarItem[];
  /** Items pinned to the bottom of the menu, such as Settings and Help. */
  footerItems?: readonly SidebarItem[];
  /** `id` of the active item. */
  activeId: string;
  onSelect?: (id: string) => void;
  /** Logo block at the top, level with the top bar. */
  brand?: ReactNode;
  /** Small caps label above the items. Pass `null` to hide it. */
  menuLabel?: string | null;
  /** Area between the main items and the footer items, such as pinned links. */
  children?: ReactNode;
  /** Bottom area: a balance card and the signed-in merchant. */
  footer?: ReactNode;
  /** Accessible name of the navigation landmark. */
  label?: string;
  className?: string;
}

function SidebarEntry({ item, isActive, onSelect }: { item: SidebarItem; isActive: boolean; onSelect?: (id: string) => void }) {
  const content = (
    <>
      <Icon name={item.icon} size={20} className={styles.icon} />
      <span className={styles.text} title={item.label}>{item.label}</span>
      {item.badge ? <span className={styles.badge}>{item.badge}</span> : item.count ? <span className={styles.count}>{item.count}</span> : null}
    </>
  );
  const shared = {
    className: styles.item,
    'data-active': isActive || undefined,
    'aria-current': isActive ? ('page' as const) : undefined,
    onClick: () => onSelect?.(item.id),
  };
  return item.href ? (
    <a href={item.href} {...shared}>
      {content}
    </a>
  ) : (
    <button type="button" {...shared}>
      {content}
    </button>
  );
}

export function Sidebar({
  items,
  footerItems,
  activeId,
  onSelect,
  brand,
  menuLabel,
  children,
  footer,
  label,
  className,
}: SidebarProps) {
  const t = useT();
  const menuTitle = menuLabel === undefined ? t('ui.menu') : menuLabel;
  return (
    <nav aria-label={label ?? t('ui.mainMenu')} className={cx(styles.sidebar, className)}>
      {brand ? <div className={styles.brand}>{brand}</div> : null}
      <div className={styles.body}>
        {menuTitle ? <p className={styles.menuLabel}>{menuTitle}</p> : null}
        <ul className={styles.list}>
          {items.map((item) => (
            <li key={item.id}>
              <SidebarEntry item={item} isActive={item.id === activeId} onSelect={onSelect} />
            </li>
          ))}
        </ul>
        {children ? <div className={styles.extra}>{children}</div> : null}
        {footerItems?.length ? (
          <ul className={cx(styles.list, styles.footerItems)}>
            {footerItems.map((item) => (
              <li key={item.id}>
                <SidebarEntry item={item} isActive={item.id === activeId} onSelect={onSelect} />
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </nav>
  );
}
