# Menu

The ⋯ button with a short list of secondary actions. Source: `src/components/Menu`.

```tsx
<Menu
  label="More actions for Cake order"
  items={[
    { id: 'copy', label: 'Copy link', icon: 'copy', onSelect: copyLink },
    { id: 'off', label: 'Turn off link', icon: 'power', isDanger: true, onSelect: confirmTurnOff },
  ]}
/>
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `items` | `MenuItem[]` | | `id`, `label`, optional `icon`, `isDanger`, and `onSelect`. |
| `label` | `string` | `'More actions'` | Accessible name of the trigger. Name the row it belongs to. |
| `size` | `'sm' \| 'md'` | `'sm'` | Size of the ⋯ button. Use `md` in a page header so it matches the buttons beside it. |

## Keyboard

Enter or Space opens it and focuses the first item. Up and down arrows move, Home and End jump, Escape closes and returns focus to the trigger, Tab closes. A click outside closes it.

## Rules

- The popup is drawn on `<body>` (fixed position), so a table cell or scrolling card around the button never cuts it off. It opens upward near the bottom of the window and closes on scroll.
- Put the main action outside the menu (Copy link is a visible button in each row).
- Destructive items go last, with `isDanger`, and open a `Dialog` before acting.

## Animation

The popup unfolds from its button (an 8px drop, a fade and a 96% scale, 160ms; reduced motion: none). The origin is the end corner in both directions.

## Languages and RTL

- The trigger's default accessible name is the message `ui.moreActions` ("More actions"); pass `label` to override it.
- The popup is placed with `inset-inline-end`, so it opens towards the start in both directions. A long item label ends in an ellipsis (full text in `title`) and the popup never grows past 320px.
- The menu has no horizontal keys (Arrow Up/Down, Home, End, Escape), so nothing changes in RTL.
