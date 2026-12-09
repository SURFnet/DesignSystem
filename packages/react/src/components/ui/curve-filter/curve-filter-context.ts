'use client';

import * as React from 'react';

import type { CheckState } from './curve-filter-tree';

// Internal: not re-exported from the barrel. `useCurveFilter` and `useCurveFilterGroup` are the
// public way in.

/** The selected values per group, by the group's `name`. */
export type CurveFilterValue = Record<string, string[]>;

export type CurveFilterChangeDetails = {
  reason: 'change' | 'remove' | 'clear';
  /** The group that changed, unless every group was cleared. */
  name?: string | undefined;
};

/** An option of a filter, with its number of results. */
export type CurveFilterItem = { value: string; label: string; count?: number | undefined };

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

export const FilterContext = React.createContext<FilterContextValue | null>(null);

export function useFilterContext(): FilterContextValue {
  const context = React.useContext(FilterContext);
  if (!context) throw new Error('CurveFilter parts must be placed within <CurveFilter>.');
  return context;
}

export type FilterGroupContextValue = {
  name: string;
  /** For labelling controls in the group. */
  legendId: string;
};

export const FilterGroupContext = React.createContext<FilterGroupContextValue | null>(null);

export type FilterOptionsContextValue = {
  expanded: boolean;
  setExpanded: (expanded: boolean) => void;
  /** Whether there are options to show or hide, so `CurveFilterShowMore` has something to toggle. */
  expandable: boolean;
  listId: string;
};

export const FilterOptionsContext = React.createContext<FilterOptionsContextValue | null>(null);

/** Set by `CurveFilterOptions` when its items have children, so every level renders like it. */
export type FilterTreeContextValue = {
  /** The leaves that are selected, directly or through a selected parent. */
  leaves: ReadonlySet<string>;
  renderItem: (item: CurveFilterOptionItem) => React.ReactNode;
  toggle: (item: CurveFilterOptionItem) => void;
};

export const FilterTreeContext = React.createContext<FilterTreeContextValue | null>(null);

/** The item `CurveFilterOption` renders in a tree, with what it needs to know about the tree. */
export type FilterTreeItemContextValue = {
  item: CurveFilterOptionItem;
  state: CheckState;
  hasResults: boolean;
  /** Leaves leave room for the toggle of their siblings that are branches. */
  reserveToggle: boolean;
};

export const FilterTreeItemContext = React.createContext<FilterTreeItemContextValue | null>(null);

/**
 * Moves focus to the element. One that can't get focus on its own, like a `<section>`, gets a
 * temporary `tabindex="-1"`, like `SkipLink` does.
 */
export function focusElement(target: HTMLElement | null): void {
  if (!target) return;
  if (target.tabIndex < 0 && !target.hasAttribute('tabindex')) {
    target.setAttribute('tabindex', '-1');
    target.addEventListener('blur', () => target.removeAttribute('tabindex'), { once: true });
  }
  target.focus();
}

/**
 * Moves focus to the option or button before a row that's about to leave the DOM, so focus isn't
 * lost with it. Hidden options in between render nothing, so it skips them.
 */
export function focusBefore(row: Element): void {
  let previous = row.previousElementSibling;
  while (previous) {
    const target = previous.matches('button')
      ? previous
      : previous.querySelector('[role=checkbox]');
    if (target instanceof HTMLElement) return target.focus();
    previous = previous.previousElementSibling;
  }
}
