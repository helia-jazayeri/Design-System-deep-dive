# App-level patterns

These live in `src/app`, not `src/components`: they know about the store, the language and the router, so they are not part of the design-system library and are not in the `#/showcase` page. Use them instead of building one-off versions.

## Flows

| Flow | Where | Notes |
| --- | --- | --- |
| Sign in / sign up / sign out | `src/pages/Auth`, `src/app/auth.tsx` | Demo auth: the session is the email in `localStorage` (`paylo.session`); no password is stored. Any known account signs in with any password of 8+ characters. "Try the demo store" signs in as the demo seller. Private pages redirect to `/login?next=…`; only same-app paths are accepted as `next`. |
| Forgot password | `src/pages/Auth` (`ForgotPassword`, `ResetPassword`), `#/forgot-password` → `#/reset-password?token=…` | Linked under the password field on sign-in. 1) Ask for the email; the answer is always "If an account exists for … a reset link is on its way", so it never shows who has an account. 2) The link (one hour, one use; a newer link replaces older ones for the same address) opens the page where the seller types the new password twice. 3) Back on sign-in a green "Password changed" notice. A link that was used, ran out or was replaced shows why and offers a new one. The demo sends no email: "Open the reset link" stands in for the link, and since the demo keeps no passwords any password of 8+ characters still signs in. Link records live in `paylo.resets` (`src/app/auth.tsx`: `requestPasswordReset`, `readResetLink`, `resetPassword`). |
| Welcome (onboarding) | `src/pages/Welcome` | Two steps for a new account: store name and support phone, then the payout account ("Do this later" is allowed). New accounts start with an empty dataset. |
| Product tour | `src/app/Tour` | Starts once per account on the first visit to Home (`paylo.tour.<email>`). Steps point at `data-tour` attributes and menu links; steps whose target is not visible (small screens) are skipped. Esc skips, Tab stays inside the card. Replay from Settings → Preferences or the demo panel. The last step's button ("Create a link") ends the tour and opens `/links/new`; Escape or "Skip tour" only closes it. |
| Create / edit link | `src/pages/CreateLink` | `/links/new` and `/links/:id/edit`. Editing is allowed only while the link still takes payments; the kind (single / reusable) is locked. |
| Turn off / delete link | `src/app/LinkActions.tsx` | Delete exists only for links nobody tried to pay (`canDeleteLink`: no payment of any status). Everything else can only be turned off. |
| Link overview | `src/app/LinkOverview.tsx` | The four metric cards and the link pipeline, shown on the dashboard. Every status tile is a link to `/links?tab=…`, so the Payment links page itself is only the table. |
| Search | `src/app/MerchantLayout.tsx`, `SearchInput` | The top bar search suggests the most common customer names while empty and shows live matches in links and payments while typing (`useSuggestionBox`). The table searches on Payment links and Transactions suggest customer names and link titles through `SearchInput`'s `suggestions` prop. |
| Refund | `src/app/RefundDialog.tsx` | From the payment drawer, for a successful payment with money left. Full or partial, with a reason. Our fee is not returned. The refund is subtracted from the payout of the day it was issued. No reason is pre-selected; the dialog says what the customer gets and that the fee stays. |
| In-person delivery | `src/data/selectors.ts` (`deliveryStage`), `src/app/OrderReceipt.tsx`, `src/app/DeliveryDetails.tsx`, `CreateLink`, `Pay`, `LinkDetail` | An optional extra on one-off links (checkbox "In-person delivery" in the create / edit form: time, place, note). The customer's address (`#/pay/<slug>`) never changes: it shows the order and the Pay button ("Awaiting payment"), then, once a transaction of the link succeeded, the receipt ("Paid"), then "Ready for delivery". Payment is never stored on the link: `deliveryStage()` derives it from the link's successful transaction (a full refund ends the order). The seller's only step is `markDeliveryReady` (details page), refused with a `conflict` until the payment is confirmed. The shareable page shows no customer name, phone or card. The form preview shows both sides through its "Payment page" / "After payment" tabs. "Copy message with link" uses `delivery.created.message` (title, amount, time, place, same URL). |

## Saved data and customer links

`src/data/persist.ts` saves each seller's data in `localStorage` (`paylo.data.<email>`), and `StoreProvider` (`persistKey`) writes every change and listens to the `storage` event, so a reload or a second tab sees the same links, visits and payments. A customer opens `#/pay/<slug>` without signing in: `ProductApp` finds the seller from the slug (`findOwnerBySlug`) and loads that seller's data, so a link made a minute ago works. It only works in the browser that holds the data: a different browser or device has nothing saved, which is the limit of a demo without a server. The real API replaces `persist.ts`.

