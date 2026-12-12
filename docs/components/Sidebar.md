# Sidebar

The white menu at inline-start: logo block, a small-caps "Menu" label, the items, then a footer area. The active item is a brand-tinted pill. Source: `src/components/Sidebar`.

```tsx
<Sidebar
  activeId="links"
  brand={<Logo />}
  items={[
    { id: 'home', label: 'Dashboard', icon: 'dashboard', href: '#/' },
    { id: 'links', label: 'Payment links', icon: 'link', href: '#/links', count: '12' },
    { id: 'transactions', label: 'Transactions', icon: 'transactions', href: '#/transactions', badge: '3 new' },
    { id: 'settlements', label: 'Settlements', icon: 'bank', href: '#/settlements' },
  ]}
  footerItems={[{ id: 'settings', label: 'Settings', icon: 'sliders', href: '#/settings' }]}
  footer={<><NextPayoutCard /><MerchantRow /></>}
>
  <PinnedLinks />
</Sidebar>
```

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `items` | `SidebarItem[]` | `id`, `label`, `icon`, optional `href` (renders a link), `count` (quiet) or `badge` (brand pill). |
| `footerItems` | `SidebarItem[]` | Pushed to the bottom of the menu (Settings). |
| `activeId` | `string` | Gets `aria-current="page"`. |
| `onSelect` | `(id) => void` | Called on click. Items without `href` are buttons. |
| `brand` | `ReactNode` | Logo block, 64px tall so it lines up with the top bar. |
| `menuLabel` | `string \| null` | Small-caps label above the items. Defaults to "Menu"; `null` hides it. |
| `children` | `ReactNode` | Between the items and the footer items, e.g. pinned links. |
| `footer` | `ReactNode` | Under a hairline at the very bottom: the next-payout card and the merchant. |

## Styling

| Part | Token |
| --- | --- |
| Menu | `--Surface-Primary`, hairline `--Border-Secondary` at inline-end |
| Label | `--size-xs`, `--tracking-wider`, uppercase, `--Netural-500` |
| Item | 40px, radius `--md`, text `--Text-Secondary`, icon `--Icon-Secondary`; hover `--Surface-Teritary` |
| Active | `--Brand-50` fill, `--Text-Brand` semibold, icon `--Icon-Brand` |
| Badge | `--Brand-100` / `--Text-Brand` |

The create-link button lives in the top bar (see AppShell), not in the menu.

## Languages and RTL

Default `menuLabel` is `ui.menu` ("Menu") and default `label` is `ui.mainMenu` ("Main menu"); pass `null` as `menuLabel` to hide the small-caps label. Item labels are one line with an ellipsis and a `title`. Letter-spacing is switched off in RTL, because tracking breaks Persian letter joins.
