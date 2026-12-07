// No 'use client' here on purpose: `buttonGroupVariants` only builds class
// names, so Server Components can call it too.
import type { ButtonGroupOrientationName } from '@surfnet/curve-contracts';

import { cn } from '@/lib/utils';

import styles from './button-group.module.css';

export type ButtonGroupVariantsOptions = {
  orientation?: ButtonGroupOrientationName;
  className?: string;
};

function buttonGroupVariants({ className }: ButtonGroupVariantsOptions = {}) {
  return cn(styles.group, className);
}

export { buttonGroupVariants };
