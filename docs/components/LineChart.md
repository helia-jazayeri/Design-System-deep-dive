# LineChart

Smooth line chart for money over time, with an optional dashed comparison line. Source: `src/components/LineChart`.

```tsx
<LineChart
  summary="Money collected per day this month."
  labels={['Nov 1', 'Nov 2', …]}
  ticks={[{ index: 0, label: 'Nov 1' }, { index: 7, label: 'Nov 8' }]}
  series={[
    { id: 'nov', label: 'November', values: nov, variant: 'primary' },
    { id: 'oct', label: 'October, same days', values: oct, variant: 'compare' },
  ]}
  formatValue={formatMoney}
  formatTick={formatMoneyWhole}
  highlightIndex={best}
  highlightNote="Nov 21 · 9 payments"
  describe={(i) => `${counts[i]} payments`}
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `series` | `LineSeries[]` | One `primary` (brand line with a soft area) and at most one `compare` (dashed grey). `null` values leave gaps. |
| `labels` | `string[]` | Tooltip title per x position. |
| `ticks` | `{ index, label }[]` | X-axis ticks. Keep to five or fewer. |
| `formatValue` / `formatTick` | `(n) => string` | Tooltip value / y-axis tick text. |
| `highlightIndex`, `highlightNote` | `number`, `string` | A marked point (best day) shown when nothing is hovered. |
| `describe` | `(i) => string` | Extra tooltip line, such as the payment count. |
| `summary` | `string` | Accessible description of what the chart shows. |
| `height` | `number` | Default 280. |

## Behaviour

- Monotone cubic curve: smooth like the reference, but it never overshoots the data.
- Hover shows a tooltip for the nearest x. The chart is focusable: left and right arrows read each point aloud through a live region, Escape clears.
- Y axis starts at zero and rounds up to a friendly step (`niceScale`).
- Always offer the same numbers as a table next to it (Home has "View as table").

## Rules

- One axis only. Never two scales on one chart.
- Brand colour is the only accent. The comparison is grey and dashed, so the chart works without colour.

## Languages and RTL

The chart root is `dir="ltr"` in every language, because time runs left to right; ArrowLeft / ArrowRight keep their physical meaning. The accessible summary adds the translated hint `ui.chart.dayHint`, and the live region says `ui.chart.noData` for a gap.
