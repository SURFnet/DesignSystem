import { contentChild, Directive } from '@angular/core';
import { BrnCommand, BrnCommandList } from '@spartan-ng/brain/command';
import { classes } from '../../../utils/src';

@Directive({
  selector: '[hlmCommand],hlm-command',
  hostDirectives: [
    {
      directive: BrnCommand,
      inputs: ['id', 'filter', 'search', 'disabled'],
      outputs: ['valueChange', 'searchChange'],
    },
  ],
  host: {
    'data-slot': 'command',
  },
})
export class HlmCommand {
  /** The list inside this command; the input points at it with `aria-controls`. */
  public readonly list = contentChild(BrnCommandList, { descendants: true });

  constructor() {
    classes(() => 'curve-command');
  }
}
