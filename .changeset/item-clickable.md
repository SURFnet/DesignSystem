---
'@surfnet/curve-react': minor
'@surfnet/curve-angular': minor
---

Add `clickable` to Item. A clickable item is one link or button as a whole: it gets a chevron at the end and hover and pressed states. Render it as that element (`<Item clickable render={<a href="…" />}>` in React, `<a hlmItem clickable href="…">` in Angular). Hover and pressed now only apply to clickable items, not to every Item rendered as a link or button.
