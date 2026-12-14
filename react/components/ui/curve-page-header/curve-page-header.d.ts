import { useRender } from '@base-ui/react/use-render';
import { Icon } from '@phosphor-icons/react';
import { CurvePageHeaderMediaVariantName } from '../../../lib/contract-names.generated';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
/**
 * The top section of a page. Put the parts inside in this order: `Breadcrumb`,
 * `CurvePageHeaderMedia`, `CurvePageHeaderContent`, `CurvePageHeaderActions`,
 * `CurvePageHeaderTabs`. Only the title is required.
 */
declare function CurvePageHeader({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
/** Image, avatar or icon before the title. */
declare function CurvePageHeaderMedia({ className, variant, ...props }: React.ComponentProps<'div'> & {
    variant?: CurvePageHeaderMediaVariantName;
}): React.JSX.Element;
/** Holds the title, badges and description. */
declare function CurvePageHeaderContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
/** The page title. Renders an `<h1>`; pass `render={<h2 />}` for another level. */
declare function CurvePageHeaderTitle({ className, render, ...props }: useRender.ComponentProps<'h1'>): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
/** Badges next to the title. Kept outside the heading so they are not part of its name. */
declare function CurvePageHeaderBadges({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function CurvePageHeaderDescription({ className, ...props }: React.ComponentProps<'p'>): React.JSX.Element;
/** A page action. Mark one as `primary`; the others are shown as ghost buttons. */
interface CurvePageHeaderAction {
    id: string;
    label: string;
    icon?: Icon;
    primary?: boolean;
}
interface CurvePageHeaderActionsProps extends Omit<React.ComponentProps<'div'>, 'children'> {
    actions: CurvePageHeaderAction[];
    /** Accessible name of the overflow menu button on narrow screens. */
    moreActionsLabel?: string;
    /** Called when someone clicks an action button or picks one from the overflow menu. */
    onActionTriggered?: (action: CurvePageHeaderAction) => void;
}
/**
 * The page actions. Wide: secondary actions, then the primary action on the right.
 * Narrow: the primary action, one secondary action, and the rest in a "More actions" menu.
 * Built from a list so both layouts always show the same actions.
 */
declare function CurvePageHeaderActions({ actions, moreActionsLabel: moreActionsLabelProp, onActionTriggered, className, ...props }: CurvePageHeaderActionsProps): React.JSX.Element;
/** Page-level navigation under the header. Holds `CurvePageHeaderTab` links. */
declare function CurvePageHeaderTabs({ className, 'aria-label': ariaLabelProp, ...props }: React.ComponentProps<'nav'>): React.JSX.Element;
/**
 * One link in `CurvePageHeaderTabs`. Set `active` on the current page.
 * Pass `render={<Link href="…" />}` to use your router's link.
 */
declare function CurvePageHeaderTab({ className, active, render, ...props }: useRender.ComponentProps<'a'> & {
    active?: boolean;
}): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
export { CurvePageHeader, CurvePageHeaderActions, CurvePageHeaderBadges, CurvePageHeaderContent, CurvePageHeaderDescription, CurvePageHeaderMedia, CurvePageHeaderTab, CurvePageHeaderTabs, CurvePageHeaderTitle, };
export type { CurvePageHeaderAction, CurvePageHeaderActionsProps };
