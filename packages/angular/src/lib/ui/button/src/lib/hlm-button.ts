import { computed, Directive, input, signal } from '@angular/core';
import { BrnButton } from '@spartan-ng/brain/button';
import { classes, hlm } from '../../../utils/src';
import type {
  ButtonBrandName,
  ButtonSizeName,
  ButtonVariantName,
} from '../../../../contract-names.generated';
import type { ClassValue } from 'clsx';
import { injectBrnButtonConfig } from './hlm-button.token';

// Variant/size are modifier classes rather than only data attributes so that
// `buttonVariants()` also works on elements that aren't an `hlmBtn` host
// (calendar nav, pagination links, tab scroll buttons, …).
const variantClasses = {
  default: 'curve-button--variant-default',
  outline: 'curve-button--variant-outline',
  secondary: 'curve-button--variant-secondary',
  ghost: 'curve-button--variant-ghost',
  destructive: 'curve-button--variant-destructive',
  link: 'curve-button--variant-link',
  branded: 'curve-button--variant-branded',
} satisfies Record<ButtonVariantName, string>;

const brandClasses = {
  app: 'curve-button--brand-app',
  digid: 'curve-button--brand-digid',
  eduid: 'curve-button--brand-eduid',
} satisfies Record<ButtonBrandName, string>;

const sizeClasses = {
  default: 'curve-button--size-default',
  sm: 'curve-button--size-sm',
  lg: 'curve-button--size-lg',
  icon: 'curve-button--size-icon',
  'icon-xs': 'curve-button--size-icon-xs',
  'icon-sm': 'curve-button--size-icon-sm',
  'icon-lg': 'curve-button--size-icon-lg',
} satisfies Record<ButtonSizeName, string>;

export type ButtonVariants = {
  variant?: ButtonVariantName | null;
  size?: ButtonSizeName | null;
  /** Only with `variant: 'branded'`: whose colours the button uses. */
  brand?: ButtonBrandName | null;
};

export function buttonVariants({
  variant,
  size,
  brand,
  class: className,
}: ButtonVariants & { class?: ClassValue } = {}): string {
  return hlm(
    'curve-button',
    variantClasses[variant ?? 'default'],
    sizeClasses[size ?? 'default'],
    variant === 'branded' && brandClasses[brand ?? 'app'],
    className,
  );
}

@Directive({
  selector: 'button[hlmBtn], a[hlmBtn]',
  exportAs: 'hlmBtn',
  hostDirectives: [{ directive: BrnButton, inputs: ['disabled'] }],
  // No data-variant/data-size host attributes: the modifier classes carry them,
  // and a bare [data-size] would trip ancestors' `:has([data-size=…])` rules
  // (e.g. the item group gap).
  host: { 'data-slot': 'button', '[attr.data-brand]': '_dataBrand()' },
})
export class HlmButton {
  private readonly _config = injectBrnButtonConfig();

  private readonly _additionalClasses = signal<ClassValue>('');

  public readonly variant = input<ButtonVariants['variant']>(this._config.variant);

  public readonly size = input<ButtonVariants['size']>(this._config.size);

  /** Only with `variant="branded"`: whose colours the button uses. */
  public readonly brand = input<ButtonVariants['brand']>('app');

  protected readonly _dataBrand = computed(() =>
    this.variant() === 'branded' ? (this.brand() ?? 'app') : null,
  );

  constructor() {
    classes(() => [
      buttonVariants({ variant: this.variant(), size: this.size(), brand: this.brand() }),
      this._additionalClasses(),
    ]);
  }

  setClass(classes: string): void {
    this._additionalClasses.set(classes);
  }
}

/**
 * The logo tile at the start of a `variant="branded"` button. Put the logo inside (an `<img>`
 * or `<svg>`); give it `alt=""` or `aria-hidden`, because the button's label already says what
 * it does. While loading, put an `hlm-spinner` inside instead.
 */
@Directive({
  selector: '[hlmBtnBrandLogo]',
  host: { class: 'curve-button-brand-logo', 'data-slot': 'button-brand-logo' },
})
export class HlmButtonBrandLogo {}
