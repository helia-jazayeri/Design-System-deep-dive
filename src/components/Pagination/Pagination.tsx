import { getLocale } from '../../i18n';
import { useT } from '../../i18n';
import { Icon } from '../Icon';
import { cx } from '../../utils/cx';
import { getPageWindow } from './getPageWindow';
import styles from './Pagination.module.css';

export interface PaginationProps {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** `full` shows page numbers; `compact` is "Previous, Page 3 of 12, Next" with no first/last buttons. */
  variant?: 'full' | 'compact';
  /** Maximum number of page buttons in the `full` variant. */
  maxVisible?: number;
  className?: string;
}

export function Pagination({
  page,
  pageCount,
  onPageChange,
  variant = 'full',
  maxVisible = 6,
  className,
}: PaginationProps) {
  const t = useT();
  const pageNumber = new Intl.NumberFormat(getLocale(), { useGrouping: false });
  const isFirst = page <= 1;
  const isLast = page >= pageCount;
  const isCompact = variant === 'compact';
  const pages = isCompact ? [] : getPageWindow(page, pageCount, maxVisible);

  // DOM order follows reading order: first and previous at the start, next and last at the end.
  // The arrows are directional icons, so they flip by themselves in right-to-left pages.
  return (
    <nav aria-label={t('ui.pagination.label')} className={cx(styles.pagination, className)}>
      {isCompact ? null : (
        <button type="button" className={styles.item} data-kind="nav" disabled={isFirst} aria-label={t('ui.pagination.first')} onClick={() => onPageChange(1)}>
          <Icon name="doubleChevronLeft" />
        </button>
      )}
      <button type="button" className={styles.item} data-kind="nav" disabled={isFirst} aria-label={t('ui.pagination.previous')} onClick={() => onPageChange(page - 1)}>
        <Icon name="chevronLeft" />
      </button>
      {isCompact ? (
        <span className={styles.status} aria-current="page">
          {t('ui.pagination.status', { page: pageNumber.format(page), total: pageNumber.format(pageCount) })}
        </span>
      ) : null}
      {pages.map((value) => (
        <button
          key={value}
          type="button"
          className={styles.item}
          data-kind="page"
          data-active={value === page || undefined}
          aria-current={value === page ? 'page' : undefined}
          aria-label={t('ui.pagination.page', { page: pageNumber.format(value) })}
          onClick={() => onPageChange(value)}
        >
          {pageNumber.format(value)}
        </button>
      ))}
      <button type="button" className={styles.item} data-kind="nav" disabled={isLast} aria-label={t('ui.pagination.next')} onClick={() => onPageChange(page + 1)}>
        <Icon name="chevronLeft" mirrored />
      </button>
      {isCompact ? null : (
        <button type="button" className={styles.item} data-kind="nav" disabled={isLast} aria-label={t('ui.pagination.last')} onClick={() => onPageChange(pageCount)}>
          <Icon name="doubleChevronLeft" mirrored />
        </button>
      )}
    </nav>
  );
}
