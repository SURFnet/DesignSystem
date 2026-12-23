import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorArrowRight, phosphorPlus } from '@ng-icons/phosphor-icons/regular';
import { argsToTemplate, moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';
import { buttonContract, type ButtonBrandName } from '@surfnet/curve-contracts';

import { HlmSpinner } from '../../../spinner/src';
import { HlmButton, HlmButtonBrandLogo } from '..';

// `disabled` is contributed by the BrnButton host directive rather than HlmButton
// itself, so widen the story args to expose it as a control.
type ButtonArgs = HlmButton & { disabled: boolean };

const meta: Meta<ButtonArgs> = {
  title: 'Components/Button',
  // Unverified: shadcn/ui WCAG 2.2 AA audit (thefrontkit, 2026).
  tags: ['a11y-minor'],
  component: HlmButton,
  decorators: [
    moduleMetadata({
      imports: [HlmButton, HlmButtonBrandLogo, HlmSpinner, NgIcon],
      providers: [provideIcons({ phosphorPlus, phosphorArrowRight })],
    }),
  ],
  parameters: {
    docs: {
      description: {
        component: buttonContract.docs.description,
      },
    },
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/pEp49benCBB2MYxWvs5A6t/Curve-Design-System?node-id=17085-177606&t=T6LHdnRRLuad5nDS-4',
    },
  },
  argTypes: {
    variant: {
      control: 'select',
      options: [...buttonContract.props.variants],
      description: 'Visual style of the button.',
      table: {
        type: {
          summary: buttonContract.props.variants.join(' | '),
        },
        defaultValue: { summary: buttonContract.defaults.variants },
      },
    },
    size: {
      control: 'select',
      options: [...buttonContract.props.sizes],
      description: 'Size of the button.',
      table: {
        type: {
          summary: buttonContract.props.sizes.join(' | '),
        },
        defaultValue: { summary: buttonContract.defaults.sizes },
      },
    },
    brand: {
      control: 'select',
      options: [...buttonContract.props.brands],
      description: 'Only with `variant="branded"`: whose colours the button uses.',
      table: {
        type: {
          summary: buttonContract.props.brands.join(' | '),
        },
        defaultValue: { summary: buttonContract.defaults.brands },
      },
    },
  },
  args: {
    variant: buttonContract.defaults.variants,
    size: buttonContract.defaults.sizes,
    disabled: false,
  },
};

export default meta;

type Story = StoryObj<ButtonArgs>;

const renderButton =
  (content: string, attrs = ''): Story['render'] =>
  (args) => ({
    props: args,
    template: `<button hlmBtn ${argsToTemplate(args)}${attrs}>${content}</button>`,
  });

/** The default button — rendered with the default args; tweak them via the controls. */
export const Default: Story = {
  render: renderButton(`Button`),
};

/** Primary brand fill — use for the single most important action on a page. */
export const DefaultVariant: Story = {
  tags: ['!autodocs'],
  args: { variant: 'default' },
  render: renderButton(`Default`, ` title="${buttonContract.docs.variants['default']}"`),
};

/** Bordered, transparent fill — secondary actions beside a primary button. */
export const Outline: Story = {
  tags: ['!autodocs'],
  args: { variant: 'outline' },
  render: renderButton(`Outline`, ` title="${buttonContract.docs.variants['outline']}"`),
};

/** Muted fill — general-purpose secondary action. */
export const Secondary: Story = {
  tags: ['!autodocs'],
  args: { variant: 'secondary' },
  render: renderButton(`Secondary`, ` title="${buttonContract.docs.variants['secondary']}"`),
};

/** No background or border — tertiary actions and icon toolbars. */
export const Ghost: Story = {
  tags: ['!autodocs'],
  args: { variant: 'ghost' },
  render: renderButton(`Ghost`, ` title="${buttonContract.docs.variants['ghost']}"`),
};

/** Solid danger fill — destructive or irreversible actions. */
export const Destructive: Story = {
  tags: ['!autodocs'],
  args: { variant: 'destructive' },
  render: renderButton(`Destructive`, ` title="${buttonContract.docs.variants['destructive']}"`),
};

/** Looks like a hyperlink — inline or contextual navigation actions. */
export const Link: Story = {
  tags: ['!autodocs'],
  args: { variant: 'link' },
  render: renderButton(`Link`, ` title="${buttonContract.docs.variants['link']}"`),
};

/** Small — secondary controls, filter bars. */
export const Sm: Story = {
  tags: ['!autodocs'],
  args: { size: 'sm' },
  render: renderButton(`Small`, ` title="${buttonContract.docs.sizes['sm']}"`),
};

/** Large — prominent calls to action. */
export const Lg: Story = {
  tags: ['!autodocs'],
  args: { size: 'lg' },
  render: renderButton(`Large`, ` title="${buttonContract.docs.sizes['lg']}"`),
};

/** Square icon-only button at the default size. */
export const Icon: Story = {
  tags: ['!autodocs'],
  args: { size: 'icon' },
  render: renderButton(
    `<ng-icon name="phosphorPlus" />`,
    ` aria-label="Add" title="${buttonContract.docs.sizes['icon']}"`,
  ),
};

/** Square icon-only button at extra-small size. */
export const IconXs: Story = {
  tags: ['!autodocs'],
  args: { size: 'icon-xs' },
  render: renderButton(
    `<ng-icon name="phosphorPlus" />`,
    ` aria-label="Add" title="${buttonContract.docs.sizes['icon-xs']}"`,
  ),
};

/** Square icon-only button at small size. */
export const IconSm: Story = {
  tags: ['!autodocs'],
  args: { size: 'icon-sm' },
  render: renderButton(
    `<ng-icon name="phosphorPlus" />`,
    ` aria-label="Add" title="${buttonContract.docs.sizes['icon-sm']}"`,
  ),
};

