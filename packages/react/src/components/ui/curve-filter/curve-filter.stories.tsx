import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { MagnifyingGlassIcon } from '@phosphor-icons/react';
import { curveFilterContract } from '@surfnet/curve-contracts';
import { expect } from 'storybook/test';

import {
  ComboboxChip,
  ComboboxChipsInput,
  ComboboxEmpty,
  ComboboxList,
  ComboboxValue,
} from '@/components/ui/combobox';

import {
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
  type CurveFilterItem,
  type CurveFilterOptionItem,
  type CurveFilterValue,
} from './curve-filter';
import {
  CurveFilterSearch,
  CurveFilterSearchContent,
  CurveFilterSearchField,
  CurveFilterSearchOption,
} from './curve-filter-search';
import {
  CurveFilterSheet,
  CurveFilterSheetBody,
  CurveFilterSheetClose,
  CurveFilterSheetContent,
  CurveFilterSheetFooter,
  CurveFilterSheetHeader,
  CurveFilterSheetTrigger,
} from './curve-filter-sheet';

const meta = {
  title: 'Components/CurveFilter',
  component: CurveFilter,
  subcomponents: {
    CurveFilterGroup,
    CurveFilterLegend,
    CurveFilterTrigger,
    CurveFilterPanel,
    CurveFilterOptions,
    CurveFilterOption,
    CurveFilterShowMore,
    CurveFilterResultCount,
    CurveFilterSkipLink,
    CurveFilterChips,
    CurveFilterChip,
    CurveFilterClear,
    CurveFilterCount,
  } as Record<string, React.ComponentType<unknown>>,
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component: curveFilterContract.docs.description,
      },
    },
  },
} satisfies Meta<typeof CurveFilter>;

export default meta;

type Story = StoryObj<typeof meta>;

const types: CurveFilterOptionItem[] = [
  { value: 'article', label: 'Article', count: 7343 },
  { value: 'video', label: 'Video', count: 4120 },
  { value: 'lesson', label: 'Lesson', count: 2210 },
  { value: 'module', label: 'Module', count: 980 },
  { value: 'course', label: 'Course', count: 410 },
  { value: 'assessment', label: 'Assessment', count: 121 },
  { value: 'curriculum', label: 'Curriculum', count: 0 },
];

const languages: CurveFilterOptionItem[] = [
  { value: 'nl', label: 'Dutch', count: 1203 },
  { value: 'en', label: 'English', count: 228 },
];

const themes: CurveFilterOptionItem[] = [
  {
    value: 'science',
    label: 'Science and technology',
    children: [
      { value: 'physics', label: 'Physics', count: 310 },
      { value: 'chemistry', label: 'Chemistry', count: 120 },
      { value: 'astronomy', label: 'Astronomy', count: 0 },
    ],
  },
  {
    value: 'care',
    label: 'Health and welfare',
    children: [
      { value: 'nursing', label: 'Nursing', count: 69 },
      {
        value: 'social-work',
        label: 'Social work',
        children: [
          { value: 'youth', label: 'Youth care', count: 14 },
          { value: 'elderly', label: 'Elderly care', count: 9 },
        ],
      },
    ],
  },
  { value: 'other', label: 'Other', count: 40 },
];

const groups = [
  { name: 'type', label: 'Type', options: types },
  { name: 'language', label: 'Language', options: languages },
  { name: 'theme', label: 'Theme', options: themes },
];

const formatCount = (count: number) => count.toLocaleString('en-GB');

function renderOption(item: CurveFilterOptionItem) {
  return (
    <CurveFilterOption value={item.value} count={item.count}>
      {item.label}
    </CurveFilterOption>
  );
}

/** Finds the label of a value, also in a tree. */
function labelOf(options: CurveFilterOptionItem[], value: string): string | undefined {
  for (const option of options) {
    if (option.value === value) return option.label;
    const label = labelOf(option.children ?? [], value);
    if (label) return label;
  }
  return undefined;
}

/** A collapsible group with more options than it shows, a fixed group and a tree. */
function Groups() {
  return (
    <>
      <CurveFilterGroup name="type">
        <CurveFilterLegend>
          <CurveFilterTrigger>Type</CurveFilterTrigger>
        </CurveFilterLegend>
        <CurveFilterPanel>
          <CurveFilterOptions items={types} showMore={<CurveFilterShowMore />}>
            {renderOption}
          </CurveFilterOptions>
        </CurveFilterPanel>
        <CurveFilterSkipLink />
      </CurveFilterGroup>

      <CurveFilterGroup name="language">
        <CurveFilterLegend>Language</CurveFilterLegend>
        <CurveFilterOptions items={languages}>{renderOption}</CurveFilterOptions>
        <CurveFilterSkipLink />
      </CurveFilterGroup>

      <CurveFilterGroup name="theme">
        <CurveFilterLegend>
          <CurveFilterTrigger>Theme</CurveFilterTrigger>
        </CurveFilterLegend>
        <CurveFilterPanel>
          <CurveFilterOptions items={themes}>{renderOption}</CurveFilterOptions>
        </CurveFilterPanel>
        <CurveFilterSkipLink />
      </CurveFilterGroup>
    </>
  );
}

