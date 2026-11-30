import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { CreditCardIcon, PackageIcon, UserIcon } from '@phosphor-icons/react';
import { curveStepperContract } from '@surfnet/curve-contracts';

import { Button } from '@/components/ui/button';
import { Field, FieldError, FieldLabel } from '@/components/ui/field';
import { Input } from '@/components/ui/input';

import {
  CurveStep,
  CurveStepper,
  CurveStepperActions,
  CurveStepperNext,
  CurveStepperPrevious,
} from './curve-stepper';

const meta = {
  title: 'Components/CurveStepper',
  component: CurveStepper,
  parameters: {
    layout: 'padded',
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

// The same three steps as the Angular stories' `steps` template. An array (not a
// fragment), because CurveStepper reads its CurveStep children directly.
const steps = [
  <CurveStep key="account" label="Account" icon={<UserIcon />}>
    <p>Content of step 1.</p>
    <CurveStepperActions>
      <CurveStepperNext>Next</CurveStepperNext>
    </CurveStepperActions>
  </CurveStep>,
  <CurveStep key="payment" label="Payment" icon={<CreditCardIcon />}>
    <p>Content of step 2.</p>
    <CurveStepperActions>
      <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>
      <CurveStepperNext>Next</CurveStepperNext>
    </CurveStepperActions>
  </CurveStep>,
  <CurveStep key="delivery" label="Delivery" icon={<PackageIcon />}>
    <p>Content of step 3.</p>
    <CurveStepperActions>
      <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>
      <Button>Finish</Button>
    </CurveStepperActions>
  </CurveStep>,
];

// Every option story starts on step 2, so a reached step (check, filled connector) shows.
const renderStepper = (args: Story['args']) => <CurveStepper {...args}>{steps}</CurveStepper>;

/** Playground: every control above is live here. */
export const Default: Story = {
  render: renderStepper,
};

export const Horizontal: Story = {
  tags: ['!autodocs'],
  args: { orientation: 'horizontal', defaultValue: 1 },
  parameters: {
    docs: { description: { story: curveStepperContract.docs.orientations.horizontal } },
  },
  render: renderStepper,
};

export const Vertical: Story = {
  tags: ['!autodocs'],
  args: { orientation: 'vertical', defaultValue: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.orientations.vertical } } },
  render: renderStepper,
};

export const LabelEnd: Story = {
  tags: ['!autodocs'],
  args: { labelPosition: 'end', defaultValue: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.labelPositions.end } } },
  render: renderStepper,
};

export const LabelBottom: Story = {
  tags: ['!autodocs'],
  args: { labelPosition: 'bottom', defaultValue: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.labelPositions.bottom } } },
  render: renderStepper,
};

export const HeaderTop: Story = {
  tags: ['!autodocs'],
  args: { headerPosition: 'top', defaultValue: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.headerPositions.top } } },
  render: renderStepper,
};

export const HeaderBottom: Story = {
  tags: ['!autodocs'],
  args: { headerPosition: 'bottom', defaultValue: 1 },
  parameters: {
    docs: { description: { story: curveStepperContract.docs.headerPositions.bottom } },
  },
  render: renderStepper,
};

export const IndicatorState: Story = {
  tags: ['!autodocs'],
  args: { indicatorMode: 'state', defaultValue: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.indicatorModes.state } } },
  render: renderStepper,
};

export const IndicatorNumber: Story = {
  tags: ['!autodocs'],
  args: { indicatorMode: 'number', defaultValue: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.indicatorModes.number } } },
  render: renderStepper,
};

export const IndicatorIcon: Story = {
  tags: ['!autodocs'],
  args: { indicatorMode: 'icon', defaultValue: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.indicatorModes.icon } } },
  render: renderStepper,
};

/** With `linear`, a step that isn't complete blocks the steps after it. */
export const Linear: Story = {
  render: function Render() {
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
          <CurveStepperActions>
            <CurveStepperNext onClick={() => setTouched(true)}>Next</CurveStepperNext>
          </CurveStepperActions>
        </CurveStep>
        <CurveStep label="Security" optional>
          <p>Content of step 2.</p>
          <CurveStepperActions>
            <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>
            <CurveStepperNext>Next</CurveStepperNext>
          </CurveStepperActions>
        </CurveStep>
        <CurveStep label="Review">
          <p>Content of step 3.</p>
          <CurveStepperActions>
            <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>
            <Button>Finish</Button>
          </CurveStepperActions>
        </CurveStep>
      </CurveStepper>
    );
  },
};

/** A step with `hasError` shows a warning icon and its `errorMessage`. */
export const WithError: Story = {
  render: () => (
    <CurveStepper defaultValue={2}>
      <CurveStep label="Account">
        <p>Content of step 1.</p>
      </CurveStep>
      <CurveStep label="Payment" hasError errorMessage="Card was declined">
        <p>Content of step 2.</p>
      </CurveStep>
      <CurveStep label="Delivery">
        <p>Content of step 3.</p>
        <CurveStepperActions>
          <CurveStepperPrevious variant="outline">Back</CurveStepperPrevious>
          <Button>Finish</Button>
        </CurveStepperActions>
      </CurveStep>
    </CurveStepper>
  ),
};
