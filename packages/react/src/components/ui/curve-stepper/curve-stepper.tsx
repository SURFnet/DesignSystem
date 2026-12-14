'use client';

import * as React from 'react';
import { CheckIcon, WarningCircleIcon } from '@phosphor-icons/react';
import type {
  CurveStepperHeaderPositionName,
  CurveStepperIndicatorModeName,
  CurveStepperLabelPositionName,
  CurveStepperOrientationName,
} from '@/lib/contract-names.generated';

import { useMicrocopy } from '@/lib/microcopy';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

import stepperStyles from './curve-stepper.module.css';

type StepperModuleClasses = Record<
  | 'root'
  | 'headers'
  | 'connector'
  | 'panels'
  | 'panel'
  | 'enterForward'
  | 'enterBackward'
  | 'leaveForward'
  | 'leaveBackward'
  | 'header'
  | 'indicator'
  | 'headerText'
  | 'headerLabel'
  | 'headerHint'
  | 'headerError'
  | 'verticalStep'
  | 'collapse'
  | 'verticalContent'
  | 'actions',
  string
>;

const styles = stepperStyles as StepperModuleClasses;

type StepState = 'upcoming' | 'current' | 'reached' | 'error';

type CurveStepProps = {
  /** Text (or nodes) shown next to the step indicator. */
  label: React.ReactNode;
  /** Shows an "Optional" hint; an optional step never blocks a linear stepper. */
  optional?: boolean;
  /** In a linear stepper, `false` stops people moving past this step. */
  completed?: boolean;
  /** Shows the step in its error state. */
  hasError?: boolean;
  /** Shown under the label while `hasError` is true. */
  errorMessage?: string;
  /** Shown in the indicator when the stepper's `indicatorMode` is `icon`. */
  icon?: React.ReactNode;
  /** Accessible name for the step header, when the label alone isn't enough. */
  'aria-label'?: string;
  /** The step's content. Only the current step's content is shown. */
  children?: React.ReactNode;
};

/**
 * One step of a `CurveStepper`. It holds the step's settings and content; the stepper
 * renders it.
 */
function CurveStep({ children }: CurveStepProps) {
  return <>{children}</>;
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches === true
  );
}

type StepperContextValue = {
  selectedIndex: number;
  stepCount: number;
  next: () => void;
  previous: () => void;
};

const StepperContext = React.createContext<StepperContextValue | null>(null);

function useStepper() {
  const context = React.useContext(StepperContext);
  if (!context) {
    throw new Error(
      'CurveStepperNext and CurveStepperPrevious must be used inside a CurveStepper.',
    );
  }
  return context;
}

type CurveStepperProps = Omit<React.ComponentProps<'div'>, 'onChange' | 'defaultValue'> & {
  /** Index of the current step (controlled). */
  value?: number;
  /** Index of the first step to show (uncontrolled). */
  defaultValue?: number;
  /** Called with the new index whenever the current step changes. */
  onValueChange?: (index: number) => void;
  /** Steps must be completed in order: a step with `completed={false}` blocks the next ones. */
  linear?: boolean;
  orientation?: CurveStepperOrientationName;
  /** Where a step's label sits next to its indicator (horizontal only). */
  labelPosition?: CurveStepperLabelPositionName;
  /** The hint under an optional step. Default: the `curve-stepper.optional` microcopy, "Optional". */
  optionalText?: string;
  /** Whether the step headers sit above or below the content (horizontal only). */
  headerPosition?: CurveStepperHeaderPositionName;
  /** What the round step indicator shows. */
  indicatorMode?: CurveStepperIndicatorModeName;
  /** Animate step changes. Motion is always off when the user prefers reduced motion. */
  animationsEnabled?: boolean;
  /** Length of the step transition, in milliseconds. */
  animationDuration?: number;
};

/**
 * Guides people through a multi-step process. Add `CurveStep` children; move between
 * steps with `CurveStepperNext` / `CurveStepperPrevious` or by clicking a step header.
 * Same behaviour and markup as the Angular `curve-stepper` (Angular CDK stepper).
 */
