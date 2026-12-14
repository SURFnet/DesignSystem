---
'@surfnet/curve-react': patch
---

Fix the published type declarations importing from the private `@surfnet/curve-contracts` package. Variant and size types (e.g. a button's `variant`) are now plain string unions, so they resolve in your app.
