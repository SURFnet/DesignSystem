---
'@surfnet/curve-react': patch
'@surfnet/curve-angular': patch
---

Fix the published types: they imported variant and size names from `@surfnet/curve-contracts`, a private package you can't install. The names (for example `'default' | 'outline'`) are now included in the package's own type files, so editors and TypeScript can check prop values again.
