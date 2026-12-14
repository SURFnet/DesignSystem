import { OTPInput } from 'input-otp';
import { InputOtpVariantName } from '../../../lib/contract-names.generated';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
declare function InputOTP({ className, containerClassName, value, defaultValue, onChange, maxLength, completeAnnouncement: completeAnnouncementProp, ...props }: React.ComponentProps<typeof OTPInput> & {
    containerClassName?: string;
    /** Screen-reader announcement when every slot is filled, including after paste. */
    completeAnnouncement?: string;
}): React.JSX.Element;
declare function InputOTPGroup({ className, variant, ...props }: React.ComponentProps<'div'> & {
    /** `with-spacing` gives each slot its own rounded border, with a gap between slots. */
    variant?: InputOtpVariantName;
}): React.JSX.Element;
declare function InputOTPSlot({ index, className, ...props }: React.ComponentProps<'div'> & {
    index: number;
}): React.JSX.Element;
declare function InputOTPSeparator({ ...props }: React.ComponentProps<'div'>): React.JSX.Element;
export { InputOTP, InputOTPGroup, InputOTPSlot, InputOTPSeparator };
