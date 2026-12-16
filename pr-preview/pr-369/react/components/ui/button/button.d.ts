import { Button as ButtonPrimitive } from '@base-ui/react/button';
import { ButtonBrandName, ButtonSizeName, ButtonVariantName } from '../../../lib/contract-names.generated';
type ButtonVariantsOptions = {
    variant?: ButtonVariantName;
    size?: ButtonSizeName;
    /** Only with `variant="branded"`: whose colours the button uses. */
    brand?: ButtonBrandName;
    className?: string;
};
declare function buttonVariants({ variant, size, brand, className, }?: ButtonVariantsOptions): string;
type ButtonProps = ButtonPrimitive.Props & ButtonVariantsOptions & {
    variant?: ButtonVariantName;
    size?: ButtonSizeName;
};
declare function Button({ className, variant, size, brand, ...props }: ButtonProps): import("react").JSX.Element;
/**
 * The logo tile at the start of a `variant="branded"` button. Put the logo inside (an `<img>`
 * or `<svg>`); give it `alt=""` or `aria-hidden`, because the button's label already says
 * what it does. While loading, put a `Spinner` inside instead.
 */
declare function ButtonBrandLogo({ className, ...props }: React.ComponentProps<'span'>): import("react").JSX.Element;
export { Button, ButtonBrandLogo, buttonVariants };
