import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CreditCardIcon, PackageIcon, UserIcon } from '@phosphor-icons/react';
import { curveStepperContract } from '@surfnet/curve-contracts';

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import { CurveStep, CurveStepper, CurveStepperNext, CurveStepperPrevious } from './curve-stepper';

const meta = {
  title: 'Components/CurveStepper',
  component: CurveStepper,
  parameters: {
    docs: {
      description: {
        component: curveStepperContract.docs.description,
      },
    },
  },
  argTypes: {
    orientation: {
      control: 'radio',
      options: curveStepperContract.props.orientations,
      description: 'Lay the steps out in a row or stacked.',
      table: { defaultValue: { summary: curveStepperContract.defaults.orientations } },
    },
    labelPosition: {
      control: 'radio',
      options: curveStepperContract.props.labelPositions,
      description: "Where a step's label sits next to its indicator (horizontal only).",
      table: { defaultValue: { summary: curveStepperContract.defaults.labelPositions } },
    },
    headerPosition: {
      control: 'radio',
      options: curveStepperContract.props.headerPositions,
      description: 'Step headers above or below the content (horizontal only).',
      table: { defaultValue: { summary: curveStepperContract.defaults.headerPositions } },
    },
    indicatorMode: {
      control: 'radio',
      options: curveStepperContract.props.indicatorModes,
      description: 'What the round step indicator shows.',
      table: { defaultValue: { summary: curveStepperContract.defaults.indicatorModes } },
    },
    linear: {
      control: 'boolean',
      description: 'Steps must be completed in order.',
      table: { defaultValue: { summary: 'false' } },
    },
    animationsEnabled: {
      control: 'boolean',
      description: 'Animate step changes (always off with reduced motion).',
      table: { defaultValue: { summary: 'true' } },
    },
  },
  args: {
    orientation: curveStepperContract.defaults.orientations,
    labelPosition: curveStepperContract.defaults.labelPositions,
    headerPosition: curveStepperContract.defaults.headerPositions,
    indicatorMode: curveStepperContract.defaults.indicatorModes,
    linear: false,
    animationsEnabled: true,
  },
} satisfies Meta<typeof CurveStepper>;

export default meta;

type Story = StoryObj<typeof meta>;

function Placeholder({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-32 items-center justify-center rounded-lg border-2 border-dashed text-muted-foreground">
      {children}
    </div>
  );
}

function StepBody({ index, last = false }: { index: number; last?: boolean }) {
  return (
    <div className="flex flex-col gap-4 py-2">
      <Placeholder>Content {index}</Placeholder>
      <div className={index === 1 ? 'flex justify-end' : 'flex justify-between gap-2'}>
        {index > 1 && <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>}
        {last ? <Button>Finish</Button> : <CurveStepperNext>Next</CurveStepperNext>}
      </div>
    </div>
  );
}

const icons = [<UserIcon key="user" />, <CreditCardIcon key="card" />, <PackageIcon key="box" />];

function ThreeSteps(props: React.ComponentProps<typeof CurveStepper>) {
  return (
    <CurveStepper {...props}>
      <CurveStep label="Account" icon={icons[0]}>
        <StepBody index={1} />
      </CurveStep>
      <CurveStep label="Payment" icon={icons[1]}>
        <StepBody index={2} />
      </CurveStep>
      <CurveStep label="Delivery" icon={icons[2]}>
        <StepBody index={3} last />
      </CurveStep>
    </CurveStepper>
  );
}

/** Playground: every control above is live here. */
export const Default: Story = {
  render: (args) => (
    <div className="w-full max-w-3xl">
      <ThreeSteps {...args} />
    </div>
  ),
};

/** Horizontal (default) and vertical. Use vertical when content is dense or space is narrow. */
export const Orientations: Story = {
  render: () => (
    <div className="flex w-full max-w-3xl flex-col gap-10">
      {curveStepperContract.props.orientations.map((value) => (
        <ThreeSteps key={value} orientation={value} defaultValue={1} />
      ))}
    </div>
  ),
};

/** Label beside (`end`) or below (`bottom`) the indicator. */
export const LabelPositions: Story = {
  render: () => (
    <div className="flex w-full max-w-3xl flex-col gap-10">
      {curveStepperContract.props.labelPositions.map((value) => (
        <ThreeSteps key={value} labelPosition={value} defaultValue={1} />
      ))}
    </div>
  ),
};

/** Step headers above (`top`) or below (`bottom`) the content. */
export const HeaderPositions: Story = {
  render: () => (
    <div className="flex w-full max-w-3xl flex-col gap-10">
      {curveStepperContract.props.headerPositions.map((value) => (
        <ThreeSteps key={value} headerPosition={value} defaultValue={1} />
      ))}
    </div>
  ),
};

/** `state`: a check once reached. `number`: always the number. `icon`: the step's own icon. */
export const IndicatorModes: Story = {
  render: () => (
    <div className="flex w-full max-w-3xl flex-col gap-10">
      {curveStepperContract.props.indicatorModes.map((value) => (
        <ThreeSteps key={value} indicatorMode={value} defaultValue={1} />
      ))}
    </div>
  ),
};

function LinearExample() {
  const [name, setName] = React.useState('');
  const [touched, setTouched] = React.useState(false);
  const invalid = name.trim() === '';

  return (
    <CurveStepper linear>
      <CurveStep
        label="Identity"
        completed={!invalid}
        hasError={touched && invalid}
        errorMessage="Name is required"
      >
        <div className="flex flex-col gap-4 py-2">
          <Field data-invalid={touched && invalid}>
            <FieldLabel htmlFor="stepper-name">Name</FieldLabel>
            <Input
              id="stepper-name"
              value={name}
              aria-invalid={touched && invalid}
              placeholder="Required before continuing"
              onChange={(event) => setName(event.target.value)}
              onBlur={() => setTouched(true)}
            />
            {touched && invalid && <FieldError>This field is required.</FieldError>}
          </Field>
          <div className="flex justify-end">
            <CurveStepperNext onClick={() => setTouched(true)}>Next</CurveStepperNext>
          </div>
        </div>
      </CurveStep>
      <CurveStep label="Security" optional>
        <StepBody index={2} />
      </CurveStep>
      <CurveStep label="Review">
        <StepBody index={3} last />
      </CurveStep>
    </CurveStepper>
  );
}

/** With `linear`, a step that isn't complete blocks the steps after it. */
export const Linear: Story = {
  render: () => (
    <div className="w-full max-w-3xl">
      <LinearExample />
    </div>
  ),
};

/** A step with `hasError` shows a warning icon and its `errorMessage`. */
export const WithError: Story = {
  render: () => (
    <div className="w-full max-w-3xl">
      <CurveStepper defaultValue={2}>
        <CurveStep label="Account">
          <StepBody index={1} />
        </CurveStep>
        <CurveStep label="Payment" hasError errorMessage="Card was declined">
          <StepBody index={2} />
        </CurveStep>
        <CurveStep label="Delivery">
          <StepBody index={3} last />
        </CurveStep>
      </CurveStepper>
    </div>
  ),
};
