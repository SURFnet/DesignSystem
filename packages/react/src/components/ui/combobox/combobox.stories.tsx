import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { comboboxContract } from '@surfnet/curve-contracts';

import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxChipsInput,
  ComboboxCollection,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxInput,
  ComboboxItem,
  ComboboxLabel,
  ComboboxList,
  ComboboxSeparator,
  ComboboxValue,
  useComboboxAnchor,
} from './combobox';

const countries = [
  'Belgium',
  'Denmark',
  'Finland',
  'France',
  'Germany',
  'Iceland',
  'Netherlands',
  'Norway',
  'Sweden',
  'United Kingdom',
];

const frameworkGroups = [
  { value: 'Frontend', items: ['React', 'Angular', 'Vue', 'Svelte'] },
  { value: 'Backend', items: ['Express', 'NestJS', 'Django', 'Rails'] },
];

const languages = ['TypeScript', 'JavaScript', 'Python', 'Rust', 'Go'];

const meta = {
  title: 'Components/Combobox',
  // Unverified: shadcn/ui WCAG 2.2 AA audit (thefrontkit, 2026).
  tags: ['a11y-gap'],
  component: Combobox,
  parameters: {
    docs: {
      description: {
        component: comboboxContract.docs.description,
      },
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=466-336&t=vT3gKkMDSpQaeqci-4',
    },
  },
  argTypes: {
    disabled: { control: 'boolean' },
  },
  args: {
    disabled: false,
  },
} satisfies Meta<typeof Combobox>;

export default meta;

type Story = StoryObj<typeof meta>;

/** A searchable, filterable select — type to filter, with a trigger and clear button. */
export const Default: Story = {
  render: (args) => (
    <Combobox {...args} items={countries}>
      <ComboboxInput placeholder="Search a country…" showClear className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No countries found.</ComboboxEmpty>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
};

/** Options organized into labelled, independently-filtered groups. */
export const Grouped: Story = {
  render: (args) => (
    <Combobox {...args} items={frameworkGroups}>
      <ComboboxInput placeholder="Search a framework…" className="w-64" />
      <ComboboxContent>
        <ComboboxEmpty>No frameworks found.</ComboboxEmpty>
        <ComboboxList>
          {(group: (typeof frameworkGroups)[number], index: number) => (
            <React.Fragment key={group.value}>
              {index > 0 && <ComboboxSeparator />}
              <ComboboxGroup items={group.items}>
                <ComboboxLabel>{group.value}</ComboboxLabel>
                <ComboboxCollection>
                  {(item: string) => (
                    <ComboboxItem key={item} value={item}>
                      {item}
                    </ComboboxItem>
                  )}
                </ComboboxCollection>
              </ComboboxGroup>
            </React.Fragment>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
};

/** Multi-select with removable chips, anchored to the chips row instead of the input. */
export const Multiple: Story = {
  render: function MultipleCombobox(args) {
    const anchor = useComboboxAnchor();
    return (
      <Combobox disabled={args.disabled} items={languages} multiple defaultValue={['TypeScript']}>
        <div ref={anchor}>
          <ComboboxChips>
            <ComboboxValue>
              {(value: string[]) => (
                <>
                  {value.map((language) => (
                    <ComboboxChip key={language} removeLabel={`Remove ${language}`}>
                      {language}
                    </ComboboxChip>
                  ))}
                  <ComboboxChipsInput placeholder="Add a language…" />
                </>
              )}
            </ComboboxValue>
          </ComboboxChips>
        </div>
        <ComboboxContent anchor={anchor}>
          <ComboboxEmpty>No languages found.</ComboboxEmpty>
          <ComboboxList>
            {(item: string) => (
              <ComboboxItem key={item} value={item}>
                {item}
              </ComboboxItem>
            )}
          </ComboboxList>
        </ComboboxContent>
      </Combobox>
    );
  },
};

/** Disabled state — the input, trigger, and clear button all ignore interaction. */
export const Disabled: Story = {
  args: { disabled: true },
  render: (args) => (
    <Combobox {...args} items={countries} defaultValue="Netherlands">
      <ComboboxInput placeholder="Search a country…" showClear className="w-64" />
      <ComboboxContent>
        <ComboboxList>
          {(item: string) => (
            <ComboboxItem key={item} value={item}>
              {item}
            </ComboboxItem>
          )}
        </ComboboxList>
      </ComboboxContent>
    </Combobox>
  ),
};
