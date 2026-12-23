import { Button } from '../button';
import { Sheet, SheetClose, SheetContent, SheetTrigger } from '../sheet';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
type CurveFilterSheetProps = React.ComponentProps<typeof Sheet>;
/**
 * Shows the filters in a sheet, for small screens. Doesn't render its own HTML element. Changes
 * apply right away, so closing it is enough to see the results.
 */
declare function CurveFilterSheet(props: CurveFilterSheetProps): React.JSX.Element;
type CurveFilterSheetTriggerProps = React.ComponentProps<typeof SheetTrigger>;
/**
 * Opens the sheet, like "Filters (3)". Renders an outline `Button` with an icon. Its text defaults
 * to the `curve-filter.sheet-trigger` microcopy, "Filters".
 */
declare function CurveFilterSheetTrigger({ children, ...props }: CurveFilterSheetTriggerProps): React.JSX.Element;
type CurveFilterSheetContentProps = Omit<React.ComponentProps<typeof SheetContent>, 'className'> & {
    className?: string | undefined;
};
/**
 * The sheet itself, which slides up over the whole screen. Renders a `<div>` element in a portal.
 * Add `CurveFilterSheetHeader`, `CurveFilterSheetBody` and `CurveFilterSheetFooter`.
 *
 * Screen readers ignore the page behind it, so add a `CurveFilterResultCount` to the sheet, which
 * they announce when it changes.
 */
declare function CurveFilterSheetContent({ className, ...props }: CurveFilterSheetContentProps): React.JSX.Element;
/** The title of the sheet, like "Filters (3)". Renders a `<div>` element. */
declare function CurveFilterSheetHeader({ className, children, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
/** The filter groups in the sheet, which scroll between the header and footer. Renders a `<div>`. */
declare function CurveFilterSheetBody({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
/**
 * The buttons below the filters, like `CurveFilterClear` and a `CurveFilterSheetClose` for showing
 * the results. Renders a `<div>` element.
 */
declare function CurveFilterSheetFooter({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
type CurveFilterSheetCloseProps = React.ComponentProps<typeof SheetClose> & Pick<React.ComponentProps<typeof Button>, 'variant' | 'size'>;
/** Closes the sheet, like "Show 1,431 results". Renders a `Button`. */
declare function CurveFilterSheetClose({ variant, size, ...props }: CurveFilterSheetCloseProps): React.JSX.Element;
export { CurveFilterSheet, CurveFilterSheetBody, CurveFilterSheetClose, CurveFilterSheetContent, CurveFilterSheetFooter, CurveFilterSheetHeader, CurveFilterSheetTrigger, };
export type { CurveFilterSheetCloseProps, CurveFilterSheetContentProps, CurveFilterSheetProps, CurveFilterSheetTriggerProps, };
