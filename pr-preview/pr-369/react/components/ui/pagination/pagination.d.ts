import { useRender } from '@base-ui/react/use-render';
import { Button } from '../button';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
declare function Pagination({ className, ...props }: React.ComponentProps<'nav'>): React.JSX.Element;
declare function PaginationContent({ className, ...props }: React.ComponentProps<'ul'>): React.JSX.Element;
declare function PaginationItem({ ...props }: React.ComponentProps<'li'>): React.JSX.Element;
type PaginationLinkProps = useRender.ComponentProps<'a'> & {
    isActive?: boolean;
} & Pick<React.ComponentProps<typeof Button>, 'size'>;
/**
 * A link to a page. Renders an `<a>` element.
 * Pass `render={<Link href="…" />}` to use your router's link.
 */
declare function PaginationLink({ className, isActive, size, render, ...props }: PaginationLinkProps): React.JSX.Element;
declare function PaginationPrevious({ className, text: textProp, iconOnly, 'aria-label': ariaLabelProp, ...props }: React.ComponentProps<typeof PaginationLink> & {
    text?: string;
    iconOnly?: boolean;
}): React.JSX.Element;
declare function PaginationNext({ className, text: textProp, iconOnly, 'aria-label': ariaLabelProp, ...props }: React.ComponentProps<typeof PaginationLink> & {
    text?: string;
    iconOnly?: boolean;
}): React.JSX.Element;
declare function PaginationEllipsis({ className, srOnlyText: srOnlyTextProp, ...props }: React.ComponentProps<'span'> & {
    srOnlyText?: string;
}): React.JSX.Element;
export { Pagination, PaginationContent, PaginationEllipsis, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious, };
