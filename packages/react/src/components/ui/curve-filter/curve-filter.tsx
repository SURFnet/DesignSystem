'use client';

import * as React from 'react';
import { CheckboxGroup } from '@base-ui/react/checkbox-group';
import { Collapsible } from '@base-ui/react/collapsible';
import { Fieldset } from '@base-ui/react/fieldset';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { CaretDownIcon, CaretRightIcon, XIcon } from '@phosphor-icons/react';

import { useMicrocopy } from '@/lib/microcopy';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { SkipLink } from '@/components/ui/skip-link';

import {
  FilterContext,
  FilterGroupContext,
  FilterOptionsContext,
  FilterTreeContext,
  FilterTreeItemContext,
  focusBefore,
  focusElement,
  useFilterContext,
  type CurveFilterChangeDetails,
  type CurveFilterItem,
  type CurveFilterOptionItem,
  type CurveFilterValue,
} from './curve-filter-context';
import {
  checkState,
  hasChildren,
  hasResults,
  isTree,
  selectedLeaves,
  toggleItem,
  type MixedMemory,
} from './curve-filter-tree';
import filterStyles from './curve-filter.module.css';

type FilterModuleClasses = Record<
  | 'group'
  | 'legend'
  | 'trigger'
  | 'triggerIcon'
  | 'panel'
  | 'panelContent'
  | 'options'
  | 'option'
  | 'firstLine'
  | 'optionLabel'
  | 'count'
  | 'branch'
  | 'branchRow'
  | 'branchTrigger'
  | 'branchSpacer'
  | 'branchIcon'
  | 'branchPanel'
  | 'treeLevel'
  | 'showMore'
  | 'showMoreIcon'
  | 'filterCount'
  | 'chips'
  | 'chip'
  | 'chipIcon'
  | 'srOnly'
  | 'skipLink',
  string
>;

const styles = filterStyles as FilterModuleClasses;

