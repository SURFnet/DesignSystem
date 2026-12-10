import { CheckboxGroup } from '@base-ui/react/checkbox-group';
import { Collapsible } from '@base-ui/react/collapsible';
import { Fieldset } from '@base-ui/react/fieldset';
import { useRender } from '@base-ui/react/use-render';
import { Button } from '../button';
import { CurveFilterChangeDetails, CurveFilterItem, CurveFilterOptionItem, CurveFilterValue } from './curve-filter-context';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
type CurveFilterProps = {
    value?: CurveFilterValue | undefined;
    defaultValue?: CurveFilterValue | undefined;
    onValueChange?: ((value: CurveFilterValue, details: CurveFilterChangeDetails) => void) | undefined;
    /** The `id` of the element with the results, where `CurveFilterSkipLink` goes to. */
    resultsId?: string | undefined;
    /** Formats the number of results of an option, like `(count) => count.toLocaleString('nl-NL')`. */
    formatCount?: ((count: number) => React.ReactNode) | undefined;
    children?: React.ReactNode;
};
/**
 * Holds the selected values of every filter group, so groups, chips and a clear button share one
 * state. Doesn't render its own HTML element.
 */
declare function CurveFilter({ value: valueProp, defaultValue, onValueChange, resultsId, formatCount, children, }: CurveFilterProps): React.JSX.Element;
type UseCurveFilterResult = {
    value: CurveFilterValue;
    /** The number of selected values in every group, like in "Filters (3)". */
    count: number;
    /** The `formatCount` of `CurveFilter`, for showing counts in a filter of your own. */
    formatCount: (count: number) => React.ReactNode;
};
/** The selected values of every group in `CurveFilter`, for rendering chips or a count. */
declare function useCurveFilter(): UseCurveFilterResult;
type UseCurveFilterGroupResult = {
    name: string;
    value: string[];
    setValue: (value: string[]) => void;
};
/**
 * The values of the nearest `CurveFilterGroup`, for building your own kind of filter, like a
 * combobox or a range, or showing the number of selected values.
 */
declare function useCurveFilterGroup(): UseCurveFilterGroupResult;
type CurveFilterGroupProps = Fieldset.Root.Props & Pick<Collapsible.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'> & {
    /** The key of this filter's values in `CurveFilter`. */
    name: string;
};
/**
 * Groups a legend with the options of one filter. Renders a `<fieldset>` element. It can collapse
 * when you add `CurveFilterTrigger` and `CurveFilterPanel`, otherwise it's always open.
 */
declare function CurveFilterGroup({ name, open, defaultOpen, onOpenChange, className, ...props }: CurveFilterGroupProps): React.JSX.Element;
/**
 * The title of a group, which also labels its fieldset. Renders a `<div>` element. Put a
 * `CurveFilterTrigger` in it to make the group collapsible.
 */
declare function CurveFilterLegend({ className, ...props }: Fieldset.Legend.Props): React.JSX.Element;
/** Opens and closes the group's `CurveFilterPanel`. Renders a `<button>` element with a caret. */
declare function CurveFilterTrigger({ className, children, ...props }: Collapsible.Trigger.Props): React.JSX.Element;
/** The content of a collapsible group, like its options. Renders a `<div>` element. */
declare function CurveFilterPanel({ className, children, ...props }: Collapsible.Panel.Props): React.JSX.Element;
type CurveFilterOptionsProps = Omit<CheckboxGroup.Props, 'value' | 'defaultValue' | 'onValueChange' | 'allValues' | 'children'> & {
    /** The options, in the order they're shown. */
    items: CurveFilterOptionItem[];
    /** The number of options to show before the rest is hidden behind `showMore`. */
    visibleCount?: number | undefined;
    /** A `CurveFilterShowMore`, shown after the first options and before the rest. */
    showMore?: React.ReactNode;
    children: (item: CurveFilterOptionItem) => React.ReactNode;
};
/**
 * The checkboxes of a group, from `items`. Renders a `<div>` element. Pass a function that renders
 * a `CurveFilterOption` for each item. Only the first `visibleCount` items are shown, and the
 * selected ones after them. Pass a `CurveFilterShowMore` as `showMore` to show the rest: it stays
 * between the first items and the rest.
 *
 * Items with `children` make a tree, of any depth. The function is called for every item, also for
 * its children: `CurveFilterOption` shows the children of a branch itself. A selected parent covers
 * its children, so it's one value. `visibleCount` and `showMore` are for the first level.
 */
declare function CurveFilterOptions(props: CurveFilterOptionsProps): React.JSX.Element;
type CurveFilterOptionProps = Omit<React.HTMLAttributes<HTMLElement>, 'value'> & {
    /** The row, a `<label>` or a `<div>`, like for measuring it in a virtualizer. */
    ref?: React.Ref<HTMLDivElement & HTMLLabelElement> | undefined;
    value: string;
    /** The number of results with this value, formatted by `formatCount` of `CurveFilter`. */
    count?: number | undefined;
    /** Defaults to `true` when `count` is 0 and the option isn't selected. */
    disabled?: boolean | undefined;
};
/**
 * One value to filter on, with its number of results. An option without results is disabled,
 * unless it's selected. Renders a `<label>` with a checkbox, for `CurveFilterOptions`. In a
 * `CurveFilterSearch` popup, use `CurveFilterSearchOption`.
 *
 * In a tree, an item with children is a branch: its checkbox is checked when everything under it
 * is, and mixed when some is. A button next to it shows or hides its children, which start open
 * when something under it is selected.
 */
