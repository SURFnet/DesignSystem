import { CheckState } from './curve-filter-tree';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
/** The selected values per group, by the group's `name`. */
export type CurveFilterValue = Record<string, string[]>;
export type CurveFilterChangeDetails = {
    reason: 'change' | 'remove' | 'clear';
    /** The group that changed, unless every group was cleared. */
    name?: string | undefined;
};
/** An option of a filter, with its number of results. */
export type CurveFilterItem = {
    value: string;
    label: string;
    count?: number | undefined;
};
/** An option of `CurveFilterOptions`. With `children` it's a branch of a tree, otherwise a leaf. */
export type CurveFilterOptionItem = CurveFilterItem & {
    children?: CurveFilterOptionItem[] | undefined;
};
type FilterContextValue = {
    value: CurveFilterValue;
    setValue: (value: CurveFilterValue, details: CurveFilterChangeDetails) => void;
    resultsId: string | undefined;
    formatCount: (count: number) => React.ReactNode;
};
export declare const FilterContext: React.Context<FilterContextValue | null>;
export declare function useFilterContext(): FilterContextValue;
export type FilterGroupContextValue = {
    name: string;
    /** For labelling controls in the group. */
    legendId: string;
};
export declare const FilterGroupContext: React.Context<FilterGroupContextValue | null>;
export type FilterOptionsContextValue = {
    expanded: boolean;
    setExpanded: (expanded: boolean) => void;
    /** Whether there are options to show or hide, so `CurveFilterShowMore` has something to toggle. */
    expandable: boolean;
    listId: string;
};
export declare const FilterOptionsContext: React.Context<FilterOptionsContextValue | null>;
/** Set by `CurveFilterOptions` when its items have children, so every level renders like it. */
export type FilterTreeContextValue = {
    /** The leaves that are selected, directly or through a selected parent. */
    leaves: ReadonlySet<string>;
    renderItem: (item: CurveFilterOptionItem) => React.ReactNode;
    toggle: (item: CurveFilterOptionItem) => void;
};
export declare const FilterTreeContext: React.Context<FilterTreeContextValue | null>;
/** The item `CurveFilterOption` renders in a tree, with what it needs to know about the tree. */
export type FilterTreeItemContextValue = {
    item: CurveFilterOptionItem;
    state: CheckState;
    hasResults: boolean;
    /** Leaves leave room for the toggle of their siblings that are branches. */
    reserveToggle: boolean;
};
export declare const FilterTreeItemContext: React.Context<FilterTreeItemContextValue | null>;
/**
 * Moves focus to the element. One that can't get focus on its own, like a `<section>`, gets a
 * temporary `tabindex="-1"`, like `SkipLink` does.
 */
export declare function focusElement(target: HTMLElement | null): void;
/**
 * Moves focus to the option or button before a row that's about to leave the DOM, so focus isn't
 * lost with it. Hidden options in between render nothing, so it skips them.
 */
export declare function focusBefore(row: Element): void;
export {};
