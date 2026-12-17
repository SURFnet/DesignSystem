# @surfnet/curve-angular

## 6.1.0

### Minor Changes

- 5d139c7: Add `CurvePageFooter` (`footer[curvePageFooter]` with `curvePageFooterStart` and `curvePageFooterEnd`), the Angular counterpart of the React page footer, with the same six appearances.
- 5a5414a: Add a `branded` Button variant: a large button with a logo tile before the label, in the colours of DigiD, eduID or the application (`brand="digid" | "eduid" | "app"`). Put the logo in the new `ButtonBrandLogo` (React) or `hlmBtnBrandLogo` (Angular).
- 40503bf: Add `clickable` to Item. A clickable item is one link or button as a whole: it gets a chevron at the end and hover and pressed states. Render it as that element (`<Item clickable render={<a href="…" />}>` in React, `<a hlmItem clickable href="…">` in Angular). Hover and pressed now only apply to clickable items, not to every Item rendered as a link or button.
- 4dda976: Item: an Item that is a link or a button now shows hover and pressed states, on top of its variant's background (also on `muted`). Keyboard focus keeps its blue border and ring.

### Patch Changes

- edee796: `hlm-command-input` now has an accessible name by default (microcopy `command.label`, override with `aria-label`) and sets `aria-expanded` and `aria-controls`, as the `combobox` role requires.
- b611657: Command: the search field now uses the regular field background, border and focus ring, so the placeholder text meets WCAG AA contrast.
- 83091cc: Fix the published types: they imported variant and size names from `@surfnet/curve-contracts`, a private package you can't install. The names (for example `'default' | 'outline'`) are now included in the package's own type files, so editors and TypeScript can check prop values again.
- f8c3a5a: Input: an invalid input now shows its text in red instead of a red glow. While the input has focus, the text uses the normal colour, so correcting the value reads calmly.
- f8c3a5a: The default email error (`field.error.email`) now gives an example: "Enter a valid email address, such as jan.smit@example.com." / "Vul een geldig e-mailadres in, zoals jan.smit@example.com.".
- b1099d5: Fixed not-allowed cursor not showing on disabled input-otp
- b1099d5: Added --bg-disabled to disabled input fields

## 6.0.0

### Major Changes

- 7eb6d65: Colour tokens get shorter names, synced from Figma (week 50). Values stay the same. Rename them in your own CSS and classes:

  | Old                    | New            |
  | ---------------------- | -------------- |
  | `--background-*`       | `--bg-*`       |
  | `--foreground`         | `--fg`         |
  | `--foreground-*`       | `--fg-*`       |
  | `--theme-background-*` | `--theme-bg-*` |
  | `--theme-foreground-*` | `--theme-fg-*` |

  The colour utilities follow the same names, for example `text-foreground-subtle` → `text-fg-subtle` and `bg-background-raised` → `bg-bg-raised`.

  Removed, without a replacement: `--custom-accent-dark-calendar50`, `--custom-input50-dark-input80`, `--custom-input30-dark-transparent`, `--custom-input30-dark-input30`, `--custom-muted-dark-input50`, `--custom-destructive40-dark-destructive40`, `--custom-amber900-dark-amber50`, `--custom-amber50-dark-amber950`. `--custom-dark-input` is now `--custom-dark-border-field`.

### Patch Changes

- 6d2cc8d: Make Navigation menu match the design in Figma.

## 5.0.0

### Major Changes