/** Square icon-only button at large size. */
export const IconLg: Story = {
  tags: ['!autodocs'],
  args: { size: 'icon-lg' },
  render: renderButton(
    `<ng-icon name="phosphorPlus" />`,
    ` aria-label="Add" title="${buttonContract.docs.sizes['icon-lg']}"`,
  ),
};

/**
 * Icon alongside text. Use `data-icon="inline-start"` for left alignment.
 */
export const IconLeft: Story = {
  render: renderButton(`<ng-icon name="phosphorPlus" data-icon="inline-start" /> Add item`),
};

/**
 * Icon alongside text. Use `data-icon="inline-end"` for right alignment.
 */
export const IconRight: Story = {
  args: { variant: 'secondary' },
  render: renderButton(`Continue <ng-icon name="phosphorArrowRight" data-icon="inline-end" />`),
};

/** Disabled default variant. */
export const DisabledDefault: Story = {
  tags: ['!autodocs'],
  args: { disabled: true },
  render: renderButton(`Default`),
};

/** Disabled outline variant. */
export const DisabledOutline: Story = {
  tags: ['!autodocs'],
  args: { variant: 'outline', disabled: true },
  render: renderButton(`Outline`),
};

/** Disabled secondary variant. */
export const DisabledSecondary: Story = {
  tags: ['!autodocs'],
  args: { variant: 'secondary', disabled: true },
  render: renderButton(`Secondary`),
};

/** Disabled ghost variant. */
export const DisabledGhost: Story = {
  tags: ['!autodocs'],
  args: { variant: 'ghost', disabled: true },
  render: renderButton(`Ghost`),
};

/** Disabled destructive variant. */
export const DisabledDestructive: Story = {
  tags: ['!autodocs'],
  args: { variant: 'destructive', disabled: true },
  render: renderButton(`Destructive`),
};

/** Disabled link variant. */
export const DisabledLink: Story = {
  tags: ['!autodocs'],
  args: { variant: 'link', disabled: true },
  render: renderButton(`Link`),
};

/**
 * Base UI's polymorphic `render` prop swaps the underlying element while keeping
 * the button styling — here the button renders as an anchor.
 */
export const AsLink: Story = {
  args: { variant: 'link' },
  argTypes: { disabled: { table: { disable: true } } },
  // An anchor has no `disabled`, so leave that arg out of the bindings.
  render: (args) => ({
    props: args,
    template: `<a hlmBtn ${argsToTemplate(args, { exclude: ['disabled'] })} href="https://www.surf.nl">Visit SURF</a>`,
  }),
};

/* Stand-in logos for the Branded story, from packages/storybook-config/assets/brand-logos.
   In an app, use the official logo files. */
const brandLogo = (brand: string) => `<img src="assets/brand-logos/${brand}.svg" alt="" />`;

const brandedButtons = [
  { brand: 'digid', label: 'Sign in with DigiD', loadingLabel: 'Signing in to DigiD' },
  { brand: 'eduid', label: 'Sign in with eduID', loadingLabel: 'Signing in to eduID' },
  { brand: 'app', label: 'Open application', loadingLabel: 'Opening application' },
] as const;

const brandedRow = (logo: (brand: string) => string, attrs = '', loading = false) =>
  brandedButtons
    .map(
      ({ brand, label, loadingLabel }) => `
  <button hlmBtn variant="branded" brand="${brand}"${attrs}${loading ? ` aria-label="${loadingLabel}"` : ''}>
    <span hlmBtnBrandLogo>${logo(brand)}</span>
    ${label}
  </button>`,
    )
    .join('');

const brandedStory = (brand: ButtonBrandName, label: string): Story => ({
  tags: ['!autodocs'],
  args: { variant: 'branded', brand },
  argTypes: { brand: { table: { disable: true } } },
  render: (args) => ({
    props: args,
    template: `<button hlmBtn ${argsToTemplate(args)}>
      <span hlmBtnBrandLogo>${brandLogo(brand)}</span>
      ${label}
    </button>`,
  }),
});

/** The `branded` variant in the theme's primary colour — opening an application. */
export const App: Story = brandedStory('app', 'Open application');

/** The `branded` variant in DigiD orange — signing in with DigiD. */
export const Digid: Story = brandedStory('digid', 'Sign in with DigiD');

/** The `branded` variant in eduID blue — signing in with eduID. */
export const Eduid: Story = brandedStory('eduid', 'Sign in with eduID');

/**
 * Branded buttons: a logo tile before the label, in the colours of DigiD, eduID or the
 * application (the theme's primary colour). Rows: normal, loading, disabled. Hover, press
 * and tab to a button to see the other states.
 *
 * While loading, put an `hlm-spinner` in the logo tile, set `aria-busy`, disable the button and
 * give it an `aria-label` that says what is happening ("Signing in to DigiD").
 */
export const Branded: Story = {
  argTypes: {
    variant: { table: { disable: true } },
    size: { table: { disable: true } },
    disabled: { table: { disable: true } },
  },
  render: () => ({
    template: `
<div>
  <h3>Default state: </h3>
  <div class="flex flex-col md:flex-row gap-4">${brandedRow(brandLogo)}</div>
  <h3>Loading state: </h3>
  <div class="flex flex-col md:flex-row gap-4">${brandedRow(() => '<hlm-spinner />', ' disabled aria-busy="true"', true)}</div>
  <h3>Disabled state: </h3>
  <div class="flex flex-col md:flex-row gap-4">${brandedRow(brandLogo, ' disabled')}</div>
</div>`,
  }),
};
