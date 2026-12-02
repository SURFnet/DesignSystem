# @surfnet/curve-tokens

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
