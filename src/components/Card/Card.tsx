import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Card.module.css';

export interface CardProps extends Omit<HTMLAttributes<HTMLElement>, 'title'> {
  /** Section title. Rendered as `titleAs` (an `h2` by default). */
  title?: ReactNode;
  /** One quiet line under the title that says what the section shows. */
  subtitle?: ReactNode;
  /** Controls at inline-end of the heading: a toggle, a filter, a "View all" link. */
  actions?: ReactNode;
  /** Heading element for `title`. Use `h3` inside another card. */
  titleAs?: 'h2' | 'h3';
  /** `id` given to the heading so the card can be labelled by it. */
  titleId?: string;
  /** Inner spacing: `md` = 24px, `none` lets a table or list run edge to edge. */
  padding?: 'md' | 'none';
  /** Element to render. */
  as?: ElementType;
  /** Area under the content, separated by a hairline: pagination, totals. */
  footer?: ReactNode;
  children?: ReactNode;
}

/**
 * White section on the grey page: every block of content on a merchant screen sits in a Card.
 * The heading is a title with a muted subtitle and optional actions at inline-end.
 */
export function Card({
  title,
  subtitle,
  actions,
  titleAs: Title = 'h2',
  titleId,
  padding = 'md',
  as: Component = 'section',
  footer,
  className,
  children,
  ...rest
}: CardProps) {
  const hasHeading = Boolean(title || subtitle || actions);
  return (
    <Component
      className={cx(styles.card, className)}
      data-padding={padding}
      aria-labelledby={title && titleId ? titleId : undefined}
      {...rest}
    >
      {hasHeading ? (
        <header className={styles.head}>
          <div className={styles.heading}>
            {title ? (
              <Title id={titleId} className={styles.title}>
                {title}
              </Title>
            ) : null}
            {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
          </div>
          {actions ? <div className={styles.actions}>{actions}</div> : null}
        </header>
      ) : null}
      {children !== undefined && children !== null && children !== false ? <div className={styles.body}>{children}</div> : null}
      {footer ? <footer className={styles.footer}>{footer}</footer> : null}
    </Component>
  );
}
