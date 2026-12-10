/** An item of `CurveFilterOptions`. Items with `children` are branches, the rest are leaves. */
type TreeItem = {
    value: string;
    count?: number | undefined;
    children?: TreeItem[] | undefined;
};
export type CheckState = 'checked' | 'indeterminate' | 'unchecked';
export declare const hasChildren: (item: TreeItem) => item is TreeItem & {
    children: TreeItem[];
};
/** Whether any item is a branch, so the options need to be rendered as a tree. */
export declare const isTree: (items: TreeItem[]) => boolean;
/** The leaves a selection checks. A selected branch covers everything under it. */
export declare function selectedLeaves(items: TreeItem[], selected: readonly string[]): Set<string>;
export declare function checkState(item: TreeItem, leaves: ReadonlySet<string>): CheckState;
/**
 * What a branch had selected before the parent checked everything, so it can go back to it. Only
 * valid while the branch still has the selection `after`: a change from anywhere else, like a chip
 * or the clear button, makes it stale and it's ignored.
 */
export type MixedMemory = {
    mix: ReadonlySet<string>;
    after: string;
};
type ToggleResult = {
    selected: string[];
    memory?: MixedMemory | undefined;
};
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
export declare function toggleItem(items: TreeItem[], selected: readonly string[], item: TreeItem, memory?: MixedMemory): ToggleResult;
/**
 * Whether an item has results. A branch has them when it or one of its descendants does, so it
 * doesn't need a count of its own. A leaf without a count is assumed to have results.
 */
export declare function hasResults(item: TreeItem): boolean;
export {};
