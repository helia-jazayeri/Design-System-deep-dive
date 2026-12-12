# EmptyState

What a list shows when it has nothing to show: an icon, one line, what to do next. Source: `src/components/EmptyState`.

```tsx
<EmptyState icon="search" title={`No links match "${q}"`} description="Try a customer's name or a product." action={<Button>Clear search</Button>} />
```

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `IconName` | `'link'` | Shown in a grey circle. |
| `title` | `string` | | One short line. |
| `description` | `ReactNode` | | The next step, in one sentence. |
| `action` | `ReactNode` | | Usually one `Button`. |

Pass it to `Table` as `emptyState`; the table then hides its header row.

## Long text

Title and description wrap with `overflow-wrap: anywhere`. The component has no built-in text; pages pass translated strings.
