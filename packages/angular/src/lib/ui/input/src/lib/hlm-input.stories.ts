import {
  FormControl,
  FormGroup,
  FormsModule,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { argsToTemplate, type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';
import { inputContract } from '@surfnet/curve-contracts';
import { storyText } from '@surfnet/curve-storybook-config';
import { HlmInput, HlmInputImports } from '..';
import { HlmButton, HlmFieldImports, HlmLabel } from '../../../../../public-api';

/** Native `<input>` attributes the stories expose as controls, on top of HlmInput's own inputs. */
type InputArgs = HlmInput & {
  type: string;
  placeholder: string;
  disabled: boolean;
  /** Story-only: drives the wrapping `hlmField optional`. */
  optional: boolean;
};

const meta: Meta<InputArgs> = {
  title: 'Components/Input',
  // Unverified: shadcn/ui WCAG 2.2 AA audit (thefrontkit, 2026).
  tags: ['a11y-minor'],
  component: HlmInput,
  decorators: [
    moduleMetadata({
      imports: [
        HlmInputImports,
        HlmFieldImports,
        HlmLabel,
        HlmButton,
        FormsModule,
        ReactiveFormsModule,
      ],
    }),
  ],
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
        'Fields are required by default (`aria-required="true"`). Story control for the wrapping `hlmField optional`: the label gets "(optioneel)" and the control drops `aria-required`.',
      table: { defaultValue: { summary: 'false' } },
    },
  },
  args: {
    type: 'text',
    placeholder: 'Type something…',
    disabled: false,
    optional: false,
  },
};

export default meta;
type Story = StoryObj<InputArgs>;

/** The default input with its label — tweak it via the controls; toggle `optional` to see the label suffix. */
export const Default: Story = {
  render: (args, { globals }) => ({
    props: { ...args, label: storyText(globals, { en: 'Name', nl: 'Naam' }) },
    template: `
			<div hlmField class="w-72" [optional]="optional">
				<label hlmFieldLabel for="input-default">{{ label }}</label>
				<input hlmInput id="input-default" ${argsToTemplate(args, { exclude: ['optional'] })} />
			</div>
    `,
  }),
};

/** Common input types side by side. */
export const Types: Story = {
  parameters: { controls: { disable: true } },
  render: () => ({
    template: `
			<div class="flex w-72 flex-col gap-3">
				<input hlmInput type="text" placeholder="Text" />
				<input hlmInput type="email" placeholder="Email" />
				<input hlmInput type="password" placeholder="Password" />
				<input hlmInput type="search" placeholder="Search" />
			</div>
		`,
  }),
};

/** Disabled state. */
export const Disabled: Story = {
  args: { disabled: true, placeholder: 'Disabled' },
  argTypes: { optional: { table: { disable: true } } },
  render: (args) => ({
    props: args,
    template: `
    	<input aria-label="Email" class="w-72" hlmInput ${argsToTemplate(args, { exclude: ['optional'] })}/>
    `,
  }),
};

/** Invalid state: a required field left empty, and an email field filled in with a faulty value, each show their error message (from microcopy). */
export const Invalid: Story = {
  args: { placeholder: '' },
  argTypes: { disabled: { table: { disable: true } } },
  render: (args, { globals }) => {
    const form = new FormGroup({
      name: new FormControl('', { validators: [Validators.required] }),
      email: new FormControl('test.example.com', {
        validators: [Validators.required, Validators.email],
      }),
    });
    form.markAllAsTouched();

    return {
      props: {
        ...args,
        form,
        nameLabel: storyText(globals, { en: 'Name', nl: 'Naam' }),
        emailLabel: storyText(globals, { en: 'Email', nl: 'E-mail' }),
      },
      template: `
				<form [formGroup]="form" class="flex w-full max-w-md flex-col gap-3">
					<div hlmField class="w-72" [optional]="optional">
						<label hlmFieldLabel for="invalid-name">{{ nameLabel }}</label>
						<input hlmInput formControlName="name" id="invalid-name" ${argsToTemplate(args, { include: ['type', 'placeholder'] })} />
						<hlm-field-error />
					</div>
					<div hlmField class="w-72" [optional]="optional">
						<label hlmFieldLabel for="invalid-email">{{ emailLabel }}</label>
						<input hlmInput formControlName="email" id="invalid-email" type="email" />
						<hlm-field-error />
					</div>
				</form>
			`,
    };
  },
};
