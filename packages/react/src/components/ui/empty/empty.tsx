'use client';

import type { EmptyAppearanceName, EmptyMediaVariantName } from '@surfnet/curve-contracts';

import { cn } from '@/lib/utils';

import styles from './empty.module.css';

const appearanceClass = {
  transparent: styles.appearanceTransparent,
  boxed: styles.appearanceBoxed,
  filled: styles.appearanceFilled,
  muted: styles.appearanceMuted,
} satisfies Record<EmptyAppearanceName, string | undefined>;

function Empty({
  className,
  appearance = 'boxed',
  ...props
}: React.ComponentProps<'div'> & { appearance?: EmptyAppearanceName }) {
  return (
    <div
      data-slot="empty"
      data-appearance={appearance}
      className={cn(styles.empty, appearanceClass[appearance], className)}
      {...props}
    />
  );
}

function EmptyHeader({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-header" className={cn(styles.header, className)} {...props} />;
}

function EmptyMedia({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & { variant?: EmptyMediaVariantName }) {
  return (
    <div
      data-slot="empty-icon"
      data-variant={variant}
      className={cn(styles.media, className)}
      {...props}
    />
  );
}

function EmptyTitle({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-title" className={cn(styles.title, className)} {...props} />;
}

function EmptyDescription({ className, ...props }: React.ComponentProps<'p'>) {
  return (
    <div data-slot="empty-description" className={cn(styles.description, className)} {...props} />
  );
}

function EmptyContent({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="empty-content" className={cn(styles.content, className)} {...props} />;
}

export { Empty, EmptyHeader, EmptyTitle, EmptyDescription, EmptyContent, EmptyMedia };
