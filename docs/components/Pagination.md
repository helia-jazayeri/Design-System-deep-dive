# Pagination

Page navigation for tables and lists. Source: `src/components/Pagination`.

```tsx
const [page, setPage] = useState(1);
<Pagination page={page} pageCount={12} onPageChange={setPage} />
<Pagination variant="compact" page={page} pageCount={12} onPageChange={setPage} />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `page` | `number` | required | Current page, starting at 1. |
| `pageCount` | `number` | required | Total pages. |
| `onPageChange` | `(page: number) => void` | required | Called with the new page. |
| `variant` | `'full' \| 'compact'` | `'full'` | `full` shows numbers with first/last buttons. `compact` is `‹ Page 3 of 12 ›`: only previous, a status label and next. Tables use `compact` to keep the footer quiet. |
| `maxVisible` | `number` | `6` | Max page buttons in `full`. The window always contains the current page. |
| `className` | `string` | none | Extra class on the `<nav>`. |

`getPageWindow(page, pageCount, maxVisible)` is exported if you need the same windowing elsewhere.

## Figma mapping

| Figma | Code |
| --- | --- |
| Row with numbers and arrows | `variant="full"` |
| Row with arrows and "Page 3 of 12" | `variant="compact"` |
| Item: icon / default / active | arrow button / page button / `aria-current="page"` page button |

## Layout

DOM order is first → previous → pages → next → last, drawn left to right: `« ‹ [1] 2 3 4 5 6 › »`. The next and last buttons use a mirrored `chevronLeft`. In a table footer it is aligned to the end (right).

## Styling

| Part | Token |
| --- | --- |
| Item | 36×36 (`--Spacing-9`), radius `--sm`, gap `--Gap-xs` |
| Page number | `--Surface-Primary`, 1px `--Border-Primary`, `--Text-Secondary`; hover `--Surface-Teritary` |
| Current page | `--Surface-Brand`, `--Text-inverse` |
| Arrow | `--Surface-Primary`, `--Icon-Secondary`; disabled `--Icon-Disable` |

## Accessibility

`<nav aria-label="Pagination">`. Every button has an `aria-label` (e.g. "Page 2", "Next page"). Arrows at the ends are `disabled`.

## Languages and RTL

- Built-in text (`ui.pagination.*`): "Pagination", "First page", "Previous page", "Next page", "Last page", "Page 3", "Page 3 of 12". Page numbers use the current language's digits (no grouping).
- DOM order is reading order, so in a right-to-left page first and previous sit at the right. The chevrons are directional icons and flip by themselves; nothing else changes.
