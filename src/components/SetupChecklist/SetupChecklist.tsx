import type { ReactNode } from 'react';
import { useT } from '../../i18n';
import { formatCount } from '../../data/format';
import { Icon } from '../Icon';
import { cx } from '../../utils/cx';
import styles from './SetupChecklist.module.css';

export interface SetupStep {
  id: string;
  title: string;
  description: string;
  isDone: boolean;
  /** Button or link for an unfinished step. */
  action?: ReactNode;
}

export interface SetupChecklistProps {
  title: string;
  steps: readonly SetupStep[];
  className?: string;
}

/** Onboarding steps shown on Home until every step is done. */
export function SetupChecklist({ title, steps, className }: SetupChecklistProps) {
  const t = useT();
  const done = steps.filter((step) => step.isDone).length;
  return (
    <section className={cx(styles.root, className)} aria-label={title}>
      <header className={styles.header}>
        <h2 className={styles.title}>{title}</h2>
        <span className={styles.progress}>
          {t('ui.setup.progress', { done: formatCount(done), total: formatCount(steps.length) })}
        </span>
      </header>
      <ol className={styles.list}>
        {steps.map((step, index) => (
          <li key={step.id} className={styles.step} data-done={step.isDone || undefined}>
            <span className={styles.marker} aria-hidden="true">
              {step.isDone ? <Icon name="check" size={16} isBold /> : formatCount(index + 1)}
            </span>
            <span className={styles.text}>
              <span className={styles.stepTitle}>
                {step.title}
                {step.isDone ? <span className={styles.visuallyHidden}> {t('ui.setup.done')}</span> : null}
              </span>
              <span className={styles.description}>{step.description}</span>
            </span>
            {!step.isDone && step.action ? <span className={styles.action}>{step.action}</span> : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