function CurveStepper({
  value,
  defaultValue = 0,
  onValueChange,
  linear = false,
  orientation = 'horizontal',
  labelPosition = 'end',
  headerPosition = 'top',
  indicatorMode = 'state',
  animationsEnabled = true,
  animationDuration = 300,
  'aria-label': ariaLabelProp,
  optionalText: optionalTextProp,
  'aria-labelledby': ariaLabelledby,
  className,
  style,
  children,
  ...props
}: CurveStepperProps) {
  const texts = useMicrocopy();
  const ariaLabel = ariaLabelProp ?? texts['curve-stepper.label'];
  const optionalText = optionalTextProp ?? texts['curve-stepper.optional'];
  const id = React.useId();
  const steps = React.Children.toArray(children).filter(
    (child): child is React.ReactElement<CurveStepProps> =>
      React.isValidElement(child) && child.type === CurveStep,
  );

  const [uncontrolledIndex, setUncontrolledIndex] = React.useState(defaultValue);
  const selectedIndex = Math.min(Math.max(value ?? uncontrolledIndex, 0), steps.length - 1);

  const [focusIndex, setFocusIndex] = React.useState(selectedIndex);
  const [motion, setMotion] = React.useState<'forward' | 'backward' | null>(null);
  // The step sliding out while the new one slides in (as in Spartan's block).
  const [leavingIndex, setLeavingIndex] = React.useState<number | null>(null);
  const [shownIndex, setShownIndex] = React.useState(selectedIndex);

  // React to every step change, also when `value` is controlled from outside.
  if (shownIndex !== selectedIndex) {
    setShownIndex(selectedIndex);
    setMotion(selectedIndex < shownIndex ? 'backward' : 'forward');
    setLeavingIndex(animationsEnabled && !prefersReducedMotion() ? shownIndex : null);
  }
  const headerRefs = React.useRef<(HTMLElement | null)[]>([]);

  const blocks = (step: React.ReactElement<CurveStepProps>) =>
    step.props.completed === false && !step.props.optional;

  const isNavigable = (index: number) =>
    !linear || index <= selectedIndex || !steps.slice(0, index).some(blocks);

  const select = (index: number) => {
    if (index < 0 || index >= steps.length || index === selectedIndex) return;
    if (!isNavigable(index)) return;
    setFocusIndex(index);
    if (value === undefined) setUncontrolledIndex(index);
    onValueChange?.(index);
  };

  const context: StepperContextValue = {
    selectedIndex,
    stepCount: steps.length,
    next: () => select(selectedIndex + 1),
    previous: () => select(selectedIndex - 1),
  };

  // Arrow keys move focus between headers (wrapping), Home/End jump, Enter/Space select.
  const onKeyDown = (event: React.KeyboardEvent, index: number) => {
    const forwardKey = orientation === 'vertical' ? 'ArrowDown' : 'ArrowRight';
    const backwardKey = orientation === 'vertical' ? 'ArrowUp' : 'ArrowLeft';
    const isRtl = (event.currentTarget as HTMLElement).closest('[dir="rtl"]') !== null;
    const step = orientation === 'horizontal' && isRtl ? -1 : 1;
    let target: number | null = null;

    if (event.key === forwardKey) target = (index + step + steps.length) % steps.length;
    else if (event.key === backwardKey) target = (index - step + steps.length) % steps.length;
    else if (event.key === 'Home') target = 0;
    else if (event.key === 'End') target = steps.length - 1;
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      select(index);
      return;
    }

    if (target !== null) {
      event.preventDefault();
      setFocusIndex(target);
      headerRefs.current[target]?.focus();
    }
  };

  const stateOf = (step: React.ReactElement<CurveStepProps>, index: number): StepState => {
    // Like the Angular CDK stepper: the current step never shows its error in the header.
    if (index === selectedIndex) return 'current';
    if (step.props.hasError) return 'error';
    if (index < selectedIndex) return 'reached';
    return 'upcoming';
  };

  const labelId = (index: number) => `${id}-label-${index}`;
  const contentId = (index: number) => `${id}-content-${index}`;

  const renderHeader = (step: React.ReactElement<CurveStepProps>, index: number) => {
    const state = stateOf(step, index);
    const selected = index === selectedIndex;
    const navigable = isNavigable(index);
    const horizontal = orientation === 'horizontal';
    const showError = state === 'error' && !!step.props.errorMessage;

    let icon: React.ReactNode = null;
    if (indicatorMode !== 'number') {
      if (state === 'error') icon = <WarningCircleIcon />;
      else if (indicatorMode === 'state') icon = state === 'reached' ? <CheckIcon /> : null;
      else icon = step.props.icon ?? null;
    }

    return (
      <div
        key={`header-${index}`}
        ref={(element) => {
          headerRefs.current[index] = element;
        }}
        data-slot="curve-step-header"
        data-state={state}
        data-label-position={horizontal ? labelPosition : 'end'}
        data-disabled={linear && !navigable ? 'true' : undefined}
        className={styles.header}
        id={labelId(index)}
        role={horizontal ? 'tab' : 'button'}
        tabIndex={focusIndex === index ? 0 : -1}
        aria-posinset={horizontal ? index + 1 : undefined}
        aria-setsize={horizontal ? steps.length : undefined}
        aria-selected={horizontal ? selected : undefined}
        aria-current={!horizontal && selected ? 'step' : undefined}
        aria-expanded={!horizontal ? selected : undefined}
        aria-controls={contentId(index)}
        aria-label={step.props['aria-label']}
        aria-disabled={!navigable || (!horizontal && selected) ? true : undefined}
        onClick={() => select(index)}
        onKeyDown={(event) => onKeyDown(event, index)}
        onFocus={() => setFocusIndex(index)}
      >
        <span className={styles.indicator} aria-hidden="true">
          {icon ?? index + 1}
        </span>
        <span className={styles.headerText}>
          <span className={styles.headerLabel}>{step.props.label}</span>
          {step.props.optional && state !== 'error' && (
            <span className={styles.headerHint}>{optionalText}</span>
          )}
          {showError && <span className={styles.headerError}>{step.props.errorMessage}</span>}
        </span>
      </div>
    );
  };

  const headers = (
    <div
      data-slot="curve-stepper-headers"
      className={styles.headers}
      role="tablist"
      aria-orientation="horizontal"
      aria-label={ariaLabelledby ? undefined : ariaLabel}
      aria-labelledby={ariaLabelledby}
    >
      {steps.map((step, index) => (
        <React.Fragment key={index}>
          {renderHeader(step, index)}
          {index < steps.length - 1 && (
            <span
              className={styles.connector}
              aria-hidden="true"
              data-reached={index < selectedIndex}
            />
          )}
        </React.Fragment>
      ))}
    </div>
  );

  const panel = (
    <div data-slot="curve-stepper-panels" className={styles.panels}>
      <section
        key={selectedIndex}
        className={cn(
          styles.panel,
          animationsEnabled && motion === 'forward' && styles.enterForward,
          animationsEnabled && motion === 'backward' && styles.enterBackward,
        )}
        role="tabpanel"
        id={contentId(selectedIndex)}
        aria-labelledby={labelId(selectedIndex)}
      >
        {steps[selectedIndex]?.props.children}
      </section>
      {leavingIndex !== null && leavingIndex !== selectedIndex && (
        <section
          key={leavingIndex}
          className={cn(
            styles.panel,
            motion === 'forward' ? styles.leaveForward : styles.leaveBackward,
          )}
          aria-hidden="true"
          inert
          onAnimationEnd={(event) => {
            if (event.target === event.currentTarget) setLeavingIndex(null);
          }}
        >
          {steps[leavingIndex]?.props.children}
        </section>
      )}
    </div>
  );

  return (
    <StepperContext.Provider value={context}>
      <div
        data-slot="curve-stepper"
        data-orientation={orientation}
        data-label-position={labelPosition}
        data-header-position={headerPosition}
        data-indicator-mode={indicatorMode}
        data-animations={animationsEnabled ? undefined : 'off'}
        className={cn(styles.root, className)}
        style={
          { '--curve-stepper-duration': `${animationDuration}ms`, ...style } as React.CSSProperties
        }
        {...props}
      >
        {orientation === 'horizontal' ? (
          headerPosition === 'top' ? (
            <>
              {headers}
              {panel}
            </>
          ) : (
            <>
              {panel}
              {headers}
            </>
          )
        ) : (
          steps.map((step, index) => {
            const selected = index === selectedIndex;
            const last = index === steps.length - 1;
            return (
              <div
                key={index}
                data-slot="curve-stepper-vertical-step"
                className={styles.verticalStep}
              >
                {renderHeader(step, index)}
                <div className={styles.collapse} data-expanded={selected}>
                  <section
                    className={styles.verticalContent}
                    role="region"
                    data-connector={!last}
                    data-animated={animationsEnabled && selected && motion !== null}
                    inert={!selected}
                    id={contentId(index)}
                    aria-labelledby={labelId(index)}
                  >
                    {step.props.children}
                  </section>
                </div>
                {!last && (
                  <span
                    className={styles.connector}
                    aria-hidden="true"
                    data-reached={index < selectedIndex}
                  />
                )}
              </div>
            );
          })
        )}
      </div>
    </StepperContext.Provider>
  );
}

type StepperButtonProps = React.ComponentProps<typeof Button>;

/** Moves the stepper to the next step. Takes every `Button` prop. */
function CurveStepperNext({ onClick, ...props }: StepperButtonProps) {
  const { next } = useStepper();
  return (
    <Button
      data-slot="curve-stepper-next"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) next();
      }}
      {...props}
    />
  );
}

/** Moves the stepper to the previous step. Takes every `Button` prop. */
function CurveStepperPrevious({ onClick, ...props }: StepperButtonProps) {
  const { previous } = useStepper();
  return (
    <Button
      data-slot="curve-stepper-previous"
      onClick={(event) => {
        onClick?.(event);
        if (!event.defaultPrevented) previous();
      }}
      {...props}
    />
  );
}

/** Row for a step's buttons: Previous on the start side, everything else on the end side. */
function CurveStepperActions({ className, ...props }: React.ComponentProps<'div'>) {
  return (
    <div data-slot="curve-stepper-actions" className={cn(styles.actions, className)} {...props} />
  );
}

export {
  CurveStepper,
  CurveStep,
  CurveStepperActions,
  CurveStepperNext,
  CurveStepperPrevious,
  useStepper,
};
export type { CurveStepperProps, CurveStepProps };
