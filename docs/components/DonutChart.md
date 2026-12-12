# DonutChart

A ring that shows how a total splits, with a legend that lists every slice, its value and its share. Source: `src/components/DonutChart`.

```tsx
<DonutChart
  slices={[{ id: 'yoga', label: 'Yoga drop-in class', value: 420, note: '28 payments' }, { id: 'other', label: '40 other items', value: 3100 }]}
  otherId="other"
  formatValue={formatMoney}
  centerLabel="November"
  summary="Money collected in November by item."
/>
```

| Prop | Type | Description |
| --- | --- | --- |
| `slices` | `{ id, label, value, note? }[]` | Largest first, at most five plus one "Other". |
| `otherId` | `string` | Slice drawn grey. |
| `formatValue` | `(n) => string` | Legend values and the total in the middle. |
| `centerLabel` | `string` | Small line above the total. |
| `summary` | `string` | Accessible description; the legend carries every number as text. |
| `size` | `number` | Ring size in px, default 200. |
| `layout` | `'row' \| 'stacked'` | `row` (default) puts the legend beside the ring; `stacked` puts it under the ring, for a tall, narrow panel. |
| `getHref` | `(slice) => string \| undefined` | Makes a legend row **and its slice of the ring** a link (the dashboard links each item to the links with that title, and "Other items" to the whole list). The ring slice shows the pointing hand like the row does. Give every slice a link, Other included, so the ring behaves the same everywhere; return `undefined` only to leave a slice plain. |

Slice colours follow the stat-card roles: brand, emerald, amber, indigo, cyan, and `--Netural-300` for Other. Hovering a slice or hovering / focusing a legend row lifts that slice, dims the rest and shows the slice in the middle of the ring (its share, value and name) instead of the total. Each legend row has a thin share bar in the slice colour.

Use a ring only for a share of one total with few parts. For a trend over time use `LineChart` or `BarChart`.

## Languages and RTL

Shares use `formatPercent` (Persian digits in Persian). The ring is drawn the same in both directions; the legend follows the document direction, and its share bars fill from the start side.
