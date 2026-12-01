import { Directive } from '@angular/core';
import { classes } from '../../../utils/src';

@Directive({
  selector: '[hlmBreadcrumbPage]',
  host: {
    'data-slot': 'breadcrumb-page',
    'aria-current': 'page',
  },
})
export class HlmBreadcrumbPage {
  constructor() {
    classes(() => 'curve-breadcrumb-page');
  }
}
