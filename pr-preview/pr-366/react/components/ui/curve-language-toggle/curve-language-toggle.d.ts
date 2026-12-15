import { useRender } from '@base-ui/react/use-render';
import { CurveLanguageToggleVariantName } from '../../../lib/contract-names.generated';
import { NativeSelect } from '../native-select';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
/**
 * Lets the user switch the page to another language.
 * `variant="toggle"` (default): one `CurveLanguageToggleItem` per language, side by side.
 * `variant="select"`: one `CurveLanguageToggleSelect`, for more than two languages.
 */
declare function CurveLanguageToggle({ className, variant, 'aria-label': ariaLabelProp, ...props }: React.ComponentProps<'nav'> & {
    variant?: CurveLanguageToggleVariantName;
}): React.JSX.Element;
/**
 * One language in `CurveLanguageToggle`. Set `active` on the current language, and `lang`
 * (plus `hrefLang` on a link) to that language's code, e.g. `lang="nl"`.
 * Renders an `<a>`; pass `render={<Link href="…" />}` for your router's link, or
 * `render={<button type="button" />}` when switching happens without a page load.
 */
declare function CurveLanguageToggleItem({ className, active, render, ...props }: useRender.ComponentProps<'a'> & {
    active?: boolean;
}): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
/**
 * The select in `<CurveLanguageToggle variant="select">`, with a globe icon before it.
 * Put a `NativeSelectOption` with `value` and `lang` inside for each language, and switch
 * the language (or go to that page) in `onChange`.
 */
declare function CurveLanguageToggleSelect({ className, 'aria-label': ariaLabelProp, ...props }: React.ComponentProps<typeof NativeSelect>): React.JSX.Element;
export { CurveLanguageToggle, CurveLanguageToggleItem, CurveLanguageToggleSelect };
