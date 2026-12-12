import type { KeyboardEvent, ReactNode } from 'react';
import { formatCount } from '../../data/format';
import { useT } from '../../i18n';
import { cx } from '../../utils/cx';
import styles from './Table.module.css';

export interface TableColumn<Row> {
  /** Unique column id. */
  key: string;
  /** Header cell content. */
  header: ReactNode;
  /** Renders the body cell for a row. `index` is the zero-based row index. */
  cell: (row: Row, index: number) => ReactNode;
  /** Horizontal alignment of header and cells. Defaults to `start`. */
  align?: 'start' | 'center' | 'end';
  /** Fixed column width, e.g. `140px`. Columns without one share the rest. */
  width?: string;
  /**
   * A column that can go when the table is squeezed (tablets, and laptops with the menu open). It is hidden between 761px and
   * 900px and between 1101px and 1280px so the first column keeps its room; phones show it again in the card rows.
   */
  isSecondary?: boolean;
}

export interface TableProps<Row> {
  columns: readonly TableColumn<Row>[];
  rows: readonly Row[];
  /** Stable key for each row. */
  getRowKey: (row: Row, index: number) => string | number;
  /** Makes rows clickable (mouse, Enter and Space). Buttons inside a row keep their own clicks. */
  onRowClick?: (row: Row) => void;
  /** Accessible label for a clickable row, e.g. "Open Running shoes". */
  getRowLabel?: (row: Row) => string;
  /** Shown in place of the rows when `rows` is empty. */
  emptyState?: ReactNode;
  /** Adds a first column with the row number (1, 2, 3 …). Phones hide it, because the card rows already read as a list. */
  hasRowNumbers?: boolean;
  /** The number of the first row shown, for a page other than the first. Defaults to 1. */
  firstRowNumber?: number;
  /** Bar above the header row: filters and search. */
  toolbar?: ReactNode;
  /** Area under the rows, usually a `Pagination`. */
  footer?: ReactNode;
  /** Accessible table name. */
  caption?: string;
  className?: string;
}

function isFromControl(target: EventTarget | null, row: HTMLElement) {
  const control = (target as HTMLElement | null)?.closest('button, a, input, select, textarea, [role="menu"]');
  return Boolean(control && row.contains(control) && control !== row);
}

export function Table<Row>({
  columns,
  rows,
  getRowKey,
  onRowClick,
  getRowLabel,
  emptyState,
  hasRowNumbers = false,
  firstRowNumber = 1,
  toolbar,
  footer,
  caption,
  className,
}: TableProps<Row>) {
  const t = useT();
  const handleKey = (event: KeyboardEvent<HTMLTableRowElement>, row: Row) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onRowClick?.(row);
    }
  };

  const numberColumn: TableColumn<Row> = {
    key: '__row-number',
    header: <span aria-label={t('ui.table.rowNumber')}>#</span>,
    width: 'var(--Spacing-16)',
    cell: (_row, index) => <span className={styles.rowNumber}>{formatCount(firstRowNumber + index)}</span>,
  };
  const allColumns = hasRowNumbers ? [numberColumn, ...columns] : columns;
  const primaryKey = columns[0]?.key;

  return (
    <div className={cx(styles.root, className)}>
      {toolbar ? <div className={styles.toolbar}>{toolbar}</div> : null}
      {rows.length === 0 && emptyState ? (
        <div className={styles.empty}>{emptyState}</div>
      ) : (
      <div className={styles.scroll}>
        <table className={styles.table}>
          {caption ? <caption className={styles.caption}>{caption}</caption> : null}
          <colgroup>
            {allColumns.map((column) => (
              <col key={column.key} data-secondary={column.isSecondary || undefined} style={column.width ? { inlineSize: column.width, width: column.width } : undefined} />
            ))}
          </colgroup>
          <thead>
            <tr>
              {allColumns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={styles.headerCell}
                  data-align={column.align ?? 'start'}
                  data-secondary={column.isSecondary || undefined}
                  data-row-number={column === numberColumn || undefined}
                >
                  {column.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={getRowKey(row, index)}
                className={styles.row}
                data-clickable={onRowClick ? true : undefined}
                tabIndex={onRowClick ? 0 : undefined}
                aria-label={onRowClick && getRowLabel ? getRowLabel(row) : undefined}
                onClick={
                  onRowClick
                    ? (event) => {
                        if (!isFromControl(event.target, event.currentTarget)) onRowClick(row);
                      }
                    : undefined
                }
                onKeyDown={onRowClick ? (event) => handleKey(event, row) : undefined}
              >
                {allColumns.map((column) => (
                  <td
                    key={column.key}
                    className={styles.cell}
                    data-align={column.align ?? 'start'}
                    data-secondary={column.isSecondary || undefined}
                    data-primary={column.key === primaryKey || undefined}
                    data-row-number={column === numberColumn || undefined}
                    data-label={typeof column.header === 'string' ? column.header : undefined}
                  >
                    {column.cell(row, index)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      )}
      {footer ? <div className={styles.footer}>{footer}</div> : null}
    </div>
  );
}
