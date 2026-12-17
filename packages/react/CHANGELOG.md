# @surfnet/curve-react

## 6.1.0

### Minor Changes

- 5a5414a: Add a `branded` Button variant: a large button with a logo tile before the label, in the colours of DigiD, eduID or the application (`brand="digid" | "eduid" | "app"`). Put the logo in the new `ButtonBrandLogo` (React) or `hlmBtnBrandLogo` (Angular).
- 40503bf: Add `clickable` to Item. A clickable item is one link or button as a whole: it gets a chevron at the end and hover and pressed states. Render it as that element (`<Item clickable render={<a href="…" />}>` in React, `<a hlmItem clickable href="…">` in Angular). Hover and pressed now only apply to clickable items, not to every Item rendered as a link or button.
- 4dda976: Item: an Item that is a link or a button now shows hover and pressed states, on top of its variant's background (also on `muted`). Keyboard focus keeps its blue border and ring.

### Patch Changes

- b611657: Command: the search field now uses the regular field background, border and focus ring, so the placeholder text meets WCAG AA contrast.
- 83091cc: Fix the published types: they imported variant and size names from `@surfnet/curve-contracts`, a private package you can't install. The names (for example `'default' | 'outline'`) are now included in the package's own type files, so editors and TypeScript can check prop values again.
- f8c3a5a: Input: an invalid input now shows its text in red instead of a red glow. While the input has focus, the text uses the normal colour, so correcting the value reads calmly.
- f8c3a5a: The default email error (`field.error.email`) now gives an example: "Enter a valid email address, such as jan.smit@example.com." / "Vul een geldig e-mailadres in, zoals jan.smit@example.com.".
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

### Minor Changes

- f793e45: Add `CurveFilter`: filters a list of results with groups of checkboxes, including nested ones, and shows the selected filters as chips. Groups can collapse and show a few options with a "Show more" button. It also has a clear button, a sheet for small screens and a searchable group for long lists. React only for now.

  `Checkbox` now shows a dash when it's `indeterminate`.

- e766ab4: Add `CurvePageFooter`: the footer at the bottom of a page, with links at the start and a logo or other content at the end.

### Patch Changes

- 6d2cc8d: Make Navigation menu match the design in Figma.
- 945f0a8: Server Components: `tabsListVariants`, `toggleVariants`, `badgeVariants` and `buttonGroupVariants` can now be called from React Server Components. Components that don't need the browser (such as Alert, Badge, ButtonGroup, Table, Kbd, Skeleton and Label) no longer carry `'use client'`, so they render on the server without sending extra JavaScript.

## 5.0.0

### Major Changes

- 085ad2f: `@base-ui/react` is now a peer dependency (`^1.9.0`) instead of a pinned dependency (was exactly 1.5.0).

  **Upgrade:** add Base UI to your app: `pnpm add @base-ui/react`. npm and pnpm (with its default `auto-install-peers`) install it for you, but listing it yourself keeps the version under your control.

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

### Patch Changes

- 1f3826a: Button: `buttonVariants` can now be called from React Server Components, for example to style a link as a button.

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
- 801243b: Use Base UI `Combobox.Root`'s generic types, so `value`, `defaultValue` and `onValueChange` don't become unknown.
- 24fdc6c: Pagination: `PaginationLink`, `PaginationPrevious` and `PaginationNext` take a `render` prop, so you can render your router's link (such as Next.js `Link`) instead of a plain `<a>`.
- 905934a: Select: match Figma. The trigger text is now 16px for both sizes, the default trigger is 40px tall (was 36px), and the icon is a chevron instead of an up/down caret.

## 3.0.0

### Major Changes

- a70092a: Changed the default spacing for ToggleGroup to 0 for React

### Patch Changes

- efc9b74: Field: smaller gap between the label, description and control (`0.75rem` → `0.25rem`).
- a70092a: Fixed disabled styling for RadioGroup

## 2.0.0

### Major Changes

- 0af5552: add align option for curve datatable string and action columns

### Minor Changes

- 40df7d8: Add `CurvePageHeader` (`curve-page-header`): the top section of a page, composed from parts (media with `default`/`icon`/`image` variants, title, badges, description, page actions and tab navigation) next to the existing breadcrumb. On narrow containers the actions move below the description and extra actions collapse into a "More actions" menu.
- 77db44e: Add a `with-spacing` variant to the Input OTP group: set `variant="with-spacing"` on `InputOTPGroup` (React) or `hlm-input-otp-group` (Angular) to give each slot its own rounded border, with a gap between slots.

