import { defineContract } from './define-contract.js';

export const emptyContract = defineContract({
  props: {
    mediaVariants: ['default', 'icon'],
    appearances: ['transparent', 'boxed', 'filled', 'muted'],
  },
  defaults: {
    mediaVariants: 'default',
    appearances: 'boxed',
  },
  docs: {
    description: 'A placeholder for empty states — no data, no results, or an error.',
    mediaVariants: {
      default: 'Plain media wrapper with no background — for a custom illustration.',
      icon: 'Rounded icon badge background for an icon or short glyph.',
    },
    appearances: {
      transparent: 'No border and no background — blends into the surface it sits on.',
      boxed: 'Dashed border, no background.',
      filled: 'Panel background (`--bg-panel`), no border.',
      muted: 'Subtle section background (`--bg-section`), no border.',
    },
  },
});

export type EmptyMediaVariantName = (typeof emptyContract.props.mediaVariants)[number];
export type EmptyAppearanceName = (typeof emptyContract.props.appearances)[number];
