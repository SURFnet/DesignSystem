'use client';

import * as React from 'react';
import { mergeProps } from '@base-ui/react/merge-props';
import { useRender } from '@base-ui/react/use-render';
import { GlobeIcon } from '@phosphor-icons/react';
import type { CurveLanguageToggleVariantName } from '@/lib/contract-names.generated';

import { cn } from '@/lib/utils';
import { useMicrocopy } from '@/lib/microcopy';
import { NativeSelect } from '@/components/ui/native-select';

import languageToggleStyles from './curve-language-toggle.module.css';

const styles = languageToggleStyles as Record<
  'root' | 'variantToggle' | 'variantSelect' | 'item' | 'selectIcon',
  string
>;

const variantClass = {
  toggle: styles.variantToggle,
  select: styles.variantSelect,
} satisfies Record<CurveLanguageToggleVariantName, string>;

/**
 * Lets the user switch the page to another language.
 * `variant="toggle"` (default): one `CurveLanguageToggleItem` per language, side by side.
 * `variant="select"`: one `CurveLanguageToggleSelect`, for more than two languages.
 */
function CurveLanguageToggle({
  className,
  variant = 'toggle',
  'aria-label': ariaLabelProp,
  ...props
}: React.ComponentProps<'nav'> & { variant?: CurveLanguageToggleVariantName }) {
  const texts = useMicrocopy();
  const ariaLabel = ariaLabelProp ?? texts['curve-language-toggle.label'];
  return (
    <nav
      data-slot="curve-language-toggle"
      data-variant={variant}
      aria-label={ariaLabel}
      className={cn(styles.root, variantClass[variant], className)}
      {...props}
    />
  );
}

/**
 * One language in `CurveLanguageToggle`. Set `active` on the current language, and `lang`
 * (plus `hrefLang` on a link) to that language's code, e.g. `lang="nl"`.
 * Renders an `<a>`; pass `render={<Link href="…" />}` for your router's link, or
 * `render={<button type="button" />}` when switching happens without a page load.
 */
function CurveLanguageToggleItem({
  className,
  active = false,
  render,
  ...props
}: useRender.ComponentProps<'a'> & { active?: boolean }) {
  return useRender({
    defaultTagName: 'a',
    props: mergeProps<'a'>(
      { className: cn(styles.item, className), 'aria-current': active ? 'true' : undefined },
      props,
    ),
    render,
    state: { slot: 'curve-language-toggle-item' },
  });
}

/**
 * The select in `<CurveLanguageToggle variant="select">`, with a globe icon before it.
 * Put a `NativeSelectOption` with `value` and `lang` inside for each language, and switch
 * the language (or go to that page) in `onChange`.
 */
function CurveLanguageToggleSelect({
  className,
  'aria-label': ariaLabelProp,
  ...props
}: React.ComponentProps<typeof NativeSelect>) {
  const texts = useMicrocopy();
  const ariaLabel = ariaLabelProp ?? texts['curve-language-toggle.select-label'];
  return (
    <>
      <GlobeIcon
        className={styles.selectIcon}
        aria-hidden="true"
        data-slot="curve-language-toggle-icon"
      />
      <NativeSelect aria-label={ariaLabel} aria-required={false} className={className} {...props} />
    </>
  );
}

export { CurveLanguageToggle, CurveLanguageToggleItem, CurveLanguageToggleSelect };
