---
# Source of truth for values: src/tokens/tokens.css (generated from the Figma export tokens.css).
# This block summarises the tokens that components actually use. CSS variable names are in comments.
colors:
  primary: "#1E40AF"          # --Surface-Brand / --Brand-800, the only accent
  primary-hover: "#1E3A8A"    # --Button-Hover / --Brand-900
  primary-tint: "#EFF6FF"     # --Brand-50 (selected card, badge, setup checklist)
  page: "#F3F4F6"             # --Background-Secondary (every merchant page and the customer page)
  surface: "#FFFFFF"          # --Surface-Primary (cards, menu, top bar)
  tile: "#F9FAFB"             # --Surface-Secondary (rows and panels inside cards, search fill)
  text: "#000000"             # --Text-Primary
  text-secondary: "#404040"   # --Text-Secondary
  text-muted: "#737373"       # --Netural-500 (primitive, see Token gaps)
  text-inverse: "#FFFFFF"     # --Text-inverse
  hairline: "#E5E5E5"         # --Border-Secondary
  border: "#D4D4D4"           # --Border-Primary (inputs)
  success: "#15803D on #F0FDF4"   # --Text-success on --Color-green-50
  warning: "#C2410C on #FFF7ED"   # --Text-warning on --Color-orange-50
  error: "#B91C1C on #FEF2F2"     # --Text-error on --Color-red-50
typography:
  family: "Inter, system-ui, sans-serif"   # --Family-sans (token still says dana, see Token gaps); files in src/styles/fonts
  family-mono: "Geist Mono, monospace"     # --Family-mono, IDs and URLs only
  title: { size: 30px, line-height: 36px, weight: 600 }      # --size-3xl / --leading-6 (Figma 28)
  section: { size: 18px, line-height: 28px, weight: 600 }    # --size-lg / --leading-4
  body: { size: 14px, line-height: 20px }                    # --size-sm / --leading-2
  caption: { size: 12px, line-height: 16px }                 # --size-xs / --leading-1
spacing:
  xxs: 4px    # --Gap-xxs
  xs: 6px     # --Gap-xs
  sm: 10px    # --Gap-SM
  md: 12px    # --Gap-MD
  lg: 16px    # --Gap-LG
  xl: 24px    # --Gap-XL
  section: 24px   # --Gap-XL, between cards
rounded:
  sm: 6px
  control: 10px   # --Radius-2_5 (Figma 8, see Token gaps)
  md: 12px
  lg: 16px
  full: 999px
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.text-inverse}"
    rounded: "{rounded.md}"
    height: { sm: 32px, md: 40px, lg: 48px }
  input:
    borderColor: "{colors.border}"
    rounded: "{rounded.control}"
    height: 40px
  badge:
    rounded: "{rounded.full}"
    height: 24px
  card:
    backgroundColor: "{colors.surface}"
    rounded: "{rounded.lg}"
    padding: 24px
---

# DESIGN.md

Design reference for the **Payment Link dashboard**. Read this before any UI work.
Tokens live in `src/tokens/tokens.css`; components live in `src/components`; screens live in `src/pages`; per-component docs live in `docs/components`.

## Overview

The 2026 redesign. The product should feel fast, effortless and professional for sellers who take payments in chat apps and have no website.

**December 2026: the team changed direction** to the colourful, card-based structure of the reference `Dashboard - Payment Links Platform.svg` (in Downloads, not in the repo). The rules below describe that direction; the earlier "white page, no boxes" rules are retired.

