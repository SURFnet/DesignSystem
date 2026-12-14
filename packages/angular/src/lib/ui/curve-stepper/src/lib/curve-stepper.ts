import {
  type CdkStep,
  CdkStepHeader,
  CdkStepper,
  STEPPER_GLOBAL_OPTIONS,
} from '@angular/cdk/stepper';
import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  input,
  numberAttribute,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import type {
  CurveStepperHeaderPositionName,
  CurveStepperIndicatorModeName,
  CurveStepperLabelPositionName,
} from '../../../../contract-names.generated';
import { injectMicrocopy } from '../../../../microcopy';
import { CurveStepComponent } from './curve-step';
import { CurveStepHeaderComponent } from './curve-step-header';
import { injectCurveStepperConfig } from './curve-stepper.token';

/**
 * Guides people through a multi-step process. Built on the Angular CDK stepper,
 * ported from Spartan's stepper block. Add `curve-step` children; move between steps
 * with `curveStepperNext` / `curveStepperPrevious` buttons or by clicking a header.
 *
 * `orientation`, `linear` and `selectedIndex` come from `CdkStepper`.
 */
@Component({
  selector: 'curve-stepper',
  exportAs: 'curveStepper',
  imports: [NgTemplateOutlet, CdkStepHeader, CurveStepHeaderComponent],
  providers: [
    { provide: CdkStepper, useExisting: CurveStepperComponent },
    // Lets a step with `hasError` (or an invalid, touched `stepControl`) show its error.
    { provide: STEPPER_GLOBAL_OPTIONS, useValue: { showError: true } },
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'curve-stepper',
    'data-slot': 'curve-stepper',
    '[attr.data-orientation]': 'orientation',
    '[attr.data-label-position]': 'labelPosition()',
    '[attr.data-header-position]': 'headerPosition()',
    '[attr.data-indicator-mode]': 'indicatorMode()',
    '[attr.data-animations]': 'animationsEnabled() ? null : "off"',
    '[style.--curve-stepper-duration]': 'animationDuration() + "ms"',
  },
  template: `
    @if (orientation === 'horizontal') {
      @if (headerPosition() === 'top') {
        <ng-container [ngTemplateOutlet]="horizontalHeaders" />
        <ng-container [ngTemplateOutlet]="horizontalPanel" />
      } @else {
        <ng-container [ngTemplateOutlet]="horizontalPanel" />
        <ng-container [ngTemplateOutlet]="horizontalHeaders" />
      }
    } @else {
      @for (step of steps; track step; let i = $index) {
        <div class="curve-stepper-vertical-step" data-slot="curve-stepper-vertical-step">
          <ng-container [ngTemplateOutlet]="stepHeader" [ngTemplateOutletContext]="{ step }" />

          <div class="curve-stepper-collapse" [attr.data-expanded]="selectedIndex === i">
            <section
              class="curve-stepper-vertical-content"
              role="region"
              [attr.data-connector]="!$last"
              [attr.data-animated]="
                animationsEnabled() && _hasSelectionChanged() && selectedIndex === i
              "
              [attr.inert]="selectedIndex === i ? null : ''"
              [id]="_getStepContentId(i)"
              [attr.aria-labelledby]="_getStepLabelId(i)"
            >
              <ng-container [ngTemplateOutlet]="step.content" />
            </section>
          </div>

          @if (!$last) {
            <span
              class="curve-stepper-connector"
              aria-hidden="true"
              [attr.data-reached]="i < selectedIndex"
            ></span>
          }
        </div>
      }
    }

    <ng-template #stepHeader let-step="step">
      <curve-step-header
        cdkStepHeader
        (click)="step.select()"
        (keydown)="_onKeydown($event)"
        [tabIndex]="_getFocusIndex() === step.index() ? 0 : -1"
        [id]="_getStepLabelId(step.index())"
        [attr.role]="orientation === 'horizontal' ? 'tab' : 'button'"
        [attr.aria-posinset]="orientation === 'horizontal' ? step.index() + 1 : null"
        [attr.aria-setsize]="orientation === 'horizontal' ? steps.length : null"
        [attr.aria-selected]="orientation === 'horizontal' ? step.isSelected() : null"
        [attr.aria-current]="orientation === 'vertical' && step.isSelected() ? 'step' : null"
        [attr.aria-expanded]="orientation === 'vertical' ? step.isSelected() : null"
        [attr.aria-controls]="_getStepContentId(step.index())"
        [attr.aria-label]="step.ariaLabel || null"
        [attr.aria-labelledby]="!step.ariaLabel && step.ariaLabelledby ? step.ariaLabelledby : null"
        [attr.aria-disabled]="
          !step.isNavigable() || (orientation === 'vertical' && step.isSelected()) ? 'true' : null
        "
        [index]="step.index()"
        [state]="step.indicatorType()"
        [label]="step.stepLabelContent?.() || step.label"
        [selected]="step.isSelected()"
        [reached]="step.index() < selectedIndex"
        [optional]="step.optional"
        [optionalText]="optionalText()"
        [errorMessage]="step.errorMessage"
        [disabled]="linear && !step.isNavigable()"
        [labelPosition]="orientation === 'horizontal' ? labelPosition() : 'end'"
        [indicatorMode]="indicatorMode()"
        [icon]="_stepIcon(step)"
      />
    </ng-template>

    <ng-template #horizontalHeaders>
      <div
        class="curve-stepper-headers"
        role="tablist"
        aria-orientation="horizontal"
        [attr.aria-label]="ariaLabelledby() ? null : ariaLabel()"
        [attr.aria-labelledby]="ariaLabelledby()"
      >
        @for (step of steps; track step) {
          <ng-container [ngTemplateOutlet]="stepHeader" [ngTemplateOutletContext]="{ step }" />

          @if (!$last) {
            <span
              class="curve-stepper-connector"
              aria-hidden="true"
              [attr.data-reached]="step.index() < selectedIndex"
            ></span>
          }
        }
      </div>
    </ng-template>

    <ng-template #horizontalPanel>
      <div class="curve-stepper-panels">
        @for (activeIndex of [selectedIndex]; track activeIndex) {
          <section
            class="curve-stepper-panel"
            role="tabpanel"
            [id]="_getStepContentId(activeIndex)"
            [attr.aria-labelledby]="_getStepLabelId(activeIndex)"
            [animate.enter]="_enterAnimationClass()"
            [animate.leave]="_leaveAnimationClass()"
          >
            <ng-container [ngTemplateOutlet]="steps.get(activeIndex)?.content" />
          </section>
        }
      </div>
    </ng-template>
  `,
})
export class CurveStepperComponent extends CdkStepper {
  private readonly _config = injectCurveStepperConfig();

