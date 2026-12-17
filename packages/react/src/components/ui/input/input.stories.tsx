import type { ComponentProps } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { inputContract } from '@surfnet/curve-contracts';
import { storyText } from '@surfnet/curve-storybook-config';

import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { useMicrocopy } from '@/lib/microcopy';

import { Input } from './input';

/** `optional` is a story-only arg: it drives the wrapping `<Field optional>`. */
type InputArgs = ComponentProps<typeof Input> & { optional?: boolean };

const meta = {
  title: 'Components/Input',
  // Unverified: shadcn/ui WCAG 2.2 AA audit (thefrontkit, 2026).
  tags: ['a11y-minor'],
  component: Input,
  parameters: {
    docs: {
      description: {
        component: inputContract.docs.description,
      },
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=65-520',
    },
  },
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'search', 'tel', 'url'],
      description: 'The native input type.',
    },
    placeholder: { control: 'text' },
    disabled: { control: 'boolean' },
    optional: {
      control: 'boolean',
      description:
        'Fields are required by default (`aria-required="true"`). Story control for the wrapping `<Field optional>`: the label gets "(optioneel)" and the control drops `aria-required`.',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  args: {
    type: 'text',
    placeholder: 'Type something…',
    disabled: false,
    optional: false,
  },
} satisfies Meta<InputArgs>;

export default meta;

type Story = StoryObj<InputArgs>;

/** The default input with its label — tweak it via the controls; toggle `optional` to see the label suffix. */
export const Default: Story = {
  render: ({ optional, ...args }, { globals }) => (
    <Field optional={optional} className="w-72">
      <FieldLabel htmlFor="input-default">
        {storyText(globals, { en: 'Name', nl: 'Naam' })}
      </FieldLabel>
      <Input id="input-default" {...args} />
    </Field>
  ),
};

/** Common input types side by side. */
export const Types: Story = {
  parameters: { controls: { disable: true } },
  render: () => (
    <div className="flex w-72 flex-col gap-3">
      <Input type="text" placeholder="Text" />
      <Input type="email" placeholder="Email" />
      <Input type="password" placeholder="Password" />
      <Input type="search" placeholder="Search" />
    </div>
  ),
};

/** Disabled state. */
export const Disabled: Story = {
  args: { disabled: true, placeholder: 'Disabled' },
};

/** The two invalid fields; a component of its own so it can read the microcopy with a hook. */
function InvalidFields({
  optional,
  globals,
  ...args
}: InputArgs & { globals: Record<string, unknown> }) {
  const texts = useMicrocopy();

  return (
    <div className="flex w-72 flex-col gap-3">
      <Field optional={optional} data-invalid>
        <FieldLabel htmlFor="invalid-name">
          {storyText(globals, { en: 'Name', nl: 'Naam' })}
        </FieldLabel>
        <Input id="invalid-name" {...args} aria-invalid aria-describedby="invalid-name-error" />
        <FieldError id="invalid-name-error">{texts['field.error.required']}</FieldError>
      </Field>
      <Field optional={optional} data-invalid>
        <FieldLabel htmlFor="invalid-email">
          {storyText(globals, { en: 'Email', nl: 'E-mail' })}
        </FieldLabel>
        <Input
          id="invalid-email"
          type="email"
          defaultValue="test.example.com"
          aria-invalid
          aria-describedby="invalid-email-error"
        />
        <FieldError id="invalid-email-error">{texts['field.error.email']}</FieldError>
      </Field>
    </div>
  );
}

/** Invalid state: a required field left empty, and an email field filled in with a faulty value, each show their error message (from microcopy). */
export const Invalid: Story = {
  args: { placeholder: '' },
  argTypes: { disabled: { table: { disable: true } } },
  render: (args, { globals }) => <InvalidFields {...args} globals={globals} />,
};
