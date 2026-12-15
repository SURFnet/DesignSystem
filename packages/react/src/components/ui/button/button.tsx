import { Button as ButtonPrimitive } from '@base-ui/react/button';
import type {
  ButtonBrandName,
  ButtonSizeName,
  ButtonVariantName,
} from '@/lib/contract-names.generated';

import { cn } from '@/lib/utils';

import buttonStyles from './button.module.css';

type ButtonModuleClasses = {
  button: string;
  variantDefault: string;
  variantOutline: string;
  variantSecondary: string;
  variantGhost: string;
  variantDestructive: string;
  variantLink: string;
  variantBranded: string;
  brandApp: string;
  brandDigid: string;
  brandEduid: string;
  brandLogo: string;
  sizeDefault: string;
  sizeSm: string;
  sizeLg: string;
  sizeIcon: string;
  sizeIconXs: string;
  sizeIconSm: string;
  sizeIconLg: string;
};

const styles = buttonStyles as ButtonModuleClasses;

const variantClass: Record<ButtonVariantName, string> = {
  default: styles.variantDefault,
  outline: styles.variantOutline,
  secondary: styles.variantSecondary,
  ghost: styles.variantGhost,
  destructive: styles.variantDestructive,
  link: styles.variantLink,
  branded: styles.variantBranded,
};

const brandClass: Record<ButtonBrandName, string> = {
  app: styles.brandApp,
  digid: styles.brandDigid,
  eduid: styles.brandEduid,
};

const sizeClass: Record<ButtonSizeName, string> = {
  default: styles.sizeDefault,
  sm: styles.sizeSm,
  lg: styles.sizeLg,
  icon: styles.sizeIcon,
  'icon-xs': styles.sizeIconXs,
  'icon-sm': styles.sizeIconSm,
  'icon-lg': styles.sizeIconLg,
};

type ButtonVariantsOptions = {
  variant?: ButtonVariantName;
  size?: ButtonSizeName;
  /** Only with `variant="branded"`: whose colours the button uses. */
  brand?: ButtonBrandName;
  className?: string;
};

function buttonVariants({
  variant = 'default',
  size = 'default',
  brand = 'app',
  className,
}: ButtonVariantsOptions = {}) {
  return cn(
    styles['button'],
    variantClass[variant],
    sizeClass[size],
    variant === 'branded' && brandClass[brand],
    className,
  );
}

type ButtonProps = ButtonPrimitive.Props &
  ButtonVariantsOptions & {
    variant?: ButtonVariantName;
    size?: ButtonSizeName;
  };

function Button({
  className,
  variant = 'default',
  size = 'default',
  brand = 'app',
  ...props
}: ButtonProps) {
  return (
    <ButtonPrimitive
      data-slot="button"
      data-variant={variant}
      data-size={size}
      data-brand={variant === 'branded' ? brand : undefined}
      className={buttonVariants({ variant, size, brand, className })}
      {...props}
    />
  );
}

/**
 * The logo tile at the start of a `variant="branded"` button. Put the logo inside (an `<img>`
 * or `<svg>`); give it `alt=""` or `aria-hidden`, because the button's label already says
 * what it does. While loading, put a `Spinner` inside instead.
 */
function ButtonBrandLogo({ className, ...props }: React.ComponentProps<'span'>) {
  return (
    <span data-slot="button-brand-logo" className={cn(styles.brandLogo, className)} {...props} />
  );
}

export { Button, ButtonBrandLogo, buttonVariants };