- **Grey page, white cards.** Pages are `--Background-Secondary`. Every block of content (chart, list, table, settings group) sits in a white `Card` with a hairline, a one-pixel shadow and a 16px radius. The page title sits straight on the grey page.
- **White menu and top bar.** The sidebar (logo, "MENU" label, items, next-payout card, merchant) and the sticky top bar (search, currency, notifications, **Create link**) are `--Surface-Primary` with hairlines.
- **Colourful headline numbers.** Key figures are gradient `Stat` cards with a fixed colour role: blue = money in, green = paid, amber = waiting, indigo = payouts and reusable links. Use at most one row of four per page.
- **Brand blue for actions.** Primary buttons, the active menu pill (`--Brand-50` fill, brand text), selected tabs, the current page, the chart line.
- **Tinted tiles and pills.** Rows inside cards are light tiles (`--Surface-Secondary`) with a coloured icon tile or initials avatar at the start. Status pills are 100-step tints with a dot (`● Paid`). Money in is green with a `+`.
- **Soft shadows.** One-pixel card shadow; a larger soft shadow only for the preview frame and popups. There are no shadow tokens yet (see [docs/redesign-token-changes.md](docs/redesign-token-changes.md)).
- English, LTR (`<html dir="ltr" lang="en">`). Use logical CSS properties (`inline-size`, `padding-inline`, `inset-inline-start`), never `left` / `right`.
- Format with `Intl` in `en-US`: amounts in the store's currency (`$1,850.00`, or `€1,702.00` when the currency is euros), Gregorian dates (`Nov 18, 2026`, `Today, 2:12 PM`). Use `tabular-nums` where amounts line up in columns; big standalone figures keep proportional digits.

## Color

Use semantic tokens first. Fall back to a primitive only when no semantic token matches, and list that in *Token gaps* below.

| Role | Token | Value | Use |
| --- | --- | --- | --- |
| Brand fill | `--Surface-Brand` | `#1E40AF` | Primary button, chart line, checked controls |
| Brand hover | `--Button-Hover` | `#1E3A8A` | Hover of filled primary |
| Brand text and border | `--Text-Brand`, `--Border-Brand` | `#1E40AF` | Links, selected tab, focus ring |
| Brand tint | `--Brand-50` / `--Brand-100` | `#EFF6FF` / `#DBEAFE` | Active menu pill, selected tab, brand badge, avatar |
| Page | `--Background-Secondary` | `#F3F4F6` | Every merchant page and the customer page |
| Card, menu, top bar | `--Surface-Primary` | `#FFFFFF` | White surfaces |
| Tile | `--Surface-Secondary` | `#F9FAFB` | Rows and panels inside cards, table header band, search fill, row hover |
| Stat cards | palette gradients | see [Stat](docs/components/Stat.md) | Blue, green, amber, indigo headline numbers |
| Text | `--Text-Primary` / `--Text-Secondary` | `#000` / `#404040` | Body / descriptions |
| Muted text | `--Netural-500` | `#737373` | Table headers, meta lines, captions |
| Hairline | `--Border-Secondary` | `#E5E5E5` | Section dividers, table rows, active menu pill |
| Field border | `--Border-Primary` | `#D4D4D4` | Inputs, select, textarea |
| Success | `--Text-success` on `--Color-green-100` | | Paid, Sent, a rise, money in (`+$79.00`) |
| Warning | `--Color-amber-800` on `--Color-amber-100` | | Opened, expiring soon, waiting tiles |
| Error | `--Text-error` on `--Color-red-100` | | Failed, declined, a drop |
| Chart compare | `--Netural-400` | `#A3A3A3` | Dashed comparison line |
| Tooltip, toast | `--Netural-900` | `#171717` | Dark surfaces with `--Text-inverse` |

Rules:
- One primary (filled brand) button per screen area. In the merchant app that is **Create link** in the top bar; page headers use secondary buttons.
- Never encode meaning with colour alone. Status badges always carry a text label and usually an icon.
- Text on `--Surface-Brand` must be `--Text-inverse`.

## Typography

- Font: **Inter** (variable, with optical size) for all UI text, **Geist Mono** only for IDs and URLs (`TX-9F3A21`, a payment link). Both are self-hosted in `src/styles/fonts` and loaded by `src/styles/fonts.css`.
- Declare nothing per component: everything inherits `font-family` from `body`.
- Icons are one colour (`currentColor`); the Figma duotone accent layer is not shown.
- Weights: regular 400, medium 500 and semibold 600. Titles, row titles and amounts are semibold; titles have -0.02em tracking. No bold.
- Small-caps labels (12px, uppercase, `--tracking-wider`) only for the menu label, table header bands, day bands and stat-card labels.

