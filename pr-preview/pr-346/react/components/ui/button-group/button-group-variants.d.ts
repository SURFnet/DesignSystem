import { ButtonGroupOrientationName } from '@surfnet/curve-contracts';
export type ButtonGroupVariantsOptions = {
    orientation?: ButtonGroupOrientationName;
    className?: string;
};
declare function buttonGroupVariants({ className }?: ButtonGroupVariantsOptions): string;
export { buttonGroupVariants };
