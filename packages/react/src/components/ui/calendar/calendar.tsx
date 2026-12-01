'use client';

import * as React from 'react';
import { DayPicker, getDefaultClassNames, type DayButton, type Locale } from 'react-day-picker';
import { enUS, nl } from 'react-day-picker/locale';

import { cn } from '@/lib/utils';
import { useMicrocopy, useMicrocopyLocale, type MicrocopyLocale } from '@/lib/microcopy';
import { Button, buttonVariants } from '@/components/ui/button';
import { CaretLeftIcon, CaretRightIcon, CaretDownIcon } from '@phosphor-icons/react';

import styles from './calendar.module.css';

/** react-day-picker's translations (month names, screen-reader labels, dates) per microcopy language. */
const dayPickerLocales: Record<MicrocopyLocale, Locale> = { en: enUS, nl };

function Calendar({
  className,
  classNames,
  showOutsideDays = true,
  captionLayout = 'label',
  buttonVariant = 'ghost',
  locale: appLocale,
  formatters,
  labels,
  components,
  weekStartsOn,
  ...props
}: React.ComponentProps<typeof DayPicker> & {
  buttonVariant?: React.ComponentProps<typeof Button>['variant'];
}) {
  const defaultClassNames = getDefaultClassNames();
  const texts = useMicrocopy();
  const microcopyLocale = useMicrocopyLocale();
  // Without a `locale` prop, the calendar follows the microcopy language, and the day names come
  // from the microcopy itself (Sunday first). An app's own `locale` prop wins.
  const locale = appLocale ?? dayPickerLocales[microcopyLocale];
  const weekdayNames = appLocale ? undefined : texts['calendar.weekdays'].split(',');
  const weekdayLabels = appLocale ? undefined : texts['calendar.weekdays.label'].split(',');

  return (
    <DayPicker
      showOutsideDays={showOutsideDays}
      className={cn(styles.calendar, className)}
      captionLayout={captionLayout}
      locale={locale}
      // The Dutch translation starts weeks on Monday; keep Sunday (as before) unless the app sets it.
      weekStartsOn={weekStartsOn ?? (appLocale ? undefined : 0)}
      formatters={{
        formatMonthDropdown: (date) => date.toLocaleString(locale?.code, { month: 'short' }),
        ...(weekdayNames && { formatWeekdayName: (date) => weekdayNames[date.getDay()] ?? '' }),
        ...formatters,
      }}
      labels={{
        ...(weekdayLabels && { labelWeekday: (date) => weekdayLabels[date.getDay()] ?? '' }),
        ...labels,
      }}
      classNames={{
        root: cn(styles.root, defaultClassNames.root),
        months: cn(styles.months, defaultClassNames.months),
        month: cn(styles.month, defaultClassNames.month),
        nav: cn(styles.nav, defaultClassNames.nav),
        button_previous: cn(
          buttonVariants({ variant: buttonVariant }),
          styles.navButton,
          defaultClassNames.button_previous,
        ),
        button_next: cn(
          buttonVariants({ variant: buttonVariant }),
          styles.navButton,
          defaultClassNames.button_next,
        ),
        month_caption: cn(styles.monthCaption, defaultClassNames.month_caption),
        dropdowns: cn(styles.dropdowns, defaultClassNames.dropdowns),
        dropdown_root: cn(styles.dropdownRoot, defaultClassNames.dropdown_root),
        dropdown: cn(styles.dropdown, defaultClassNames.dropdown),
        caption_label: cn(
          styles.captionLabel,
          captionLayout === 'label' ? styles.captionLabelSizeSm : styles.captionLabelDropdown,
          defaultClassNames.caption_label,
        ),
        month_grid: cn(styles.monthGrid, defaultClassNames.month_grid),
        weekdays: cn(styles.weekdays, defaultClassNames.weekdays),
        weekday: cn(styles.weekday, defaultClassNames.weekday),
        week: cn(styles.week, defaultClassNames.week),
        week_number_header: cn(styles.weekNumberHeader, defaultClassNames.week_number_header),
        week_number: cn(styles.weekNumber, defaultClassNames.week_number),
        day: cn(
          styles.day,
          props.showWeekNumber ? undefined : styles.dayFirstSelected,
          defaultClassNames.day,
        ),
        range_start: cn(styles.rangeStart, defaultClassNames.range_start),
        range_middle: cn(styles.rangeMiddle, defaultClassNames.range_middle),
        range_end: cn(styles.rangeEnd, defaultClassNames.range_end),
        today: cn(styles.today, defaultClassNames.today),
        outside: cn(styles.outside, defaultClassNames.outside),
        disabled: cn(styles.disabled, defaultClassNames.disabled),
        hidden: cn(styles.hidden, defaultClassNames.hidden),
        ...classNames,
      }}
      components={{
        Root: ({ className, rootRef, ...props }) => {
          return <div data-slot="calendar" ref={rootRef} className={cn(className)} {...props} />;
        },
        Chevron: ({ className, orientation, ...props }) => {
          if (orientation === 'left') {
            return <CaretLeftIcon className={cn(styles.chevron, className)} {...props} />;
          }

          if (orientation === 'right') {
            return <CaretRightIcon className={cn(styles.chevron, className)} {...props} />;
          }

          return <CaretDownIcon className={cn(styles.chevron, className)} {...props} />;
        },
        DayButton: ({ ...props }) => <CalendarDayButton locale={appLocale} {...props} />,
        WeekNumber: ({ children, ...props }) => {
          return (
            <td {...props}>
              <div className={styles.weekNumberCell}>{children}</div>
            </td>
          );
        },
        ...components,
      }}
      {...props}
    />
  );
}

function CalendarDayButton({
  className,
  day,
  modifiers,
  locale,
  ...props
}: React.ComponentProps<typeof DayButton> & { locale?: Partial<Locale> }) {
  const defaultClassNames = getDefaultClassNames();

  const ref = React.useRef<HTMLButtonElement>(null);
  React.useEffect(() => {
    if (modifiers.focused) ref.current?.focus();
  }, [modifiers.focused]);

  return (
    <Button
      variant="ghost"
      size="icon"
      data-day={day.date.toLocaleDateString(locale?.code)}
      data-selected-single={
        modifiers.selected &&
        !modifiers.range_start &&
        !modifiers.range_end &&
        !modifiers.range_middle
      }
      data-range-start={modifiers.range_start}
      data-range-end={modifiers.range_end}
      data-range-middle={modifiers.range_middle}
      className={cn(styles.dayButton, defaultClassNames.day, className)}
      {...props}
    />
  );
}

export { Calendar, CalendarDayButton };
