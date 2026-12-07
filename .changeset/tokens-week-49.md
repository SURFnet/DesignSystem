---
'@surfnet/curve-tokens': major
'@surfnet/curve-react': major
'@surfnet/curve-angular': major
---

Sync design tokens from Figma (week 49). Colour tokens now say what they are for, and the old shadcn names are gone.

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