/** A chip per group with its selected values. */
function Chips() {
  const { value } = useCurveFilter();
  return (
    <CurveFilterChips>
      {groups.map((group) => {
        const selected = value[group.name];
        if (!selected) return null;
        const labels = selected.map((item) => labelOf(group.options, item) ?? item).join(', ');
        return (
          <CurveFilterChip key={group.name} name={group.name}>
            {group.label}: <strong>{labels}</strong>
          </CurveFilterChip>
        );
      })}
    </CurveFilterChips>
  );
}

/** Fewer results with every selected value, like a search would return. */
function useResults() {
  const { count } = useCurveFilter();
  return `${formatCount(Math.round(1431 / (count + 1)))} results`;
}

function Results() {
  return (
    <h2 className="text-xl font-semibold">
      <CurveFilterResultCount>{useResults()}</CurveFilterResultCount>
    </h2>
  );
}

function Example({ defaultValue }: { defaultValue?: CurveFilterValue }) {
  return (
    <CurveFilter defaultValue={defaultValue} resultsId="results" formatCount={formatCount}>
      <div className="flex items-start gap-10">
        <aside aria-label="Filters" className="flex w-80 shrink-0 flex-col gap-6">
          <div className="flex items-center justify-between">
            {/* Indented like the group titles, so they line up */}
            <h2 className="px-2 text-xl font-semibold">
              Filters <CurveFilterCount />
            </h2>
            <CurveFilterClear />
          </div>
          <Groups />
        </aside>
        <section id="results" aria-label="Results" className="flex min-w-0 flex-col gap-2">
          <Results />
          <Chips />
        </section>
      </div>
    </CurveFilter>
  );
}

/**
 * Filter groups that share one state with the chips above the results. `CurveFilterCount` shows
 * the number of selected values, and `CurveFilterResultCount` in the heading of the results lets
 * screen readers announce the number of results when a filter changes it.
 */
export const Default: Story = {
  render: () => <Example />,
};

/** With selected values: a chip per group, and a clear button. */
export const WithSelection: Story = {
  render: () => <Example defaultValue={{ type: ['video', 'lesson'], language: ['nl'] }} />,
};

/** A selected option beyond `visibleCount` stays visible below the Show more button. */
export const SelectedHiddenOption: Story = {
  render: () => <Example defaultValue={{ type: ['assessment'] }} />,
};

/**
 * Items with `children` make a tree, of any depth. A branch is checked when everything under it
 * is, and mixed when some is. A selected branch is one value, and covers everything under it.
 */
export const Tree: Story = {
  render: () => (
    <CurveFilter defaultValue={{ theme: ['physics', 'social-work'] }} formatCount={formatCount}>
      <div className="w-80">
        <CurveFilterGroup name="theme">
          <CurveFilterLegend>Theme</CurveFilterLegend>
          <CurveFilterOptions items={themes}>{renderOption}</CurveFilterOptions>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
  ),
};

/**
 * Checking a parent checks everything under it. Unchecking one of its children then makes the
 * parent mixed: it shows a dash, and screen readers hear "mixed".
 */
export const TreeSelection: Story = {
  render: () => (
    <CurveFilter formatCount={formatCount}>
      <div className="w-80">
        <CurveFilterGroup name="theme">
          <CurveFilterLegend>Theme</CurveFilterLegend>
          <CurveFilterOptions items={themes}>{renderOption}</CurveFilterOptions>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
  ),
  play: async ({ canvas, userEvent }) => {
    const parent = canvas.getByRole('checkbox', { name: 'Science and technology' });
    await userEvent.click(canvas.getByRole('button', { name: 'Science and technology' }));
    await userEvent.click(parent);
    await expect(parent).toBeChecked();
    await expect(canvas.getByRole('checkbox', { name: 'Chemistry' })).toBeChecked();

    await userEvent.click(canvas.getByRole('checkbox', { name: 'Physics' }));
    await expect(canvas.getByRole('checkbox', { name: 'Physics' })).not.toBeChecked();
    await expect(parent).toHaveAttribute('aria-checked', 'mixed');
  },
};

/**
 * A group with `CurveFilterTrigger` in its legend and its options in `CurveFilterPanel` can be
 * collapsed. Use `onOpenChange` to load the options only when the group opens.
 */
