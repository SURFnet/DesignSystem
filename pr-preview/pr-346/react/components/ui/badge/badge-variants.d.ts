import { BadgeVariantName } from '@surfnet/curve-contracts';
type BadgeVariantsOptions = {
    variant?: BadgeVariantName;
    className?: string;
};
declare function badgeVariants({ variant, className }?: BadgeVariantsOptions): string;
export { badgeVariants, type BadgeVariantsOptions };
