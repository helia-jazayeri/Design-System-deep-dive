# DateTimePicker

A field that picks a day and a time in two steps. Source: `src/components/DateTimePicker`. It replaces the browser's `<input type="datetime-local">`, whose calendar and time columns could not be styled and showed the time beside the days.

1. **Day.** A month grid with arrows. Picking a day moves straight on (or press **Next** after changing your mind).
2. **Time.** A round clock with a blue hand. Drag or click to set the hour, the picker then moves on to the minutes; AM / PM are two buttons. The big digits above the clock are also buttons that switch between hours and minutes. **Set time** writes the value.

```tsx
const [at, setAt] = useState('');

<DateTimePicker
  label="Delivery time"
  value={at}              // '2026-11-28T16:30', local time, or ''
  onChange={setAt}
  min={startOfDay(now)}   // earlier days are dimmed
  today={now}             // marks today with a ring
  isInvalid={Boolean(error)}
  helperText={error}
/>
```

The value has the format of `<input type="datetime-local">`, so `toDateTimeInput` and `fromDateTimeInput` in `src/data/format.ts` still apply.

## Props

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `value` | `string` | required | Local `YYYY-MM-DDTHH:mm`, or `''` when empty. |
| `onChange` | `(value: string) => void` | required | Called when the person presses Set time. |
| `label` | `string` | none | Label above the field. |
| `min` | `Date` | none | First day that can be picked. |
| `today` | `Date` | none | Day marked as today. Pass the app's `now`. |
| `helperText` / `isInvalid` / `isOptional` / `required` | | | Same as `Input`. |
| `ref` | `Ref<HTMLButtonElement>` | none | The field button, for moving focus to it after a failed submit. |

## Keyboard

- Calendar: arrows move by day and week (left and right follow the reading direction), Home / End by week, Page Up / Page Down by month, Escape closes.
- Clock: the clock is a slider. Up / Right add one, Down / Left subtract one, Page Up / Page Down move five minutes, Enter goes from hours to minutes and then sets the time.
- Focus goes to the day when the panel opens, to the clock on the time step, and back to the field when it closes. A click outside closes it.

## Languages and RTL

Digits, month and weekday names come from `Intl` in the current language; AM / PM are `ui.datetime.am` / `ui.datetime.pm`. The panel's steps slide the other way in right-to-left pages. The clock face is drawn left to right in both languages, because a clock turns the same way everywhere.

## Styling

| Part | Token |
| --- | --- |
| Field | Same as `Input`: 40px, `--Surface-Primary`, `--Border-Primary`, radius `--Radius-2_5` |
| Panel | `--Surface-Primary`, 1px `--Border-Secondary`, radius `--lg`, 312px wide |
| Day | 36px circle in a 40px cell; selected `--Surface-Brand` with white text; today a `--Border-Brand` ring |
| Clock | 240px disc `--Surface-Teritary`; hand, knob and centre dot `--Surface-Brand` |
| Digits | 20px semibold in `--Surface-Teritary`; the active one `--Brand-100` / `--Text-Brand` |