type CurveFilterProps = {
  value?: CurveFilterValue | undefined;
  defaultValue?: CurveFilterValue | undefined;
  onValueChange?:
    | ((value: CurveFilterValue, details: CurveFilterChangeDetails) => void)
    | undefined;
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
function CurveFilter({
  value: valueProp,
  defaultValue = {},
  onValueChange,
  resultsId,
  formatCount = String,
  children,
}: CurveFilterProps) {
  const [uncontrolled, setUncontrolled] = React.useState(defaultValue);
  const value = valueProp ?? uncontrolled;

  const setValue = (next: CurveFilterValue, details: CurveFilterChangeDetails) => {
    // Groups without selected values are left out, so `{}` means nothing is selected
    const cleaned = Object.fromEntries(Object.entries(next).filter(([, items]) => items.length));
    setUncontrolled(cleaned);
    onValueChange?.(cleaned, details);
  };

  return (
    <FilterContext.Provider value={{ value, setValue, resultsId, formatCount }}>
      {children}
    </FilterContext.Provider>
  );
}

type UseCurveFilterResult = {
  value: CurveFilterValue;
  /** The number of selected values in every group, like in "Filters (3)". */
  count: number;
  /** The `formatCount` of `CurveFilter`, for showing counts in a filter of your own. */
  formatCount: (count: number) => React.ReactNode;
};

/** The selected values of every group in `CurveFilter`, for rendering chips or a count. */
function useCurveFilter(): UseCurveFilterResult {
  const { value, formatCount } = useFilterContext();
  const count = Object.values(value).reduce((total, items) => total + items.length, 0);
  return { value, count, formatCount };
}

type UseCurveFilterGroupResult = {
  name: string;
  value: string[];
  setValue: (value: string[]) => void;
};

/**
 * The values of the nearest `CurveFilterGroup`, for building your own kind of filter, like a
 * combobox or a range, or showing the number of selected values.
 */
function useCurveFilterGroup(): UseCurveFilterGroupResult {
  const { value, setValue } = useFilterContext();
  const group = React.useContext(FilterGroupContext);
  if (!group) throw new Error('useCurveFilterGroup must be used within <CurveFilterGroup>.');
  const { name } = group;

  return {
    name,
    value: value[name] ?? [],
    setValue: (next) => setValue({ ...value, [name]: next }, { reason: 'change', name }),
  };
}

type CurveFilterGroupProps = Fieldset.Root.Props &
  Pick<Collapsible.Root.Props, 'open' | 'defaultOpen' | 'onOpenChange'> & {
    /** The key of this filter's values in `CurveFilter`. */
    name: string;
  };

/**
 * Groups a legend with the options of one filter. Renders a `<fieldset>` element. It can collapse
 * when you add `CurveFilterTrigger` and `CurveFilterPanel`, otherwise it's always open.
 */
function CurveFilterGroup({
  name,
  open,
  defaultOpen = true,
  onOpenChange,
  className,
  ...props
}: CurveFilterGroupProps) {
  const legendId = React.useId();
  return (
    <FilterGroupContext.Provider value={{ name, legendId }}>
      <Collapsible.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
        render={
          <Fieldset.Root
            data-slot="curve-filter-group"
            {...props}
            className={cn(styles.group, className)}
          />
        }
      />
    </FilterGroupContext.Provider>
  );
}

/**
 * The title of a group, which also labels its fieldset. Renders a `<div>` element. Put a
 * `CurveFilterTrigger` in it to make the group collapsible.
 */
function CurveFilterLegend({ className, ...props }: Fieldset.Legend.Props) {
  const group = React.useContext(FilterGroupContext);
  return (
    <Fieldset.Legend
      data-slot="curve-filter-legend"
      id={group?.legendId}
      {...props}
      className={cn(styles.legend, className)}
    />
  );
}

/** Opens and closes the group's `CurveFilterPanel`. Renders a `<button>` element with a caret. */
function CurveFilterTrigger({ className, children, ...props }: Collapsible.Trigger.Props) {
  return (
    <Collapsible.Trigger
      data-slot="curve-filter-trigger"
      {...props}
      className={cn(styles.trigger, className)}
    >
      {children}
      <CaretDownIcon className={styles.triggerIcon} aria-hidden />
    </Collapsible.Trigger>
  );
}

/** The content of a collapsible group, like its options. Renders a `<div>` element. */
function CurveFilterPanel({ className, children, ...props }: Collapsible.Panel.Props) {
  return (
    <Collapsible.Panel
      data-slot="curve-filter-panel"
      {...props}
      className={cn(styles.panel, className)}
    >
      <div className={styles.panelContent}>{children}</div>
    </Collapsible.Panel>
  );
}

type CurveFilterOptionsProps = Omit<
  CheckboxGroup.Props,
  'value' | 'defaultValue' | 'onValueChange' | 'allValues' | 'children'
> & {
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
function CurveFilterOptions(props: CurveFilterOptionsProps) {
  return isTree(props.items) ? <TreeOptions {...props} /> : <FlatOptions {...props} />;
}

/** An option after `CurveFilterShowMore`, which grows and shrinks like `CurveFilterPanel`. */
function CollapsibleOption({
  open,
  value,
  children,
}: {
  /** Shown when the options are expanded, or when this one is selected. */
  open: boolean;
  value: string;
  children: React.ReactNode;
}) {
  // It's the row of the option for the focus handling, so it has its `data-value`
  return (
    <Collapsible.Root open={open} data-slot="curve-filter-more-item" data-value={value}>
      <Collapsible.Panel className={styles.panel}>{children}</Collapsible.Panel>
    </Collapsible.Root>
  );
}

/** The options of `CurveFilterOptions` when none of the items has children. */
function FlatOptions({
  items,
  visibleCount = 5,
  showMore,
  className,
  children,
  ...props
}: CurveFilterOptionsProps) {
  const { value, setValue } = useCurveFilterGroup();
  const listId = React.useId();
  const [expanded, setExpanded] = React.useState(false);
  const rest = items.slice(visibleCount);
  const hasUnselected = rest.some((item) => !value.includes(item.value));

  // Selected options stay visible, so you can always see what's selected
  const expandable = hasUnselected || (expanded && rest.length > 0);

  // Unselecting a selected option that follows the button hides it, and its focus with it
  const handleValueChange = (next: string[]) => {
    const row = document.activeElement?.closest('[data-slot="curve-filter-more-item"]');
    const removedFromRest = rest.some(
      (item) => value.includes(item.value) && !next.includes(item.value),
    );
    if (!expanded && removedFromRest && row) focusBefore(row);
    setValue(next);
  };

  return (
    <FilterOptionsContext.Provider value={{ expanded, setExpanded, expandable, listId }}>
      <CheckboxGroup
        {...props}
        id={listId}
        data-slot="curve-filter-options"
        value={value}
        onValueChange={handleValueChange}
        className={cn(styles.options, className)}
      >
        {items.slice(0, visibleCount).map((item) => (
          <React.Fragment key={item.value}>{children(item)}</React.Fragment>
        ))}
        {showMore}
        {rest.map((item) => (
          <CollapsibleOption
            key={item.value}
            open={expanded || value.includes(item.value)}
            value={item.value}
          >
            {children(item)}
          </CollapsibleOption>
        ))}
      </CheckboxGroup>
    </FilterOptionsContext.Provider>
  );
}

/** The options of `CurveFilterOptions` when an item has children. */
function TreeOptions({
  items,
  visibleCount = 5,
  showMore,
  className,
  children,
  ...props
}: CurveFilterOptionsProps) {
  const { value, setValue } = useCurveFilterGroup();
  const listId = React.useId();
  const [expanded, setExpanded] = React.useState(false);
  const leaves = selectedLeaves(items, value);

  // Remembers for each branch what was checked before its parent checkbox checked everything
  const memories = React.useRef(new Map<string, MixedMemory>());

  const rest = items.slice(visibleCount);
  const isSelected = (item: CurveFilterOptionItem, set: ReadonlySet<string> = leaves) =>
    checkState(item, set) !== 'unchecked';
  const hasUnselected = rest.some((item) => !isSelected(item));

  // Selected options, and branches with selected options, stay visible
  const expandable = hasUnselected || (expanded && rest.length > 0);

  const toggle = (item: CurveFilterOptionItem) => {
    const { selected: next, memory } = toggleItem(
      items,
      value,
      item,
      memories.current.get(item.value),
    );
    if (memory) memories.current.set(item.value, memory);
    else memories.current.delete(item.value);

    // While collapsed, unchecking an option below the button hides it, and its focus with it
    const nextLeaves = selectedLeaves(items, next);
    const removed = rest.filter((other) => isSelected(other) && !isSelected(other, nextLeaves));
    const row = document.activeElement?.closest('[data-slot="curve-filter-options"] > *');
    const isRemoved = removed.some((other) => row?.getAttribute('data-value') === other.value);
    if (!expanded && row && isRemoved) focusBefore(row);

    setValue(next);
  };

  return (
    <FilterOptionsContext.Provider value={{ expanded, setExpanded, expandable, listId }}>
      <FilterTreeContext.Provider value={{ leaves, renderItem: children, toggle }}>
        <TreeLevel
          {...props}
          id={listId}
          data-slot="curve-filter-options"
          items={items}
          visibleItems={items.slice(0, visibleCount)}
          showMore={showMore}
          moreItems={rest}
          className={cn(styles.options, className)}
        />
      </FilterTreeContext.Provider>
    </FilterOptionsContext.Provider>
  );
}

type TreeLevelProps = Omit<
  CheckboxGroup.Props,
  'value' | 'defaultValue' | 'onValueChange' | 'allValues' | 'children'
> & {
  /** Every item of the level, which the checkboxes of the group are for. */
  items: CurveFilterOptionItem[];
  /** The items rendered before `showMore`. Defaults to `items`. */
  visibleItems?: CurveFilterOptionItem[] | undefined;
  showMore?: React.ReactNode;
  /** The items rendered after `showMore`, shown when expanded or selected. */
  moreItems?: CurveFilterOptionItem[] | undefined;
};

/**
 * Renders one level of a tree as a `CheckboxGroup`, gives each item its tree context, and maps a
 * change of the group to the item that was toggled.
 */
function TreeLevel({
  items,
  visibleItems = items,
  showMore,
  moreItems = [],
  ...props
}: TreeLevelProps) {
  const tree = React.useContext(FilterTreeContext);
  if (!tree) throw new Error('A tree level must be placed within <CurveFilterOptions>.');
  const expanded = React.useContext(FilterOptionsContext)?.expanded ?? false;

  const reserveToggle = items.some(hasChildren);
  const checked = items
    .filter((item) => checkState(item, tree.leaves) === 'checked')
    .map((item) => item.value);

  const handleValueChange = (next: string[]) => {
    const changed = items.find(
      (item) => checked.includes(item.value) !== next.includes(item.value),
    );
    if (changed) tree.toggle(changed);
  };

  const renderItem = (item: CurveFilterOptionItem) => (
    <FilterTreeItemContext.Provider
      value={{
        item,
        state: checkState(item, tree.leaves),
        hasResults: hasResults(item),
        reserveToggle,
      }}
    >
      {tree.renderItem(item)}
    </FilterTreeItemContext.Provider>
  );

  return (
    <CheckboxGroup
      {...props}
      data-reserve-toggle={reserveToggle || undefined}
      value={checked}
      onValueChange={handleValueChange}
    >
      {visibleItems.map((item) => (
        <React.Fragment key={item.value}>{renderItem(item)}</React.Fragment>
      ))}
      {showMore}
      {moreItems.map((item) => (
        <CollapsibleOption
          key={item.value}
          open={expanded || checkState(item, tree.leaves) !== 'unchecked'}
          value={item.value}
        >
          {renderItem(item)}
        </CollapsibleOption>
      ))}
    </CheckboxGroup>
  );
}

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
function CurveFilterOption({
  value,
  count,
  disabled,
  className,
  children,
  ref,
  ...props
}: CurveFilterOptionProps) {
  const { formatCount } = useFilterContext();
  const group = useCurveFilterGroup();
  const tree = React.useContext(FilterTreeItemContext);
  const selected = tree ? tree.state !== 'unchecked' : group.value.includes(value);
  const noResults = tree ? !tree.hasResults : count === 0;
  const isDisabled = disabled ?? (noResults && !selected);
  const labelId = React.useId();
  const countId = React.useId();
  const describedBy = count === undefined ? undefined : countId;
  const branch = tree && hasChildren(tree.item) ? tree.item : undefined;
  // Only read once, so Base UI doesn't warn that an uncontrolled default changed
  const [defaultOpen] = React.useState(() => tree?.state !== 'unchecked');

  const row = (
    <label
      data-slot="curve-filter-option"
      data-value={branch ? undefined : value}
      {...props}
      ref={ref}
      className={cn(styles.option, className)}
      data-disabled={isDisabled || undefined}
    >
      <Checkbox
        className={styles.firstLine}
        value={value}
        indeterminate={tree?.state === 'indeterminate'}
        disabled={isDisabled}
        aria-labelledby={labelId}
        aria-describedby={describedBy}
      />
      <span id={labelId} data-slot="curve-filter-option-label" className={styles.optionLabel}>
        {children}
      </span>
      {count !== undefined && (
        <span id={countId} data-slot="curve-filter-option-count" className={styles.count}>
          {formatCount(count)}
        </span>
      )}
    </label>
  );

  if (!branch) {
    return tree?.reserveToggle ? (
      <div data-slot="curve-filter-branch-row" data-value={value} className={styles.branchRow}>
        <span aria-hidden data-slot="curve-filter-branch-spacer" className={styles.branchSpacer} />
        {row}
      </div>
    ) : (
      row
    );
  }

  return (
    <Collapsible.Root
      defaultOpen={defaultOpen}
      data-slot="curve-filter-branch"
      data-value={value}
      className={styles.branch}
    >
      <div data-slot="curve-filter-branch-row" className={styles.branchRow}>
        <Collapsible.Trigger
          data-slot="curve-filter-branch-trigger"
          aria-labelledby={labelId}
          className={styles.branchTrigger}
        >
          <CaretRightIcon
            data-slot="curve-filter-branch-icon"
            className={styles.branchIcon}
            aria-hidden
          />
        </Collapsible.Trigger>
        {row}
      </div>
      <Collapsible.Panel data-slot="curve-filter-branch-panel" className={styles.branchPanel}>
        <TreeLevel
          items={branch.children}
          aria-labelledby={labelId}
          data-slot="curve-filter-branch-options"
          className={styles.treeLevel}
        />
      </Collapsible.Panel>
    </Collapsible.Root>
  );
}

type CurveFilterShowMoreState = { expanded: boolean };

type CurveFilterShowMoreProps = Omit<
  React.ComponentProps<typeof Button>,
  'children' | 'className'
> & {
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
function CurveFilterShowMore({ className, children, onClick, ...props }: CurveFilterShowMoreProps) {
  const texts = useMicrocopy();
  const context = React.useContext(FilterOptionsContext);
  if (!context) throw new Error('CurveFilterShowMore must be placed within <CurveFilterOptions>.');
  const { expanded, setExpanded, expandable, listId } = context;
  if (!expandable) return null;

  const text =
    typeof children === 'function'
      ? children({ expanded })
      : (children ?? texts[expanded ? 'curve-filter.show-less' : 'curve-filter.show-more']);

  return (
    <Button
      variant="link"
      data-slot="curve-filter-show-more"
      {...props}
      type="button"
      aria-expanded={expanded}
      aria-controls={listId}
      className={cn(styles.showMore, className)}
      onClick={(event) => {
        onClick?.(event);
        setExpanded(!expanded);
      }}
    >
      {text}
      <CaretDownIcon data-icon="inline-end" className={styles.showMoreIcon} aria-hidden />
    </Button>
  );
}

type CurveFilterCountProps = Omit<React.ComponentProps<'span'>, 'children'> & {
  /** Formats the number. Default: the `curve-filter.count` microcopy, "({count})". */
  children?: ((count: number) => React.ReactNode) | undefined;
};

/**
 * The number of selected values, like in "Filters (3)". Renders a `<span>`, or nothing when nothing
 * is selected.
 */
function CurveFilterCount({ className, children, ...props }: CurveFilterCountProps) {
  const texts = useMicrocopy();
  const { count } = useCurveFilter();
  if (count === 0) return null;
  return (
    <span data-slot="curve-filter-count" {...props} className={cn(styles.filterCount, className)}>
      {children ? children(count) : texts['curve-filter.count'].replace('{count}', String(count))}
    </span>
  );
}

type CurveFilterClearProps = React.ComponentProps<typeof Button>;

/**
 * Removes every selected value. Renders a secondary `Button`, or nothing when nothing is selected.
 * Since it disappears, focus moves to the results of `CurveFilter`, or in a sheet to the sheet
 * itself. Its text defaults to the `curve-filter.clear` microcopy, "Clear filters".
 */
function CurveFilterClear({ onClick, children, ...props }: CurveFilterClearProps) {
  const texts = useMicrocopy();
  const { value, setValue, resultsId } = useFilterContext();
  if (Object.keys(value).length === 0) return null;

  return (
    <Button
      variant="secondary"
      data-slot="curve-filter-clear"
      {...props}
      type="button"
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;
        const sheet = event.currentTarget.closest<HTMLElement>('[role="dialog"]');
        if (sheet) focusElement(sheet);
        else if (resultsId) focusElement(document.getElementById(resultsId));
        setValue({}, { reason: 'clear' });
      }}
    >
      {children ?? texts['curve-filter.clear']}
    </Button>
  );
}

/** Lines up the `CurveFilterChip`s, like above the results. Renders a `<div>` element. */
function CurveFilterChips({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="curve-filter-chips" {...props} className={cn(styles.chips, className)} />;
}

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
function CurveFilterChip({
  name,
  value: item,
  srOnlyText: srOnlyTextProp,
  className,
  children,
  onClick,
  ...props
}: CurveFilterChipProps) {
  const texts = useMicrocopy();
  const srOnlyText = srOnlyTextProp ?? texts['curve-filter.chip-remove'];
  const { value, setValue, resultsId } = useFilterContext();

  return (
    <button
      type="button"
      {...props}
      data-slot="curve-filter-chip"
      className={cn(styles.chip, className)}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented) return;

        // This chip disappears, so move focus to a neighbouring chip or the results
        const chip = event.currentTarget;
        const chips = Array.from(
          chip
            .closest('[data-slot="curve-filter-chips"]')
            ?.querySelectorAll<HTMLElement>('[data-slot="curve-filter-chip"]') ?? [],
        );
        const index = chips.indexOf(chip);
        const next = chips[index + 1] ?? chips[index - 1];
        if (next) next.focus();
        else if (resultsId) focusElement(document.getElementById(resultsId));

        const items =
          item === undefined ? [] : (value[name] ?? []).filter((selected) => selected !== item);
        setValue({ ...value, [name]: items }, { reason: 'remove', name });
      }}
    >
      <span className={styles.srOnly}>{srOnlyText} </span>
      {children}
      <XIcon className={styles.chipIcon} aria-hidden />
    </button>
  );
}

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
function CurveFilterResultCount({ render, ...props }: CurveFilterResultCountProps) {
  return useRender({
    defaultTagName: 'span',
    render,
    // Atomic, so the whole text is read when only the number changes
    props: {
      'data-slot': 'curve-filter-result-count',
      ...mergeProps<'span'>({ 'aria-live': 'polite', 'aria-atomic': true }, props),
    },
  });
}