### Patch Changes

- b753c9a: Curve data table: the column `align` option now works without Tailwind in your app.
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

- c782f93: Add `optional` to `FieldSet` / `hlmFieldSet`. The legend gets the "(optioneel)" suffix (change it with `optionalText` on the legend) and controls inside the fieldset no longer get `aria-required`.

  Radios in a required radio group now each get the native `required` attribute, so screen readers announce "required" on every option. In an optional field or fieldset they don't.

- 2f06a83: New `CurveDataTable` component: the ready-made data table that Angular already had. It shows search, column toggles, row selection, sorting, row actions and paging, configured with the same column classes as Angular (`CurveDataTableSelectionColumn`, `CurveDataTableStringColumn`, `CurveDataTableImageColumn`, `CurveDataTableActionColumn`). Row actions call `onRowActionTriggered`.

### Patch Changes

- 2defddb: `FieldError` shows a warning icon before its message, so an error isn't communicated by colour alone. Matches `hlm-field-error` in `@surfnet/curve-angular`.

## 0.11.0

### Patch Changes

- 4f36417: `FieldError` shows a warning icon before its message, so an error isn't communicated by colour alone. Matches `hlm-field-error` in `@surfnet/curve-angular`.
- b31a8cf: `Item` now renders an `<li>` by default when placed inside an `ItemGroup`, fixing the axe `list` violation (`<ul>` with `<div>` children). Outside a group it still renders a `<div>`, and an explicit `render` prop still wins.

## 0.10.0

### Minor Changes

- de613d0: Breaking (react): default of alignItemWithTrigger prop on SelectContent is now `false`
- 02f4a66: Form fields are now required by default. Input, Textarea, NativeSelect, Select, Checkbox, Switch, RadioGroup and InputOTP get `aria-required="true"` unless they sit in an optional field, so screen readers announce them as required. Mark the exceptions with `<Field optional>` (React) or `<div hlmField optional>` (Angular): the label then shows an "(optioneel)" suffix (override with `optionalText`) and the control drops `aria-required`. An explicit `aria-required` on a control still wins. This only affects what is announced, not validation.

  **Action needed:** add `optional` to the Fields in your forms that are not required, or they will be announced as required.

### Patch Changes

- 05d347d: Fix controls keeping a thin border after a mouse click (button, toggle, badge, tabs, accordion, checkbox, switch, radio group, item, select). The focus border colour is now only applied on keyboard focus (`:focus-visible`), together with the focus ring.

## 0.9.0

### Minor Changes

- 0bf44ec: Add `DatePickerInput`: a text input with a calendar button, for picking a date in a form. Type a date or pick one from the calendar (Arrow Down opens it). Unlike the button-based `DatePicker`, the label points at a real `<input>`, so screen readers hear the label as the name and the chosen date as the value, and `aria-invalid` / `aria-describedby` work as on any other field. `id` is required so a `<FieldLabel htmlFor>` can always be linked. When the typed text isn't a valid date, the input sets `aria-invalid="true"` by itself (checked when the user leaves the field or presses Enter), so it is announced and styled as invalid.

### Patch Changes

- e4832bf: Checkbox: fix disabled styling

## 0.8.2

No changes in this release.

## 0.8.1

### Patch Changes

- f277442: Alert: links in a list inside an alert description (such as an error summary) now have a target at least 24px high, meeting WCAG 2.2 target size (2.5.8).
- f277442: `FieldError` (React) and `hlm-field-error` (Angular) no longer have `role="alert"`. With several invalid fields, each error interrupted the screen reader at once. Show an error summary above the form and move focus to it after a failed submit instead — see "Formulieren bouwen" in the Curve docs. In React, link each error to its control with `aria-describedby`; in Angular `hlmField` already does this.
- 12b0c23: Fix `InputGroupInput` / `InputGroupTextarea` showing their own border, radius and focus ring inside an `InputGroup` when the bundler emits the input stylesheet after the input-group one. The control overrides are now scoped under `.group` so they no longer depend on CSS order.
- 45bf39e: Placeholder text now uses the `--placeholder` token instead of `--muted-foreground`: Combobox, Date Picker, Input, Input Group, Select and Textarea. The base `::placeholder` style in the package CSS uses `--placeholder` too, so plain `<input>` and `<textarea>` elements match the components.
- f277442: Fix the `Tooltip` arrow position: it is pinned to the edge facing the trigger again on every side, matching Angular.