| Style | Size / line height | Weight | Token | Use |
| --- | --- | --- | --- | --- |
| Page title | 30 / 36 | 500 | `--size-3xl` / `--leading-6` | `Header` title, `Stat` value |
| Section title | 18 / 28 | 500 | `--size-lg` / `--leading-4` | `h2` in pages, drawer and dialog titles |
| Body | 14 / 20 | 400–500 | `--size-sm` / `--leading-2` | Text, inputs, table cells, buttons |
| Caption | 12 / 16 | 400 | `--size-xs` / `--leading-1` | Meta lines, table headers, badges, helper text |

## Spacing

Use the semantic spacing tokens; raw values come from the `--Spacing-*` scale (4px base).

| Token | Value | Use |
| --- | --- | --- |
| `--Gap-xxs` / `--Gap-xs` | 4 / 6 | Icon to text, label to field |
| `--Gap-SM` / `--Gap-MD` | 10 / 12 | Inside controls, between buttons |
| `--Gap-LG` / `--Gap-XL` | 16 / 24 | Between related blocks |
| `--Spacing-7` / `--Spacing-10` | 28 / 40 | Hairline to section title / between page sections |
| `--Spacing-12` | 48 | Page side padding at 1920 (40 under 1440) |

Heights: buttons 32 / 40 / 48, inputs 40, menu items 40, table rows 64, badges 24.

## Radius

| Token | Value | Use |
| --- | --- | --- |
| `--sm` | 6px | Checkbox, small icon button, segmented option |
| `--Radius-2_5` | 10px | Inputs, menu items, search, tooltip, toast (Figma 8px) |
| `--md` (`--Button-Radius`) | 12px | Buttons, radio cards, menu popup, preview frame |
| `--lg` | 16px | Dialog, setup checklist, customer payment card |
| `--Full` | 999px | Badges, switches, radios, avatars |

## Layout

Screens are designed for a **1920 × 1080** desktop and are responsive down to a 360px phone (see Responsive Rules).

- **Merchant app**: `AppShell` with a 256px white `Sidebar` (`--Spacing-64`), a 64px sticky white top bar, and a grey page with 32px gutters and content up to 1600px, centred. Cards are 24px apart (`--Gap-XL`). Under 1440px the gutters drop to 24px.
- **Home (Dashboard)**: four white metric stat cards across, the chart card full width (320px chart plus a grey strip with three totals), then two list cards side by side.
- **Settings**: from 1280px up, each group is two columns: title and note in 320px on the left, fields in up to 640px on the right.
- **Link detail**: main column plus a 384px details column.
- **Sidebar**: Paylo logo block, "MENU", then Dashboard, Payment links (open count), Transactions (new count), Settlements; pinned reusable links; Settings at the bottom; next-payout card and the merchant under a hairline.
- **Top bar**: a compact search (384px wide, no keyboard-shortcut hint; a list opens under it with suggested names, then live matches in links and payments), the **currency button** (USD ($) / EUR (€): one click switches every amount in the app; Settings has the same choice for phones, where the top bar has no room), notifications (dot when there are new payments), the one primary **Create link** button.
- **Create link**: full screen, Stripe-style. A 608px form on the left, with a large **Create link** button under it at the start edge (not in the header; there is no Cancel, the back arrow leaves the form). "Link expires" is one row of choices (Never · 1 day · 3 days · 7 days · 14 days · 30 days) with a line under it that says the date, live preview in a browser frame on the right (desktop frame up to 960px, phone 384px). No phone mock-ups.
- **Customer payment page**: full screen on `--Surface-Teritary`, one white card: order summary and the details form side by side on wide screens, stacked on phones.

## Page patterns

Each list screen uses the pattern that fits its data, so pages don't all look like the same table:

