# AppShell

Page layout for every merchant screen: a white menu at inline-start, a white top bar, and a grey page of white cards that scrolls. Source: `src/components/AppShell`.

```tsx
<AppShell sidebar={<Sidebar items={items} activeId="home" />} topbar={<TopBar />}>
  <Header title="November" />
  <StatGroup>…</StatGroup>
  <Card title="Money collected">…</Card>
</AppShell>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `sidebar` | `ReactNode` | Usually a `Sidebar`. |
| `topbar` | `ReactNode` | Search, quick actions and the one primary **Create link** button. Sticks to the top. |
| `children` | `ReactNode` | Page content. Sections are spaced with `--Gap-XL` (24px). |

## Behaviour

- Renders a "Skip to content" link as the first focusable element, and `<main id="main">`.
- Designed for 1920px: the menu column is `--Spacing-64` (256px) and sticks to the top; the top bar is 64px (`--Spacing-16`); content is up to 1600px (`--Spacing-96` × 4 + 2 × `--Spacing-8`), centred, with 32px gutters. Under 1440px the gutters are 24px.
- Page background is `--Background-Secondary` (gray 100); the menu and the top bar are `--Surface-Primary`.
- **Under 1100px the menu is a drawer.** It slides in from the inline-start edge (up to 85% of the screen, `--Spacing-64` wide at most) over a dimmed scrim. A menu button (`aria-label="Menu"`, `aria-expanded`, `aria-controls`) appears at the start of the top bar. The drawer closes on Escape (focus returns to the button), on a click on the scrim, on a click on a link inside it, and when the page changes. When it opens, focus moves to its first link. Closed, it is `visibility: hidden`, so its links leave the tab order and the accessibility tree.
- Under 640px the gutters are 16px.
- **Sections arrive top to bottom.** Each direct child of the page (header, cards) slides down 16px and fades in over 460ms, 70ms after the one above (six steps, then the rest together). It uses `animation-fill-mode: backwards`, so nothing keeps a transform afterwards (a lingering transform would make every card its own stacking context and let the next card cover a menu). `<dialog>` children are skipped, and `prefers-reduced-motion` turns it off.
- The create-link screen and the customer payment pages do not use the shell; they are full-screen.

## Languages and RTL

- Built-in text: "Skip to content" (`ui.skipToContent`) and the menu button name "Menu" (`ui.menu`).
- The menu sits at inline-start (the right in Persian). Under 1100px the drawer slides in from the same side: `translateX(-100%)` in LTR, `translateX(100%)` under `[dir='rtl']`.
