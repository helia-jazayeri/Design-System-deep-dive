import { useId, useRef, type ReactNode } from 'react';
import { useT } from '../../i18n';
import { Button } from '../Button';
import { useModalDialog } from '../../utils/useModalDialog';
import { useRetained } from '../../utils/useRetained';
import { cx } from '../../utils/cx';
import styles from './Dialog.module.css';

export interface DialogProps {
  isOpen: boolean;
  /** Called on Escape and a click on the backdrop. Cancel buttons call it too. */
  onClose: () => void;
  title: ReactNode;
  /** What will happen and whether it can be undone. */
  description?: ReactNode;
  /** Optional content between the description and the buttons, such as one field. */
  children?: ReactNode;
  /** Buttons, the safe choice first. */
  actions: ReactNode;
  className?: string;
}

/** Centered confirmation, used before actions that are hard to undo, such as turning off a link. The close button sits at the top right in both languages. */
export function Dialog({ isOpen, onClose, title, description, children, actions, className }: DialogProps) {
  const t = useT();
  const ref = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();
  useModalDialog(ref, isOpen);
  // Keep the text on screen while the dialog fades out.
  const view = useRetained(isOpen, { title, description, children, actions });

  return (
    <dialog
      ref={ref}
      className={cx(styles.dialog, className)}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      {view ? (
        <div className={styles.panel}>
          <div className={styles.header}>
            <h2 id={titleId} className={styles.title}>
              {view.title}
            </h2>
            <Button variant="ghost" color="secondary" shape="icon" size="sm" icon="close" aria-label={t('common.close')} onClick={onClose} />
          </div>
          {view.description ? (
            <p id={descriptionId} className={styles.description}>
              {view.description}
            </p>
          ) : null}
          {view.children ? <div className={styles.body}>{view.children}</div> : null}
          <div className={styles.actions}>{view.actions}</div>
        </div>
      ) : null}
    </dialog>
  );
}
