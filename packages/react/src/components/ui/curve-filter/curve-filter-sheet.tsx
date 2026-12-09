'use client';

import * as React from 'react';
import { SlidersHorizontalIcon } from '@phosphor-icons/react';

import { useMicrocopy } from '@/lib/microcopy';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from '@/components/ui/sheet';

import filterStyles from './curve-filter.module.css';

type FilterSheetModuleClasses = Record<
  'sheet' | 'sheetHeader' | 'sheetTitle' | 'sheetBody' | 'sheetFooter',
  string
>;

const styles = filterStyles as FilterSheetModuleClasses;

type CurveFilterSheetProps = React.ComponentProps<typeof Sheet>;

/**
 * Shows the filters in a sheet, for small screens. Doesn't render its own HTML element. Changes
 * apply right away, so closing it is enough to see the results.
 */
function CurveFilterSheet(props: CurveFilterSheetProps) {
  return <Sheet {...props} />;
}

type CurveFilterSheetTriggerProps = React.ComponentProps<typeof SheetTrigger>;

/**
 * Opens the sheet, like "Filters (3)". Renders an outline `Button` with an icon. Its text defaults
 * to the `curve-filter.sheet-trigger` microcopy, "Filters".
 */
function CurveFilterSheetTrigger({ children, ...props }: CurveFilterSheetTriggerProps) {
  const texts = useMicrocopy();
  return (
    <SheetTrigger render={<Button variant="outline" />} {...props}>
      <SlidersHorizontalIcon data-icon="inline-start" aria-hidden />
      {children ?? texts['curve-filter.sheet-trigger']}
    </SheetTrigger>
  );
}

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
function CurveFilterSheetContent({ className, ...props }: CurveFilterSheetContentProps) {
  return <SheetContent side="bottom" {...props} className={cn(styles.sheet, className)} />;
}

/** The title of the sheet, like "Filters (3)". Renders a `<div>` element. */
function CurveFilterSheetHeader({ className, children, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="curve-filter-sheet-header"
      {...props}
      className={cn(styles.sheetHeader, className)}
    >
      <SheetTitle className={styles.sheetTitle}>{children}</SheetTitle>
    </div>
  );
}

/** The filter groups in the sheet, which scroll between the header and footer. Renders a `<div>`. */
function CurveFilterSheetBody({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="curve-filter-sheet-body"
      {...props}
      className={cn(styles.sheetBody, className)}
    />
  );
}

/**
 * The buttons below the filters, like `CurveFilterClear` and a `CurveFilterSheetClose` for showing
 * the results. Renders a `<div>` element.
 */
function CurveFilterSheetFooter({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div
      data-slot="curve-filter-sheet-footer"
      {...props}
      className={cn(styles.sheetFooter, className)}
    />
  );
}

type CurveFilterSheetCloseProps = React.ComponentProps<typeof SheetClose> &
  Pick<React.ComponentProps<typeof Button>, 'variant' | 'size'>;

/** Closes the sheet, like "Show 1,431 results". Renders a `Button`. */
function CurveFilterSheetClose({ variant, size, ...props }: CurveFilterSheetCloseProps) {
  return <SheetClose render={<Button variant={variant} size={size} />} {...props} />;
}

export {
  CurveFilterSheet,
  CurveFilterSheetBody,
  CurveFilterSheetClose,
  CurveFilterSheetContent,
  CurveFilterSheetFooter,
  CurveFilterSheetHeader,
  CurveFilterSheetTrigger,
};
export type {
  CurveFilterSheetCloseProps,
  CurveFilterSheetContentProps,
  CurveFilterSheetProps,
  CurveFilterSheetTriggerProps,
};
