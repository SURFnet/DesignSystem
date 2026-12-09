import { defineContract } from './define-contract.js';

export const curvePageFooterContract = defineContract({
  props: {
    appearances: ['transparent', 'filled', 'muted', 'primary', 'primary-strong', 'inverse'],
  },
  defaults: {
    appearances: 'transparent',
  },
  docs: {
    description:
      "The footer at the bottom of a page, with links at the start and a logo or other content at the end. They're side by side on wide containers and stacked on narrow ones.",
    appearances: {
      transparent: 'No background, with a border on top — blends into the page.',
      filled: 'Panel background (`--background-panel`), with a border on top.',
      muted: 'Base background (`--background-base`), with a border on top.',
      primary: 'Primary background (`--theme-background-primary`).',
      'primary-strong': 'Darker primary background (`--theme-background-primary-hover`).',
      inverse: 'Inverse background (`--background-inverse`) with light text.',
    },
  },
});

export type CurvePageFooterAppearanceName =
  (typeof curvePageFooterContract.props.appearances)[number];
