import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';
import { ComboboxChips, ComboboxContent } from '../combobox';
import { CurveFilterItem } from './curve-filter-context';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
type CurveFilterSearchProps = Omit<ComboboxPrimitive.Root.Props<CurveFilterItem, true>, 'items' | 'multiple' | 'value' | 'defaultValue' | 'onValueChange'> & {
    /** The options, including the selected ones, for showing their labels in the chips. */
    items: CurveFilterItem[];
};
/**
 * Options you can search through, for long lists like authors. Doesn't render its own HTML
 * element. It connects a `Combobox` to the values of the group, and takes the other props of Base
 * UI's combobox, like `filter`, `inputValue` and `virtualized`. Compose the field with
 * `CurveFilterSearchField`, `ComboboxChip` and `ComboboxChipsInput`, and the popup with
 * `CurveFilterSearchContent`, `ComboboxEmpty`, `ComboboxList` and `CurveFilterSearchOption`.
 */
declare function CurveFilterSearch({ items, children, ...props }: CurveFilterSearchProps): React.JSX.Element;
type CurveFilterSearchContentProps = React.ComponentProps<typeof ComboboxContent>;
/**
 * The popup of `CurveFilterSearch`, with its options. Renders `ComboboxContent`, lined up with
 * `CurveFilterSearchField`. Put `ComboboxEmpty` and `ComboboxList` inside.
 */
declare function CurveFilterSearchContent(props: CurveFilterSearchContentProps): React.JSX.Element;
type CurveFilterSearchFieldProps = Omit<React.ComponentProps<typeof ComboboxChips>, 'className' | 'ref'> & {
    className?: string | undefined;
    /** An icon in front of the chips, like Phosphor's `MagnifyingGlassIcon`. Without it, no icon. */
    icon?: React.ReactNode;
};
/**
 * The field of `CurveFilterSearch`, with the selected values as chips and the input. Renders
 * `ComboboxChips`. Put the chips and `ComboboxChipsInput` inside, and pass the `icon` you want in
 * front, like a search icon. Chips that wrap to more lines stay beside the icon, not under it.
 */
declare function CurveFilterSearchField({ icon, className, children, ...props }: CurveFilterSearchFieldProps): React.JSX.Element;
type CurveFilterSearchOptionProps = Omit<ComboboxPrimitive.Item.Props, 'value' | 'children'> & {
    /** The item from the list, as `CurveFilterSearch` gets it in its `items`. */
    value: CurveFilterItem;
    /** The number of results with this value, formatted by `formatCount`. Defaults to its `count`. */
    count?: number | undefined;
    /** Defaults to `true` when `count` is 0 and the option isn't selected. */
    disabled?: boolean | undefined;
    /** Defaults to the label of the item. */
    children?: React.ReactNode;
};
/**
 * One value in the popup of `CurveFilterSearch`, with its number of results. Renders a listbox
 * option that looks like `CurveFilterOption`, with a checkbox. Pass the item of the list as
 * `value`. An option without results is disabled, unless it's selected. Its name is its label, and
 * the count describes it.
 */
declare function CurveFilterSearchOption({ value, count, disabled, className, children, ...props }: CurveFilterSearchOptionProps): React.JSX.Element;
/**
 * Announces changes to screen readers, like "Loading authors…". Renders a `<div>` element with
 * `role="status"`. Keep it rendered, only change what's in it. Add the `sr-only` class for text
 * that's only for screen readers, so the list doesn't move.
 */
declare function CurveFilterSearchStatus({ className, ...props }: ComboboxPrimitive.Status.Props): React.JSX.Element;
export { CurveFilterSearch, CurveFilterSearchContent, CurveFilterSearchField, CurveFilterSearchOption, CurveFilterSearchStatus, };
export type { CurveFilterSearchContentProps, CurveFilterSearchFieldProps, CurveFilterSearchOptionProps, CurveFilterSearchProps, };