declare function CurveFilterOption({ value, count, disabled, className, children, ref, ...props }: CurveFilterOptionProps): React.JSX.Element;
type CurveFilterShowMoreState = {
    expanded: boolean;
};
type CurveFilterShowMoreProps = Omit<React.ComponentProps<typeof Button>, 'children' | 'className'> & {
    className?: string | undefined;
    /**
     * The text, like `({ expanded }) => (expanded ? 'Fewer' : 'More')`. Default: the
     * `curve-filter.show-more` and `curve-filter.show-less` microcopy, "Show more" and "Show less".
     */
    children?: React.ReactNode | ((state: CurveFilterShowMoreState) => React.ReactNode);
};
/**
 * Shows or hides the options after `visibleCount`. Renders a link `Button`, but only when there are
 * hidden options. Pass it as the `showMore` of `CurveFilterOptions`.
 */
declare function CurveFilterShowMore({ className, children, onClick, ...props }: CurveFilterShowMoreProps): React.JSX.Element | null;
type CurveFilterCountProps = Omit<React.ComponentProps<'span'>, 'children'> & {
    /** Formats the number. Default: the `curve-filter.count` microcopy, "({count})". */
    children?: ((count: number) => React.ReactNode) | undefined;
};
/**
 * The number of selected values, like in "Filters (3)". Renders a `<span>`, or nothing when nothing
 * is selected.
 */
declare function CurveFilterCount({ className, children, ...props }: CurveFilterCountProps): React.JSX.Element | null;
type CurveFilterClearProps = React.ComponentProps<typeof Button>;
/**
 * Removes every selected value. Renders a secondary `Button`, or nothing when nothing is selected.
 * Since it disappears, focus moves to the results of `CurveFilter`, or in a sheet to the sheet
 * itself. Its text defaults to the `curve-filter.clear` microcopy, "Clear filters".
 */
declare function CurveFilterClear({ onClick, children, ...props }: CurveFilterClearProps): React.JSX.Element | null;
/** Lines up the `CurveFilterChip`s, like above the results. Renders a `<div>` element. */
declare function CurveFilterChips({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
type CurveFilterChipProps = React.ComponentProps<'button'> & {
    /** The `name` of the group. */
    name: string;
    /** Removes only this value, instead of every value of the group. */
    value?: string | undefined;
    /**
     * Read by screen readers before the chip's text, so they hear what it does. Default: the
     * `curve-filter.chip-remove` microcopy, "Remove filter".
     */
    srOnlyText?: string;
};
/**
 * Removes the selected values of a group, or only `value`. Renders a `<button>` with its text and
 * a cross, like "Language: Dutch". Screen readers hear "Remove filter" before it.
 *
 * Focus moves to the next chip, or the previous one, since this one disappears. After the last
 * chip it moves to the results of `CurveFilter`.
 */
declare function CurveFilterChip({ name, value: item, srOnlyText: srOnlyTextProp, className, children, onClick, ...props }: CurveFilterChipProps): React.JSX.Element;
type CurveFilterResultCountProps = useRender.ComponentProps<'span'>;
/**
 * The number of results, like "1,431 results", which screen readers announce when filters change
 * it. Renders a `<span>` element that's a live region. Put it in the heading of the results, so
 * that keeps its name, unlike with an `<output>` or `role="status"`.
 *
 * Use it once on a page, since every one is announced. Except in a modal `CurveFilterSheet`: screen
 * readers ignore the page behind it, so add another one there, visually hidden with `sr-only`.
 * Keep it rendered while the results load, only its text should change.
 */
declare function CurveFilterResultCount({ render, ...props }: CurveFilterResultCountProps): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
/**
 * Skips to the results, so you don't have to tab through the other groups. Renders a `SkipLink`,
 * hidden until it gets focus. It goes to the `resultsId` of `CurveFilter`, unless you pass an
 * `href`. Place it after `CurveFilterPanel`, since the panel clips what's outside it. It's hidden in
 * `CurveFilterSheetContent`, since the results are behind the sheet. Its text defaults to the
 * `curve-filter.skip-to-results` microcopy, "Skip to results".
 */
declare function CurveFilterSkipLink({ href, children, ...props }: React.ComponentProps<'a'>): React.JSX.Element;
export { CurveFilter, CurveFilterChip, CurveFilterChips, CurveFilterClear, CurveFilterCount, CurveFilterGroup, CurveFilterLegend, CurveFilterOption, CurveFilterOptions, CurveFilterPanel, CurveFilterResultCount, CurveFilterShowMore, CurveFilterSkipLink, CurveFilterTrigger, useCurveFilter, useCurveFilterGroup, };
export type { CurveFilterChangeDetails, CurveFilterChipProps, CurveFilterClearProps, CurveFilterCountProps, CurveFilterGroupProps, CurveFilterItem, CurveFilterOptionItem, CurveFilterOptionProps, CurveFilterOptionsProps, CurveFilterProps, CurveFilterResultCountProps, CurveFilterShowMoreProps, CurveFilterShowMoreState, CurveFilterValue, UseCurveFilterGroupResult, UseCurveFilterResult, };
