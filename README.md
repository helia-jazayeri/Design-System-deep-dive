# Paylo Design System

The design system site for the **Paylo** payment link dashboard: tokens, foundations, live components and guidelines.
It is built from the product's real code, so what you see here is what ships:

- **Foundations**: colour (resolved for the current theme), typography, spacing, radius, elevation, motion, icons and the brand mark.
- **Live components**: every component and state running in the browser, in **English (LTR)** or **Persian (RTL)**, **light** or **dark**. The whole site follows the language (menu, page text, direction); the site's own text is in `src/site/messages.ts`. The Markdown docs are copied from the app and stay English.
- **Component docs**: props, states, accessibility and RTL notes for each component, rendered from the app's Markdown.
- **Guidelines**: the design rules (`DESIGN.md`), app patterns, language and RTL, and the token changes still to be added in Figma.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
npm test           # components, site pages, token rules
npm run build      # static site in dist/ (relative paths, works from any folder)
```

## Keep it in step with the app

The components, tokens, translations and docs are **copied** from the app repository, never edited here:

```bash
npm run sync -- "D:/Deep Dive"     # path to the app repo (or set PAYLO_APP)
npm test && npm run build
```

`scripts/sync-from-app.mjs` copies `src/components`, `src/i18n`, `src/theme`, `src/tokens`, `src/utils`, `src/styles`, the two data helpers the components use (`currency`, `format`), the app's component sheet (`src/App.tsx`), `docs/` and `DESIGN.md`, and records the app commit it copied from (shown on the Overview page).
Change the app, run sync, and a new component, icon, token or doc appears on the site with no other edit.

Only `src/site`, `src/main.tsx`, `src/test` and the config files are written here by hand.

## Tokens

`src/tokens/tokens.css` is generated from the Figma export (`tokens.css` at the root). Regenerate with `npm run tokens` after a new export. Token names mirror Figma, typos included (`Netural`, `Teritary`). The dark theme only re-values existing tokens (`src/styles/theme-dark.css`).

## Publish

`.github/workflows/pages.yml` tests, builds and deploys `dist/` to GitHub Pages on every push to `main`. Turn it on once under **Settings → Pages → Source: GitHub Actions**.

## Fonts

Inter (UI), Geist Mono (IDs and URLs), Geist (fallback) and Dana (Persian) are self-hosted in `src/styles/fonts`. See the licence files there.
