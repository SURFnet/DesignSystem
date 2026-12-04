'use client';

import {
  CheckCircleIcon,
  InfoIcon,
  SpinnerIcon,
  WarningIcon,
  XCircleIcon,
} from '@phosphor-icons/react';
import { useTheme } from 'next-themes';
import { Toaster as Sonner, type ToasterProps } from 'sonner';

import styles from './sonner.module.css';

const Toaster = ({ ...props }: ToasterProps) => {
  const { theme = 'system' } = useTheme();

  return (
    <Sonner
      theme={theme as ToasterProps['theme']}
      className={styles.toaster}
      icons={{
        success: <CheckCircleIcon className={styles.icon} />,
        info: <InfoIcon className={styles.icon} />,
        warning: <WarningIcon className={styles.icon} />,
        error: <XCircleIcon className={styles.icon} />,
        loading: <SpinnerIcon className={styles.iconSpin} />,
      }}
      style={
        {
          '--normal-bg': 'var(--background-raised)',
          '--normal-text': 'var(--foreground)',
          '--normal-border': 'var(--border)',
          '--border-radius': 'var(--radius)',
        } as React.CSSProperties
      }
      {...props}
    />
  );
};

export { Toaster };
