import { defineContract } from './define-contract.js';

export const curveFilterContract = defineContract({
  docs: {
    description:
      'Filters a list of results with groups of checkboxes, also nested ones and shows the selected filters as chips.',
  },
});
