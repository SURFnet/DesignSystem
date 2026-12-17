# @surfnet/curve-tokens

## 6.1.0

### Minor Changes

- bc4e13c: Added composed color variables from Curve Figma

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

### Patch Changes

- 9fd13b1: Token descriptions from Figma are now synced and shown with each token in the Design Tokens docs. The unused internal tokens `--custom-blue-500-dark-blue-600`, `--custom-border-dark-input-dark` and `--custom-ring-dark-input-dark(-2)` are removed, as they are gone from Figma.

## 4.0.0

No changes in this release.

## 3.0.0

No changes in this release.

## 2.0.0

### Patch Changes

- 46062ea: Tooltip now uses the new `background-strong` and `foreground-strong` tokens for its background, arrow and text.

## 1.0.0

No changes in this release.

## 0.11.0

No changes in this release.

## 0.10.0

No changes in this release.

## 0.9.0

### Minor Changes

- 6c21776: Tokens: export the primitive colour palettes from Figma (e.g. `--surf-green-50`, `--surf-purple-200`, plus the Groenvermogen and Studielink palettes) as CSS custom properties on `:root`

## 0.8.2

### Patch Changes

- 40df347: Changes the value of the --input color variable to increase contrast of form and field elements.

## 0.8.1

No changes in this release.

## 0.8.0

No changes in this release.

## 0.7.0

No changes in this release.

## 0.6.0

No changes in this release.

## 0.5.1

No changes in this release.

## 0.5.0

No changes in this release.

## 0.4.1

No changes in this release.

## 0.4.0

No changes in this release.

## 0.3.0

### Minor Changes

- 0468c9a: Rename the `--link` design token to `--primary-strong` so it can be used beyond hyperlinks. Tailwind utilities follow (`text-primary-strong`, `bg-primary-strong`, `border-primary-strong`); the `link` button variant now uses `text-primary-strong`.
- 02d3c7c: Added multiple new components

### Patch Changes

- a2792df: Align hover and selected interaction states with Figma: item hover uses `--muted`, selected/open/active states use `--secondary`, and dark-mode `--popover` uses neutral/900 instead of stone/800.
- f511046: Update design tokens from the latest Figma sync. Refreshes `sidebar-accent`,
  `sidebar-accent-foreground`, and `accent` color values across the default and
  per-theme token sets.

## 0.2.2

## 0.2.1

## 0.2.0

## 0.1.0

### Minor Changes

- 1523d8c: Initial release of the shared design tokens package.

  - DTCG JSON source of truth (`packages/tokens/src/tokens*.json`), built with Style
    Dictionary into `tokens.css` (`:root`/`.dark` custom properties) and a typed TS
    token map (`dist/index.{js,d.ts}`).
  - 12 additional themes beyond the default (`groenvermogen-nkph2`, `shadcn-default`,
    `surf-blue-purple`, `surf-blue-turquoise`, `surf-blue-yellow`, `surf-green`,
    `surf-orange`, `surf-orange-turquoise`, `surf-pilot`, `surf-purple`,
    `surf-purple-orange`, `surf-yellow`), each with a light and dark variant, selected
    by adding a `theme-<class>` class alongside `dark` on `<html>`.
  - `pnpm sync:figma` keeps the JSON source in sync with the Figma Variables API.
  - Consumed by both `@surfnet/curve-react` and `@surfnet/curve-angular`, which import
    this CSS into their own compiled `styles.css`.
