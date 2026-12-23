import { ArrowRightIcon, PlusIcon } from '@phosphor-icons/react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { buttonContract } from '@surfnet/curve-contracts';

import { Spinner } from '@/components/ui/spinner';

import { Button, ButtonBrandLogo } from './button';

const meta = {
  title: 'Components/Button',
  // Unverified: shadcn/ui WCAG 2.2 AA audit (thefrontkit, 2026).
  tags: ['a11y-minor'],
  component: Button,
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
      options: buttonContract.props.variants,
      description: 'Visual style of the button.',
      table: {
        defaultValue: { summary: buttonContract.defaults.variants },
      },
    },
    size: {
      control: 'select',
      options: buttonContract.props.sizes,
      description: 'Size of the button.',
      table: {
        defaultValue: { summary: buttonContract.defaults.sizes },
      },
    },
    brand: {
      control: 'select',
      options: buttonContract.props.brands,
      description: 'Only with `variant="branded"`: whose colours the button uses.',
      table: {
        defaultValue: { summary: buttonContract.defaults.brands },
      },
    },
    disabled: { control: 'boolean' },
  },
  args: {
    children: 'Button',
    variant: buttonContract.defaults.variants,
    size: buttonContract.defaults.sizes,
    disabled: false,
  },
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

/** The default button — rendered with the default args; tweak them via the controls. */
export const Default: Story = {};

/** Primary brand fill — use for the single most important action on a page. */
export const DefaultVariant: Story = {
  tags: ['!autodocs'],
  args: { variant: 'default', children: 'Default', title: buttonContract.docs.variants['default'] },
};

/** Bordered, transparent fill — secondary actions beside a primary button. */
export const Outline: Story = {
  tags: ['!autodocs'],
  args: { variant: 'outline', children: 'Outline', title: buttonContract.docs.variants['outline'] },
};

/** Muted fill — general-purpose secondary action. */
export const Secondary: Story = {
  tags: ['!autodocs'],
  args: {
    variant: 'secondary',
    children: 'Secondary',
    title: buttonContract.docs.variants['secondary'],
  },
};

/** No background or border — tertiary actions and icon toolbars. */
export const Ghost: Story = {
  tags: ['!autodocs'],
  args: { variant: 'ghost', children: 'Ghost', title: buttonContract.docs.variants['ghost'] },
};

/** Solid danger fill — destructive or irreversible actions. */
export const Destructive: Story = {
  tags: ['!autodocs'],
  args: {
    variant: 'destructive',
    children: 'Destructive',
    title: buttonContract.docs.variants['destructive'],
  },
};

/** Looks like a hyperlink — inline or contextual navigation actions. */
export const Link: Story = {
  tags: ['!autodocs'],
  args: { variant: 'link', children: 'Link', title: buttonContract.docs.variants['link'] },
};

/** Small — secondary controls, filter bars. */
export const Sm: Story = {
  tags: ['!autodocs'],
  args: { size: 'sm', children: 'Small', title: buttonContract.docs.sizes['sm'] },
};

/** Large — prominent calls to action. */
export const Lg: Story = {
  tags: ['!autodocs'],
  args: { size: 'lg', children: 'Large', title: buttonContract.docs.sizes['lg'] },
};

/** Square icon-only button at the default size. */
export const Icon: Story = {
  tags: ['!autodocs'],
  args: {
    size: 'icon',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon'],
  },
};

/** Square icon-only button at extra-small size. */
export const IconXs: Story = {
  tags: ['!autodocs'],
  args: {
    size: 'icon-xs',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-xs'],
  },
};

/** Square icon-only button at small size. */
export const IconSm: Story = {
  tags: ['!autodocs'],
  args: {
    size: 'icon-sm',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-sm'],
  },
};

/** Square icon-only button at large size. */
export const IconLg: Story = {
  tags: ['!autodocs'],
  args: {
    size: 'icon-lg',
    children: <PlusIcon />,
    'aria-label': 'Add',
    title: buttonContract.docs.sizes['icon-lg'],
  },
};

/**
 * Icon alongside text. Use `data-icon="inline-start"` for left alignment.
 */
export const IconLeft: Story = {
  args: {
    children: (
      <>
        <PlusIcon data-icon="inline-start" />
        Add item
      </>
    ),
  },
};

/**
 * Icon alongside text. Use `data-icon="inline-end"` for right alignment.
 */
export const IconRight: Story = {
  args: {
    variant: 'secondary',
    children: (
      <>
        Continue
        <ArrowRightIcon data-icon="inline-end" />
      </>
    ),
  },
};

/** Disabled default variant. */
export const DisabledDefault: Story = {
  tags: ['!autodocs'],
  args: { disabled: true, children: 'Default' },
};

/** Disabled outline variant. */
export const DisabledOutline: Story = {
  tags: ['!autodocs'],
  args: { variant: 'outline', disabled: true, children: 'Outline' },
};

