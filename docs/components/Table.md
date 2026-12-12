# Table

Table for links, transactions and payouts. Put it in a `Card` with `padding="none"`; the header is a light grey band with small-caps labels. Source: `src/components/Table`.

```tsx
<Table
  caption="Payment links"
  columns={columns}
  rows={rows}
  getRowKey={(link) => link.id}
  onRowClick={(link) => navigate(`/links/${link.id}`)}
  getRowLabel={(link) => `${link.title}, ${formatMoney(link.amount)}`}
  hasRowNumbers
  firstRowNumber={(page - 1) * PAGE_SIZE + 1}
  toolbar={<><Filter … /><SearchInput … /></>}
  emptyState={<EmptyState title="No links here yet" />}
  footer={<Pagination … />}
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `columns` | `TableColumn<Row>[]` | `key`, `header`, `cell(row, index)`, optional `align`, `width` (use spacing tokens, e.g. `'var(--Spacing-36)'`) and `isSecondary`. A secondary column is hidden between 761px and 900px and between 1101px and 1280px (tablets and laptops with the menu open) so the first column is never crushed; phones show it again in the card rows. |
| `rows` | `Row[]` | |
| `getRowKey` | `(row, index) => key` | |
| `onRowClick` | `(row) => void` | Makes rows clickable with mouse, Enter and Space. Buttons and menus inside a row keep their own clicks. |
| `getRowLabel` | `(row) => string` | Accessible name of a clickable row. |
| `emptyState` | `ReactNode` | Replaces the table when `rows` is empty. |
| `hasRowNumbers` | `boolean` | Adds a first column headed `#` with the row number (1, 2, 3 …) in muted tabular digits. Phones hide it: the card rows already read as a list. |
| `firstRowNumber` | `number` | Number of the first row shown, so page 2 of a list of 10 per page starts at 11. Defaults to 1. |
| `toolbar` | `ReactNode` | Above the header: `Filter` at start, search at end. |
| `footer` | `ReactNode` | Under the rows: count and `Pagination`. |
| `caption` | `string` | Visually hidden table name. |

## Styling

| Part | Token |
| --- | --- |
| Header | 44px band, `--Surface-Secondary`, 12px uppercase `--tracking-wider`, `--Netural-500` |
| Edges | First and last cells pad `--Padding-XXL` (24px) to line up with the Card |
| Rows | 64px (`--Spacing-16`), `--Border-Secondary` hairlines, hover `--Surface-Secondary` |
| Focus | 2px `--Border-Brand` inset outline on the row |

Amounts use `font-variant-numeric: tabular-nums` and align to the end.

## Small screens

Under 760px the header row hides and each row becomes a card: cells stack, and a cell whose column `header` is a string shows that header as a small label before the value (`data-label`). Give columns with no visible meaning on their own a plain-string header. Rows stay keyboard-operable and keep their focus ring.

## Languages and RTL and long text

Columns are laid out in reading order (the first column is at the right in RTL) and `align="end"` follows the direction. Cells clip with an ellipsis and break long words (`overflow-wrap: anywhere`); header cells clip too. The component has no built-in text (empty state, caption and row labels are props that pages translate). Numeric cells should be wrapped in `<bdi>` or given `dir="ltr"` by the page when they mix Latin and Persian text.
