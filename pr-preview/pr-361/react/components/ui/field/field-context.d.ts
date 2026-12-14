import { FieldNecessityName } from '../../../lib/contract-names.generated';
export declare const FieldContext: import('../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react').Context<{
    necessity: FieldNecessityName;
} | null>;
/** Set by `<FieldSet optional>`: the legend shows the suffix, the controls inside drop `aria-required`. */
export declare const FieldSetContext: import('../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react').Context<{
    necessity: FieldNecessityName;
} | null>;
/** `true` unless inside a `<FieldSet optional>`. */
export declare function useFieldSetRequired(): boolean;
/** `true` unless inside a `<Field optional>`. Outside a Field: required. */
export declare function useFieldRequired(): boolean;
/**
 * `aria-required` for a form control: an explicit value wins, otherwise the Field and FieldSet
 * decide (required unless either is `optional`).
 */
export declare function useAriaRequired(own: React.AriaAttributes['aria-required']): (boolean | "true" | "false") | undefined;