/** Disabled secondary variant. */
export const DisabledSecondary: Story = {
  tags: ['!autodocs'],
  args: { variant: 'secondary', disabled: true, children: 'Secondary' },
};

/** Disabled ghost variant. */
export const DisabledGhost: Story = {
  tags: ['!autodocs'],
  args: { variant: 'ghost', disabled: true, children: 'Ghost' },
};

/** Disabled destructive variant. */
export const DisabledDestructive: Story = {
  tags: ['!autodocs'],
  args: { variant: 'destructive', disabled: true, children: 'Destructive' },
};

/** Disabled link variant. */
export const DisabledLink: Story = {
  tags: ['!autodocs'],
  args: { variant: 'link', disabled: true, children: 'Link' },
};

/**
 * Base UI's polymorphic `render` prop swaps the underlying element while keeping
 * the button styling — here the button renders as an anchor.
 */
export const AsLink: Story = {
  args: { variant: 'link', children: 'Visit SURF', render: <a href="https://www.surf.nl" /> },
  argTypes: { disabled: { table: { disable: true } }, render: { table: { disable: true } } },
};

/* Stand-in logos for the Branded story, from packages/storybook-config/assets/brand-logos.
   In an app, use the official logo files. */
const brandLogo = (brand: string) => <img src={`assets/brand-logos/${brand}.svg`} alt="" />;

const brandedButtons = [
  {
    brand: 'digid',
    label: 'Sign in with DigiD',
    loadingLabel: 'Signing in to DigiD',
    logo: brandLogo('digid'),
  },
  {
    brand: 'eduid',
    label: 'Sign in with eduID',
    loadingLabel: 'Signing in to eduID',
    logo: brandLogo('eduid'),
  },
  {
    brand: 'app',
    label: 'Open application',
    loadingLabel: 'Opening application',
    logo: brandLogo('app'),
  },
] as const;

/** The `branded` variant in the theme's primary colour — opening an application. */
export const App: Story = {
  tags: ['!autodocs'],
  args: { variant: 'branded', brand: 'app' },
  argTypes: { brand: { table: { disable: true } } },
  render: (args) => (
    <Button {...args}>
      <ButtonBrandLogo>{brandLogo('app')}</ButtonBrandLogo>
      Open application
    </Button>
  ),
};

/** The `branded` variant in DigiD orange — signing in with DigiD. */
export const Digid: Story = {
  tags: ['!autodocs'],
  args: { variant: 'branded', brand: 'digid' },
  argTypes: { brand: { table: { disable: true } } },
  render: (args) => (
    <Button {...args}>
      <ButtonBrandLogo>{brandLogo('digid')}</ButtonBrandLogo>
      Sign in with DigiD
    </Button>
  ),
};

/** The `branded` variant in eduID blue — signing in with eduID. */
export const Eduid: Story = {
  tags: ['!autodocs'],
  args: { variant: 'branded', brand: 'eduid' },
  argTypes: { brand: { table: { disable: true } } },
  render: (args) => (
    <Button {...args}>
      <ButtonBrandLogo>{brandLogo('eduid')}</ButtonBrandLogo>
      Sign in with eduID
    </Button>
  ),
};

/**
 * Branded buttons: a logo tile before the label, in the colours of DigiD, eduID or the
 * application (the theme's primary colour). Rows: normal, loading, disabled. Hover, press
 * and tab to a button to see the other states.
 *
 * While loading, put a `Spinner` in the logo tile, set `aria-busy`, disable the button and give it
 * an `aria-label` that says what is happening ("Signing in to DigiD").
 */
export const Branded: Story = {
  argTypes: {
    variant: { table: { disable: true } },
    size: { table: { disable: true } },
    disabled: { table: { disable: true } },
  },
  render: () => (
    <div>
      <h3>Default state: </h3>
      <div className="flex flex-col md:flex-row gap-4">
        {brandedButtons.map(({ brand, label, logo }) => (
          <Button key={brand} variant="branded" brand={brand}>
            <ButtonBrandLogo>{logo}</ButtonBrandLogo>
            {label}
          </Button>
        ))}
      </div>
      <h3>Loading state: </h3>
      <div className="flex flex-col md:flex-row gap-4">
        {brandedButtons.map(({ brand, label, loadingLabel }) => (
          <Button
            key={brand}
            variant="branded"
            brand={brand}
            disabled
            aria-busy="true"
            aria-label={loadingLabel}
          >
            <ButtonBrandLogo>
              <Spinner />
            </ButtonBrandLogo>
            {label}
          </Button>
        ))}
      </div>
      <h3>Disabled state: </h3>
      <div className="flex flex-col md:flex-row gap-4">
        {brandedButtons.map(({ brand, label, logo }) => (
          <Button key={brand} variant="branded" brand={brand} disabled>
            <ButtonBrandLogo>{logo}</ButtonBrandLogo>
            {label}
          </Button>
        ))}
      </div>
    </div>
  ),
};