- 9fd13b1: Second Figma token sync for week 49, plus local tokens for what is not in Figma yet.

  Renamed (update your app):

  | Old                                                                            | New                                                                                                              |
  | ------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------- |
  | `--background-primary*`, `--background-secondary*`                             | `--theme-background-primary*`, `--theme-background-secondary*`                                                   |
  | `--foreground-primary`, `--foreground-on-primary`, `--foreground-on-secondary` | `--theme-foreground-*`                                                                                           |
  | `--popover`                                                                    | `--background-raised`                                                                                            |
  | `--popover-foreground`, `--card-foreground`, `--sidebar-foreground`            | `--foreground`                                                                                                   |
  | `--sidebar`                                                                    | `--background-panel`                                                                                             |
  | `--sidebar-accent`                                                             | `--background-hover` / `--background-pressed` / `--background-selected`                                          |
  | `--sidebar-border`                                                             | `--border`                                                                                                       |
  | `--ring`, `--sidebar-ring`                                                     | `--border-focus`                                                                                                 |
  | `--input`                                                                      | `--border-field`                                                                                                 |
  | `--destructive`                                                                | `--border-danger` (invalid borders and rings), `--foreground-danger` (error text), `--background-danger` (fills) |
  | `--destructive-foreground`                                                     | `--foreground-on-danger`                                                                                         |

  New local tokens (not in Figma yet; transparent layers over the surface below): `--background-section`, `--background-element`, `--background-hover`, `--background-pressed`, `--background-selected-hover`. `--border` stays as a local token with its old value until Figma has a successor.

  Components use them by role: `--background-element` for tab lists, tracks, kbd, avatar fallback, calendar range and today, combobox chips, skeleton and media icons; `--background-hover` for hover and focus of menu items, links, table rows, toggles, ghost/outline buttons and sidebar items; `--background-pressed` for pressed sidebar items; `--background-section` for the muted item variant, the table footer and button-group text.

  Design review fixes: outline toggles (and toggle groups) use `--border-strong`, choice cards (a `FieldLabel` around a `Field`) use the default `--border`, and alert borders are see-through so they lie over the alert's background colour.

- 9fd13b1: Sync design tokens from Figma (week 49). Colour tokens now say what they are for, and the old shadcn names are gone.

  Rename the CSS variables (and the matching `bg-*` / `text-*` utility classes) in your app:

  | Old                                                 | New                                                                                  |
  | --------------------------------------------------- | ------------------------------------------------------------------------------------ |
  | `--background`                                      | `--background-panel`                                                                 |
  | `--card`                                            | `--background-raised`                                                                |
  | `--muted`                                           | `--background-base`                                                                  |
  | `--accent`                                          | `--background-selected`                                                              |
  | `--background-strong`                               | `--background-inverse`                                                               |
  | `--primary` / `--secondary`                         | `--background-primary` / `--background-secondary`                                    |
  | `--{danger,info,success,warning}`                   | `--background-{…}`                                                                   |
  | `--{…}-hover`, `--{…}-subtle`, `--{…}-subtle-hover` | `--background-{…}-hover`, `--background-{…}-subtle`, `--background-{…}-subtle-hover` |
  | `--primary-foreground` / `--secondary-foreground`   | `--foreground-on-primary` / `--foreground-on-secondary`                              |
  | `--{…}-foreground`, `--{…}-subtle-foreground`       | `--foreground-on-{…}`, `--foreground-on-{…}-subtle`                                  |
  | `--muted-foreground`                                | `--foreground-subtle`                                                                |
  | `--accent-foreground`                               | `--foreground-on-selected`                                                           |
  | `--foreground-strong`                               | `--foreground-on-inverse`                                                            |
  | `--primary-strong`                                  | `--foreground-primary`                                                               |
  | `--placeholder`                                     | `--foreground-placeholder`                                                           |
  | `--custom-background-dark-input30`                  | `--background-field`                                                                 |

  Components now use the new tokens by role:

  - Inputs, textareas, selects, comboboxes, input groups, checkboxes, radios and OTP slots: `--background-field`.
  - Popovers, menus, dialogs, sheets, hover cards and command: `--background-raised`. The sidebar: `--background-panel`.
  - Checked menu items, open submenus, active navigation links, selected table rows, pressed toggles and active sidebar items: `--background-selected`.
  - Primary/secondary button and badge hover: `--background-primary-hover` / `--background-secondary-hover`. Destructive button: `--background-danger` / `--background-danger-hover`. Destructive menu item focus: `--background-danger-subtle`. Checked field label: `--background-primary-subtle`.

  Some colours change, mainly in dark mode: panels are now grey-900 and cards grey-800.

  Themes: added `theme-surf-blue-orange`, `theme-surf-orange-blue` and `theme-surf-yellow-blue`; removed `theme-groenvermogen-nkph2`, `theme-shadcn-default` and `theme-shadcn-default-grey-background`.

