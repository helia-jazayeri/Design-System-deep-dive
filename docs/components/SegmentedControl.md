# SegmentedControl

A small group of toggle buttons that switch a view, such as the chart period or the preview size. Same bordered strip as `Tabs`: the pressed option has a `--Brand-50` fill and `--Text-Brand` semibold text. Source: `src/components/SegmentedControl`.

```tsx
<SegmentedControl label="Chart period" value={period} onChange={setPeriod}
  options={[{ value: 'daily', label: 'Daily' }, { value: 'weekly', label: 'Weekly' }, { value: 'monthly', label: 'Monthly' }]} />

<SegmentedControl label="Preview size" value={device} onChange={setDevice}
  options={[{ value: 'phone', label: 'Phone', icon: 'phone', isIconOnly: true }, { value: 'desktop', label: 'Desktop', icon: 'monitor', isIconOnly: true }]} />
```

| Prop | Type | Description |
| --- | --- | --- |
| `options` | `{ value, label, icon?, isIconOnly?, hasPopup?, isExpanded? }[]` | With `isIconOnly`, `label` becomes the accessible name. `hasPopup` marks an option that opens a popup (the **Calendar** option of the dashboard period switch) instead of switching the view; `isExpanded` says whether it is open. They set `aria-haspopup="dialog"` and `aria-expanded`. |
| `value` / `onChange` | | Controlled. |
| `label` | `string` | Accessible name of the group. |

Buttons use `aria-pressed`. Use `Tabs` instead when the choice filters content that has its own heading or panel.

## Small screens

Options never wrap. Under 640px the control fills the row and the options share the width equally.

## Languages and RTL

The options are laid out in reading order (the first option is at the right in RTL). It is a group of toggle buttons reached with Tab, so there are no arrow keys to flip. A long label ends in an ellipsis with the full text in `title`.
