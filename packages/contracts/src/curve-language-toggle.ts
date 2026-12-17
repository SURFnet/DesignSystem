import { defineContract } from './define-contract.js';

export const curveLanguageToggleContract = defineContract({
  props: {
    variants: ['toggle', 'select'],
  },
  defaults: {
    variants: 'toggle',
  },
  docs: {
    description:
      'Lets the user switch the page to another language. Today that is Dutch and English, but it also works for more languages. Write each language in that language itself (Nederlands, not Dutch) and set `lang` on each item, so screen readers pronounce it correctly.',
    variants: {
      toggle:
        'All languages side by side in one row, divided by a line; the current language is marked. Best for two or three languages.',
      select:
        'A globe icon and a select with the languages. Use it when there are more than two languages.',
    },
  },
});

export type CurveLanguageToggleVariantName =
  (typeof curveLanguageToggleContract.props.variants)[number];
