# Filter

The filter control for the bar above a list (December 2026 feedback: no row of "All / Not opened / Opened …" tabs). A **Filter** button opens a window with one tick box per thing the list can show; the ticked ones are kept, the rest are hidden. What is applied stays visible next to the button as chips with a ×. Source: `src/components/Filter`.

```tsx
<Filter
  title="Filter links"
  options={[
    { id: 'opened', label: 'Opened', count: '5' },
    { id: 'paid', label: 'Paid', count: '48', tone: 'success' },
  ]}
  value={selected}                 // ids that are ticked; empty = nothing filtered
  onChange={(ids) => setQuery({ tab: ids.join(',') || undefined })}
/>
```

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `string` | Title of the window, e.g. "Filter links". |
| `description` | `string` | One line under the title. Defaults to "Tick what you want to see. Leave everything unticked to see all." |
| `options` | `{ id, label, count?, tone? }[]` | `count` is already formatted. `tone` (`brand`, `success`, `warning`, `error`) adds the same small dot as `Tabs`; the label always stays. There is no "All" option: nothing ticked is "all". |
| `value` / `onChange` | `string[]` | Controlled. Keep the ids in the URL (`?tab=opened,paid`) so a filtered list can be linked to. `onChange` gets the ids in the order of `options`. |

## Behaviour

- The button is outlined and carries a count of the ticked options. Its accessible name becomes "Filter, 2 selected".
- Ticking happens on a draft: closing the window with ×, Escape or a click outside changes nothing. **Apply** sends the draft to `onChange`. **Clear** unticks everything in the draft (it still needs Apply).
- Each chip is a button ("Remove filter Paid") that takes that one option off at once.
- Several ticked options show what matches **any** of them.
- The window is a `Dialog`, so focus is trapped, Escape closes it and the close button is at the top right in both languages.

Used by `PaymentLinks`, `Transactions` and the history on `Settlements` (there the options are the months, `?months=2026-9,2026-8`). A long list of options scrolls inside the window. Links from elsewhere keep working: `/links?tab=opened` opens the list with Opened ticked.
