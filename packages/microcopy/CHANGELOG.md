# @surfnet/curve-microcopy

## 6.1.0

### Patch Changes

- f8c3a5a: The default email error (`field.error.email`) now gives an example: "Enter a valid email address, such as jan.smit@example.com." / "Vul een geldig e-mailadres in, zoals jan.smit@example.com.".

## 6.0.0

### Patch Changes

- f793e45: Add `CurveFilter`: filters a list of results with groups of checkboxes, including nested ones, and shows the selected filters as chips. Groups can collapse and show a few options with a "Show more" button. It also has a clear button, a sheet for small screens and a searchable group for long lists. React only for now.

  `Checkbox` now shows a dash when it's `indeterminate`.

## 5.0.0

No changes in this release.

## 4.0.0

### Major Changes

- d97c44f: Built-in texts now come in English and Dutch, from `@surfnet/curve-microcopy`, and English is the default everywhere.

  - **Breaking:** texts that were Dutch are now English by default: the "(optioneel)" label suffix (React and Angular) and Angular's automatic field error messages. For Dutch, add `<CurveMicrocopyProvider locale="nl">` around your React app or `provideCurveMicrocopy('nl')` to your Angular app config.
  - New: `CurveMicrocopyProvider` and `useMicrocopy()` (React), `provideCurveMicrocopy()`, `injectMicrocopy()` and `CURVE_MICROCOPY` (Angular). Pass `messages` to replace single texts by key; a prop or input on a component still wins.
  - React components that read texts are now client components (`'use client'`).
  - React's `DatePickerInput` calendar button reads "Open calendar" (was "Select date"), the same as Angular.
  - CurveStepper's "Progress" label and "Optional" hint come from microcopy too ("Voortgang" / "Optioneel" in Dutch). Change the hint per stepper with the new `optionalText` prop (React) or input (Angular).
  - The text between the two dates of a date range now comes from the `date-picker.range` microcopy (`"{from} - {to}"`), so you can change it per language. Angular's `provideHlmDateRangePickerConfig` now returns a `FactoryProvider`.
  - Angular: `HLM_FIELD_ERROR_MESSAGES` now only holds your own messages from `provideHlmFieldErrorMessages`; Curve's own messages follow the chosen language.

  See Storybook: Foundations › Microcopy.

### Minor Changes

- f747bbf: Calendar and date pickers now follow the microcopy language: day names, month names, the month-and-year header and the screen-reader labels (`zo, ma, di…` and "december 2026" in Dutch).

  - React: without a `locale` prop, the calendar uses react-day-picker's translation for the microcopy language. Weeks still start on Sunday unless you set `weekStartsOn`. New hook `useMicrocopyLocale()`.
  - Angular: texts come from the new microcopy keys `calendar.weekdays`, `calendar.weekdays.label`, `calendar.months`, `calendar.months.short`, `calendar.previous` and `calendar.next`. Settings from your own `provideBrnCalendarI18n()` still win.

  Note: the month-and-year header used to follow the browser's language. It now follows the microcopy language (English unless you set `CurveMicrocopyProvider` / `provideCurveMicrocopy()`).

### Patch Changes

- d97c44f: Translate built-in texts that were fixed before (#311). New props/inputs, all with the old English text as default:

  - React: `closeLabel` (`DialogContent`, `SheetContent`), `closeText` (`DialogFooter`), `srOnlyText` (`BreadcrumbEllipsis`, `SidebarTrigger`, `CarouselPrevious`, `CarouselNext`), `mobileTitle` and `mobileDescription` (`Sidebar`), `itemsPerPageLabel` (`NumberedPagination`), `openLabel` and `clearLabel` (`ComboboxInput`), `formatDate` (`DatePicker`), `formatDate` and `formatRange` (`DateRangePicker`).
  - Angular: `closeLabel` (`hlm-dialog-content`, `hlm-sheet-content`), `srOnlyText` (`hlmCarouselPrevious`, `hlmCarouselNext`), `aria-roledescription` (`hlmCarousel`, `hlmCarouselItem`), `itemsPerPageLabel` (`hlm-numbered-pagination`), `openLabel` and `clearLabel` (`hlm-combobox-input`), `openLabel` (`hlm-combobox-trigger`), `monthSelectLabel` and `yearSelectLabel` (`hlm-calendar`).

  Fixes: screen readers now read the breadcrumb ellipsis text (React and Angular; Angular's `srOnlyText` was not shown at all), and Angular's dialog close button now says "Close" instead of "close".

## 3.0.0

No changes in this release.

## 2.0.0

No changes in this release.

## 1.0.0

No changes in this release.
