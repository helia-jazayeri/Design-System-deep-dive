# Select

Native `<select>` with the Input look, so keyboard and screen reader behaviour come for free. Source: `src/components/Select`.

```tsx
<Select label="Expires after" value={days} onChange={(e) => setDays(e.target.value)}
  options={[{ value: '7', label: '7 days · Dec 4' }, { value: '30', label: '30 days · Dec 27' }]} />
```

| Prop | Type | Description |
| --- | --- | --- |
| `options` | `{ value, label }[]` | |
| `label` | `string` | Visible label. Without it, pass `aria-label`. |
| `helperText` | `string` | Muted line under the field. |
| native `<select>` props | | `value`, `onChange`, `disabled`, … |

## Animation

It is still a native `<select>`. In browsers that support `appearance: base-select` (Chrome 135+) the list opens as a rounded popup that drops in and fades like the other menus, with the selected option tinted and ticked. Elsewhere the system list opens as before.

## Languages and RTL

The chevron is placed with `inset-inline-end` and the text padding is logical, so both mirror by themselves. A long option shows an ellipsis in the closed field.
