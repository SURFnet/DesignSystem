import { InjectionToken, type ValueProvider, inject } from '@angular/core';
import type { CurveStepperIndicatorModeName } from '../../../../contract-names.generated';

/** App-wide defaults for every `curve-stepper`. Set them with `provideCurveStepperConfig`. */
export interface CurveStepperConfig {
  animationsEnabled: boolean;
  /** Length of the step transition, in milliseconds. */
  animationDuration: number;
  indicatorMode: CurveStepperIndicatorModeName;
}

const defaultConfig: CurveStepperConfig = {
  animationsEnabled: true,
  animationDuration: 300,
  indicatorMode: 'state',
};

const CurveStepperConfigToken = new InjectionToken<CurveStepperConfig>('CurveStepperConfig');

function normalizeDuration(duration: number): number {
  if (!Number.isFinite(duration)) {
    return defaultConfig.animationDuration;
  }
  return Math.max(0, Math.round(duration));
}

export function provideCurveStepperConfig(config: Partial<CurveStepperConfig>): ValueProvider {
  const merged = { ...defaultConfig, ...config };
  return {
    provide: CurveStepperConfigToken,
    useValue: { ...merged, animationDuration: normalizeDuration(merged.animationDuration) },
  };
}

export function injectCurveStepperConfig(): CurveStepperConfig {
  const config = inject(CurveStepperConfigToken, { optional: true }) ?? defaultConfig;
  return { ...config, animationDuration: normalizeDuration(config.animationDuration) };
}
