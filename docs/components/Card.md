# Card

The white section on the grey page. Every block of content on a merchant screen sits in a Card: a chart, a list, a table, a settings group. Source: `src/components/Card`.

```tsx
<Card
  titleId="paid-heading"
  title="Latest payments"
  subtitle="Money that just came in through your links"
  actions={<a href="#/transactions">All transactions</a>}
>
  <ul>…</ul>
</Card>

{/* Edge-to-edge table or list */}
<Card padding="none" title="All links" footer={<Pagination … />}>
  <Table … />
</Card>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `title` | `ReactNode` | | Section title, rendered as `titleAs`. |
| `subtitle` | `ReactNode` | | One muted line under the title. |
| `actions` | `ReactNode` | | At inline-end of the heading: a toggle, a filter, a "View all" link. |
| `titleAs` | `'h2' \| 'h3'` | `'h2'` | Use `h3` for a card inside another titled area. |
| `titleId` | `string` | | `id` for the heading; the card is then labelled by it. |
| `padding` | `'md' \| 'none'` | `'md'` | `none` lets a table, list or grey band run edge to edge; the heading and footer keep their padding. |
| `footer` | `ReactNode` | | Under the content after a hairline: pagination, totals, a "Show more" button. |
| `as` | `ElementType` | `'section'` | Element to render. |
| native props | | | Passed to the element (`aria-label`, `className`). |

## Styling

| Part | Token |
| --- | --- |
| Card | `--Surface-Primary`, 1px `--Border-Secondary`, radius `--lg` (16px), padding `--Padding-XXL` (24px), gap `--Gap-XL` |
| Lift | One-pixel shadow made from `--Color-black` at 6% (no shadow token yet) |
| Title | `--size-lg` / `--leading-4`, semibold |
| Subtitle | `--size-xs`, `--Netural-500` |
| Footer | `--Border-Secondary` hairline on top |

## Rules

- One idea per card. Two short lists side by side are two cards in a grid with `--Gap-XL` between them.
- Inside a card, rows are light tiles (`--Surface-Secondary`, radius `--md`) or hairline rows; do not nest cards.
- Coloured headline numbers are `Stat` cards, not Cards.

## Languages and RTL and long text

Title and subtitle wrap with `overflow-wrap: anywhere`; actions sit at inline-end. Letter-spacing on the title is off in RTL.
