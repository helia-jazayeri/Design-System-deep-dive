# Tabs

Segmented tabs with optional counts, for filtering a list by status or switching settings sections. Source: `src/components/Tabs`.

```tsx
<Tabs label="Link status" value={tab} onChange={setTab} controls="links-table"
  items={[{ id: 'all', label: 'All', count: '65' }, { id: 'paid', label: 'Paid', count: '48' }]} />
```

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `{ id, label, count?, tone? }[]` | `count` is already formatted. `tone` (`brand`, `success`, `warning`, `error`) adds a small coloured dot before the label so statuses can be told apart at a glance; the label always stays. |
| `value` / `onChange` | | Controlled. Keep the value in the URL for lists. |
| `label` | `string` | Accessible name of the tab list. |
| `controls` | `string` | `id` of the element the tabs filter. |

## Keyboard

Only the selected tab is in the tab order. Left and right arrows select the previous or next tab, Home and End jump to the ends.

Tabs sit in a bordered strip (`--Border-Secondary`, radius `--md`). Selected tab: `--Brand-50` fill, `--Text-Brand` semibold; hover `--Surface-Teritary`.

## Small screens

Under 640px the tab strip does not wrap: it scrolls sideways and each tab keeps its width.

## Languages and RTL

- ArrowLeft / ArrowRight follow the visual direction: in a right-to-left page ArrowLeft goes to the next tab (`document.documentElement.dir`). Home and End are unchanged.
- A long label ends in an ellipsis (the full text is in `title`); the tab never grows past 288px.
