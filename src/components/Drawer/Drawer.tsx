import { useId, useRef, type ReactNode } from 'react';
import { useT } from '../../i18n';
import { Button } from '../Button';
import { useModalDialog } from '../../utils/useModalDialog';
import { useRetained } from '../../utils/useRetained';
import { cx } from '../../utils/cx';
import styles from './Drawer.module.css';

export interface DrawerProps {
  isOpen: boolean;
  /** Called on Escape, the close button and a click on the backdrop. */
  onClose: () => void;
  title: ReactNode;
  /** Muted line under the title. */
  description?: ReactNode;
  children: ReactNode;
  /** Sticky actions at the bottom of the panel. */
  footer?: ReactNode;
  /**
   * `modal` (default): a centred card that scales in; a bottom sheet on phones.
   * `side`: a full-height panel that slides in from the inline-end edge.
   */
  variant?: 'modal' | 'side';
  className?: string;
}

/** Details for one item, such as a transaction, opened over the list without leaving it. */
export function Drawer({ isOpen, onClose, title, description, children, footer, variant = 'modal', className }: DrawerProps) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  useModalDialog(ref, isOpen);
  // The caller usually clears its content as it closes; keep it until the exit animation is done.
  const view = useRetained(isOpen, { title, description, children, footer });

  return (
    <dialog
      ref={ref}
      className={cx(styles.drawer, className)}
      data-variant={variant}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {view ? (
        <div className={styles.panel}>
          <header className={styles.header}>
            <div className={styles.heading}>
              <h2 id={titleId} className={styles.title}>
                {view.title}
              </h2>
              {view.description ? <p className={styles.description}>{view.description}</p> : null}
            </div>
            <Button variant="ghost" shape="icon" size="sm" icon="close" aria-label={t('common.close')} onClick={onClose} />
          </header>
          <div className={styles.body}>{view.children}</div>
          {view.footer ? <footer className={styles.footer}>{view.footer}</footer> : null}
        </div>
      ) : null}
    </dialog>
  );
}
