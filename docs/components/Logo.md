# Logo

The Paylo mark: a blue gradient tile (`--Brand-800` to `--Brand-500`) holding a white chat bubble with a check. Source: `src/components/Logo`.

```tsx
<Logo size={40} />                     {/* decorative, next to the "Paylo" wordmark */}
<Logo size={24} title="Paylo" />       {/* stands alone: gets role="img" and an accessible name */}
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `size` | `number` | `40` | Width and height in px. |
| `title` | `string` | none | Accessible name. Leave it out when the name "Paylo" is written next to the mark; the logo is then hidden from screen readers. |
| `className` | `string` | | Extra class. |

The brand name is **Paylo** (option A of `export/brand-options.html`, chosen 2026-12-03). The name has not been checked for availability. The favicon in `index.html` is the same mark as a data-URI SVG. Used in the menu, the create-link header and the customer checkout.

## Languages and RTL

The mark is never mirrored. It has no built-in text; pass `title` when it stands alone.
