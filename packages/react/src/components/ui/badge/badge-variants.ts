// No 'use client' here on purpose: `badgeVariants` only builds class names, so
// Server Components can call it too (e.g. to style a link as a badge).
import type { BadgeVariantName } from '@surfnet/curve-contracts';

import { cn } from '@/lib/utils';

import badgeStyles from './badge.module.css';

type BadgeModuleClasses = {
  badge: string;
  variantDefault: string;
  variantSecondary: string;
  variantInfo: string;
  variantSuccess: string;
  variantWarning: string;
  variantDanger: string;
  variantOutline: string;
  variantGhost: string;
  variantLink: string;
};

const styles = badgeStyles as BadgeModuleClasses;

const variantClass: Record<BadgeVariantName, string> = {
  default: styles.variantDefault,
  secondary: styles.variantSecondary,
  info: styles.variantInfo,
  success: styles.variantSuccess,
  warning: styles.variantWarning,
  danger: styles.variantDanger,
  outline: styles.variantOutline,
  ghost: styles.variantGhost,
  link: styles.variantLink,
};

type BadgeVariantsOptions = {
  variant?: BadgeVariantName;
  className?: string;
};

function badgeVariants({ variant = 'default', className }: BadgeVariantsOptions = {}) {
  return cn(styles.badge, variantClass[variant], className);
}

export { badgeVariants, type BadgeVariantsOptions };
