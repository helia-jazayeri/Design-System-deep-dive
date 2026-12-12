# Button

Triggers an action. Source: `src/components/Button`.

```tsx
<Button>Create link</Button>
<Button variant="outlined" color="secondary">Remind</Button>
<Button variant="ghost" shape="icon" size="sm" icon="copy" aria-label="Copy link" />
<Button shape="fab" icon="bell" aria-label="Notifications" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `variant` | `'filled' \| 'outlined' \| 'ghost'` | `'filled'` | Solid fill, border only, or no fill until hover (icon actions inside rows). |
| `color` | `'primary' \| 'secondary'` | `'primary'` | Colour role. Only one `primary` button per area. |
| `size` | `'sm' \| 'md' \| 'lg'` | `'md'` | Height 32 / 40 / 48. |
| `shape` | `'default' \| 'fab' \| 'icon'` | `'default'` | `fab`: 48px circle. `icon`: square sized by `size`. Both are icon-only. |
| `icon` | `IconName` | none | Icon at the start (left), 6px before the label. |
| `isFullWidth` | `boolean` | `false` | Fills the container width. |
| native `<button>` props | | | `disabled`, `onClick`, `type` (default `"button"`), `aria-label`, `ref`, … |

## Figma mapping

| Figma | Code |
| --- | --- |
| Fill | `variant="filled"` |
| outline | `variant="outlined"` |
| Hover | `:hover` (no prop) |
| Disable | `disabled` attribute |
| Default / icon | `icon` prop absent / present |
| icon Stroke | `:focus-visible` ring (no prop) |
| Small / Medium / Large | `size="sm" \| "md" \| "lg"` |
| FAB/default, FAB/Icon, FAB/Stroke | `shape="fab"` |
| Table-toolbar filter button | `shape="icon"` (derived from the Table section) |

## Styling

| Part | Token |
| --- | --- |
| Filled primary | `--Button-filled-primary-background`, `--Button-filled-primary-Text`; hover `--Button-Hover` |
| Filled secondary | `--Button-filled-Secondary-background`, `--Button-filled-Secondary-Text`; hover `--Netural-300` |
| Outlined primary | `--Button-outlined-primary-border`, `--Button-outlined-primary-Text`; hover `--Brand-50` |
| Outlined secondary | `--Button-outlined-Secondary-border`, `--Button-outlined-Secondary-Text` |
| Disabled | `--Button-Disable` fill, `--Text-Disable` text |
| Radius | `--Button-Radius` (12px); icon shape uses `--sm` |
| Label | `--Label-MD-*` (16 / 20 / 500) |

## Rules

- One `filled` + `primary` button per area. Use `outlined` or `secondary` for the rest.
- Icon-only buttons (`fab`, `icon`) must have an `aria-label`.
- Do not set widths with magic numbers. Use `isFullWidth` or size the container.
- Secondary colours and outlined hover are not in the Figma sheet; they come from the component tokens. Confirm before extending.

## Accessibility

Renders a native `<button>`. Focus shows a 1px brand ring offset by 2px. Disabled uses the real `disabled` attribute, so it is skipped by keyboard and screen readers.
