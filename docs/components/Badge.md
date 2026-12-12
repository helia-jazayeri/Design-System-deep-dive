# Badge

Small soft pill that shows a status, always with a text label. Source: `src/components/Badge`.

```tsx
<Badge tone="success" icon="check">Paid</Badge>
<Badge tone="warning" icon="checkDouble">Opened</Badge>
<Badge tone="error" icon="alertCircle">Failed</Badge>
<Badge tone="success" hasDot>Paid</Badge>
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `tone` | `'success' \| 'warning' \| 'error' \| 'brand' \| 'neutral' \| 'info'` | `'success'` | Colour role. |
| `icon` | `IconName` | | Small leading icon. |
| `hasDot` | `boolean` | `false` | Small dot in the text colour before the label, for status columns (`● Paid`). Wins over `icon`. |
| native `<span>` props | | | |

## Tone mapping (link and payment statuses)

| Tone | Fill / text | Used for |
| --- | --- | --- |
| `success` | green 100 / `--Text-success` | Paid, Sent, Best day, a rise |
| `warning` | amber 100 / amber 800 | Opened, Expires tomorrow |
| `error` | red 100 / `--Text-error` | Failed, Card declined, a drop |
| `brand` | `--Brand-100` / `--Text-Brand` | Reusable, Scheduled, "3 new" |
| `neutral` | `--Surface-Teritary` / `--Text-Secondary` | Not opened, Expired, Turned off |
| `info` | indigo 100 / indigo 800 | Demo labels only |

The 100 steps are primitives: the semantic `Background-*` tokens are the 200 step, too loud for a pill. See [docs/redesign-token-changes.md](../redesign-token-changes.md).

## Rules

- Colour only where a state needs attention. Most rows are neutral or green.
- Always include a text label; colour alone is not enough.
- One or two words.

## Long text

A badge is an inline block that clips: a long label ends in an ellipsis (a string label is also set as `title`) and the badge never grows past its container.
