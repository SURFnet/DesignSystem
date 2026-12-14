'use client';

import * as React from 'react';
import { OTPInput, OTPInputContext } from 'input-otp';
import { MinusIcon } from '@phosphor-icons/react';
import type { InputOtpVariantName } from '@/lib/contract-names.generated';

import { cn } from '@/lib/utils';
import { useAriaRequired } from '@/components/ui/field/field-context';

import styles from './input-otp.module.css';
import { useMicrocopy } from '@/lib/microcopy';

function InputOTP({
  className,
  containerClassName,
  value,
  defaultValue,
  onChange,
  maxLength,
  completeAnnouncement: completeAnnouncementProp,
  ...props
}: React.ComponentProps<typeof OTPInput> & {
  containerClassName?: string;
  /** Screen-reader announcement when every slot is filled, including after paste. */
  completeAnnouncement?: string;
}) {
  const texts = useMicrocopy();
  const completeAnnouncement = completeAnnouncementProp ?? texts['input-otp.complete'];
  // CURVE: required by default unless inside <Field optional> (issue #144).
  const ariaRequired = useAriaRequired(props['aria-required']);
  const [uncontrolledValue, setUncontrolledValue] = React.useState(() =>
    typeof defaultValue === 'string' ? defaultValue : '',
  );
  const currentValue = value !== undefined ? value : uncontrolledValue;

  return (
    <>
      <OTPInput
        data-slot="input-otp"
        containerClassName={cn(styles.container, containerClassName)}
        spellCheck={false}
        aria-required={ariaRequired}
        className={cn(styles.input, className)}
        {...props}
        value={value}
        defaultValue={defaultValue}
        maxLength={maxLength}
        onChange={(next) => {
          if (value === undefined) {
            setUncontrolledValue(next);
          }
          onChange?.(next);
        }}
      />
      <div
        data-slot="input-otp-status"
        role="status"
        aria-live="polite"
        aria-atomic
        className={styles.srOnly}
      >
        {currentValue.length === maxLength ? completeAnnouncement : ''}
      </div>
    </>
  );
}

// CURVE: `with-spacing` variant from Figma (issue #262).
const groupVariantClass = {
  default: '',
  'with-spacing': styles.groupWithSpacing ?? '',
} satisfies Record<InputOtpVariantName, string>;

function InputOTPGroup({
  className,
  variant = 'default',
  ...props
}: React.ComponentProps<'div'> & {
  /** `with-spacing` gives each slot its own rounded border, with a gap between slots. */
  variant?: InputOtpVariantName;
}) {
  return (
    <div
      data-slot="input-otp-group"
      data-variant={variant}
      className={cn(styles.group, groupVariantClass[variant], className)}
      {...props}
    />
  );
}

function InputOTPSlot({
  index,
  className,
  ...props
}: React.ComponentProps<'div'> & {
  index: number;
}) {
  const inputOTPContext = React.useContext(OTPInputContext);
  const { char, hasFakeCaret, isActive } = inputOTPContext?.slots[index] ?? {};

  return (
    <div
      data-slot="input-otp-slot"
      data-active={isActive}
      className={cn(styles.slot, className)}
      {...props}
    >
      {char}
      {hasFakeCaret ? (
        <div className={styles.caretWrap}>
          <div className={styles.caret} />
        </div>
      ) : null}
    </div>
  );
}

function InputOTPSeparator({ ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="input-otp-separator" className={styles.separator} role="separator" {...props}>
      <MinusIcon />
    </div>
  );
}

export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
