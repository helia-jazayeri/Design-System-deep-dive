# Switch

On/off toggle (Figma "Toggle → Switch"). Source: `src/components/Switch`.

```tsx
<Switch label="Notifications" defaultChecked />
<Switch aria-label="Active" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | none | Text next to the switch. Omit for the label-less variant and pass `aria-label`. |
| native `<input>` props | | | `checked`, `defaultChecked`, `onChange`, `disabled`, `name`, … |

## Figma mapping

| Figma | Code |
| --- | --- |
| Empty (row) | no `label` |
| Switch (row) | with `label` |
| Default / Default/On | unchecked / `checked` |
| Default/Stroke, On/Stroke | `:focus-visible` ring |
| Disabel/Off, Disabel/On | `disabled` (+ `checked`) |

## Styling

| Part | Token |
| --- | --- |
| Track 30×18, thumb 14 | local custom properties; radius `--Full` |
| Off / On | `--Color-gray-200` / `--Surface-Brand` |
| Disabled off / on | `--Surface-Secondary` / `--Brand-300` |
| Focus ring | 2px `--Border-Brand`, offset 1px |
| Label | `--Label-MD-*`, `--Text-Primary`; disabled `--Text-Disable` |

## Rules

- Renders `<input type="checkbox" role="switch">`; the thumb always moves left (off) to right (on), as in Figma.
- Use for settings that apply immediately. Use `Checkbox` for form choices.

## Languages and RTL

The thumb starts at inline-start and slides to inline-end: on = thumb at the right in English, at the left in Persian. The label wraps.