## 0.8.0

### Minor Changes

- f2e4e42: Form fields now show a `--border-strong` border on hover: Combobox (chips), Input, Input Group, Input OTP, Select and Textarea. Focus, active and invalid states still take precedence, and disabled fields don't react to hover.
- 4cca4c0: `FieldLabel` now becomes a selectable "choice card" when it wraps a `Field` (bordered, with a primary tint when the control inside is checked), matching `@surfnet/curve-angular`. Horizontal `Field`s with `FieldContent` now top-align their checkbox or radio. See the new RadioGroup **ChoiceCard** story.

### Patch Changes

- 4cca4c0: `Field` / `hlmField` no longer renders `role="group"`. A single field isn't a group, and inside a choice-card label the role caused the radio or checkbox to lose its accessible name (axe "Form elements must have labels"). To group related fields, use `FieldSet` / `fieldset[hlmFieldSet]`.
- f5c43ed: Split focus styling: `:focus` now gives the primary (`--ring`) border, and `:focus-visible` adds the 3px ring shadow on top. Mouse-focused controls show the border change only; keyboard focus shows both. Applies to accordion, badge, button, checkbox, input, item, native select, radio group, select, switch, tabs, textarea and toggle.

## 0.7.0

### Minor Changes

- 7592bdc: Added a new skip-link component to improve accessibility. The link is visually hidden until it receives keyboard focus, then lets users skip past headers and navigation menus directly to the page's main content. This helps keyboard and assistive technology users and supports WCAG 2.4.1 (Bypass Blocks).

## 0.6.0

### Minor Changes

- e0e7223: Expand CSS Modules migration to overlays and menus: Dialog, Sheet, Select, Sidebar, Calendar, Accordion, Alert dialog, Carousel, Data table, Dropdown/Context menu, Command, Input group, Combobox, Navigation menu, plus earlier components. Base UI primitives unchanged; motion/enter animations largely not ported.
- e0e7223: Stop shipping Tailwind in `styles.css`. Published CSS now includes tokens, minimal base styles, semantic color utility classes (`text-primary`, `bg-muted`, etc.), and CSS Modules. Storybook uses plain `.storybook/story-chrome.css` for demo layout. Removed `class-variance-authority` and Tailwind devDependencies from the React package.
- e0e7223: `styles.css` ships Tailwind's preflight reset again (vendored, no Tailwind build needed). All package CSS now sits in cascade layers (`base`, `components`, `utilities`), so your own CSS and Tailwind utilities — including `className` on components — override component styles again. Enter/exit animations for dialogs, sheets, popovers, tooltips, hover cards, menus, selects, comboboxes, the accordion and the navigation menu are back, and only play when the user has no reduced-motion preference. Fixes: Input placeholder colour, Badge link-variant colour and link-badge hover, and Item group spacing when it contains a small Button.

### Patch Changes

- e0e7223: Map Alert and Badge CSS Module variants to the contract names (`info`, `success`, `warning`, `danger`) instead of the leftover `destructive` keys.
- e0e7223: Alert: internal styles now target the component's own classes instead of `data-slot` attributes. The `data-slot` attributes stay on every part as a styling hook for consumers. In React, the title colour on the info/success/warning/danger variants now applies only to a title that is a direct child of the alert, matching Angular.
- e0e7223: Remove the `tailwind-merge` dependency. `cn()` (React) and `hlm()` (Angular) now only join class names with `clsx`; they no longer drop conflicting Tailwind utilities (e.g. `p-2 p-4` stays as-is). Components don't use Tailwind classes anymore, so component styling is unaffected.

## 0.5.1

### Patch Changes

