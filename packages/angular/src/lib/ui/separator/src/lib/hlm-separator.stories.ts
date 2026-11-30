import { type Meta, type StoryObj, argsToTemplate, moduleMetadata } from '@storybook/angular';
import { separatorContract } from '@surfnet/curve-contracts';
import { HlmSeparator, HlmSeparatorImports } from '..';

const meta: Meta<HlmSeparator> = {
  title: 'Components/Separator',
  component: HlmSeparator,
  decorators: [
    moduleMetadata({
      imports: [HlmSeparatorImports],
    }),
  ],
  parameters: {
    docs: {
      description: {
        component: separatorContract.docs.description,
      },
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=118-2682',
    },
  },
  argTypes: {
    orientation: {
      control: 'inline-radio',
      options: separatorContract.props.orientations,
      description: separatorContract.props.orientations
        .map(
          (orientation) =>
            `\`${orientation}\` — ${separatorContract.docs.orientations[orientation]}`,
        )
        .join('\n\n'),
      table: {
        defaultValue: { summary: separatorContract.defaults.orientations },
      },
    },
  },
  args: {
    orientation: separatorContract.defaults.orientations,
  },
};

export default meta;
type Story = StoryObj<HlmSeparator>;

/** Interactive playground — flip `orientation` in the controls to see both directions. */
export const Default: Story = {
  render: ({ ...args }) => ({
    props: args,
    template: `
			<div class="
				{{orientation === 'vertical'
					? 'flex h-5 items-center gap-3 text-sm'
					: 'flex w-72 flex-col gap-3 text-sm'
				}}"
			>
				<span>One</span>
 				<hlm-separator ${argsToTemplate(args)} />
				<span>Two</span>
			</div>
		`,
  }),
};

/** A horizontal divider between stacked blocks of text. */
export const Horizontal: Story = {
  args: { orientation: 'horizontal' },
  render: (args) => ({
    props: args,
    template: `
			<div class="w-72">
				<p class="text-sm">Curve</p>
				<hlm-separator ${argsToTemplate(args)} class="my-3" />
				<p class="text-sm text-foreground-subtle">Components for React and Angular.</p>
			</div>
		`,
  }),
};

/** A vertical divider between inline items. */
export const Vertical: Story = {
  args: { orientation: 'vertical' },
  render: (args) => ({
    props: args,
    template: `
			<div class="flex h-5 items-center gap-3 text-sm">
				<span>Docs</span>
				<hlm-separator ${argsToTemplate(args)} />
				<span>Source</span>
				<hlm-separator ${argsToTemplate(args)} />
				<span>Storybook</span>
			</div>
		`,
  }),
};
