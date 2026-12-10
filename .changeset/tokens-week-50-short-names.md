---
'@surfnet/curve-tokens': major
'@surfnet/curve-react': major
'@surfnet/curve-angular': major
---

Colour tokens get shorter names, synced from Figma (week 50). Values stay the same. Rename them in your own CSS and classes:

| Old                    | New            |
| ---------------------- | -------------- |
| `--background-*`       | `--bg-*`       |
| `--foreground`         | `--fg`         |
| `--foreground-*`       | `--fg-*`       |
| `--theme-background-*` | `--theme-bg-*` |
| `--theme-foreground-*` | `--theme-fg-*` |

The colour utilities follow the same names, for example `text-foreground-subtle` → `text-fg-subtle` and `bg-background-raised` → `bg-bg-raised`.

Removed, without a replacement: `--custom-accent-dark-calendar50`, `--custom-input50-dark-input80`, `--custom-input30-dark-transparent`, `--custom-input30-dark-input30`, `--custom-muted-dark-input50`, `--custom-destructive40-dark-destructive40`, `--custom-amber900-dark-amber50`, `--custom-amber50-dark-amber950`. `--custom-dark-input` is now `--custom-dark-border-field`.
