# DateRangePicker

A calendar panel for choosing a range of days. One month at a time (arrows move between months), shortcuts at the start, Apply and Cancel at the bottom. Source: `src/components/DateRangePicker`.

It draws only the panel (a `role="dialog"`). The caller positions it, usually in a popover under the control that opened it, and closes it when the person clicks elsewhere. The dashboard does this under the **Calendar** option of the chart period switch.

```tsx
<div style={{ position: 'relative' }}>
  <SegmentedControl
    label="Period shown"
    value={period}
    onChange={(next) => (next === 'custom' ? setIsOpen((open) => !open) : setPeriod(next))}
    options={[
      { value: 'this', label: 'This month' },
      { value: 'last', label: 'Last month' },
      { value: 'custom', label: 'Calendar', icon: 'calendar', hasPopup: true, isExpanded: isOpen },
    ]}
  />
  {isOpen ? (
    <DateRangePicker
      value={range}
      min={firstPayment}
      max={today}
      today={today}
      presets={[{ label: 'Last 7 days', from: addDays(today, -6), to: today }]}
      onApply={(next) => { setRange(next); setIsOpen(false); }}
      onCancel={() => setIsOpen(false)}
    />
  ) : null}
</div>
```

| Prop | Type | Description |
| --- | --- | --- |
| `value` | `{ from: Date; to: Date } \| null` | The range applied now. The picker opens on it. |
| `min`, `max` | `Date` | First and last day that can be chosen. Days outside are dimmed. |
| `today` | `Date` | Marks this day with a dot. |
| `presets` | `{ label, from, to }[]` | Shortcuts at the inline-start side. Choosing one only fills the draft; the person still presses Apply. |
| `onApply` | `(range) => void` | Called with the chosen range. A single day comes back with `from` equal to `to`. |
| `onCancel` | `() => void` | Cancel button and Escape. |
| `label` | `string` | Accessible name of the dialog. Default "Choose dates". |
| `autoFocus` | `boolean` | Move focus to a day on mount. Default `true`; the showcase turns it off. |

## How it works

- Click a first day, then a last day. A day before the first one starts the range over. Clicking the same day twice picks a single day. While only the first day is chosen, the days up to the pointer are shown as the range-to-be.
- Apply stays disabled until a first day exists. The line next to the buttons says what is chosen ("Nov 3, 2026 – Nov 20, 2026 · 18 days").
- Weeks start on Monday, like the weekday chart.
- Both ends of a range are filled with `--Surface-Brand`; days between sit on a `--Brand-50` band.

## Keyboard

Focus goes to the chosen day (or the last selectable day) when the panel opens, and returns to the control that opened it when it closes.

| Key | Does |
| --- | --- |
| Arrow keys | Move by day (left, right) or week (up, down); the months scroll when the focus leaves them |
| Home, End | First and last day of the week |
| Page Up, Page Down | Same day in the previous or next month |
| Enter, Space | Choose the day |
| Escape | Cancel |

Below 900px the shortcuts become a scrolling row of chips above the month. Below 640px the month stretches to the width of its popover (the dashboard popover then spans the period switch). The popover shadow is a stand-in for `--Shadow-MD` (see [DESIGN.md](../../DESIGN.md), Token gaps).

## Languages and RTL

- Every built-in text is translated (`ui.range.*`): the dialog name, "Shortcuts", "Previous month" / "Next month", "Apply", "Cancel" (`common.cancel`), the summary line and the weekday headers. Month names, full dates and weekday names come from `Intl` in the current locale (Gregorian calendar in both languages); day numbers use the language's digits. The `data-day` attribute stays `YYYY-M-D` Latin.
- The week starts on Monday in both languages.
- In a right-to-left page the grid, the shortcuts and the arrows are mirrored by the document direction; ArrowLeft / ArrowRight move one day along the visual direction (ArrowLeft is the next day), and the range band's half-cells use mirrored gradients.
