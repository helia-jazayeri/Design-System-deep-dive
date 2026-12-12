import type { ReactNode } from 'react';
import { SearchInput, type SearchInputProps } from '../SearchInput';
import { cx } from '../../utils/cx';
import styles from './Header.module.css';

export interface HeaderProps {
  /** Page title (the page's only `h1`). */
  title: ReactNode;
  /** One sentence under the title that says what matters on this page right now. */
  description?: ReactNode;
  /** Small line above the title, usually a back link. */
  eyebrow?: ReactNode;
  /** Props for a search field at inline-end. Omit to hide it. */
  searchProps?: SearchInputProps;
  /** Buttons at inline-end. */
  actions?: ReactNode;
  className?: string;
}

export function Header({ title, description, eyebrow, searchProps, actions, className }: HeaderProps) {
  return (
    <header className={cx(styles.header, className)}>
      <div className={styles.heading}>
        {eyebrow ? <div className={styles.eyebrow}>{eyebrow}</div> : null}
        <h1 className={styles.title}>{title}</h1>
        {description ? <p className={styles.description}>{description}</p> : null}
      </div>
      {searchProps || actions ? (
        <div className={styles.tools}>
          {searchProps ? (
            <div className={styles.search}>
              <SearchInput {...searchProps} />
            </div>
          ) : null}
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </div>
      ) : null}
    </header>
  );
}