export const CollapsibleGroup: Story = {
  render: () => (
    <CurveFilter>
      <div className="w-80">
        <CurveFilterGroup name="language" defaultOpen={false}>
          <CurveFilterLegend>
            <CurveFilterTrigger>Language</CurveFilterTrigger>
          </CurveFilterLegend>
          <CurveFilterPanel>
            <CurveFilterOptions items={languages}>{renderOption}</CurveFilterOptions>
          </CurveFilterPanel>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
  ),
};

/** Without `CurveFilterTrigger` and `CurveFilterPanel`, a group's options are always shown. */
export const FixedGroup: Story = {
  render: () => (
    <CurveFilter>
      <div className="w-80">
        <CurveFilterGroup name="language">
          <CurveFilterLegend>Language</CurveFilterLegend>
          <CurveFilterOptions items={languages}>{renderOption}</CurveFilterOptions>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
  ),
};

function SheetExample({ defaultOpen }: { defaultOpen?: boolean }) {
  const results = useResults();
  return (
    <CurveFilterSheet defaultOpen={defaultOpen}>
      <CurveFilterSheetTrigger>
        Filters <CurveFilterCount />
      </CurveFilterSheetTrigger>
      <CurveFilterSheetContent>
        <CurveFilterSheetHeader>
          Filters <CurveFilterCount />
        </CurveFilterSheetHeader>
        <CurveFilterSheetBody>
          <div className="flex flex-col gap-6">
            <Groups />
          </div>
          {/* Screen readers ignore the page behind the sheet, so it announces the results itself */}
          <CurveFilterResultCount className="sr-only">{results}</CurveFilterResultCount>
        </CurveFilterSheetBody>
        <CurveFilterSheetFooter>
          <CurveFilterClear />
          <CurveFilterSheetClose>Show {results}</CurveFilterSheetClose>
        </CurveFilterSheetFooter>
      </CurveFilterSheetContent>
    </CurveFilterSheet>
  );
}

/**
 * For small screens: the same groups in a sheet. Changes apply right away, so closing the sheet is
 * enough to see the results. Screen readers ignore the page behind the sheet, so add a
 * `CurveFilterResultCount` in the sheet too, visually hidden with `sr-only`.
 */
export const Sheet: Story = {
  render: () => (
    <CurveFilter defaultValue={{ language: ['nl'] }} resultsId="results" formatCount={formatCount}>
      <SheetExample />
      <section id="results" aria-label="Results" />
    </CurveFilter>
  ),
};

/** The sheet, open. */
export const SheetOpen: Story = {
  tags: ['visual-fullpage'],
  parameters: {
    docs: { story: { inline: false, height: 640 } },
  },
  render: () => (
    <CurveFilter defaultValue={{ language: ['nl'] }} resultsId="results" formatCount={formatCount}>
      <SheetExample defaultOpen />
      <section id="results" aria-label="Results" />
    </CurveFilter>
  ),
};

const authors: CurveFilterItem[] = [
  'Anna de Jong',
  'Bram Jansen',
  'Daan de Vries',
  'Eva van Dijk',
  'Fleur Bakker',
  'Jan Visser',
  'Lotte Smit',
  'Noah Mulder',
].map((label, index) => ({ value: `author-${index + 1}`, label, count: 40 - index * 5 }));

/**
 * For long lists, like authors. Move through the matches with the arrow keys while typing and
 * select them with Enter. The selection shows as chips in the field.
 */
export const Search: Story = {
  parameters: {
    // Focus stays in the input, and the arrow keys scroll its list, so the list needn't be focusable
    a11y: { config: { rules: [{ id: 'scrollable-region-focusable', enabled: false }] } },
  },
  render: () => (
    <CurveFilter defaultValue={{ author: ['author-2'] }} formatCount={formatCount}>
      <div className="w-80">
        <CurveFilterGroup name="author">
          <CurveFilterLegend>Author</CurveFilterLegend>
          <CurveFilterSearch items={authors}>
            <CurveFilterSearchField icon={<MagnifyingGlassIcon />}>
              <ComboboxValue>
                {(selected: CurveFilterItem[]) =>
                  selected.map((item) => <ComboboxChip key={item.value}>{item.label}</ComboboxChip>)
                }
              </ComboboxValue>
              <ComboboxChipsInput placeholder="Search authors…" aria-label="Author" />
            </CurveFilterSearchField>
            <CurveFilterSearchContent>
              <ComboboxEmpty>No authors found</ComboboxEmpty>
              <ComboboxList aria-label="Authors">
                {(item: CurveFilterItem) => (
                  <CurveFilterSearchOption key={item.value} value={item} />
                )}
              </ComboboxList>
            </CurveFilterSearchContent>
          </CurveFilterSearch>
        </CurveFilterGroup>
      </div>
    </CurveFilter>
  ),
};
