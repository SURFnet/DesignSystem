import { computed, inject, type Provider } from '@angular/core';
import { BrnCalendarI18nService, BrnCalendarI18nToken } from '@spartan-ng/brain/calendar';
import { injectMicrocopy } from '../../../../microcopy';

type CalendarI18n = ReturnType<BrnCalendarI18nService['config']>;
type MonthNames = ReturnType<CalendarI18n['months']>;

/**
 * Gives a calendar its texts (day names, month names, button labels) from the microcopy, so they
 * follow `provideCurveMicrocopy()`. Spartan's own defaults are English only.
 *
 * An app that sets texts with `provideBrnCalendarI18n()` or `BrnCalendarI18nService.use()` keeps
 * them: per setting, the microcopy is only used while the app's setting is still Spartan's default.
 */
export function provideCurveCalendarI18n(): Provider {
  return {
    provide: BrnCalendarI18nToken,
    useFactory: (): BrnCalendarI18nService => {
      const app =
        inject(BrnCalendarI18nToken, { skipSelf: true, optional: true }) ??
        inject(BrnCalendarI18nService);
      const texts = injectMicrocopy();
      const list = (key: keyof typeof texts) => texts[key].split(',');
      const weekdays = list('calendar.weekdays');
      const weekdayLabels = list('calendar.weekdays.label');
      const months = list('calendar.months');
      const monthsShort = list('calendar.months.short');

      const curve: Partial<CalendarI18n> = {
        formatWeekdayName: (index) => weekdays[index] ?? '',
        labelWeekday: (index) => weekdayLabels[index] ?? '',
        months: () => monthsShort as MonthNames,
        formatMonth: (month) => monthsShort[month] ?? '',
        formatHeader: (month, year) => `${months[month] ?? ''} ${year}`,
        labelPrevious: () => texts['calendar.previous'],
        labelNext: () => texts['calendar.next'],
      };

      // Spartan's built-in functions, to tell them apart from an app's own.
      const spartan = new BrnCalendarI18nService().config();

      const config = computed<CalendarI18n>(() => {
        const current = app.config();
        const merged: CalendarI18n = { ...current };
        for (const key of Object.keys(curve) as (keyof CalendarI18n)[]) {
          if (current[key] === spartan[key]) Object.assign(merged, { [key]: curve[key] });
        }
        return merged;
      });

      // Same shape as Spartan's service; `use()` still changes the app's settings.
      return { config, use: (settings) => app.use(settings) } as BrnCalendarI18nService;
    },
  };
}