### Minor Changes

- 9fd13b1: Empty: add an `appearance` prop (`transparent`, `boxed`, `filled`, `muted`). `boxed` (dashed border) stays the default.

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

- c7d1327: Add `CurveStepper`: guides people through a multi-step process. Horizontal or vertical, linear (validated) mode, label and header positions, `state` / `number` / `icon` indicators, and a `CurveStepperActions` row for a step's Back/Next buttons. Angular is built on the Angular CDK stepper (ported from Spartan's stepper block); React matches its markup and behaviour.
- 74e3e08: Dialog: more white space and a larger title and close button. Padding is now 24px on small screens and 32px from 640px up, the title is 24px with a 32px line height, and the close icon is 24px.
- d97c44f: Translate built-in texts that were fixed before (#311). New props/inputs, all with the old English text as default:

  - React: `closeLabel` (`DialogContent`, `SheetContent`), `closeText` (`DialogFooter`), `srOnlyText` (`BreadcrumbEllipsis`, `SidebarTrigger`, `CarouselPrevious`, `CarouselNext`), `mobileTitle` and `mobileDescription` (`Sidebar`), `itemsPerPageLabel` (`NumberedPagination`), `openLabel` and `clearLabel` (`ComboboxInput`), `formatDate` (`DatePicker`), `formatDate` and `formatRange` (`DateRangePicker`).
  - Angular: `closeLabel` (`hlm-dialog-content`, `hlm-sheet-content`), `srOnlyText` (`hlmCarouselPrevious`, `hlmCarouselNext`), `aria-roledescription` (`hlmCarousel`, `hlmCarouselItem`), `itemsPerPageLabel` (`hlm-numbered-pagination`), `openLabel` and `clearLabel` (`hlm-combobox-input`), `openLabel` (`hlm-combobox-trigger`), `monthSelectLabel` and `yearSelectLabel` (`hlm-calendar`).

  Fixes: screen readers now read the breadcrumb ellipsis text (React and Angular; Angular's `srOnlyText` was not shown at all), and Angular's dialog close button now says "Close" instead of "close".

- f747bbf: Calendar and date pickers now follow the microcopy language: day names, month names, the month-and-year header and the screen-reader labels (`zo, ma, di…` and "december 2026" in Dutch).

  - React: without a `locale` prop, the calendar uses react-day-picker's translation for the microcopy language. Weeks still start on Sunday unless you set `weekStartsOn`. New hook `useMicrocopyLocale()`.
  - Angular: texts come from the new microcopy keys `calendar.weekdays`, `calendar.weekdays.label`, `calendar.months`, `calendar.months.short`, `calendar.previous` and `calendar.next`. Settings from your own `provideBrnCalendarI18n()` still win.

  Note: the month-and-year header used to follow the browser's language. It now follows the microcopy language (English unless you set `CurveMicrocopyProvider` / `provideCurveMicrocopy()`).

### Patch Changes

- de18e5f: Breadcrumb: the current page (`BreadcrumbPage` / `hlmBreadcrumbPage`) no longer has `role="link"` and `aria-disabled`, so screen readers no longer announce it as a disabled link.
- 905934a: Select: match Figma. The trigger text is now 16px for both sizes, the default trigger is 40px tall (was 36px), and the icon is a chevron instead of an up/down caret.

## 3.0.0

### Major Changes

- a70092a: Changed the default spacing for ToggleGroup to 0 for React

### Patch Changes

- a70092a: Fixed invisible border on Empty component
- a70092a: Fixed Sheet's overlay out transition
- efc9b74: Field: smaller gap between the label, description and control (`0.75rem` → `0.25rem`).

## 2.0.0

### Major Changes

- b753c9a: Curve data table: add an `options` argument (`{ sortable, align }`) to the string and action columns, and a `CurveDataTableCustomColumn` that renders your own component in each cell. Breaking: `CurveDataTableStringColumn` no longer takes `sortable` as a boolean 4th argument; pass `{ sortable: true }` instead.

### Minor Changes

- 40df7d8: Add `CurvePageHeader` (`curve-page-header`): the top section of a page, composed from parts (media with `default`/`icon`/`image` variants, title, badges, description, page actions and tab navigation) next to the existing breadcrumb. On narrow containers the actions move below the description and extra actions collapse into a "More actions" menu.
- 77db44e: Add a `with-spacing` variant to the Input OTP group: set `variant="with-spacing"` on `InputOTPGroup` (React) or `hlm-input-otp-group` (Angular) to give each slot its own rounded border, with a gap between slots.

### Patch Changes

- fcc6449: Carousel: fix the alignment of the previous/next buttons in Firefox.
- 46062ea: Tooltip now uses the new `background-strong` and `foreground-strong` tokens for its background, arrow and text.

## 1.0.0

### Major Changes

- bc34b01: Data tables now run on TanStack Table v9 (`@tanstack/react-table` / `@tanstack/angular-table` 9.x).

  Breaking for code that types its columns or table:

  - Type columns with the new `DataTableColumnDef<TData>` (exported from Curve) instead of TanStack's `ColumnDef<TData>`. The table is typed `DataTable<TData>`. Use `DataTableFeatures` where TanStack types need a features type, e.g. `Row<DataTableFeatures, TData>`.
  - TanStack v9 changed some APIs: see its [migration guide](https://tanstack.com/table/latest/docs/framework/react/guide/migrating). For example, `getIsSomePageRowsSelected()` now stays `true` when every row is selected, so a "select all" checkbox should use `getIsSomePageRowsSelected() && !getIsAllPageRowsSelected()` for its indeterminate state.
  - String `filterFn` / `sortFn` names only work for the built-ins Curve registers (the ones `'auto'` picks: `includesString`, `inNumberRange`, `equals`, `arrIncludes`, `inDateRange`, `weakEquals`; `alphanumeric`, `text`, `datetime`, `basic`). Pass any other filter or sort function directly.
  - Angular: `injectDataTable` must be called from an injection context.

### Minor Changes

- 2defddb: Form fields show and announce their validation errors consistently.

  - An empty `<hlm-field-error />` now shows the messages from the control's errors: a string error as-is (e.g. a JsonForms or server message), otherwise a message for the validator key. Several errors show as a list, as in React's `FieldError`. Curve ships Dutch defaults for Angular's built-in validators; override or add messages app-wide with `provideHlmFieldErrorMessages({ ... })`. Text you put inside `hlm-field-error` still wins.
  - `hlm-field-error` shows a warning icon, so an error isn't communicated by colour alone.
  - The field's error is now linked (`aria-describedby`) and `aria-invalid` is set on the focusable element of Checkbox, Switch, NativeSelect, Slider and InputOTP. NativeSelect gains an `aria-describedby` input.
  - InputOTP now reports its form control to `hlmField`, so the field shows its error and the slots their invalid styling.

- c782f93: Add `optional` to `FieldSet` / `hlmFieldSet`. The legend gets the "(optioneel)" suffix (change it with `optionalText` on the legend) and controls inside the fieldset no longer get `aria-required`.

  Radios in a required radio group now each get the native `required` attribute, so screen readers announce "required" on every option. In an optional field or fieldset they don't.

### Patch Changes

- 2f06a83: Curve Data Table:

  - The row-action "⋯" button is now a real 32×32 Curve button with hover and focus styles. Its label is "Open action menu" (was "Open action menu for [object Object]").
  - The search field's icon and input now sit side by side, and the field has an accessible name ("Search <column>").
  - The sortable column header text lines up with the cells.
  - Images in image columns have an empty `alt`, so screen readers skip them.

## 0.11.0

### Minor Changes

- 4f36417: Form fields show and announce their validation errors consistently.

  - An empty `<hlm-field-error />` now shows the messages from the control's errors: a string error as-is (e.g. a JsonForms or server message), otherwise a message for the validator key. Several errors show as a list, as in React's `FieldError`. Curve ships Dutch defaults for Angular's built-in validators; override or add messages app-wide with `provideHlmFieldErrorMessages({ ... })`. Text you put inside `hlm-field-error` still wins.
  - `hlm-field-error` shows a warning icon, so an error isn't communicated by colour alone.
  - The field's error is now linked (`aria-describedby`) and `aria-invalid` is set on the focusable element of Checkbox, Switch, NativeSelect, Slider and InputOTP. NativeSelect gains an `aria-describedby` input.
  - InputOTP now reports its form control to `hlmField`, so the field shows its error and the slots their invalid styling.

### Patch Changes

- 2a066e1: Select now shows its invalid state after validation fails: the trigger marks its form control as touched on blur (not only when the popup closes), so tabbing past an empty required select shows the error like other fields. `forceInvalid` on `hlm-select-trigger` now also sets `aria-invalid="true"`, and a new `aria-invalid` input overrides it.

## 0.10.0

### Minor Changes

- de613d0: Breaking (react): default of alignItemWithTrigger prop on SelectContent is now `false`
- 02f4a66: Form fields are now required by default. Input, Textarea, NativeSelect, Select, Checkbox, Switch, RadioGroup and InputOTP get `aria-required="true"` unless they sit in an optional field, so screen readers announce them as required. Mark the exceptions with `<Field optional>` (React) or `<div hlmField optional>` (Angular): the label then shows an "(optioneel)" suffix (override with `optionalText`) and the control drops `aria-required`. An explicit `aria-required` on a control still wins. This only affects what is announced, not validation.

  **Action needed:** add `optional` to the Fields in your forms that are not required, or they will be announced as required.

### Patch Changes

- 05d347d: Fix controls keeping a thin border after a mouse click (button, toggle, badge, tabs, accordion, checkbox, switch, radio group, item, select). The focus border colour is now only applied on keyboard focus (`:focus-visible`), together with the focus ring.
- 645bd77: `forceInvalid` now also sets `aria-invalid="true"` on the native control, so the visual and accessible invalid states stay together. This applies to `hlmInput`, `hlmTextarea`, `hlm-native-select`, and the inputs of `hlm-date-picker-input` and `hlm-combobox-input`. An explicit `aria-invalid` still takes precedence. You still link the error message yourself with `aria-describedby`.

## 0.9.0

### Patch Changes

- b8e57c0: Stop `hlmInput`, `hlmTextarea` and `hlmRadioGroup` from dropping consumer ARIA attributes:

  - `aria-describedby` is now merged with the ids from `hlmField` instead of being overwritten.
  - `aria-invalid` is now accepted as an override of the form control's invalid state (as Spartan's combobox does). Without it, the control state still drives the attribute.

  `hlm-date-picker-input` now forwards `aria-label`, `aria-labelledby`, `aria-describedby` and `aria-invalid` to its inner `<input>`.

## 0.8.2

No changes in this release.

## 0.8.1

### Patch Changes

- f277442: Alert: links in a list inside an alert description (such as an error summary) now have a target at least 24px high, meeting WCAG 2.2 target size (2.5.8).
- f277442: `FieldError` (React) and `hlm-field-error` (Angular) no longer have `role="alert"`. With several invalid fields, each error interrupted the screen reader at once. Show an error summary above the form and move focus to it after a failed submit instead — see "Formulieren bouwen" in the Curve docs. In React, link each error to its control with `aria-describedby`; in Angular `hlmField` already does this.
- 45bf39e: Placeholder text now uses the `--placeholder` token instead of `--muted-foreground`: Combobox, Date Picker, Input, Input Group, Select and Textarea. The base `::placeholder` style in the package CSS uses `--placeholder` too, so plain `<input>` and `<textarea>` elements match the components.

## 0.8.0

### Minor Changes

- f2e4e42: Form fields now show a `--border-strong` border on hover: Combobox (chips), Input, Input Group, Input OTP, Select and Textarea. Focus, active and invalid states still take precedence, and disabled fields don't react to hover.

### Patch Changes

- 4cca4c0: `Field` / `hlmField` no longer renders `role="group"`. A single field isn't a group, and inside a choice-card label the role caused the radio or checkbox to lose its accessible name (axe "Form elements must have labels"). To group related fields, use `FieldSet` / `fieldset[hlmFieldSet]`.
- f5c43ed: Split focus styling: `:focus` now gives the primary (`--ring`) border, and `:focus-visible` adds the 3px ring shadow on top. Mouse-focused controls show the border change only; keyboard focus shows both. Applies to accordion, badge, button, checkbox, input, item, native select, radio group, select, switch, tabs, textarea and toggle.

## 0.7.0

### Minor Changes

- 7592bdc: Added a new skip-link component to improve accessibility. The link is visually hidden until it receives keyboard focus, then lets users skip past headers and navigation menus directly to the page's main content. This helps keyboard and assistive technology users and supports WCAG 2.4.1 (Bypass Blocks).

## 0.6.0

### Minor Changes

- e0e7223: All components are now styled with plain CSS (`curve-*` classes, one stylesheet per component) instead of Tailwind utility classes; they look the same. What changes for apps:

  - `@surfnet/curve-angular/styles.css` no longer contains Tailwind. It ships the tokens, a reset (Tailwind's preflight), base styles, the component styles, semantic colour classes (`text-muted-foreground`, `bg-primary`, …) and `.sr-only`. If your templates relied on other Tailwind utilities that happened to be in the package CSS (`flex`, `gap-4`, …), add Tailwind to your app (see `apps/angular-app/src/_globals.css`).
  - The CSS uses cascade layers (`theme, base, …, components, utilities`). Your own CSS and Tailwind utilities (imported with `layer(utilities)`, or unlayered) override component styles, e.g. `class="w-56"` on `hlm-dropdown-menu`.
  - `class-variance-authority` is no longer a dependency. `buttonVariants()`, `toggleVariants()`, `listVariants()` and `tooltipPositionVariants()` return the `curve-*` classes; `ButtonVariants`, `ToggleVariants`, `BadgeVariants`, `AlertVariants`, `ItemVariants`, `FieldVariants` and similar are now plain `{ variant?, size? }` types.
  - Enter/exit animations (dialogs, sheets, popovers, menus, tooltips, hover cards, navigation menu, accordion) only play when the user has no reduced-motion preference. Select and combobox popups now animate too.

### Patch Changes

- e0e7223: Alert: internal styles now target the component's own classes instead of `data-slot` attributes. The `data-slot` attributes stay on every part as a styling hook for consumers. In React, the title colour on the info/success/warning/danger variants now applies only to a title that is a direct child of the alert, matching Angular.
- e0e7223: Remove the `tailwind-merge` dependency. `cn()` (React) and `hlm()` (Angular) now only join class names with `clsx`; they no longer drop conflicting Tailwind utilities (e.g. `p-2 p-4` stays as-is). Components don't use Tailwind classes anymore, so component styling is unaffected.

## 0.5.1

### Patch Changes

- 198f917: Use `--primary-strong` for link-style text (Badge `link`, and inline links in Field, Empty, and Item) so it meets contrast on the page background. Filled Primary is unchanged.
- 198f917: Wire combobox input trigger button `aria-expanded`, `aria-haspopup="listbox"`, and `aria-controls` to the listbox id. Add default `aria-label="Clear"` on the React clear button.
- 198f917: Keep Command empty state mounted in the DOM and announce it with `aria-live="polite"` and `aria-atomic`. Use `role="option"` (`aria-disabled`, `aria-selected="false"`) so the empty message is a valid listbox child, and mark separators as presentational so listboxes only expose `option` / `group` children.
- 198f917: Forward `aria-label` and `aria-labelledby` from Command Input onto the underlying combobox `<input>` so the accessible name is on the field assistive technology uses, not the wrapper.
- 198f917: Give the data table action-cell icon button and each menu item accessible names so the icon-only trigger and actions are announced by screen readers.
- 198f917: Forward `aria-label` from Input OTP onto the underlying input so unlabeled examples (and consumers) can name the field for assistive technology.
- 198f917: Announce Input OTP completion to screen readers with a polite live region so pasting a full code is perceivable.
- 198f917: Set `aria-grabbed` and `aria-valuenow` on Resizable handles, and expose an `isDragging` signal on the group and handle.
- 198f917: Always set `tabindex="0"` on ScrollArea so the scrollable region is keyboard-accessible, including before overflow is measured.

## 0.5.0

### Minor Changes

- 8762dda: Add `info`, `success`, `warning`, and `danger` signal-color variants to the Badge component, styled as a subtle tint (`bg-<name>-subtle` / `text-<name>-subtle-foreground`), matching the Alert component's signal variants and the Figma spec.

  **Breaking:** the `destructive` variant is renamed to `danger`. Replace `variant="destructive"` with `variant="danger"` on `Badge` (Alert was already renamed in a previous release; other components are unaffected).

## 0.4.1

### Patch Changes

- 8544090: Fix Alert's `info`/`success`/`warning`/`danger` variants: title and description text now use the neutral `foreground`/`muted-foreground` tokens instead of the signal color, per design review. Only the icon and the tinted background carry the signal color now.

## 0.4.0

### Minor Changes

- eaf158a: Add `info`, `success`, `warning`, and `danger` signal-color variants to the Alert component, each styled as a subtle-tinted banner (`bg-<name>-subtle` / `text-<name>-subtle-foreground`).

  **Breaking:** the `destructive` variant is renamed to `danger`. Replace `variant="destructive"` with `variant="danger"` on `Alert` (Button, Badge, and other components are unaffected — their `destructive` variant is unchanged).

  The new signal tokens (`info`, `success`, `warning`, `danger`, each with `-hover`, `-foreground`, `-subtle`, `-subtle-hover`, `-subtle-foreground`) are now mapped to Tailwind `--color-*` utilities in both packages, so `bg-*` / `text-*` utilities for these colors are available for other components too.

## 0.3.3

### Patch Changes

- 89425f7: Fix --font-sans resolving to no font at all (Figma syncs strip the self-hosted font name Figma doesn't know about); pnpm sync:figma now aliases "Source Sans 3" to the shipped "Source Sans 3 Variable" automatically.

## 0.3.2

### Patch Changes

- 2907f73: Fix unquoted Source Sans 3 Variable font token causing --font-sans to be invalid, falling back to the browser default font.

## 0.3.1

### Patch Changes

- 9d522e2: Fix --font-sans theme overrides not applying to base text in either framework; self-host Source Sans 3 as the default SURF typeface.

## 0.3.0

### Minor Changes

- 3c533d0: Add 36 components to close the gap with the Figma component library: `accordion`, `alert`, `alert-dialog`, `aspect-ratio`, `badge`, `button-group`, `calendar`, `carousel`, `combobox`, `command`, `context-menu`, `date-picker`, `dialog`, `empty`, `hover-card`, `input-otp`, `item`, `kbd`, `native-select`, `navigation-menu`, `pagination`, `popover`, `progress`, `radio-group`, `resizable`, `scroll-area`, `sheet`, `skeleton`, `slider`, `sonner`, `spinner`, `switch`, `tabs`, `toggle`, `toggle-group`, and `tooltip`.

  - Every component has a `@surfnet/curve-contracts` entry and a Storybook story covering its full surface. Where a component exposes a styling axis, the input is typed from the contract so a stray `variant`/`size`/`orientation` value fails the type-check.
  - `sheet`, `skeleton`, and `tooltip` were already vendored internally (as dependencies of `sidebar`) but not exported — they are now part of the public API.
  - The newly vendored components use Phosphor icons instead of Spartan's default Lucide set, to match this package's existing icon convention.
  - Bump `@spartan-ng/brain` to `0.0.1-alpha.720` so `navigation-menu` can expose trigger `align` (and match React's Alignment story). Overlay/dialog host bindings that brain removed (`closeDelay`, `restoreFocus`, close `delay`) are dropped from the helm wrappers.
  - A few documented gaps remain where Spartan's primitives don't expose an identical surface (e.g. `scroll-area`'s orientation) — noted in the component source rather than papered over.

- 59d72e3: Align the Button with the updated Figma design.

  **Breaking:** the `xs` size is removed from the Button. Replace `size="xs"` with `size="sm"`. The icon-only `icon-xs` size is unchanged.

  The `destructive` variant is now a solid `--destructive` fill with `--destructive-foreground` text instead of a light red tint, and its hover state uses the same `/90` alpha layer as the other filled variants. The `outline` variant loses its `shadow-xs`, and the `default` and `destructive` variants keep a transparent border on hover.

  `--destructive-foreground` is now mapped to the `destructive-foreground` Tailwind color in both packages, so `bg-*` / `text-*` utilities can use it.

- 0468c9a: Rename the `--link` design token to `--primary-strong` so it can be used beyond hyperlinks. Tailwind utilities follow (`text-primary-strong`, `bg-primary-strong`, `border-primary-strong`); the `link` button variant now uses `text-primary-strong`.
- 02d3c7c: Added multiple new components

### Patch Changes

- a2792df: Align hover and selected interaction states with Figma: item hover uses `--muted`, selected/open/active states use `--secondary`, and dark-mode `--popover` uses neutral/900 instead of stone/800.
- aed7d3b: Align pagination across frameworks: add React `NumberedPagination`, and bring Previous/Next (`iconOnly`, logical padding, RTL icon flip, configurable `aria-label`) and Ellipsis (`srOnlyText`, decorative icon) in line with Angular.

## 0.2.2

## 0.2.1

### Patch Changes

- d6ef476: Add a package README covering install, peer deps, usage, theming, and a Storybook link, so the npm/GitHub package pages have content.

## 0.2.0

### Minor Changes

- 769ca08: The `link` button variant now uses the dedicated `--link` design token instead of
  `--primary`, so link text picks up the theme- and mode-specific link colour. Exposes a
  matching `text-link` (and `bg-link` / `border-link`) utility via the `--color-link` theme
  mapping. Applied to both the React and Angular buttons so they stay in parity.

## 0.1.0

### Minor Changes

- 1523d8c: Initial release of the Angular component library.

  - Built on [Spartan](https://spartan.ng) (`brain` primitives + `helm` styles), built
    with `ng-packagr`.
  - 20 components: `avatar`, `breadcrumb`, `button`, `card`, `checkbox`, `data-table`,
    `dropdown-menu`, `field`, `icon`, `input`, `input-group`, `label`, `select`,
    `separator`, `sheet`, `sidebar`, `skeleton`, `table`, `textarea`, `tooltip`.
    `icon`, `sheet`, `skeleton`, and `tooltip` are Angular-only for now, ahead of their
    React and `@surfnet/curve-contracts` counterparts.
  - Each component ships with a Storybook story (webpack builder) and an autodocs page.
  - Styled with Tailwind CSS v4, sourcing all design tokens from `@surfnet/curve-tokens`,
    and ships a compiled `styles.css` plus the Geist variable font files it depends on.
  - Variant and size names are checked against `@surfnet/curve-contracts` at build time
    to keep parity with `@surfnet/curve-react`.
