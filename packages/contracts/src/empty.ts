import { defineContract } from './define-contract.js';

export const emptyContract = defineContract({
  props: {
    variants: ['default', 'icon'],
    appearances: ['transparent', 'boxed', 'filled', 'muted'],
  },
  defaults: {
    variants: 'default',
    appearances: 'boxed',
  },
  docs: {
    description: 'A placeholder for empty states — no data, no results, or an error.',
    variants: {
      default: 'Plain media wrapper with no background — for a custom illustration.',
      icon: 'Rounded icon badge background for an icon or short glyph.',
    },
    appearances: {
      transparent: 'No border and no background — blends into the surface it sits on.',
      boxed: 'Dashed border, no background.',
      filled: 'Panel background (`--background-panel`), no border.',
      muted: 'Subtle section background (`--background-section`), no border.',
    },
  },
});

export type EmptyMediaVariantName = (typeof emptyContract.props.variants)[number];
export type EmptyAppearanceName = (typeof emptyContract.props.appearances)[number];
