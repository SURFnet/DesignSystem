import { FieldOrientationName } from '../../../lib/contract-names.generated';
import { Label } from '../label';
declare function FieldSet({ className, optional, ...props }: React.ComponentProps<'fieldset'> & {
    /** Mark this group of fields optional. Groups are required by default. */
    optional?: boolean;
}): import("react").JSX.Element;
declare function FieldLegend({ className, children, variant, optionalText: optionalTextProp, ...props }: React.ComponentProps<'legend'> & {
    variant?: 'legend' | 'label';
    /** Suffix shown when the surrounding FieldSet is `optional`. */
    optionalText?: React.ReactNode;
}): import("react").JSX.Element;
declare function FieldGroup({ className, ...props }: React.ComponentProps<'div'>): import("react").JSX.Element;
export type FieldVariantsOptions = {
    orientation?: FieldOrientationName;
    className?: string;
};
declare function fieldVariants({ className }?: FieldVariantsOptions): string;
declare function Field({ className, orientation, optional, ...props }: React.ComponentProps<'div'> & FieldVariantsOptions & {
    /** Mark this field optional. Fields are required by default. */
    optional?: boolean;
}): import("react").JSX.Element;
declare function FieldContent({ className, ...props }: React.ComponentProps<'div'>): import("react").JSX.Element;
declare function FieldLabel({ className, children, optionalText: optionalTextProp, ...props }: React.ComponentProps<typeof Label> & {
    /** Suffix shown when the surrounding Field is `optional`. */
    optionalText?: React.ReactNode;
}): import("react").JSX.Element;
declare function FieldTitle({ className, ...props }: React.ComponentProps<'div'>): import("react").JSX.Element;
declare function FieldDescription({ className, ...props }: React.ComponentProps<'p'>): import("react").JSX.Element;
declare function FieldSeparator({ children, className, ...props }: React.ComponentProps<'div'> & {
    children?: React.ReactNode;
}): import("react").JSX.Element;
declare function FieldError({ className, children, errors, ...props }: React.ComponentProps<'div'> & {
    errors?: Array<{
        message?: string;
    } | undefined>;
}): import("react").JSX.Element | null;
export { Field, FieldLabel, FieldDescription, FieldError, FieldGroup, FieldLegend, FieldSeparator, FieldSet, FieldContent, FieldTitle, fieldVariants, };
