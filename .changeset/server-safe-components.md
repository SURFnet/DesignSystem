---
'@surfnet/curve-react': patch
---

Server Components: `tabsListVariants`, `toggleVariants`, `badgeVariants` and `buttonGroupVariants` can now be called from React Server Components. Components that don't need the browser (such as Alert, Badge, ButtonGroup, Table, Kbd, Skeleton and Label) no longer carry `'use client'`, so they render on the server without sending extra JavaScript.
