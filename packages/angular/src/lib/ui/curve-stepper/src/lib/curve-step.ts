import { CdkPortalOutlet, TemplatePortal } from '@angular/cdk/portal';
import { CdkStep, CdkStepLabel } from '@angular/cdk/stepper';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  Directive,
  TemplateRef,
  ViewContainerRef,
  contentChild,
  effect,
  inject,
  input,
  untracked,
} from '@angular/core';

/** A rich label for a step: `<ng-template curveStepLabel>…</ng-template>`. */
@Directive({
  selector: '[curveStepLabel]',
})
export class CurveStepLabel extends CdkStepLabel {}

/** Step content that is only created once the step is first selected. */
@Directive({
  selector: 'ng-template[curveStepContent]',
})
export class CurveStepContent<C> {
  public readonly template = inject<TemplateRef<C>>(TemplateRef);
}

/** One step of a `curve-stepper`. Its content is projected into the stepper. */
@Component({
  selector: 'curve-step',
  exportAs: 'curveStep',
  imports: [CdkPortalOutlet],
  providers: [{ provide: CdkStep, useExisting: CurveStepComponent }],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { hidden: '' },
  template: `
    <ng-template>
      <ng-content />
      <ng-template [cdkPortalOutlet]="portal" />
    </ng-template>
  `,
})
export class CurveStepComponent extends CdkStep {
  private readonly _viewContainerRef = inject(ViewContainerRef);
  private readonly _destroyRef = inject(DestroyRef);

  /** Icon name (registered with `provideIcons`) shown when the stepper's `indicatorMode` is `icon`. */
  public readonly icon = input<string | null>(null);

  /** Label given as `<ng-template curveStepLabel>`. */
  public readonly stepLabelContent = contentChild(CurveStepLabel);

  private readonly _lazyContent = contentChild(CurveStepContent);

  /** Portal holding the lazy content once it has been attached. */
  public portal: TemplatePortal | null = null;

  constructor() {
    super();

    effect(() => {
      const isSelected = this.isSelected();
      const lazyContent = this._lazyContent();

      untracked(() => {
        if (isSelected && lazyContent && !this.portal) {
          this.portal = new TemplatePortal(lazyContent.template, this._viewContainerRef);
        }
      });
    });

    this._destroyRef.onDestroy(() => {
      if (this.portal?.isAttached) {
        this.portal.detach();
      }
    });
  }
}
