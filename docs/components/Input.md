# Input

Text field with label, optional prefix / suffix, icon and helper text. Source: `src/components/Input`.

```tsx
<Input label="Input label" required icon="clock" placeholder="Select" helperText="Helper text goes here." />
<Input label="Input label" isInvalid helperText="Enter a valid value." />
<Input label="Amount" prefix="$" suffix="USD" inputMode="decimal" />
<Input label="Customer name" isOptional />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | none | Label above the field, linked with `htmlFor`. |
| `helperText` | `string` | none | Hint below the field. Linked with `aria-describedby`. Gets an alert icon when invalid. |
| `isInvalid` | `boolean` | `false` | Error state. Helper text turns red, `aria-invalid` is set. |
| `isOptional` | `boolean` | `false` | Adds a muted "(optional)" after the label. |
| `prefix` / `suffix` | `string` | none | Short muted text inside the field, such as `$` and `USD`. |
| `icon` | `IconName` | none | Icon at the end of the field (right). |
| `required` | native | | Adds the amber `*` after the label. |
| native `<input>` props | | | `placeholder`, `disabled`, `value`, `onChange`, `type`, … |

## Figma mapping

| Figma | Code |
| --- | --- |
| Empty | no `value` and no `placeholder` |
| Fill | `value` / `placeholder` present |
| Fill (Error) | `isInvalid` |
| Fill Disable | `disabled` |

## Styling

| Part | Token |
| --- | --- |
| Field | 40px, `--Surface-Primary`, 1px `--Border-Primary`, radius `--Radius-2_5` (Figma 8px, no token), padding `--Padding-L` |
| Focus | 2px `--Border-Brand` ring on `:focus-within` |
| Label | 14 / 20 medium, `--Text-Primary`; required mark `--Color-amber-500` |
| Helper | 12 / 16, `--Netural-500`; invalid `--Text-error` and a red border |
| Placeholder | `--Netural-400` |
| Disabled | `--Surface-Secondary` background, `--Text-Disable` text |

## Rules

- Always give the field a visible `label`, or an `aria-label` when the design has none.
- In the error state the border and helper text turn red. Always provide `helperText` that says how to fix it.
- Width is fluid (100% of the container).

## Languages and RTL

- "(optional)" is the message `ui.optional`.
- Inputs of type `email`, `tel`, `url` and `number` get `dir="ltr"` with `text-align: start`, so addresses and numbers keep their order inside a right-to-left page. Pass `dir` to override. Text inputs follow the document direction.
- The prefix and suffix sit at inline-start / inline-end and never shrink or wrap; the label and the helper text wrap.
