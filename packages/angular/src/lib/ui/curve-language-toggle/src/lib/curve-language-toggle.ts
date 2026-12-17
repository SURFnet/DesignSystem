import type { BooleanInput } from '@angular/cdk/coercion';
import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  Directive,
  input,
  model,
} from '@angular/core';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { phosphorGlobe } from '@ng-icons/phosphor-icons/regular';
import type { CurveLanguageToggleVariantName } from '../../../../contract-names.generated';
import { HlmNativeSelect } from '../../../native-select/src';
import { classes } from '../../../utils/src';
import { injectMicrocopy } from '../../../../microcopy';

const variantClasses = {
  toggle: 'curve-language-toggle--variant-toggle',
  select: 'curve-language-toggle--variant-select',
} satisfies Record<CurveLanguageToggleVariantName, string>;

/**
 * Lets the user switch the page to another language.
 * `variant="toggle"` (default): one `curveLanguageToggleItem` per language, side by side.
 * `variant="select"`: one `curve-language-toggle-select`, for more than two languages.
 */
@Component({
  selector: 'curve-language-toggle',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    'data-slot': 'curve-language-toggle',
    '[attr.data-variant]': 'variant()',
    role: 'navigation',
    '[attr.aria-label]': 'ariaLabel()',
  },
  template: '<ng-content />',
})
export class CurveLanguageToggleComponent {
  public readonly variant = input<CurveLanguageToggleVariantName>('toggle');

  public readonly ariaLabel = input<string>(injectMicrocopy()['curve-language-toggle.label'], {
    alias: 'aria-label',
  });

  constructor() {
    classes(() => ['curve-language-toggle', variantClasses[this.variant()]]);
  }
}

/**
 * One language in `curve-language-toggle`. Set `active` on the current language, and `lang`
 * (plus `hreflang` on a link) to that language's code, e.g. `lang="nl"`. Use an `<a>` that goes
 * to the page in that language, or a `<button type="button">` when switching happens without a
 * page load.
 */
@Directive({
  selector: 'a[curveLanguageToggleItem], button[curveLanguageToggleItem]',
  host: {
    class: 'curve-language-toggle-item',
    'data-slot': 'curve-language-toggle-item',
    '[attr.aria-current]': 'active() ? "true" : null',
  },
})
export class CurveLanguageToggleItem {
  public readonly active = input<boolean, BooleanInput>(false, { transform: booleanAttribute });
}

/**
 * The select in `<curve-language-toggle variant="select">`, with a globe icon before it.
 * Put an `<option hlmNativeSelectOption>` with `value` and `lang` inside for each language,
 * and switch the language (or go to that page) on `valueChange`.
 */
@Component({
  selector: 'curve-language-toggle-select',
  imports: [NgIcon, HlmNativeSelect],
  providers: [provideIcons({ phosphorGlobe })],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: {
    class: 'curve-language-toggle-select',
    'data-slot': 'curve-language-toggle-select',
  },
  template: `
    <ng-icon
      name="phosphorGlobe"
      class="curve-language-toggle-select-icon"
      aria-hidden="true"
      data-slot="curve-language-toggle-icon"
    />
    <label class="sr-only" [for]="selectId">{{ label() }}</label>
    <hlm-native-select
      [selectId]="selectId"
      [value]="value()"
      [aria-required]="false"
      (valueChange)="value.set($event)"
    >
      <ng-content />
    </hlm-native-select>
  `,
})
export class CurveLanguageToggleSelect {
  private static _id = 0;

  protected readonly selectId = `curve-language-toggle-select-${CurveLanguageToggleSelect._id++}`;

  /** The code of the current language, e.g. `nl`. Two-way: `[(value)]`. */
  public readonly value = model<string | null | undefined>('');

  /** Accessible name of the select. */
  public readonly label = input<string>(injectMicrocopy()['curve-language-toggle.select-label']);
}
