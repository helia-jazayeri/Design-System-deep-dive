import type { ReactNode } from 'react';
import { Icon, type IconName } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './EmptyState.module.css';

export interface EmptyStateProps {
  icon?: IconName;
  title: string;
  /** What to do next, in one sentence. */
  description?: ReactNode;
  /** Usually one Button. */
  action?: ReactNode;
  className?: string;
}

export function EmptyState({ icon = 'link', title, description, action, className }: EmptyStateProps) {
  return (
    <div className={cx(styles.root, className)}>
      <span className={styles.icon}>
        <Icon name={icon} size={22} />
      </span>
      <p className={styles.title}>{title}</p>
      {description ? <p className={styles.description}>{description}</p> : null}
      {action ? <div className={styles.action}>{action}</div> : null}
    </div>
  );
}
