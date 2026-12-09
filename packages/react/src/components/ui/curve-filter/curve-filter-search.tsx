'use client';

import * as React from 'react';
import { Combobox as ComboboxPrimitive } from '@base-ui/react/combobox';

import { cn } from '@/lib/utils';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Combobox,
  ComboboxChips,
  ComboboxContent,
  useComboboxAnchor,
} from '@/components/ui/combobox';

import { useCurveFilterGroup } from './curve-filter';
import { useFilterContext, type CurveFilterItem } from './curve-filter-context';
import filterStyles from './curve-filter.module.css';

type FilterSearchModuleClasses = Record<
  | 'option'
  | 'firstLine'
  | 'optionLabel'
  | 'count'
  | 'optionCheckbox'
  | 'searchField'
  | 'fieldIcon'
  | 'fieldItems'
  | 'searchMessage',
  string
>;

const styles = filterStyles as FilterSearchModuleClasses;

type FilterSearchContextValue = {
  /** The field of `CurveFilterSearch`, so its popup lines up with it. */
  anchor: React.RefObject<HTMLDivElement | null>;
};

const FilterSearchContext = React.createContext<FilterSearchContextValue | null>(null);

function useFilterSearchContext(): FilterSearchContextValue {
  const context = React.useContext(FilterSearchContext);
  if (!context) throw new Error('This part must be placed within <CurveFilterSearch>.');
  return context;
}

type CurveFilterSearchProps = Omit<
  ComboboxPrimitive.Root.Props<CurveFilterItem, true>,
  'items' | 'multiple' | 'value' | 'defaultValue' | 'onValueChange'
> & {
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
function CurveFilterSearch({ items, children, ...props }: CurveFilterSearchProps) {
  const group = useCurveFilterGroup();
  const anchor = useComboboxAnchor();
  const context = React.useMemo(() => ({ anchor }), [anchor]);
  const byValue = React.useMemo(() => new Map(items.map((item) => [item.value, item])), [items]);
  // Selected values that aren't in `items` (yet), like while loading, show their value as label
  const selected = group.value.map((value) => byValue.get(value) ?? { value, label: value });

  return (
    <FilterSearchContext.Provider value={context}>
      <Combobox<CurveFilterItem, true>
        autoHighlight
        isItemEqualToValue={(item, value) => item.value === value.value}
        {...props}
        multiple
        items={items}
        value={selected}
        onValueChange={(next) => group.setValue(next.map((item) => item.value))}
      >
        {children}
      </Combobox>
    </FilterSearchContext.Provider>
  );
}

type CurveFilterSearchContentProps = React.ComponentProps<typeof ComboboxContent>;

/**
 * The popup of `CurveFilterSearch`, with its options. Renders `ComboboxContent`, lined up with
 * `CurveFilterSearchField`. Put `ComboboxEmpty` and `ComboboxList` inside.
 */
function CurveFilterSearchContent(props: CurveFilterSearchContentProps) {
  const { anchor } = useFilterSearchContext();
  return <ComboboxContent anchor={anchor} {...props} />;
}

type CurveFilterSearchFieldProps = Omit<
  React.ComponentProps<typeof ComboboxChips>,
  'className' | 'ref'
> & {
  className?: string | undefined;
  /** An icon in front of the chips, like Phosphor's `MagnifyingGlassIcon`. Without it, no icon. */
  icon?: React.ReactNode;
};

/**
 * The field of `CurveFilterSearch`, with the selected values as chips and the input. Renders
 * `ComboboxChips`. Put the chips and `ComboboxChipsInput` inside, and pass the `icon` you want in
 * front, like a search icon. Chips that wrap to more lines stay beside the icon, not under it.
 */
function CurveFilterSearchField({
  icon,
  className,
  children,
  ...props
}: CurveFilterSearchFieldProps) {
  const { anchor } = useFilterSearchContext();
  return (
    <ComboboxChips
      data-slot="curve-filter-search-field"
      {...props}
      ref={anchor}
      className={cn(styles.searchField, className)}
    >
      {icon && (
        <span aria-hidden data-slot="curve-filter-search-field-icon" className={styles.fieldIcon}>
          {icon}
        </span>
      )}
      <div className={styles.fieldItems}>{children}</div>
    </ComboboxChips>
  );
}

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
function CurveFilterSearchOption({
  value,
  count = value.count,
  disabled,
  className,
  children,
  ...props
}: CurveFilterSearchOptionProps) {
  const { formatCount } = useFilterContext();
  const group = useCurveFilterGroup();
  const selected = group.value.includes(value.value);
  const isDisabled = disabled ?? (count === 0 && !selected);
  const countId = React.useId();

  return (
    <ComboboxPrimitive.Item
      data-slot="curve-filter-search-option"
      {...props}
      value={value}
      disabled={isDisabled}
      aria-describedby={count === undefined ? undefined : countId}
      className={cn(styles.option, className)}
    >
      {/* Only for its looks: the option itself is selected with the keyboard or the pointer */}
      <span inert className={cn(styles.optionCheckbox, styles.firstLine)}>
        <Checkbox checked={selected} disabled={isDisabled} />
      </span>
      <span className={styles.optionLabel}>{children ?? value.label}</span>
      {count !== undefined && (
        <span id={countId} className={styles.count} aria-hidden>
          {formatCount(count)}
        </span>
      )}
    </ComboboxPrimitive.Item>
  );
}

/**
 * Announces changes to screen readers, like "Loading authors…". Renders a `<div>` element with
 * `role="status"`. Keep it rendered, only change what's in it. Add the `sr-only` class for text
 * that's only for screen readers, so the list doesn't move.
 */
function CurveFilterSearchStatus({ className, ...props }: ComboboxPrimitive.Status.Props) {
  return (
    <ComboboxPrimitive.Status
      data-slot="curve-filter-search-status"
      {...props}
      className={cn(styles.searchMessage, className)}
    />
  );
}

export {
  CurveFilterSearch,
  CurveFilterSearchContent,
  CurveFilterSearchField,
  CurveFilterSearchOption,
  CurveFilterSearchStatus,
};
export type {
  CurveFilterSearchContentProps,
  CurveFilterSearchFieldProps,
  CurveFilterSearchOptionProps,
  CurveFilterSearchProps,
};
