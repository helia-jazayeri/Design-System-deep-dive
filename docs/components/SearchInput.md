# SearchInput

Single-line search field. Source: `src/components/SearchInput`.

```tsx
<SearchInput aria-label="Search" />
<SearchInput aria-label="Search" isInvalid message="No results found" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `placeholder` | `string` | `'Search'` | Placeholder text. |
| `message` | `string` | none | Message under the field. Linked with `aria-describedby`. |
| `isInvalid` | `boolean` | `false` | "Nothing found" state: mutes the icon and shows `message` in the warning colour. |
| `suggestions` | `SearchSuggestion[]` | none | Names to offer (customers, titles). A list opens under the field: the first six while it is empty ("Try searching for"), the matching ones while typing. Picking one puts it in the field and submits the form; an item with `onSelect` runs that instead. |
| native `<input>` props | | | `value`, `onChange`, `disabled`, `aria-label`, … (`type` is always `search`) |

## Figma mapping

| Figma | Code |
| --- | --- |
| default | no `value` |
| Selected | `value` present |
| Hover | `:hover` |
| default/Stroke | `:focus-within` (2px brand border) |
| Disable | `disabled` |
| Error | `isInvalid` + `message` |
| Small / Medium / Large | Not a prop. The sizes differ only by width (150 / 200 / 280). Set the width on the container. |

## Styling

| Part | Token |
| --- | --- |
| Box | 40px (`--Spacing-10`), `--Surface-Primary`, radius `--sm`, padding `--Padding-M` |
| Border | rest `--Netural-50`, hover `--Border-Primary`, focus `--Border-Brand` |
| Icon | `--Icon-Secondary`; disabled / error `--Icon-Disable`; placed at the start (left) |
| Message | 12 / 16, `--Text-warning` |

## Rules

- No visible label in the design, so pass `aria-label`.
- Use it in the table toolbar and header. Do not use it for form data entry (use `Input`).

## Languages and RTL

The default placeholder is `ui.search` ("Search"). The icon sits at inline-start, so it is on the right in Persian.

## Suggestions

With `suggestions` the field becomes a combobox (`role="combobox"`, `aria-expanded`, `aria-controls`, `aria-activedescendant`): Arrow Up / Down move through the list, Enter picks the highlighted item, Escape closes it, and a click does not take focus from the field. `SearchSuggestion` is `{ id, label, hint?, icon?, group?, onSelect? }`; items with the same `group` sit under one small heading. The popup (`SuggestionList`) and its keyboard logic (`useSuggestionBox`) are exported too: the top bar search uses them to show live matches in links and payments. The popup drops in over 160ms (reduced motion: none). Built-in text: `ui.suggest.label`, `ui.suggest.try`.