The seller's own "Open payment page" uses `linkPreviewUrl` (`?preview=1`): the visit is not counted, the status does not change, and a banner says so. `linkUrlLabel` shows exactly the address "Copy link" copies.

Because the data lives in the browser, a "separate customer session" means another tab or window of the same browser profile (it shares `localStorage`; an open customer tab also updates by itself when the seller marks the order ready, through the `storage` event). A private window, another browser or another device does not see the link.

A link that no longer takes payments (expired, turned off) has no "Copy link"; it offers "Create a similar link" (`/links/new?from=<id>` fills the form from it).

## Preferences

Language (English, Persian) and appearance (light, dark, device) are in Settings → Preferences. Both are saved in `localStorage`. The sign-in, sign-up and password-reset pages carry the same two switches at the top end of the page, so a visitor can choose before signing in; the top bar has none. See [i18n.md](i18n.md) for adding text and for RTL rules, and DESIGN.md → "Dark theme".

## Lists, previews and copy feedback

- **List filters.** Payment links and Transactions have no row of status tabs. A **Filter** button (`Filter`, see [components/Filter.md](components/Filter.md)) opens a window with tick boxes; the ticked ones stay in the URL as `?tab=opened,paid`, show as chips next to the button, and nothing ticked means everything. Payment links is the only real `Table`; it numbers its rows (`hasRowNumbers`, continuing across pages). Transactions is a statement grouped by day, so it has no row numbers.
- **Form preview.** The preview of a new link shows the customer's page inside a frame tagged "Preview only". The Pay button in it is a dashed **sample** with a note, not a button, so it cannot be mistaken for "Create link" (`CheckoutView` with `isPreview`).
- **Copy buttons.** `CopyButton` (`src/app/CopyButton.tsx`) copies text and then celebrates: it turns green, pops, throws a ring and sparks, and swaps its icon and label to "Copied!" for about two seconds. The toast still appears for screen readers. Used for Copy link and Copy message on the link-ready page, and for the copy actions on a link's details page. Both honour `prefers-reduced-motion` (the label still changes). The link-ready page also bursts confetti out of its check tile and flashes the link field green on every copy.

## Failure states

Every change to the data goes through `request()` (`src/data/request.ts`). Healthy network → it resolves at once. The demo panel can make it slow, offline, fail with a server error, time out, or end the session.

- **`useAction()`** (`src/app/useAction.ts`): wrap a save in `run(() => store.something())`. It blocks double clicks, gives `isPending` for the button, shows the reason as a toast (or inline with `{ toast: false }` and `errorMessage`), and sends the seller to the sign-in page when the session ended. Data never changes when a request fails.
- **`Notice`**: the inline message for a failed save or a page-level problem. `tone="error"` is announced at once.
- **`ConnectionBanner`**: a strip above the page content while offline, slow or the server keeps failing. The page below stays readable.
- **`PageGate`**: when the network is unhealthy a page change shows a skeleton, then an error state with "Try again" (instead of the page).
- **Customer pages** never show session errors; they say what happened and that nothing was charged. They name the seller's support phone only when one is set, and show a "Demo" badge.

## Demo panel

`src/app/DemoPanel`: a floating button (bottom corner) opening the testing controls: connection (online / slow / offline), server answer (normal / 500 / timeout / session ended, optionally only for the next request), the account data (demo store, new empty account, edge cases with long names and huge numbers), replay the tour, open a customer page. Hide it in Settings → Preferences. It is a testing tool; remove `<DemoPanel />` from `ProductApp.tsx` before a real launch.

## Long text and awkward data

- Single-line text with unknown length (names, titles): `overflow: hidden; text-overflow: ellipsis; white-space: nowrap` plus the full text in `title`, inside a container with `min-inline-size: 0`.
- Text that may be read in full (drawer, details, history titles): `overflow-wrap: anywhere`, optionally clamped to two lines.
- Latin fragments inside Persian text (IDs, URLs, card digits, amounts) sit in `<bdi>` or `dir="ltr"`.
- The "Edge cases" dataset in the demo panel exercises all of this: 80-character titles, an unbroken 60-character name, Persian and emoji names, `$9,999.99`, `$0.50`, many failed tries.
