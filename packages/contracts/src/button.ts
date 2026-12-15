import { defineContract } from './define-contract.js';

export const buttonContract = defineContract({
  props: {
    variants: ['default', 'outline', 'secondary', 'ghost', 'destructive', 'link', 'branded'],
    sizes: ['default', 'sm', 'lg', 'icon', 'icon-xs', 'icon-sm', 'icon-lg'],
    brands: ['app', 'digid', 'eduid'],
  },
  defaults: {
    variants: 'default',
    sizes: 'default',
    brands: 'app',
  },
  docs: {
    description: 'Triggers an action or navigation. Renders as a native button element.',
    variants: {
      default: 'Primary brand fill — use for the single most important action on a page.',
      outline: 'Bordered, transparent fill — secondary actions beside a primary button.',
      secondary: 'Muted fill — general-purpose secondary action.',
      ghost: 'No background or border — tertiary actions and icon toolbars.',
      destructive: 'Solid danger fill — destructive or irreversible actions.',
      link: 'Looks like a hyperlink — inline or contextual navigation actions.',
      branded:
        'Large button with a logo tile before the label, in the colours of a brand (see `brand`). Use it to sign in with DigiD or eduID, or to open an application.',
    },
    sizes: {
      default: 'Standard height for most UI contexts.',
      sm: 'Small — secondary controls, filter bars.',
      lg: 'Large — prominent calls to action.',
      icon: 'Square icon-only button at the default size.',
      'icon-xs': 'Square icon-only button at extra-small size.',
      'icon-sm': 'Square icon-only button at small size.',
      'icon-lg': 'Square icon-only button at large size.',
    },
    brands: {
      app: "The application's own logo, in the theme's primary colour.",
      digid: 'DigiD orange, for signing in with DigiD.',
      eduid: 'eduID blue, for signing in with eduID. Stays the same in every theme.',
    },
  },
});

export type ButtonVariantName = (typeof buttonContract.props.variants)[number];
export type ButtonSizeName = (typeof buttonContract.props.sizes)[number];
export type ButtonBrandName = (typeof buttonContract.props.brands)[number];
