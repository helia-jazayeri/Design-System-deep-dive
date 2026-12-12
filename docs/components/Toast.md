# Toast

Short confirmation at the bottom of the screen, such as "Link copied". Source: `src/components/Toast`.

```tsx
// once, near the root
<ToastProvider><App /></ToastProvider>

// anywhere inside
const toast = useToast();
toast.show('Link copied', { tone: 'success' });
toast.show("Couldn't copy. Select the text and copy it yourself.", { tone: 'error' });
```

| Option | Values | Description |
| --- | --- | --- |
| `tone` | `'default' \| 'success' \| 'error'` | Default is the dark surface. Success is filled green and error filled red, both with a white icon. Errors stay 7s instead of 4s. |

A toast is 56px tall with 18px semibold text, a soft shadow and a short pop-in (off under reduced motion), so a confirmation is hard to miss. Toasts live in a polite live region, so screen readers announce them. At most three are shown. Each has a Dismiss button.

Use a toast only for confirmations of something the user just did. Errors that block a task belong next to the field.

## Languages and RTL

The dismiss button's name is `ui.dismiss` ("Dismiss"). A long message wraps and a word with no spaces breaks, so a toast never grows past its maximum width. The close button sits at inline-end.
