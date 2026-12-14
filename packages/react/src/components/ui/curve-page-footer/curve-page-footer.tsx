import * as React from 'react';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import type { CurvePageFooterAppearanceName } from '@/lib/contract-names.generated';

import { cn } from '@/lib/utils';

import pageFooterStyles from './curve-page-footer.module.css';

type PageFooterModuleClasses = Record<
  | 'root'
  | 'appearanceTransparent'
  | 'appearanceFilled'
  | 'appearanceMuted'
  | 'appearancePrimary'
  | 'appearancePrimaryStrong'
  | 'appearanceInverse'
  | 'start'
  | 'end',
  string
>;

const styles = pageFooterStyles as PageFooterModuleClasses;

const appearanceClass = {
  transparent: styles.appearanceTransparent,
  filled: styles.appearanceFilled,
  muted: styles.appearanceMuted,
  primary: styles.appearancePrimary,
  'primary-strong': styles.appearancePrimaryStrong,
  inverse: styles.appearanceInverse,
} satisfies Record<CurvePageFooterAppearanceName, string>;

/**
 * The footer at the bottom of a page. Renders a `<footer>` with `CurvePageFooterStart` and
 * `CurvePageFooterEnd` in it: side by side on wide containers, stacked on narrow ones. Styles the
 * links inside it.
 */
function CurvePageFooter({
  className,
  appearance = 'transparent',
  render,
  ...props
}: useRender.ComponentProps<'footer'> & { appearance?: CurvePageFooterAppearanceName }) {
  return useRender({
    defaultTagName: 'footer',
    props: mergeProps<'footer'>(
      { className: cn(styles.root, appearanceClass[appearance], className) },
      props,
    ),
    render,
    state: { slot: 'curve-page-footer', appearance },
  });
}

/** The start of the footer, like links to the terms and the privacy policy. */
function CurvePageFooterStart({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="curve-page-footer-start" className={cn(styles.start, className)} {...props} />
  );
}

/** The end of the footer, like a logo. */
function CurvePageFooterEnd({ className, ...props }: React.ComponentProps<'div'>) {
  return <div data-slot="curve-page-footer-end" className={cn(styles.end, className)} {...props} />;
}

export { CurvePageFooter, CurvePageFooterStart, CurvePageFooterEnd };
