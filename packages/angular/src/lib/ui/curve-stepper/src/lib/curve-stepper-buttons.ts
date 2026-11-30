import { CdkStepperNext, CdkStepperPrevious } from '@angular/cdk/stepper';
import { Directive } from '@angular/core';

/** Moves the stepper to the next step. Combine with `hlmBtn` for styling. */
@Directive({
  selector: 'button[curveStepperNext]',
  host: {
    'data-slot': 'curve-stepper-next',
    '[type]': 'type',
  },
})
export class CurveStepperNext extends CdkStepperNext {}

/** Moves the stepper to the previous step. Combine with `hlmBtn` for styling. */
@Directive({
  selector: 'button[curveStepperPrevious]',
  host: {
    class: 'curve-stepper-previous',
    'data-slot': 'curve-stepper-previous',
    '[type]': 'type',
  },
})
export class CurveStepperPrevious extends CdkStepperPrevious {}

/** Row for a step's buttons: Previous on the start side, everything else on the end side. */
@Directive({
  selector: '[curveStepperActions]',
  host: {
    class: 'curve-stepper-actions',
    'data-slot': 'curve-stepper-actions',
  },
})
export class CurveStepperActions {}
