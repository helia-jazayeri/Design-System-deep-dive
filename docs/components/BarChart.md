# BarChart

Column chart, optionally with a line for a second measure: money as bars, number of payments as an amber line with its own axis at inline-end. Source: `src/components/BarChart`.

```tsx
<BarChart
  labels={days}
  ticks={[{ index: 0, label: 'Nov 1' }, { index: 26, label: 'Today' }]}
  barLabel="Money collected"
  values={money}
  formatValue={formatMoney}
  formatTick={formatMoneyWhole}
  line={{ label: 'Payments', values: counts, formatValue: formatCount }}
  highlightIndex={best}
  summary="Money collected per day this month."
/>
```

| Prop | Type | Description |
| --- | --- | --- |
| `labels` | `string[]` | One per bar, shown in the tooltip. |
| `ticks` | `{ index, label }[]` | X-axis labels. Defaults to every bar (use for 7–12 bars). |
| `barLabel` / `values` | `string` / `number[]` | Name and values of the bars. |
| `formatValue` / `formatTick` | `(n) => string` | Tooltip value and short y-axis label. |
| `line` | `{ label, values, formatValue }` | Optional second measure as an amber line. Its axis uses the same grid lines. |
| `highlightIndex` | `number` | Bar drawn in full brand, e.g. the best day. |
| `summary` | `string` | Accessible description. |
| `height` | `number` | Default 280. |

Bars are `--Brand-500`, the highlighted or hovered bar `--Surface-Brand`, the line `--Color-amber-500` (no chart tokens yet). Hover, or focus and use left and right arrows, to read each bar; the reading is announced in a live region.

## Languages and RTL

The chart root is `dir="ltr"` in every language, because time runs left to right; ArrowLeft / ArrowRight keep their physical meaning. The accessible summary adds the translated hint `ui.chart.barHint`. Labels you pass (`labels`, `ticks`, `barLabel`, `formatValue`) are translated and formatted by the page.
