# Icon

Inline SVG icon set extracted from the Figma component sheet. Source: `src/components/Icon`.

```tsx
<Icon name="search" />
<Icon name="chevronLeft" mirrored />
<Icon name="info" title="Info" />
```

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `name` | `IconName` | required | Which icon (list below). |
| `size` | `number` | intrinsic | Width and height in px. 24 for most icons, 16 for chevrons, 12 for `info`. |
| `title` | `string` | none | Accessible name. Without it the icon is decorative (`aria-hidden`). |
| `mirrored` | `boolean` | `false` | Always flips horizontally: a left chevron used as "next". |
| `isDirectional` | `boolean` | by name | Adds `data-mirror`, so the icon flips in right-to-left pages. On by default for `chevronLeft`, `doubleChevronLeft`, `arrowLeft`, `arrowRight`, `external` and `logout`. Pass `false` for an arrow that means a fixed screen direction. |
| `isBold` | `boolean` | `false` | A heavier stroke for small marks, such as the tick in a progress dot at 14–16px. |
| native SVG props | | | `className`, `style`, … |

## Available icons

| Name | Used in |
| --- | --- |
| `print`, `trash`, `documentDownload` | Table row actions |
| `filter` | Table toolbar icon button |
| `search` | SearchInput |
| `clock` | Input (leading icon example) |
| `info` | Input helper text |
| `chevronLeft`, `doubleChevronLeft` | Pagination (mirror for the right-pointing ones) |
| `bell`, `user` | Header FABs |
| `dashboard`, `linkCreate`, `links`, `transactions`, `settings`, `transfers`, `customers` | Sidebar |
| `badge24` | Button "icon" variant sample |
| `edit`, `logout`, `refund`, `sun`, `moon` | Added for the language and theme redesign (profile menu, refund, theme switch). `logout` is directional. |

## Colours

Icons have no colour of their own. The primary layer uses `currentColor`, so set `color` on the icon or its parent (tokens: `--Icon-Primary`, `--Icon-Secondary`, `--Icon-Brand`, `--Icon-inverse`, `--Icon-Disable`). Every icon is one colour: the accent layer of the Figma duotone icons also uses `currentColor`.

## Adding an icon

Add the paths to `src/components/Icon/icons.ts` (`size`, `viewBox`, `paths`). Use `tone: 'secondary'` for accent layers and `filled: true` for solid shapes. Stroke width is 1.5 unless the path says otherwise. Do not paste raw `<svg>` into components.

## Right-to-left

Directional icons carry `data-mirror` and `Icon.module.css` flips them under `[dir='rtl']` with `scaleX(-1)`. Do not flip them by hand in pages. An icon that is also `mirrored` (a left chevron used as "next") is flipped back to its natural drawing in right-to-left pages, so "next" points left there. Chart and brand drawings never mirror.