- 198f917: Use `--primary-strong` for link-style text (Badge `link`, and inline links in Field, Empty, and Item) so it meets contrast on the page background. Filled Primary is unchanged.
- 198f917: Wire combobox input trigger button `aria-expanded`, `aria-haspopup="listbox"`, and `aria-controls` to the listbox id. Add default `aria-label="Clear"` on the React clear button.
- 198f917: Give Command a default accessible label ("Type a command or search...") so cmdk no longer renders an empty visually hidden label.
- 198f917: Keep Command empty state mounted in the DOM and announce it with `aria-live="polite"` and `aria-atomic`. Use `role="option"` (`aria-disabled`, `aria-selected="false"`) so the empty message is a valid listbox child, and mark separators as presentational so listboxes only expose `option` / `group` children.
- 198f917: Announce Input OTP completion to screen readers with a polite live region so pasting a full code is perceivable.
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

- 59d72e3: Align the Button with the updated Figma design.

  **Breaking:** the `xs` size is removed from the Button. Replace `size="xs"` with `size="sm"`. The icon-only `icon-xs` size is unchanged.

  The `destructive` variant is now a solid `--destructive` fill with `--destructive-foreground` text instead of a light red tint, and its hover state uses the same `/90` alpha layer as the other filled variants. The `outline` variant loses its `shadow-xs`, and the `default` and `destructive` variants keep a transparent border on hover.

  `--destructive-foreground` is now mapped to the `destructive-foreground` Tailwind color in both packages, so `bg-*` / `text-*` utilities can use it.

- aed7d3b: Align pagination across frameworks: add React `NumberedPagination`, and bring Previous/Next (`iconOnly`, logical padding, RTL icon flip, configurable `aria-label`) and Ellipsis (`srOnlyText`, decorative icon) in line with Angular.
- 3c533d0: Add 36 components to close the gap with the Figma component library: `accordion`, `alert`, `alert-dialog`, `aspect-ratio`, `badge`, `button-group`, `calendar`, `carousel`, `combobox`, `command`, `context-menu`, `date-picker`, `dialog`, `empty`, `hover-card`, `input-otp`, `item`, `kbd`, `native-select`, `navigation-menu`, `pagination`, `popover`, `progress`, `radio-group`, `resizable`, `scroll-area`, `sheet`, `skeleton`, `slider`, `sonner`, `spinner`, `switch`, `tabs`, `toggle`, `toggle-group`, and `tooltip`.

  - Every component has a `@surfnet/curve-contracts` entry and a Storybook story covering its full surface. Where a component exposes a styling axis, the prop is typed from the contract so a stray `variant`/`size`/`orientation`/`side` value fails the type-check.
  - `date-picker` is hand-composed from `Calendar` + `Popover`, since shadcn ships no registry item for it.
  - `chart` and `drawer` are deferred until there is an Angular equivalent, to keep framework parity — see ADR-019 in `docs/decision-log.md`.

- 0468c9a: Rename the `--link` design token to `--primary-strong` so it can be used beyond hyperlinks. Tailwind utilities follow (`text-primary-strong`, `bg-primary-strong`, `border-primary-strong`); the `link` button variant now uses `text-primary-strong`.
- 02d3c7c: Added multiple new components

### Patch Changes

- a2792df: Align hover and selected interaction states with Figma: item hover uses `--muted`, selected/open/active states use `--secondary`, and dark-mode `--popover` uses neutral/900 instead of stone/800.

## 0.2.2

### Patch Changes

- f08b7f9: Rename the compiled stylesheet from `curve-react.css` to `styles.css` in `dist`, matching
  `@surfnet/curve-angular`. The public `./styles.css` export path is unchanged, so consumers
  importing it as documented are unaffected; only code importing the internal filename
  directly needs to switch to the `styles.css` export.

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

- 1523d8c: Initial release of the React component library (private for now; not yet published
  to npm).

  - Built on [shadcn/ui](https://ui.shadcn.com) with [Base UI](https://base-ui.com)
    primitives, bundled with Vite in library mode.
  - 16 components: `avatar`, `breadcrumb`, `button`, `card`, `checkbox`, `data-table`,
    `dropdown-menu`, `field`, `input`, `input-group`, `label`, `select`, `separator`,
    `sidebar`, `table`, `textarea`.
  - Each component ships in its own directory with a Storybook story covering its full
    variant/size/state surface and an autodocs page.
  - Styled with Tailwind CSS v4, sourcing all design tokens from `@surfnet/curve-tokens`
    and shipping a compiled `styles.css`.
  - Variant and size names are checked against `@surfnet/curve-contracts` at build time
    to keep parity with `@surfnet/curve-angular`.
