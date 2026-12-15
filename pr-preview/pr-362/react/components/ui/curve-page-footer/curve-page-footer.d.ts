import { useRender } from '@base-ui/react/use-render';
import { CurvePageFooterAppearanceName } from '../../../lib/contract-names.generated';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
/**
 * The footer at the bottom of a page. Renders a `<footer>` with `CurvePageFooterStart` and
 * `CurvePageFooterEnd` in it: side by side on wide containers, stacked on narrow ones. Styles the
 * links inside it.
 */
declare function CurvePageFooter({ className, appearance, render, ...props }: useRender.ComponentProps<'footer'> & {
    appearance?: CurvePageFooterAppearanceName;
}): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
/** The start of the footer, like links to the terms and the privacy policy. */
declare function CurvePageFooterStart({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
/** The end of the footer, like a logo. */
declare function CurvePageFooterEnd({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
export { CurvePageFooter, CurvePageFooterStart, CurvePageFooterEnd };
