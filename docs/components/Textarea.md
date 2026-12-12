# Textarea

Multi-line field with the Input look. Source: `src/components/Textarea`.

```tsx
<Textarea label="Note for the customer" isOptional rows={2} maxLength={200} value={note} onChange={(e) => setNote(e.target.value)} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | | |
| `helperText` | `string` | | Turns red with `isInvalid`. |
| `isInvalid` | `boolean` | `false` | Sets `aria-invalid`. |
| `isOptional` | `boolean` | `false` | Adds "(optional)" after the label. |
| `rows` | `number` | `3` | |

## Languages and RTL

"(optional)" is the message `ui.optional`. The field follows the document direction. Label, helper text and typed text wrap with `overflow-wrap: anywhere`.
