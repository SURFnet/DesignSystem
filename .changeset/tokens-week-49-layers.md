---
'@surfnet/curve-tokens': major
'@surfnet/curve-react': major
'@surfnet/curve-angular': major
---

Second Figma token sync for week 49, plus local tokens for what is not in Figma yet.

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
