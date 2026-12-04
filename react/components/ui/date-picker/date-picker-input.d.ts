import { Calendar } from '../calendar';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
type DatePickerInputProps = Omit<React.ComponentProps<'input'>, 'id' | 'type' | 'value' | 'defaultValue' | 'onChange'> & {
    /**
     * Id of the text input. Required: a form field always has a label, so point a
     * `<FieldLabel htmlFor>` at it.
     */
    id: string;
    date?: Date;
    onDateChange?: (date: Date | undefined) => void;
    /** Turns a date into the text shown in the input. Defaults to date-fns `PP` ("Oct 26, 2026"). */
    formatDate?: (date: Date) => string;
    /**
     * Turns typed text into a date. Return `undefined` for invalid text: the date is cleared and
     * the text is kept so the user can fix it.
     */
    parseDate?: (value: string) => Date | undefined;
    /** Show a clear button while the input has text. */
    showClear?: boolean;
    /** Open the calendar when the input is clicked. */
    openOnClick?: boolean;
    /** Accessible label for the clear button. */
    clearAriaLabel?: string;
    /** Accessible label for the calendar button. */
    calendarAriaLabel?: string;
    /** Props for the calendar in the popover. */
    calendarProps?: Omit<React.ComponentProps<typeof Calendar>, 'mode' | 'selected' | 'onSelect'>;
};
/**
 * A text input for a date, with a calendar button. The label points at the input, so screen
 * readers hear the label as its name and the date as its value; `aria-invalid` and
 * `aria-describedby` go on the input as on any other field.
 *
 * The input also sets `aria-invalid="true"` by itself while its text can't be parsed as a date
 * (checked on blur and Enter), on top of any `aria-invalid` you pass.
 */
declare function DatePickerInput({ id, date, onDateChange, formatDate, parseDate, showClear, openOnClick, clearAriaLabel: clearAriaLabelProp, calendarAriaLabel: calendarAriaLabelProp, calendarProps, disabled, className, onBlur, onClick, onKeyDown, 'aria-invalid': ariaInvalid, ...props }: DatePickerInputProps): React.JSX.Element;
export { DatePickerInput };
export type { DatePickerInputProps };
