import { DateRange } from 'react-day-picker';
import { Calendar } from '../calendar';
import * as React from '../../../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
declare function DatePicker({ date, onDateChange, placeholder: placeholderProp, formatDate, triggerClassName, ...props }: Omit<React.ComponentProps<typeof Calendar>, 'mode' | 'selected' | 'onSelect'> & {
    date?: Date;
    onDateChange?: (date: Date | undefined) => void;
    placeholder?: string;
    /** Turns the picked date into the text on the trigger. Default: "October 26th, 2026". */
    formatDate?: (date: Date) => string;
    triggerClassName?: string;
}): React.JSX.Element;
declare function DateRangePicker({ dateRange, onDateRangeChange, placeholder: placeholderProp, formatDate, formatRange, triggerClassName, ...props }: Omit<React.ComponentProps<typeof Calendar>, 'mode' | 'selected' | 'onSelect'> & {
    dateRange?: DateRange;
    onDateRangeChange?: (dateRange: DateRange | undefined) => void;
    placeholder?: string;
    /** Turns one date into text, also when only the start date is picked. Default: "Oct 26, 2026". */
    formatDate?: (date: Date) => string;
    /** Turns a full range into the text on the trigger. Default: the `date-picker.range` microcopy, "{from} - {to}". */
    formatRange?: (from: Date, to: Date) => string;
    triggerClassName?: string;
}): React.JSX.Element;
export { DatePicker, DateRangePicker };
