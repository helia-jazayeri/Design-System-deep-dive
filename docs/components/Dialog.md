# Dialog

Centered confirmation before an action that is hard to undo, such as turning off a link. Built on the native `<dialog>`, so focus trapping and Escape come from the browser. Source: `src/components/Dialog`.

```tsx
<Dialog
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Turn off this link?"
  description="It stops taking payments. You can't turn it back on."
  actions={
    <>
      <Button variant="outlined" color="secondary" onClick={close}>Keep it on</Button>
      <Button onClick={turnOff}>Turn off link</Button>
    </>
  }
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `isOpen` | `boolean` | Shows the dialog as a modal. |
| `onClose` | `() => void` | Escape, the close (✕) button, backdrop click and cancel buttons. |
| `title` | `ReactNode` | A question that names the action. |
| `description` | `ReactNode` | What happens and whether it can be undone. |
| `children` | `ReactNode` | Optional content between the description and the buttons, such as one or two fields (the refund dialog asks for an amount and a reason). Keep it short; anything longer belongs on a page or in a Drawer. |
| `actions` | `ReactNode` | Buttons, the safe choice first. |

## Close button

A ghost ✕ button sits at the top right, next to the title. It stays on the physical right in right-to-left pages too (the header is reversed there), and so does the one in [Drawer](Drawer.md).

## Animation

The dialog rises 12px and scales from 97% while it fades in over the backdrop, and fades out again (180-220ms, same technique as [Drawer](Drawer.md)); reduced motion turns it off.

## Rules

- Say what will happen in plain words. Never "Are you sure?".
- Name the buttons after the outcome ("Keep it on", "Turn off link"), not "Cancel" / "OK".
- The backdrop uses `--Netural-950` at 24% opacity because there is no overlay token yet (see DESIGN.md, Token gaps).

## Languages and RTL and long text

Title and description wrap (`overflow-wrap: anywhere`), the actions row wraps and is aligned to the end in both directions. The dialog has no built-in text.
