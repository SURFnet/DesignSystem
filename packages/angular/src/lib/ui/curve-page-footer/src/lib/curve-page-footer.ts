import { ChangeDetectionStrategy, Component, Directive, input } from '@angular/core';
import type { CurvePageFooterAppearanceName } from '../../../../contract-names.generated';
import { classes } from '../../../utils/src';

const appearanceClasses = {
  transparent: 'curve-page-footer--appearance-transparent',
  filled: 'curve-page-footer--appearance-filled',
  muted: 'curve-page-footer--appearance-muted',
  primary: 'curve-page-footer--appearance-primary',
  'primary-strong': 'curve-page-footer--appearance-primary-strong',
  inverse: 'curve-page-footer--appearance-inverse',
} satisfies Record<CurvePageFooterAppearanceName, string>;

/**
 * The footer at the bottom of a page. Put it on a `<footer>` with `curvePageFooterStart` and
 * `curvePageFooterEnd` in it: side by side on wide containers, stacked on narrow ones. Styles the
 * links inside it.
 */
@Component({
  selector: 'footer[curvePageFooter]',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-slot': 'curve-page-footer',
    '[attr.data-appearance]': 'appearance()',
  },
  template: '<ng-content />',
})
export class CurvePageFooter {
  public readonly appearance = input<CurvePageFooterAppearanceName>('transparent');

  constructor() {
    classes(() => ['curve-page-footer', appearanceClasses[this.appearance()]]);
  }
}

/** The start of the footer, like links to the terms and the privacy policy. */
@Directive({
  selector: '[curvePageFooterStart]',
  host: { class: 'curve-page-footer-start', 'data-slot': 'curve-page-footer-start' },
})
export class CurvePageFooterStart {}

/** The end of the footer, like a logo. */
@Directive({
  selector: '[curvePageFooterEnd]',
  host: { class: 'curve-page-footer-end', 'data-slot': 'curve-page-footer-end' },
})
export class CurvePageFooterEnd {}
