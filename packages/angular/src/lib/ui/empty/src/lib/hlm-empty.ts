import { Directive, input } from '@angular/core';
import { classes } from '../../../utils/src';
import type { EmptyAppearanceName } from '../../../../contract-names.generated';

const emptyAppearanceClasses = {
  transparent: 'curve-empty--appearance-transparent',
  boxed: 'curve-empty--appearance-boxed',
  filled: 'curve-empty--appearance-filled',
  muted: 'curve-empty--appearance-muted',
} satisfies Record<EmptyAppearanceName, string>;

export type EmptyVariants = { appearance?: EmptyAppearanceName | null };

@Directive({
  selector: '[hlmEmpty],hlm-empty',
  host: {
    'data-slot': 'empty',
    '[attr.data-appearance]': 'appearance() ?? "boxed"',
  },
})
export class HlmEmpty {
  public readonly appearance = input<EmptyVariants['appearance']>();

  constructor() {
    classes(() => ['curve-empty', emptyAppearanceClasses[this.appearance() ?? 'boxed']]);
  }
}
