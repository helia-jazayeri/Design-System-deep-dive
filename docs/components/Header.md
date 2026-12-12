# Header

The top of a page: title, one sentence about what matters now, and actions. Source: `src/components/Header`.

```tsx
<Header
  eyebrow={<a href="#/links">← Payment links</a>}
  title="Cake order, Saturday pickup"
  description="12 links are out now. $1,436.00 is waiting to be paid"
  actions={<Button icon="copy">Copy link</Button>}
/>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `ReactNode` | The page's only `h1`. |
| `description` | `ReactNode` | One sentence under the title. |
| `eyebrow` | `ReactNode` | Small line above the title, usually a back link. |
| `searchProps` | `SearchInputProps` | Optional search at inline-end. |
| `actions` | `ReactNode` | Buttons at inline-end. |

Title: `--size-3xl` (Figma 28px, no token), semibold, -0.02em tracking. The header sits straight on the grey page, not in a Card. No greeting titles: use the period ("November") or the object name.

## Languages and RTL and long text

The title, description and eyebrow wrap (`overflow-wrap: anywhere`) and the heading block has `min-inline-size: 0`, so an 80-character title never pushes the actions out. The tools wrap under the title on narrow screens.
