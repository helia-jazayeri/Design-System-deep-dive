# Drawer

Details for one item that should not take the user away from a list, such as one transaction. It opens as a **modal**: a centred card that rises and scales in over a fading backdrop (a bottom sheet on phones). A `side` variant slides a full-height panel in from the inline-end edge. Native modal `<dialog>`. Source: `src/components/Drawer`.

```tsx
<Drawer isOpen={Boolean(tx)} onClose={close} title="$49.00" description="Leo P. · Nov 26, 10:02 AM" footer={<Button>Open link</Button>}>
  …details…
</Drawer>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `isOpen` | `boolean` | Opens as a modal panel. |
| `onClose` | `() => void` | Escape, the close button and a click on the backdrop. |
| `title` | `ReactNode` | Usually the amount. |
| `description` | `ReactNode` | Muted line under the title. |
| `children` | `ReactNode` | Scrolling body. |
| `footer` | `ReactNode` | Sticky actions at the bottom. |
| `variant` | `'modal' or 'side'` | `modal` (default) or `side`. |

## Notes

- `modal`: 480px wide (`--Spacing-96` + `--Spacing-24`), never taller than the screen; the body scrolls and the footer stays. Under 640px it is a full-width bottom sheet that rises from the edge.
- `side`: `--Spacing-96` + `--Spacing-14` (440px), full height, hairline border at inline-start.
- **Animation.** Entrance and exit are CSS transitions (`@starting-style` plus `transition-behavior: allow-discrete`, so the dialog stays on screen while it fades out): 180-220ms, opacity and transform only. Browsers without that support simply open and close without animation. `prefers-reduced-motion` turns it off. The content passed in is kept for 300ms after `isOpen` turns false (`src/utils/useRetained.ts`), so a panel built from the open item does not empty itself while it fades.
- Keep the open item in the URL (`#/transactions?tx=TX-...`) so the panel survives reloads and can be linked.

## Languages and RTL

The close button's name is `common.close`. The `side` variant is anchored with `inset-inline-end` and slides from the edge it sits on (`translateX(100%)`, flipped to `-100%` under `[dir='rtl']`); the modal is centred, so it needs no flip. Title and description wrap with `overflow-wrap: anywhere`.
