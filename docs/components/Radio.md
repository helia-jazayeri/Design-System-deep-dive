# Radio

Single choice from a group (Figma "Toggle → Radio"). Source: `src/components/Radio`.

```tsx
<Radio name="plan" value="basic" label="Basic" defaultChecked />
<Radio name="plan" value="pro" label="Pro" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | none | Text next to the radio. Omit for the label-less variant and pass `aria-label`. |
| native `<input>` props | | | `name`, `value`, `checked`, `defaultChecked`, `onChange`, `disabled`, … |

## Figma mapping

| Figma | Code |
| --- | --- |
| Default / Default/On | unchecked / `checked` |
| Default/Stroke, On/Stroke | `:focus-visible` ring |
| Disabel/Off, Disabel/On | `disabled` (+ `checked`) |

## Styling

| Part | Token |
| --- | --- |
| Circle 18, dot 8 | local custom properties; 2px border, radius `--Full` |
| Border | rest `--Icon-Secondary`, checked `--Border-Brand` |
| Dot | `--Surface-Brand` |
| Disabled | border `--Netural-200`; checked `--Brand-300` |
| Label | `--Label-MD-*` |

## Rules

- Radios in a group share the same `name`.
- Never use a single radio alone; use `Checkbox` or `Switch`.

## Description and card variant

```tsx
<Radio variant="card" name="kind" value="single" label="One customer" description="Closes after one payment" checked={kind === 'single'} onChange={…} />
<Radio variant="card" name="kind" value="reusable" label="Anyone with the link" description="For things you sell often" checked={kind === 'reusable'} onChange={…} />
```

- `description` adds a muted line under the label.
- `variant="card"` draws a bordered tile that turns `--Brand-50` with a brand border when selected. Use it for an either-or choice that changes the rest of a form, like "Who pays" on Create link.

## Languages and RTL

The dot is centred with `inset: 0; margin: auto` instead of `translate(-50%)`, so it is centred in both directions. Label and description wrap.
