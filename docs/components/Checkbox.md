# Checkbox

Independent yes/no choice (Figma "Toggle → Checkbox"). Source: `src/components/Checkbox`.

```tsx
<Checkbox label="I accept the terms" />
<Checkbox aria-label="Select row" defaultChecked />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | none | Text next to the checkbox. Omit for the label-less variant and pass `aria-label`. |
| native `<input>` props | | | `checked`, `defaultChecked`, `onChange`, `disabled`, `name`, … |

## Figma mapping

| Figma | Code |
| --- | --- |
| Default / Default/On | unchecked / `checked` |
| Default/Stroke, On/Stroke | `:focus-visible` ring |
| Disabel/Off, Disabel/On | `disabled` (+ `checked`) |

## Styling

| Part | Token |
| --- | --- |
| Box 18, check 12 | local custom properties; 2px border, radius `--sm` |
| Border | rest `--Icon-Secondary`; checked `--Border-Brand` |
| Checked fill | `--Surface-Brand`, check mark `--Icon-inverse` |
| Disabled | border `--Netural-200`; checked fill `--Brand-300` |
| Label | `--Label-MD-*` |

## Rules

- The indeterminate state is not designed yet. Ask before adding it.

## Description and nested controls

```tsx
<Checkbox label="Ask for a phone number" description="So you can reach them about delivery" checked={askPhone} onChange={…} />
<Checkbox label="Link expires" checked={expires} onChange={…}>
  <Select aria-label="Expires after" options={…} />
</Checkbox>
```

- `description` adds a muted line under the label, linked with `aria-describedby`.
- `children` are shown under the label while the box is checked. Use it with a controlled `checked`.

## Languages and RTL

The check mark is symmetrical and is not mirrored. The extra content sits under the label with `padding-inline-start`. Label and description wrap.
