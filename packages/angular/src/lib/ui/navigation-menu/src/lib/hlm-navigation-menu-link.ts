import { Directive, inject } from '@angular/core';
import { BrnNavigationMenuLink } from '@spartan-ng/brain/navigation-menu';
import { classes } from '../../../utils/src';

@Directive({
  selector: 'a[hlmNavigationMenuLink]',
  hostDirectives: [{ directive: BrnNavigationMenuLink, inputs: ['active'] }],
  // Brain's data-active also turns on for the hovered item, so the current page gets its own attribute
  host: { '[attr.data-current]': '_link.active() ? "true" : null' },
})
export class HlmNavigationMenuLink {
  protected readonly _link = inject(BrnNavigationMenuLink);

  constructor() {
    classes(() => ['curve-navigation-menu-link']);
  }
}
