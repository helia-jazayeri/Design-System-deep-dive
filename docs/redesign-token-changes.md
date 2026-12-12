# Token changes for the December 2026 redesign

**Status: approved by the team on 2026-12-03.** Nothing here is in `tokens.css` yet; add the tokens in Figma, export `tokens.css` and run `pnpm tokens`. The code uses the nearest existing tokens (mostly palette primitives) so the screens work today. Every row is already listed in the "Token gaps" table of `DESIGN.md`. After the export, swap the stand-ins in the files named below.

The redesign follows the reference `Dashboard - Payment Links Platform.svg`: a grey page, a white menu and top bar, white cards, and coloured gradient stat cards.

## Already covered, no change needed

| Design value | Token |
| --- | --- |
| Grey page `#F3F4F6` | `--Background-Secondary` (gray 100) |
| White menu, top bar, cards | `--Surface-Primary` |
| Active menu pill `#EFF6FF` + `#1E40AF` text | `--Brand-50` + `--Text-Brand` |
| Card radius 16px | `--lg` |
| Light tiles inside cards `#F9FAFB` | `--Surface-Secondary` |
| Small-caps labels (MENU, table headers, stat labels) | `--tracking-wider` + uppercase |
| Semibold titles and amounts | `--weight-semibold` |

## New tokens to add

### 1. Shadows (new collection)

| Proposed token | Value | Used in | Stand-in now |
| --- | --- | --- | --- |
| `--Shadow-SM` | `0 1px 2px` black 6% | Every `Card`, customer payment card | `color-mix(var(--Color-black) 6%)` in `Card.module.css`, `Pay.module.css` |
| `--Shadow-MD` | `0 8px 24px` black 8% | Preview browser frame, menus, popups | `color-mix(...)` in `CreateLink.module.css` |

### 2. Gradients for the coloured stat cards

Figma variables cannot hold a gradient, so this is either a Figma **style** per card, or three colour variables per card (from / via / to). The second works in code without a new token type.

| Card | From | Via | To | Used in |
| --- | --- | --- | --- | --- |
| Blue (money in) | `blue-800` | `blue-700` | `blue-500` | `Stat` tone `blue` |
| Green (paid) | `emerald-800` | `emerald-600` | `emerald-500` | `Stat` tone `green` |
| Amber (waiting) | `amber-800` | `amber-700` | `amber-600` | `Stat` tone `amber` |
| Indigo (payouts, reusable links) | `indigo-800` | `indigo-600` | `indigo-500` | `Stat` tone `indigo` |
| Payout hero | `indigo-800` | `blue-700` | `blue-500` | `Settlements` |
| Brand tile (logo, store avatar) | `Brand-800` | | `Brand-500` | `MerchantLayout`, `CreateLink`, `CheckoutView` |

Suggested names: `--Stat-blue-from`, `--Stat-blue-via`, `--Stat-blue-to` (and the same for green, amber and indigo).

Note: the reference amber card goes down to `amber-500`, where white text drops below 3:1. The code starts one step darker (`amber-800 → amber-600`). Keep that in Figma too.

### 3. Translucent layers on coloured cards

| Proposed token | Value | Used for |
| --- | --- | --- |
| `--Overlay-light-20` | white 20% | Icon tile in the card corner |
| `--Overlay-light-10` | white 10% | Soft wave along the bottom edge |
| `--Overlay-dark-16` | black 16% | Chip at the bottom (`+14.2%`, `12 links`), darker for contrast |
| `--Overlay` | `neutral-950` 24% | Dialog and Drawer backdrop (already in the Token gaps list) |

### 4. Soft status fills: 100 step instead of 50

The reference pills are the 100 step (`#DCFCE7`, `#FEF3C7`, `#DBEAFE`), slightly stronger than the 50 step we used before. The semantic `Background-*` tokens are the 200 step, which is too loud for a pill.

| Proposed token | Value | Text on it | Used in |
| --- | --- | --- | --- |
| `--Background-success-soft` | `green-100` | `--Text-success` (green 700) | Paid, Sent, Completed pills; success tiles |
| `--Background-warning-soft` | `amber-100` | `amber-800` (see 5) | Opened, Expires soon; "waiting" tiles |
| `--Background-error-soft` | `red-100` | `--Text-error` (red 700) | Failed pills, failure tiles |
| `--Background-brand-soft` | `Brand-100` | `--Text-Brand` | Reusable, Scheduled, avatars |
| `--Background-info-soft` | `indigo-100` | `indigo-800` | Info/demo pills |

### 5. Warning text colour

`--Text-warning` is `orange-700`. The reference uses amber (`#92400E`, amber 800) on amber fills. Proposal: point `--Text-warning` at `amber-800`, or add `--Text-warning-soft`. Until then, badges and tiles use the `--Color-amber-800` primitive.

### 6. Chart colours

| Proposed token | Value | Used for |
| --- | --- | --- |
| `--Chart-1` | `Brand-800` | First series, highlighted bar, first ring slice |
| `--Chart-bar` | `Brand-500` | Bars |
| `--Chart-2` | `emerald-500` | Second ring slice |
| `--Chart-3` / `--Chart-line` | `amber-500` | Third slice; the "payments" line on bar charts |
| `--Chart-4` | `indigo-400` | Fourth slice |
| `--Chart-5` | `cyan-500` | Fifth slice |
| `--Chart-other` | `neutral-300` | "Other" slice |
| `--Chart-heat-1…4` | `Brand-100`, `Brand-300`, `Brand-600`, `Brand-800` | Payout calendar steps |

### 7. Small extras

