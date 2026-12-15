import { useRender } from '@base-ui/react/use-render';
import { ItemMediaVariantName, ItemSizeName, ItemVariantName } from '../../../lib/contract-names.generated';
import { Separator } from '../separator';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
export type ItemVariantsOptions = {
    variant?: ItemVariantName;
    size?: ItemSizeName;
    className?: string;
};
declare function itemVariants({ variant, size, className, }?: ItemVariantsOptions): string;
/** Renders a `<ul>`; `Item`s inside it default to `<li>` so the list stays valid. */
declare function ItemGroup({ className, ...props }: React.ComponentProps<'ul'>): React.JSX.Element;
declare function ItemSeparator({ className, ...props }: React.ComponentProps<typeof Separator>): React.JSX.Element;
export type ItemProps = useRender.ComponentProps<'div'> & ItemVariantsOptions & {
    /**
     * The whole item is one link or button: it gets a chevron at the end and hover and pressed
     * states. Render it as that element, e.g. `render={<a href="…" />}`, and put no other links
     * or buttons inside. Leave it off for an item that holds its own buttons in `ItemActions`.
     */
    clickable?: boolean;
};
declare function Item({ className, variant, size, clickable, render, ...props }: ItemProps): React.ReactElement<unknown, string | React.JSXElementConstructor<any>>;
declare function ItemMedia({ className, variant, ...props }: React.ComponentProps<'div'> & {
    variant?: ItemMediaVariantName;
}): React.JSX.Element;
declare function ItemContent({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function ItemTitle({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function ItemDescription({ className, ...props }: React.ComponentProps<'p'>): React.JSX.Element;
declare function ItemActions({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function ItemHeader({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
declare function ItemFooter({ className, ...props }: React.ComponentProps<'div'>): React.JSX.Element;
export { Item, ItemMedia, ItemContent, ItemActions, ItemGroup, ItemSeparator, ItemTitle, ItemDescription, ItemHeader, ItemFooter, itemVariants, };
