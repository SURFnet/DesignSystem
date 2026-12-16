import { CurveStepperHeaderPositionName, CurveStepperIndicatorModeName, CurveStepperLabelPositionName, CurveStepperOrientationName } from '../../../lib/contract-names.generated';
import { Button } from '../button';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
type CurveStepProps = {
    /** Text (or nodes) shown next to the step indicator. */
    label: React.ReactNode;
    /** Shows an "Optional" hint; an optional step never blocks a linear stepper. */
    optional?: boolean;
    /** In a linear stepper, `false` stops people moving past this step. */
    completed?: boolean;
    /** Shows the step in its error state. */
    hasError?: boolean;
    /** Shown under the label while `hasError` is true. */
    errorMessage?: string;
    /** Shown in the indicator when the stepper's `indicatorMode` is `icon`. */
    icon?: React.ReactNode;
    /** Accessible name for the step header, when the label alone isn't enough. */
    'aria-label'?: string;
    /** The step's content. Only the current step's content is shown. */
    children?: React.ReactNode;
};
/**
 * One step of a `CurveStepper`. It holds the step's settings and content; the stepper
 * renders it.
 */
declare function CurveStep({ children }: CurveStepProps): React.JSX.Element;
type StepperContextValue = {
    selectedIndex: number;
    stepCount: number;
    next: () => void;
    previous: () => void;
};
declare function useStepper(): StepperContextValue;
type CurveStepperProps = Omit<React.ComponentProps<'div'>, 'onChange' | 'defaultValue'> & {
    /** Index of the current step (controlled). */
    value?: number;
    /** Index of the first step to show (uncontrolled). */
    defaultValue?: number;
    /** Called with the new index whenever the current step changes. */
    onValueChange?: (index: number) => void;
    /** Steps must be completed in order: a step with `completed={false}` blocks the next ones. */
    linear?: boolean;
    orientation?: CurveStepperOrientationName;
    /** Where a step's label sits next to its indicator (horizontal only). */
    labelPosition?: CurveStepperLabelPositionName;
    /** The hint under an optional step. Default: the `curve-stepper.optional` microcopy, "Optional". */
    optionalText?: string;
    /** Whether the step headers sit above or below the content (horizontal only). */
    headerPosition?: CurveStepperHeaderPositionName;
    /** What the round step indicator shows. */
    indicatorMode?: CurveStepperIndicatorModeName;
    /** Animate step changes. Motion is always off when the user prefers reduced motion. */
    animationsEnabled?: boolean;
    /** Length of the step transition, in milliseconds. */
    animationDuration?: number;
};
/**
 * Guides people through a multi-step process. Add `CurveStep` children; move between
 * steps with `CurveStepperNext` / `CurveStepperPrevious` or by clicking a step header.
 * Same behaviour and markup as the Angular `curve-stepper` (Angular CDK stepper).
 */
declare function CurveStepper({ value, defaultValue, onValueChange, linear, orientation, labelPosition, headerPosition, indicatorMode, animationsEnabled, animationDuration, 'aria-label': ariaLabelProp, optionalText: optionalTextProp, 'aria-labelledby': ariaLabelledby, className, style, children, ...props }: CurveStepperProps): React.JSX.Element;
type StepperButtonProps = React.ComponentProps<typeof Button>;
/** Moves the stepper to the next step. Takes every `Button` prop. */
declare function CurveStepperNext({ onClick, ...props }: StepperButtonProps): React.JSX.Element;
/** Moves the stepper to the previous step. Takes every `Button` prop. */
declare function CurveStepperPrevious({ onClick, ...props }: StepperButtonProps): React.JSX.Element;
/** Row for a step's buttons: Previous on the start side, everything else on the end side. */
declare function CurveStepperActions({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
export { CurveStepper, CurveStep, CurveStepperActions, CurveStepperNext, CurveStepperPrevious, useStepper, };
export type { CurveStepperProps, CurveStepProps };