| Proposed token | Value | Used for | Stand-in now |
| --- | --- | --- | --- |
| `--Text-Teritary` | `neutral-500` | Muted meta text, table headers, subtitles | `--Netural-500` (already in the Token gaps list) |
| `--Icon-alert` | `red-600` | Unread dot on the bell | `--Color-red-600` |
| Window dots | `red-400`, `amber-400`, `green-400` | Browser frame in the create-link preview | Primitives; decorative, a token is optional |
| Radius 8px | `--Radius-2` | Inputs, buttons in the reference | `--Radius-2_5` (10px), already in the Token gaps list |

## Added on 2026-12-03 (second round)

| Proposed token | Value | Used in | Stand-in now |
| --- | --- | --- | --- |
| `--Stat-neutral-from`, `-via`, `-to` | `neutral-800`, `-700`, `-500` | `Stat` tone `neutral` (views, quiet metrics): its icon tile and accent strip | Palette primitives in `Stat.module.css` |
| Calendar range colours | `--Brand-50` for days inside a range, `--Surface-Brand` for its ends | `DateRangePicker` | Existing tokens, no new token |
| `--Shadow-MD` | see section 1 | Calendar popover | `color-mix` in `DateRangePicker.module.css` |

## Dark theme (proposed, 2026-12-08)

Figma has no dark mode yet. `src/styles/theme-dark.css` redefines the **values** of the tokens below under `:root[data-theme='dark']`; it adds no new names. Proposal: add a Dark mode to the Figma variable collections (Netural, Brand, Semantic Colors and the palette steps listed) with these values. Rationale, palette table and contrast ratios: DESIGN.md "Dark theme".

| Token | Light | Dark |
| --- | --- | --- |
| `--Netural-50`, `-100`, `-200`, `-300` | `#FAFAFA`, `#F5F5F5`, `#E5E5E5`, `#D4D4D4` | `#171717`, `#1C1C1C`, `#2E2E2E`, `#5A5A5A` |
| `--Netural-400`, `-500`, `-600`, `-700` | `#A3A3A3`, `#737373`, `#525252`, `#404040` | `#8C8C8C`, `#A3A3A3`, `#B8B8B8`, `#D4D4D4` |
| `--Netural-800`, `-900`, `-950` | `#262626`, `#171717`, `#0A0A0A` | `#E5E5E5`, `#404040` (tooltip, toast), `#000000` |
| `--Brand-50`, `-100`, `-200`, `-300` | blue 50, 100, 200, 300 | `#172852`, `#1B2D63`, `#1E3270`, `#254596` |
| `--Brand-600`, `-700`, `-800`, `-900` | blue 600, 700, 800, 900 | `#1D4ED8`, `#60A5FA`, `#2563EB`, `#DBEAFE` |
| `--Background-Primary`, `--Surface-Primary` | white | `#171717` |
| `--Background-Secondary` | gray 100 | `#0A0A0A` |
| `--Background-Teritary`, `--Surface-Teritary` | neutral 200, neutral 100 | `#262626` |
| `--Surface-Secondary` | gray 50 | `#1C1C1C` |
| `--Text-Primary`, `--Icon-Primary` | black | `#FAFAFA` |
| `--Text-Brand`, `--Icon-Brand` | `--Brand-800` | `#93C5FD` (blue 300) |
| `--Border-Brand` | `--Brand-800` | `#60A5FA` (blue 400) |
| `--Border-Secondary` | `--Netural-200` | `--Netural-200` (`#2E2E2E`) |
| `--Border-Primary` | `--Netural-300` | `#686868` |
| `--Button-Hover`, `--Button-Disable` | `--Brand-900`, zinc 300 | `#1D4ED8`, `#2A2A2A` |
| `--Text-Disable`, `--Icon-Disable` | gray 200 | `#7A7A7A` |
| `--Text-success`, `--Icon-success` | green 700 | green 400 |
| `--Text-warning`, `--Icon-warning` | orange 700 | amber 400 |
| `--Text-error`, `--Icon-error` | red 700 | red 300 |
| `--Text-info`, `--Icon-info` | yellow 700 | yellow 300 |
| `--Background-{success,warning,error,info}` | 200 step | 950 step (green, orange, red, yellow) |
| `--Surface-{...}`, `--Border-{...}` | 300 step, 100 step | 900 step |
| `--Color-green-50`, `-100` | `#F0FDF4`, `#DCFCE7` | `#0D2A1B`, `#123524` |
| `--Color-red-50`, `-100`, `-200` | `#FEF2F2`, `#FEE2E2`, `#FECACA` | `#2A1214`, `#3B1519`, `#5A1F24` |
| `--Color-amber-50`, `-100`, `-200` | `#FFFBEB`, `#FEF3C7`, `#FDE68A` | `#2A2008`, `#3A2A0C`, `#5A4210` |
| `--Color-amber-700`, `-800` | `#B45309`, `#92400E` | `#FBBF24`, `#FCD34D` |
| `--Color-emerald-100`, `-700` | `#D1FAE5`, `#047857` | `#0F2F26`, `#34D399` |
| `--Color-indigo-100`, `-700`, `-800` | `#E0E7FF`, `#4338CA`, `#3730A3` | `#23244F`, `#A5B4FC`, `#C7D2FE` |
| `--Color-blue-50`, `-100` | `#EFF6FF`, `#DBEAFE` | `#172852`, `#1B2D63` |
| `--Color-gray-200` (switch off) | `#E5E7EB` | `#6B6B72` |

Side effects to keep in mind when this lands in Figma: the stat gradients stay on the unchanged palette steps (blue 500/700/800, emerald 500/600/800, amber 600, orange 700/800, indigo 500/600/900, neutral 500/700/800), because the steps that became light text colours (amber 700/800, indigo 800, neutral scale) cannot also be gradient stops. Overlays (dialog, drawer, menu scrim) are 60% black in dark instead of 24%.