/**
 * Skips to the results, so you don't have to tab through the other groups. Renders a `SkipLink`,
 * hidden until it gets focus. It goes to the `resultsId` of `CurveFilter`, unless you pass an
 * `href`. Place it after `CurveFilterPanel`, since the panel clips what's outside it. It's hidden in
 * `CurveFilterSheetContent`, since the results are behind the sheet. Its text defaults to the
 * `curve-filter.skip-to-results` microcopy, "Skip to results".
 */
function CurveFilterSkipLink({ href, children, ...props }: React.ComponentProps<'a'>) {
  const texts = useMicrocopy();
  const { resultsId } = useFilterContext();
  return (
    <div data-slot="curve-filter-skip-link" className={styles.skipLink}>
      <SkipLink {...props} href={href ?? (resultsId ? `#${resultsId}` : undefined)}>
        {children ?? texts['curve-filter.skip-to-results']}
      </SkipLink>
    </div>
  );
}

export {
  CurveFilter,
  CurveFilterChip,
  CurveFilterChips,
  CurveFilterClear,
  CurveFilterCount,
  CurveFilterGroup,
  CurveFilterLegend,
  CurveFilterOption,
  CurveFilterOptions,
  CurveFilterPanel,
  CurveFilterResultCount,
  CurveFilterShowMore,
  CurveFilterSkipLink,
  CurveFilterTrigger,
  useCurveFilter,
  useCurveFilterGroup,
};
export type {
  CurveFilterChangeDetails,
  CurveFilterChipProps,
  CurveFilterClearProps,
  CurveFilterCountProps,
  CurveFilterGroupProps,
  CurveFilterItem,
  CurveFilterOptionItem,
  CurveFilterOptionProps,
  CurveFilterOptionsProps,
  CurveFilterProps,
  CurveFilterResultCountProps,
  CurveFilterShowMoreProps,
  CurveFilterShowMoreState,
  CurveFilterValue,
  UseCurveFilterGroupResult,
  UseCurveFilterResult,
};
