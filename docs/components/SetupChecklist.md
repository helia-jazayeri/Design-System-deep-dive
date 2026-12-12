# SetupChecklist

Onboarding steps on Home, shown until every step is done. Source: `src/components/SetupChecklist`.

```tsx
<SetupChecklist title="Get ready to take payments" steps={[
  { id: 'link', title: 'Create your first link', description: 'Takes under a minute.', isDone: true },
  { id: 'payout', title: 'Add your payout account', description: 'So your money can reach you.', isDone: false, action: <Button size="sm">Add account</Button> },
]} />
```

| Prop | Type | Description |
| --- | --- | --- |
| `title` | `string` | Section heading (`h2`). |
| `steps` | `SetupStep[]` | `id`, `title`, `description`, `isDone`, optional `action` shown while not done. |

Done steps get a filled brand check and a "(done)" text for screen readers. The block uses `--Brand-50`, the one tinted surface on Home.

## Languages and RTL

Built-in text: `ui.setup.progress` ("1 of 3 done") and `ui.setup.done` ("(done)", read by screen readers). Numbers go through `formatCount`, so Persian shows Persian digits. Step titles and descriptions wrap with `overflow-wrap: anywhere`.
