# Components

Component library for the Payment Link dashboard. Everything is exported from `src/components`:

```tsx
import { Button, Input, Table } from './components';
```

Rules that apply to all components are in [AGENTS.md](../../AGENTS.md); visual rules are in [DESIGN.md](../../DESIGN.md).
To see every component and state, run `pnpm dev` and open `#/showcase` (`src/App.tsx`). The product screens live in `src/pages` and use these components.

| Figma section | Component | Doc |
| --- | --- | --- |
| Button | `Button` | [Button.md](Button.md) |
| Input | `Input` | [Input.md](Input.md) |
| input Search | `SearchInput` | [SearchInput.md](SearchInput.md) |
| Toggle (Switch) | `Switch` | [Switch.md](Switch.md) |
| Toggle (Radio) | `Radio` | [Radio.md](Radio.md) |
| Toggle (Checkbox) | `Checkbox` | [Checkbox.md](Checkbox.md) |
| Badge | `Badge` | [Badge.md](Badge.md) |
| Pagination | `Pagination` | [Pagination.md](Pagination.md) |
| Side Bar / Icon menu | `Sidebar` | [Sidebar.md](Sidebar.md) |
| Header | `Header` | [Header.md](Header.md) |
| Table | `Table` | [Table.md](Table.md) |
| Icons (inside the sections above) | `Icon` | [Icon.md](Icon.md) |
| 2026 redesign: page layout (menu drawer under 1100px) | `AppShell` | [AppShell.md](AppShell.md) |
| Dec 2026 redesign: brand mark | `Logo` | [Logo.md](Logo.md) |
| Dec 2026 redesign: section | `Card` | [Card.md](Card.md) |
| 2026 redesign: tabs | `Tabs` | [Tabs.md](Tabs.md) |
| Dec 2026 feedback: list filter | `Filter` | [Filter.md](Filter.md) |
| 2026 redesign: view switch | `SegmentedControl` | [SegmentedControl.md](SegmentedControl.md) |
| 2026 redesign: ⋯ menu | `Menu` | [Menu.md](Menu.md) |
| 2026 redesign: confirm | `Dialog` | [Dialog.md](Dialog.md) |
| 2026 redesign: side panel | `Drawer` | [Drawer.md](Drawer.md) |
| 2026 redesign: confirmation | `Toast`, `ToastProvider`, `useToast` | [Toast.md](Toast.md) |
| 2026 redesign: fields | `Select`, `Textarea` | [Select.md](Select.md), [Textarea.md](Textarea.md) |
| 2026 redesign: numbers | `Stat`, `StatGroup` | [Stat.md](Stat.md) |
| 2026 redesign: chart | `LineChart` | [LineChart.md](LineChart.md) |
| Dec 2026 redesign: charts | `BarChart`, `DonutChart` | [BarChart.md](BarChart.md), [DonutChart.md](DonutChart.md) |
| Dec 2026 redesign: date range | `DateRangePicker` | [DateRangePicker.md](DateRangePicker.md) |
| Dec 2026 feedback: day and time | `DateTimePicker` | [DateTimePicker.md](DateTimePicker.md) |
| 2026 redesign: empty lists | `EmptyState` | [EmptyState.md](EmptyState.md) |
| 2026 redesign: onboarding | `SetupChecklist` | [SetupChecklist.md](SetupChecklist.md) |

## Conventions

- **Logical properties.** All layout uses logical properties, so every component works left to right (English) and right to left (Persian): "start" is the left side in English and the right side in Persian. No `left` / `right` in any module. Directional icons flip (`Icon` `data-mirror`), arrow keys follow the visual direction, and charts stay `dir="ltr"`. See [i18n.md](../i18n.md).
- **Figma states are CSS states.** Hover, focus ("Stroke"), and disabled are not props. Use the native `disabled` attribute.
- **Variants are props with the Figma names.** Variant values are lowercase (`filled`, `outlined`, `sm`, `md`, `lg`).
- **Native attributes pass through.** Every component spreads the rest of its props on the underlying element (`<button>`, `<input>`, `<span>`).
- **Fluid width.** Figma shows fixed demo widths (150 / 200 / 280). Components fill their container; set the width on the container.
- **Cards on grey.** Pages are `--Background-Secondary`; content sits in white `Card`s with a hairline and a one-pixel shadow. The shadow tokens are approved but not in Figma yet (see [redesign-token-changes.md](../redesign-token-changes.md)).
- **Built-in text is translated.** Text that a component writes itself ("Dismiss", "Page 2", "Previous month") comes from `useT()` under the `ui.` messages; text that pages pass in is translated by the pages. Components work without a provider, in English.
- **Locale formatting.** Numbers, amounts (in the store's currency) and Gregorian dates go through `src/data/format.ts` (`en-US` or `fa-IR`).
- **Long text never widens a container.** Single-line items clip with an ellipsis and a `title`; blocks that may wrap use `overflow-wrap: anywhere`.

## Adding a component

1. Check this list and `DESIGN.md`. If a token or component is missing, stop and ask.
2. Create `src/components/Name/` with `Name.tsx`, `Name.module.css`, `index.ts`.
3. Style only with tokens. `pnpm test` fails on unknown tokens and hardcoded colours.
4. Export it from `src/components/index.ts`, add it to `src/App.tsx`, and write `docs/components/Name.md`.
