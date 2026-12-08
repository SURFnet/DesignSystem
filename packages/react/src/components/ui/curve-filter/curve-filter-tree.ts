/** An item of `CurveFilterOptions`. Items with `children` are branches, the rest are leaves. */
type TreeItem = {
  value: string;
  count?: number | undefined;
  children?: TreeItem[] | undefined;
};

export type CheckState = 'checked' | 'indeterminate' | 'unchecked';

export const hasChildren = (item: TreeItem): item is TreeItem & { children: TreeItem[] } =>
  item.children !== undefined && item.children.length > 0;

/** Whether any item is a branch, so the options need to be rendered as a tree. */
export const isTree = (items: TreeItem[]): boolean => items.some(hasChildren);

/** The values of the leaves under an item, or the item itself when it's a leaf. */
function leafValues(item: TreeItem): string[] {
  return hasChildren(item) ? item.children.flatMap(leafValues) : [item.value];
}

function allValues(items: TreeItem[]): string[] {
  return items.flatMap((item) => [item.value, ...allValues(item.children ?? [])]);
}

/** The leaves a selection checks. A selected branch covers everything under it. */
export function selectedLeaves(items: TreeItem[], selected: readonly string[]): Set<string> {
  const chosen = new Set(selected);
  const leaves = new Set<string>();
  const visit = (item: TreeItem, covered: boolean) => {
    const isCovered = covered || chosen.has(item.value);
    if (hasChildren(item)) item.children.forEach((child) => visit(child, isCovered));
    else if (isCovered) leaves.add(item.value);
  };
  items.forEach((item) => visit(item, false));
  return leaves;
}

export function checkState(item: TreeItem, leaves: ReadonlySet<string>): CheckState {
  const values = leafValues(item);
  const count = values.filter((value) => leaves.has(value)).length;
  if (count === 0) return 'unchecked';
  return count === values.length ? 'checked' : 'indeterminate';
}

/**
 * The shortest selection for a set of leaves: a fully selected branch becomes its own value. Values
 * that aren't in the tree are kept.
 *
 *   Foo          Bar and Baz selected -> [foo], not [bar, baz]
 *   ├─ Bar
 *   └─ Baz
 */
function collapseSelection(
  items: TreeItem[],
  leaves: ReadonlySet<string>,
  selected: readonly string[],
): string[] {
  const collapse = (item: TreeItem): string[] => {
    if (!hasChildren(item)) return leaves.has(item.value) ? [item.value] : [];
    return checkState(item, leaves) === 'checked' ? [item.value] : item.children.flatMap(collapse);
  };
  const known = new Set(allValues(items));
  return [...items.flatMap(collapse), ...selected.filter((value) => !known.has(value))];
}

/**
 * What a branch had selected before the parent checked everything, so it can go back to it. Only
 * valid while the branch still has the selection `after`: a change from anywhere else, like a chip
 * or the clear button, makes it stale and it's ignored.
 */
export type MixedMemory = { mix: ReadonlySet<string>; after: string };

type ToggleResult = { selected: string[]; memory?: MixedMemory | undefined };

/**
 * Checks or unchecks an item and everything under it.
 *
 * A branch follows the ARIA pattern for a mixed checkbox: from mixed it checks everything, from
 * checked it unchecks everything, and from unchecked it goes back to the combination it had before
 * (`memory`), or checks everything when there isn't one. Only a mix that the parent checked is
 * remembered, not one made by checking the children one by one.
 *
 * Going back to a mix can be surprising, but it's intended:
 * https://github.com/mui/base-ui/issues/4552
 * https://www.w3.org/WAI/ARIA/apg/patterns/checkbox/examples/checkbox-mixed/
 */
export function toggleItem(
  items: TreeItem[],
  selected: readonly string[],
  item: TreeItem,
  memory?: MixedMemory,
): ToggleResult {
  const leaves = selectedLeaves(items, selected);
  const own = leafValues(item);
  const state = checkState(item, leaves);
  const next = new Set(leaves);
  const keyOf = (set: ReadonlySet<string>) => own.filter((value) => set.has(value)).join('\n');
  const valid = memory?.after === keyOf(leaves);
  let nextMemory: MixedMemory | undefined;

  if (state === 'checked') {
    own.forEach((value) => next.delete(value));
    nextMemory = valid && memory ? { mix: memory.mix, after: keyOf(next) } : undefined;
  } else if (state === 'indeterminate') {
    const mix = new Set(own.filter((value) => leaves.has(value)));
    own.forEach((value) => next.add(value));
    nextMemory = { mix, after: keyOf(next) };
  } else {
    const restored = valid && memory ? own.filter((value) => memory.mix.has(value)) : [];
    (restored.length > 0 && restored.length < own.length ? restored : own).forEach((value) =>
      next.add(value),
    );
  }

  return { selected: collapseSelection(items, next, selected), memory: nextMemory };
}

/**
 * Whether an item has results. A branch has them when it or one of its descendants does, so it
 * doesn't need a count of its own. A leaf without a count is assumed to have results.
 */
export function hasResults(item: TreeItem): boolean {
  if (hasChildren(item)) return (item.count ?? 0) > 0 || item.children.some(hasResults);
  return item.count === undefined || item.count > 0;
}
