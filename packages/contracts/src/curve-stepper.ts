import { defineContract } from './define-contract.js';

export const curveStepperContract = defineContract({
  props: {
    orientations: ['horizontal', 'vertical'],
    labelPositions: ['end', 'bottom'],
    headerPositions: ['top', 'bottom'],
    indicatorModes: ['state', 'number', 'icon'],
  },
  defaults: {
    orientations: 'horizontal',
    labelPositions: 'end',
    headerPositions: 'top',
    indicatorModes: 'state',
  },
  docs: {
    description:
      "Guides people through a multi-step process, showing each step's progress and content one step at a time.",
    orientations: {
      horizontal: 'Step headers in a row above (or below) one content panel — the default.',
      vertical:
        'Steps stacked; the current step expands below its header. Use when content is dense or space is narrow.',
    },
    labelPositions: {
      end: 'Label beside the indicator — the default.',
      bottom: 'Label below the indicator (horizontal only).',
    },
    headerPositions: {
      top: 'Step headers above the content — the default (horizontal only).',
      bottom: 'Step headers below the content (horizontal only).',
    },
    indicatorModes: {
      state: 'Number for upcoming steps, a check for reached steps — the default.',
      number: 'Always the step number.',
      icon: 'An icon per step, set on the step.',
    },
  },
});

export type CurveStepperOrientationName = (typeof curveStepperContract.props.orientations)[number];
export type CurveStepperLabelPositionName =
  (typeof curveStepperContract.props.labelPositions)[number];
export type CurveStepperHeaderPositionName =
  (typeof curveStepperContract.props.headerPositions)[number];
export type CurveStepperIndicatorModeName =
  (typeof curveStepperContract.props.indicatorModes)[number];
