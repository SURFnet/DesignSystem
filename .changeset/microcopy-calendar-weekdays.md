---
'@surfnet/curve-react': minor
'@surfnet/curve-angular': minor
'@surfnet/curve-microcopy': minor
---

Calendar and date pickers now follow the microcopy language: day names, month names, the month-and-year header and the screen-reader labels (`zo, ma, di…` and "december 2026" in Dutch).

- React: without a `locale` prop, the calendar uses react-day-picker's translation for the microcopy language. Weeks still start on Sunday unless you set `weekStartsOn`. New hook `useMicrocopyLocale()`.
- Angular: texts come from the new microcopy keys `calendar.weekdays`, `calendar.weekdays.label`, `calendar.months`, `calendar.months.short`, `calendar.previous` and `calendar.next`. Settings from your own `provideBrnCalendarI18n()` still win.

Note: the month-and-year header used to follow the browser's language. It now follows the microcopy language (English unless you set `CurveMicrocopyProvider` / `provideCurveMicrocopy()`).
