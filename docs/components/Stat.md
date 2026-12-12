# Stat

A headline number. The dashboard (this month's figures and the Payment links overview) uses `variant="metric"`; other pages draw the same tones as soft white cards (`variant="soft"`). The gradient card (`variant="solid"`) is no longer used by a product page; the Settlements hero keeps its own gradient. `plain` is a number without a box. Put several in a `StatGroup` to line them up. Source: `src/components/Stat`.

```tsx
<StatGroup>
  <Stat tone="blue" icon="cash" label="Collected" value="$8,240.50" chip={<><Icon name="arrowUp" size={14} />12%</>} detail="vs same days in October" />
  <Stat tone="green" icon="checkCircle" label="Payments" value="97" chip="5 failed tries" detail="4 paid later" />
  <Stat tone="amber" icon="hourglass" label="Waiting to be paid" value="$1,849.00" chip="12 links" detail="out now" />
  <Stat tone="indigo" icon="bank" label="Next payout" value="$421.92" chip="Arrives tomorrow" />
</StatGroup>

// Payment links: the reference metric card
<Stat variant="metric" tone="green" icon="cash" label="Total collected" value="$56,454.54"
  trend={<><Icon name="arrowUp" size={14} />+12%</>} detail="493 payments" aside="Avg $114.51" />

// Any other page
<StatGroup>
  <Stat variant="soft" tone="green" icon="checkCircle" label="Paid out in November" value="$8,912.10" chip="26 payouts" />
</StatGroup>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | | What the number is. Small caps on coloured cards. |
| `value` | `string` | | Already formatted with `Intl` (`en-US`, USD). |
| `chip` | `ReactNode` | | Small pill at the bottom: a change or a count. |
| `detail` | `ReactNode` | | One quiet line next to the chip. |
| `tone` | `'plain' \| 'blue' \| 'green' \| 'amber' \| 'indigo' \| 'neutral'` | `'plain'` | Colour role of the card. `neutral` is grey, for quiet numbers such as views. |
| `variant` | `'solid' \| 'soft' \| 'metric'` | `'solid'` | How a coloured tone is drawn. `solid` = gradient card, dashboard only. `soft` = white card with a border, the icon on a 100-step tint with 700-step ink, a dark figure and a tinted chip. `metric` = white card with a large figure and its trend on one line, a two-part footer and a strip of the tone's gradient along the bottom edge. Ignored for `plain`. |
| `trend` | `ReactNode` | Metric: the change next to the figure, such as an arrow and `+12%`. |
| `trendTone` | `'success' \| 'error' \| 'neutral'` | `'success'` | Metric: colour of `trend`. Green when up, red when down. |
| `unit` | `string` | Metric: small word after the figure, such as "all time". |
| `aside` | `ReactNode` | Metric: second footer item, pushed to the end of the line next to `detail`. |
| `icon` | `IconName` | | Icon on a translucent tile in the top corner (coloured tones only). |

## Colour roles

| Tone | Gradient (primitives) | Used for |
| --- | --- | --- |
| `blue` | blue 800 → 700 → 500 | Money in: collected, all links |
| `green` | emerald 800 → 600 → 500 | Paid: payments, paid links |
| `amber` | amber 800 → 700 → 600 | Waiting: open links, money not paid yet |
| `indigo` | indigo 800 → 600 → 500 | Payouts and reusable links |

Soft cards use the 100 step of the same hue for the icon tile and chip, and the 700 step for their ink.

The gradients are deliberately quiet: each tone's three steps are mixed with `--Color-neutral-700` (a primitive, so it does not flip in dark) (72%, 64% and 58% hue, set as `--stat-hue-*` and `--stat-calm` in `Stat.module.css`), so the four cards read as one family and only a tint tells them apart. The `metric` strip keeps the full hue. Amber is one step darker than the reference so white text keeps its contrast. The chip is a dark translucent pill for the same reason. There are no gradient tokens yet; see [docs/redesign-token-changes.md](../redesign-token-changes.md).

Renders as a `<dl>` (group) with `<dt>`/`<dd>`. Big figures use proportional digits; tables use tabular digits.

## Small screens

`StatGroup` shows four columns on desktop, two under 1100px and one under 640px. The big figure of the `metric` variant drops to 30px on phones.

## Languages and RTL

The gradient cards are drawn from the start corner: `to`-angles are mirrored under `[dir='rtl']` (135deg becomes 225deg, the metric strip 90deg becomes 270deg). Letter-spacing and upper-case are switched off in RTL. Labels, details and values wrap with `overflow-wrap: anywhere`.
