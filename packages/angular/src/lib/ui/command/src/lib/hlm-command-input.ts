import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorMagnifyingGlass } from '@ng-icons/phosphor-icons/regular';
import { BrnCommandInput } from '@spartan-ng/brain/command';
import { HlmInputGroupImports } from '../../../input-group/src';
import { classes } from '../../../utils/src';
import { injectMicrocopy } from '../../../../microcopy';
import { HlmCommand } from './hlm-command';

@Component({
  selector: 'hlm-command-input',
  imports: [HlmInputGroupImports, NgIcon, BrnCommandInput],
  providers: [provideIcons({ phosphorMagnifyingGlass })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <hlm-input-group class="curve-command-input-group">
      <input
        brnCommandInput
        data-slot="command-input"
        class="curve-command-input-control"
        aria-expanded="true"
        [id]="inputId()"
        [placeholder]="placeholder()"
        [attr.aria-controls]="listId()"
        [attr.aria-label]="ariaLabelledby() ? null : ariaLabel()"
        [attr.aria-labelledby]="ariaLabelledby()"
      />

      <hlm-input-group-addon>
        <ng-icon name="phosphorMagnifyingGlass" />
      </hlm-input-group-addon>
    </hlm-input-group>
  `,
})
export class HlmCommandInput {
  private readonly _command = inject(HlmCommand, { optional: true });

  public readonly inputId = input<string | undefined>();
  public readonly placeholder = input<string>('');

  /** Accessible name applied to the underlying combobox input. */
  public readonly ariaLabel = input<string>(injectMicrocopy()['command.label'], {
    alias: 'aria-label',
  });

  /** Accessible name applied to the underlying combobox input via a visible label. */
  public readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });

  /** Id of the list this input controls; the list is always shown, so `aria-expanded` is true. */
  protected readonly listId = computed(() => this._command?.list()?.id() ?? null);

  constructor() {
    classes(() => 'curve-command-input');
  }
}