| Screen | Pattern |
| --- | --- |
| Payment links | Only the **table**, first thing under the title: one card, status tabs with counts, a search with name suggestions, many columns. The metric cards and the link pipeline moved to the dashboard |
| Transactions | A **statement** card: filters on a grey panel (All, New, Paid, Failed, Refunded; each status has a coloured dot) and a search with name suggestions, payments grouped by day under grey day bands, new payments (last 24 hours) tinted with a brand stripe and a "New" pill, plus side cards with the last 7 days as columns and why payments failed |
| Settlements | A gradient **next payout hero** next to a "How it adds up" card, four month stat cards, a 30-day payout **bar chart** next to a **payout calendar**, then history **by month** with a CSV statement download |
| Payout detail | A **receipt**: payments on the left, the sum worked out on a grey panel on the right |
| Link detail | A **tracker** (created → opened → paid) for one-off links or stats for reusable ones, then one **timeline** of events and payments |
| Home | Four white metric stat cards for the month; then "Where your money comes from" (three findings, a ring by item, weekday bars, a time-of-day strip, this or last month); then **Payment links** (`LinkOverview`: four metric cards and the link pipeline, every status tile opens the table filtered); two short lists |

## Component Guidelines

Full docs: [docs/components](docs/components/README.md).

- **Header** — title, one-sentence description of what matters now, actions at the end. No greetings; use the period ("November") or the object name.
- **Card** — the white section: title, muted subtitle, actions at the end, optional footer. `padding="none"` for tables and day lists.
- **Stat / StatGroup** — cards with a colour role, an icon tile and a footer. The dashboard (this month's four figures and the Payment links overview) uses `variant="metric"` (white card, figure with a trend, two-part footer, coloured strip); other pages use `variant="soft"` (white card, tinted icon tile, dark figure). `variant="solid"` (gradient) is no longer used by a product page. `plain` is for numbers inside a card.
- **DateRangePicker** — a calendar popover (two months, shortcuts, Apply / Cancel) behind the **Calendar** option of the dashboard's period switch; the charts follow the chosen days.
- **DateTimePicker** — a field that opens a calendar for the day and then a round clock for the time (blue hand: drag to the hour, then the minute, AM / PM, Set time). It replaces the browser's `datetime-local` input in the delivery form.
- **BarChart / DonutChart** — bars with an optional amber count line; a ring for shares of one total. The ring's centre shows the hovered or focused slice, each legend row has a share bar and can link to the links behind it (`getHref`); `layout="stacked"` puts the legend under the ring.
- **LineChart** — not on a screen now (the dashboard moved to the ring and bars); kept in the library. One brand line with a soft area, an optional dashed grey comparison, the best point marked, tooltips on hover and keyboard. Always paired with a table view.
- **Table** — inside a `Card` with no padding; grey small-caps header band, hairline rows, clickable rows; tabs and search in the toolbar; `EmptyState` when empty.
- **Badge** — soft 100-step tints with a dot in status columns (see Color). Paid = success, Opened = warning, Failed = error, Reusable / Scheduled = brand, Not opened / Expired / Turned off = neutral.
- **Tabs / SegmentedControl** — a bordered strip; the selected option is brand-tinted.
- **Menu** — the ⋯ button per row. The main action (Copy link) stays visible next to it.
- **Dialog** — confirmation before turning off a link or removing the payout account. Buttons named after outcomes.
- **Drawer** — transaction details as a centred modal over the list (a bottom sheet on phones); `variant="side"` gives the old side panel. The open item is in the URL.
- **Toast** — "Link copied" style confirmations.
- **Button** — filled primary, outlined secondary for row actions (Remind), ghost for icon actions inside rows.

## Content

- Sentence case everywhere. Short, plain words: "Turn off link", not "Deactivate"; "Payout", not "Settlement transfer".
- Say what happens next: "You finish on your bank's secure page", "Arrives tomorrow".
- Statuses: Not opened, Opened, Paid, Reusable, Expired, Turned off (links); Paid, Failed (payments); Scheduled, Sent (payouts).

## Responsive Rules

- The target is 1920px. Breakpoints: **1440** page gutters tighten; **1100** the menu becomes a drawer opened from the top bar, two-column layouts (insights, pipeline, link detail side column) become one column and stat groups use two columns; **1000** the create-link preview moves below the form; **900** the currency chip and the `/` hint leave the top bar; **760** tables turn into card rows and transaction rows use two lines; **640** phones: gutters 16px, stat groups one column, **Create link** in the top bar shrinks to a plus button, segmented controls fill the row, tabs scroll sideways, the create-link header drops the logo.
- Media queries go after the base rules in the same file, or they lose the cascade.
- Never let a page scroll sideways: charts shrink to their container, long text wraps or ellipsises. Check with the overflow audit at 390, 768 and 1024 before shipping.
- The customer payment card switches to one column below 640px of card width (container query).
- Under 760px a `Table` becomes a stack of card rows: each cell shows its column header as a small label (`data-label`). Do not shrink the text.

## Interaction Patterns

- **Hover** — filled primary darkens to `--Button-Hover`; quiet buttons and rows get a grey tint.
- **Focus** — every interactive element shows a 2px `--Border-Brand` ring. Never remove it.
- **Disabled** — fill `--Button-Disable`, text `--Text-Disable`, `cursor: not-allowed`. Native `disabled`.
- **Selected** — `aria-current="page"` on menu items, `aria-selected` on tabs, `aria-pressed` on segmented options.
- **Keyboard** — Tabs and Menu use arrow keys; the chart reads each day with left and right; `/` focuses the sidebar search; Escape closes Menu, Dialog and Drawer.
- **Feedback** — field errors under the field with a red border; confirmations in a `Toast`.
- Transitions are 120–160ms `ease` on colour and size. Things that appear are soft and short, opacity and transform only: page sections slide down 16px and fade in one after the other (460ms, 70ms apart), menus, the calendar, select lists and search suggestions drop in over 160–180ms, modals rise and scale in over 220ms and fade out when closed. All of it stops under `prefers-reduced-motion`.

## Token gaps (Figma value → token used)

The December redesign needs more tokens. **The team approved all of them on 2026-12-03** (full list with values and file names: [docs/redesign-token-changes.md](docs/redesign-token-changes.md)). They are not in `tokens.css` yet: add them in Figma, export, run `pnpm tokens`, then swap the stand-ins listed below.

These design values have no exact token. Components use the nearest one. Add them in Figma, export, run `pnpm tokens`, then swap them in.

| Design value | Where | Token used now |
| --- | --- | --- |
| Font **Inter** | All UI text in English. In Persian the whole UI is **Dana** (`:root[lang='fa'] body`), the `$` and Latin fragments included; Persian text never used Inter, only the Latin bits did | `--Family-sans` still says `dana`. Since Dec 3 `body` lists `'Inter'` **before** the token, because Dana's Latin letters broke at small semibold sizes ("Failed" read as "Falled" on a selected tab). Once Figma says Inter, the order no longer matters |
| `--Family-mini`, `--font` | Not used | Still Dana; switch to Inter or remove |
| Radius 8px | Inputs, menu items, search, tooltip | `--Radius-2_5` (10px) primitive |
| Title 28px | Page title, stat value | `--size-3xl` (30px) |
| **Approved** `--Text-Teritary` (`#737373`, neutral 500) | Meta lines, table headers, subtitles | `--Netural-500` primitive |
| **Approved** `--Shadow-SM` (`0 1px 2px`, black 6%) | `Card`, customer payment card, `Stat` soft and metric cards | `color-mix(var(--Color-black) 6%)` in each component CSS |
| **Approved** `--Shadow-MD` (`0 8px 24px`, black 8%) | Menus, the calendar popover, preview browser frame | `color-mix(var(--Color-black) 8%)` in each component CSS |
| **Approved** `--Overlay` (`neutral-950` 24%) | Dialog and Drawer backdrop | `--Netural-950` at 24% opacity |
| **Approved** `--Overlay-light-20`, `--Overlay-light-10`, `--Overlay-dark-16` | Icon tile, wave and chip on the dashboard's gradient stat cards | `color-mix(white 20% / white 10% / black 16%)` in `Stat.module.css` |
| **Approved** soft status fills, 100 step: `--Background-success-soft` (green 100), `--Background-warning-soft` (amber 100), `--Background-error-soft` (red 100), `--Background-brand-soft` (Brand-100), `--Background-info-soft` (indigo 100) | Badge, status tiles, stat icon tiles and chips | `--Color-green-100`, `--Color-amber-100`, `--Color-red-100`, `--Brand-100`, `--Color-indigo-100` primitives. The semantic `Background-*` tokens are the 200 step |
| **Approved** `--Text-warning` → amber 800 (or `--Text-warning-soft`) | Warning badges and tiles on amber fills | `--Color-amber-800` primitive |
| **Approved** stat gradients `--Stat-{blue,green,amber,indigo,neutral}-{from,via,to}` | Dashboard gradient cards, the accent strip under metric cards, Settlements hero | Palette primitives in `Stat.module.css` (blue 800/700/500, emerald 800/600/500, amber 800/700/600, indigo 800/600/500, neutral 800/700/500) |
| **Approved** chart colours `--Chart-1…5`, `--Chart-bar`, `--Chart-line`, `--Chart-other`, `--Chart-heat-1…4` | `BarChart`, `DonutChart`, payout calendar, time-of-day strip | Brand-800, Brand-500, emerald-500, amber-500, indigo-400, cyan-500, neutral-300; Brand-100/300/600/800 primitives |
| **Approved** `--Icon-alert` (red 600) | Unread dot on the bell | `--Color-red-600` |
| Calendar: day cell 40px, selected range `--Brand-50`, range ends `--Surface-Brand` | `DateRangePicker` | Existing tokens and `--Spacing-10`; no new token needed |
| Chart area fill | LineChart | `--Surface-Brand` at 14% → 0% stop opacity |
| `#FF9800` required star | Input label | `--Color-amber-500` (`#F59E0B`) |
| `#E5E7EB` switch off | Switch | `--Color-gray-200` (primitive) |
| Switch 30×18, radio and checkbox 18, dot 8 | Toggle controls | Local CSS custom properties in each component |

Token names are copied from Figma as is, including the typos (`Netural`, `Teritary`, `linehight`). Do not "fix" them in code; rename in Figma and re-export.

## Open questions

- Should the 8px radius become a real token (`--Radius-2`)?
- Shadow and overlay tokens: add them, or keep the borderless, shadowless look?
- Should the soft status fills get semantic tokens (`Background-success-soft` …)?
- Mobile layout for the merchant app beyond the stacked sidebar.

## Dark theme

Chosen in Settings > Preferences (Light, Dark, System). `src/theme` sets `data-theme="light|dark"` and `color-scheme` on `<html>`; `src/styles/theme-dark.css` then **redefines the values of existing tokens** under `:root[data-theme='dark']`. It adds no token names, and components keep using the same tokens, so almost no component needs a dark rule. The Figma `tokens.css` has no dark mode: every value below is a **proposed Figma addition** (also listed in [docs/redesign-token-changes.md](docs/redesign-token-changes.md)).

How the palette is built:
- **Elevation, darkest to lightest**: page `#0A0A0A`, card / menu / top bar `#171717`, tile `#1C1C1C`, hover and bar tracks `#262626`, tooltip and toast `#404040`. Hairlines are `#2E2E2E`; input borders `#686868` (3:1 on the card).
- **Text** is `#FAFAFA` (primary), `#D4D4D4` (secondary, `--Text-Secondary`), `#A3A3A3` (muted, `--Netural-500`). `--Text-inverse` stays white: it sits on brand fills, gradient cards and the dark tooltip.
- **Brand stays blue.** Fills are blue 600 (`--Brand-800` = `#2563EB`, white text); focus ring and outlined controls use blue 400; brand text and icons use blue 300. `--Brand-50` / `--Brand-100` become dark blue tints for the menu pill, selected tab, badge and avatar.
- **Soft status pills** keep the pattern "tint + coloured text": a dark 100-step tint with a light 300/400-step text (green 400, red 300, amber 300, indigo 200, emerald 400, blue 300).
- **Gradient stat cards** and the Settlements hero keep their saturated colours and white text. Their palette steps (`--Color-blue-*`, emerald 500/600/800, orange 700/800, indigo 900, amber 600) are not overridden, so `Stat.module.css` and `Settlements.module.css` carry a small `:global(:root[data-theme='dark'])` block that moves the amber, indigo and neutral gradients off the steps that became light text colours.
- **Charts**: series colours (brand 500, emerald 500, amber 500, indigo 400, cyan 500) are unchanged and pass 3:1 on the card. The heat steps (`--Brand-100`, `-300`, `-600`, `-800` and `-500`, `-700` on Home) are re-valued so they get brighter with the amount.
- **Overlay**: dialog, drawer and menu scrim use 60% black in dark (24% does not lift a panel off a dark page).
- Native controls: `color-scheme: dark`, `scrollbar-color`, `::selection`, autofill background and date icon are set in `theme-dark.css`.

| Role | Token | Light | Dark |
| --- | --- | --- | --- |
| Page | `--Background-Secondary` | `#F3F4F6` | `#0A0A0A` |
| Card, menu, top bar | `--Surface-Primary` | `#FFFFFF` | `#171717` |
| Tile, table header band | `--Surface-Secondary` | `#F9FAFB` | `#1C1C1C` |
| Hover, tracks, neutral badge | `--Surface-Teritary` | `#F5F5F5` | `#262626` |
| Text | `--Text-Primary` / `--Text-Secondary` | `#000` / `#404040` | `#FAFAFA` / `#D4D4D4` |
| Muted text | `--Netural-500` | `#737373` | `#A3A3A3` |
| Hairline | `--Border-Secondary` (`--Netural-200`) | `#E5E5E5` | `#2E2E2E` |
| Field border | `--Border-Primary` | `#D4D4D4` | `#686868` |
| Brand fill, hover | `--Surface-Brand` (`--Brand-800`) / `--Button-Hover` | `#1E40AF` / `#1E3A8A` | `#2563EB` / `#1D4ED8` |
| Brand text, icon | `--Text-Brand`, `--Icon-Brand` | `#1E40AF` | `#93C5FD` |
| Focus ring, outlined brand | `--Border-Brand` | `#1E40AF` | `#60A5FA` |
| Brand tint | `--Brand-50` / `--Brand-100` | `#EFF6FF` / `#DBEAFE` | `#172852` / `#1B2D63` |
| Success pill | `--Color-green-100` + `--Text-success` | `#DCFCE7` + `#15803D` | `#123524` + `#4ADE80` |
| Warning pill | `--Color-amber-100` + `--Color-amber-800` | `#FEF3C7` + `#92400E` | `#3A2A0C` + `#FCD34D` |
| Error pill | `--Color-red-100` + `--Text-error` | `#FEE2E2` + `#B91C1C` | `#3B1519` + `#FCA5A5` |
| Info pill | `--Color-indigo-100` + `--Color-indigo-800` | `#E0E7FF` + `#3730A3` | `#23244F` + `#C7D2FE` |
| Tooltip, toast | `--Netural-900` + `--Text-inverse` | `#171717` + white | `#404040` + white |
| Disabled | `--Button-Disable` / `--Text-Disable` | `#D4D4D8` / `#E5E7EB` | `#2A2A2A` / `#7A7A7A` |

Contrast, computed from the final values (script: resolve the `var()` chains in `tokens.css` plus `theme-dark.css`, WCAG 2 ratio). Text needs 4.5:1, UI parts and chart marks 3:1:

| Pair | Ratio |
| --- | --- |
| Text-Primary on card / page / tile | 17.2 / 19.0 / 16.3 |
| Text-Secondary on card | 12.1 |
| Muted text on card / tile / Surface-Teritary | 7.1 / 6.8 / 6.0 |
| Brand text on card / Brand-50 / Brand-100 | 9.9 / 8.0 / 7.3 |
| White on primary button / hover | 5.2 / 6.7 |
| Success, warning, error, info pill text on its tint | 7.7 / 9.6 / 8.5 / 9.8 |
| Soft stat ink on its tint (blue, emerald, amber, indigo) | 5.2 / 7.5 / 8.3 / 7.3 |
| Tooltip and toast: white on `#404040`; muted close icon | 10.4; 3.1 |
| White on gradient starts (blue 800, emerald 800, orange 800, indigo 900) | 8.7 / 7.7 / 7.3 / 11.4 |
| Heat cells: text on steps 1 to 4 | 7.3 / 7.3 / 6.7 / 5.2 |
| Field border, focus ring on card | 3.2, 7.1 |
| Primary button, switch on and chart slice Brand-800 vs card | 3.5 |
| Chart series on card (Brand-500, emerald, amber, indigo, cyan) | 4.9 / 7.1 / 8.4 / 6.0 / 7.4 |
| Switch off track vs card | 3.4 |

Hairlines (1.3:1) and the tint of a selected day range (1.25:1) are decorative and below 3:1 on purpose, as in light mode.

**Tokens overridden in dark** (values in `src/styles/theme-dark.css`; light values are untouched):
- Neutral scale: `--Netural-50` to `--Netural-950` (all 11).
- Brand scale: `--Brand-50`, `--Brand-100`, `--Brand-200`, `--Brand-300`, `--Brand-600`, `--Brand-700`, `--Brand-800`, `--Brand-900`.
- Surfaces: `--Background-Primary`, `--Background-Secondary`, `--Background-Teritary`, `--Surface-Primary`, `--Surface-Secondary`, `--Surface-Teritary`.
- Text and icon: `--Text-Primary`, `--Text-Brand`, `--Text-Disable`, `--Icon-Primary`, `--Icon-Brand`, `--Icon-Disable`.
- Borders and buttons: `--Border-Secondary`, `--Border-Primary`, `--Border-Brand`, `--Button-Hover`, `--Button-Disable`.
- Status text and icon: `--Text-success`, `--Text-warning`, `--Text-error`, `--Text-info`, `--Icon-success`, `--Icon-warning`, `--Icon-error`, `--Icon-info`.
- Status fills and borders: `--Background-success|warning|error|info`, `--Surface-success|warning|error|info`, `--Border-success|warning|error|info` (the 950, 900 and 900 steps).
- Soft tints and text steps: `--Color-green-50`, `--Color-green-100`, `--Color-red-50`, `--Color-red-100`, `--Color-red-200`, `--Color-amber-50`, `--Color-amber-100`, `--Color-amber-200`, `--Color-amber-700`, `--Color-amber-800`, `--Color-emerald-100`, `--Color-emerald-700`, `--Color-indigo-100`, `--Color-indigo-700`, `--Color-indigo-800`, `--Color-blue-50`, `--Color-blue-100`.
- Switch off track: `--Color-gray-200`.

Where a component hard-wired a light value, a small edit was made: `Stat.module.css` (soft and metric ink `--Color-blue-700` to `--Brand-700`, same light colour; dark gradient pins), `Settlements.module.css` (hero pin), `LineChart.module.css` (tooltip text `--Netural-300` to `--Color-neutral-300`), `Toast.module.css` (focus outline `--Brand-300` to `--Color-blue-300`), and a 60% backdrop in `Dialog`, `Drawer` and `AppShell` (scrim).

## Flows, preferences and failure states

Added with the English + Persian release. Details and the "how to" are in `docs/app-patterns.md` and `docs/i18n.md`.

- **Language.** English (LTR) and Persian (RTL). The whole UI follows `<html lang dir>`; layout uses logical properties only, so no per-language CSS is needed. Directional icons mirror (`data-mirror`). Numbers use the language's digits; amounts follow the store's currency and dates stay on the Gregorian calendar in both languages.
- **Where settings live.** Language, appearance (light / dark / device), the tour replay and the demo-panel switch are in Settings → Preferences. The sign-in, sign-up and password-reset pages also carry the language and theme switches (top end of the page); the top bar does not.
- **Accounts.** Sign in, sign up, sign out; a new account starts empty and goes through two welcome steps. Empty states in every list say what will appear and offer the next action.
- **Tour.** Four to seven short steps, one per spotlight; never auto-starts twice; always skippable with Esc or "Skip tour".
- **Links.** Edit while payable; Turn off always; Delete only with no payments of any status.
- **Refunds.** Full or partial from the payment drawer. A "Refunded" / "Partly refunded" warning badge sits next to the status badge. Fee is not returned.
- **Failure states.** Offline and slow banner above the page; inline `Notice` for a failed save with the form kept as typed; toasts for quick actions; skeleton then error state for pages that fail to load; sign-in page with a notice when the session ended. Copy always says whether anything was saved or charged.
- **Long text.** See "Long text and awkward data" in `docs/app-patterns.md`.
