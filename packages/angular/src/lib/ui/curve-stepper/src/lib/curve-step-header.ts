import { CdkStepHeader, type StepState } from '@angular/cdk/stepper';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  numberAttribute,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorCheck, phosphorWarningCircle } from '@ng-icons/phosphor-icons/regular';
import type {
  CurveStepperIndicatorModeName,
  CurveStepperLabelPositionName,
} from '../../../../contract-names.generated';
import { injectMicrocopy } from '../../../../microcopy';
import { CurveStepLabel } from './curve-step';

/** Internal: the clickable header of one step. Rendered by `curve-stepper`. */
@Component({
  selector: 'curve-step-header',
  imports: [NgTemplateOutlet, NgIcon],
  providers: [provideIcons({ phosphorCheck, phosphorWarningCircle })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'curve-step-header',
    'data-slot': 'curve-step-header',
    '[attr.data-state]': '_indicatorState()',
    '[attr.data-label-position]': 'labelPosition()',
    '[attr.data-disabled]': 'disabled() ? "true" : null',
  },
  template: `
    <span class="curve-step-indicator" aria-hidden="true">
      @if (_iconName(); as icon) {
        <ng-icon [name]="icon" />
      } @else {
        {{ index() + 1 }}
      }
    </span>

    <span class="curve-step-header-text">
      <span class="curve-step-header-label">
        @if (_templateLabel(); as templateLabel) {
          <ng-container [ngTemplateOutlet]="templateLabel.template" />
        } @else if (_stringLabel(); as stringLabel) {
          {{ stringLabel }}
        }
      </span>

      @if (_showOptional()) {
        <span class="curve-step-header-hint">{{ optionalText() }}</span>
      }

      @if (_showError()) {
        <span class="curve-step-header-error">{{ errorMessage() }}</span>
      }
    </span>
  `,
})
export class CurveStepHeaderComponent extends CdkStepHeader {
  public readonly state = input<StepState>('number');
  public readonly label = input<CurveStepLabel | string | null>(null);
  public readonly errorMessage = input('');
  public readonly index = input(0, { transform: numberAttribute });
  public readonly selected = input(false, { transform: booleanAttribute });
  public readonly reached = input(false, { transform: booleanAttribute });
  public readonly optional = input(false, { transform: booleanAttribute });
  public readonly optionalText = input<string>(injectMicrocopy()['curve-stepper.optional']);
  public readonly disabled = input(false, { transform: booleanAttribute });
  public readonly icon = input<string | null>(null);
  public readonly indicatorMode = input<CurveStepperIndicatorModeName>('state');
  public readonly labelPosition = input<CurveStepperLabelPositionName>('end');

  protected readonly _stringLabel = computed(() => {
    const label = this.label();
    return typeof label === 'string' ? label : null;
  });

  protected readonly _templateLabel = computed(() => {
    const label = this.label();
    return label instanceof CurveStepLabel ? label : null;
  });

  protected readonly _showOptional = computed(() => this.optional() && this.state() !== 'error');
  protected readonly _showError = computed(() => this.state() === 'error' && !!this.errorMessage());

  /** `error`, `active` (current or reached) or `inactive` — drives the indicator colours. */
  protected readonly _indicatorState = computed(() => {
    if (this.state() === 'error') return 'error';
    if (this.selected()) return 'current';
    if (this.reached()) return 'reached';
    return 'upcoming';
  });

  protected readonly _iconName = computed(() => {
    const mode = this.indicatorMode();
    if (mode === 'number') return null;
    if (this.state() === 'error') return 'phosphorWarningCircle';
    if (mode === 'state') return this.reached() ? 'phosphorCheck' : null;
    return this.icon();
  });
}