  /** Where a step's label sits next to its indicator (horizontal only). */
  public readonly labelPosition = input<CurveStepperLabelPositionName>('end');
  /** Whether the step headers sit above or below the content (horizontal only). */
  public readonly headerPosition = input<CurveStepperHeaderPositionName>('top');
  /** What the round step indicator shows. */
  public readonly indicatorMode = input<CurveStepperIndicatorModeName>(this._config.indicatorMode);
  /** Accessible name of the list of steps (horizontal). */
  public readonly ariaLabel = input<string | null>(injectMicrocopy()['curve-stepper.label'], {
    alias: 'aria-label',
  });
  /** The hint under an optional step. */
  public readonly optionalText = input<string>(injectMicrocopy()['curve-stepper.optional']);
  public readonly ariaLabelledby = input<string | null>(null, { alias: 'aria-labelledby' });
  /** Animate step changes. Motion is always off when the user prefers reduced motion. */
  public readonly animationsEnabled = input(this._config.animationsEnabled, {
    transform: booleanAttribute,
  });
  /** Length of the step transition, in milliseconds. */
  public readonly animationDuration = input(this._config.animationDuration, {
    transform: numberAttribute,
  });

  private readonly _direction = signal<'forward' | 'backward'>('forward');
  protected readonly _hasSelectionChanged = signal(false);

  constructor() {
    super();

    this.selectionChange.pipe(takeUntilDestroyed()).subscribe((event) => {
      if (
        event.previouslySelectedIndex >= 0 &&
        event.selectedIndex !== event.previouslySelectedIndex
      ) {
        this._hasSelectionChanged.set(true);
      }
      this._direction.set(
        event.selectedIndex < event.previouslySelectedIndex ? 'backward' : 'forward',
      );
    });
  }

  /** In linear mode, touches the current step's form so its errors show, and stays put if invalid. */
  override next(): void {
    this.selected?.stepControl?.markAllAsTouched();
    this.selected?.stepControl?.updateValueAndValidity();

    if (this.linear && this.selected?.stepControl?.invalid) {
      return;
    }

    super.next();
  }

  protected _stepIcon(step: CdkStep): string | null {
    return step instanceof CurveStepComponent ? step.icon() : null;
  }

  /** The outgoing step slides out while the new one slides in (as in Spartan's block). */
  protected _leaveAnimationClass(): string {
    if (!this.animationsEnabled() || !this._hasSelectionChanged()) {
      return '';
    }
    return this._direction() === 'forward'
      ? 'curve-stepper-panel--leave-forward'
      : 'curve-stepper-panel--leave-backward';
  }

  protected _enterAnimationClass(): string {
    if (!this.animationsEnabled() || !this._hasSelectionChanged()) {
      return '';
    }
    return this._direction() === 'forward'
      ? 'curve-stepper-panel--enter-forward'
      : 'curve-stepper-panel--enter-backward';
  }
}
