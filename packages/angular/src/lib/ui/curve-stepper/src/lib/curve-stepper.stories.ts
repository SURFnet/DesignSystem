import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { provideIcons } from '@ng-icons/core';
import {
  phosphorCreditCard,
  phosphorPackage,
  phosphorUser,
} from '@ng-icons/phosphor-icons/regular';
import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { curveStepperContract } from '@surfnet/curve-contracts';
import { HlmButtonImports } from '../../../button/src';
import { HlmFieldImports } from '../../../field/src';
import { HlmInputImports } from '../../../input/src';
import { CurveStepperComponent, CurveStepperImports } from '..';

type StepperArgs = CurveStepperComponent & { linear: boolean };

const meta: Meta<StepperArgs> = {
  title: 'Components/CurveStepper',
  component: CurveStepperComponent,
  decorators: [
    moduleMetadata({
      imports: [
        CurveStepperImports,
        HlmButtonImports,
        HlmFieldImports,
        HlmInputImports,
        ReactiveFormsModule,
      ],
      providers: [provideIcons({ phosphorUser, phosphorCreditCard, phosphorPackage })],
    }),
  ],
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
};

export default meta;
type Story = StoryObj<StepperArgs>;

const placeholder = (text: string) => `<p>${text}</p>`;

const steps = `
  <curve-step label="Account" icon="phosphorUser">
    ${placeholder('Content of step 1.')}
    <div curveStepperActions>
      <button hlmBtn curveStepperNext>Next</button>
    </div>
  </curve-step>
  <curve-step label="Payment" icon="phosphorCreditCard">
    ${placeholder('Content of step 2.')}
    <div curveStepperActions>
      <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
      <button hlmBtn curveStepperNext>Next</button>
    </div>
  </curve-step>
  <curve-step label="Delivery" icon="phosphorPackage">
    ${placeholder('Content of step 3.')}
    <div curveStepperActions>
      <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
      <button hlmBtn>Finish</button>
    </div>
  </curve-step>
`;

// Every option story starts on step 2, so a reached step (check, filled connector) shows.
const renderStepper: Story['render'] = (args) => ({
  props: args,
  template: `
    <curve-stepper
      [orientation]="orientation"
      [labelPosition]="labelPosition"
      [headerPosition]="headerPosition"
      [indicatorMode]="indicatorMode"
      [linear]="linear"
      [animationsEnabled]="animationsEnabled"
      [selectedIndex]="selectedIndex ?? 0"
    >
      ${steps}
    </curve-stepper>
  `,
});

/** Playground: every control above is live here. */
export const Default: Story = {
  render: renderStepper,
};

export const Horizontal: Story = {
  tags: ['!autodocs'],
  args: { orientation: 'horizontal', selectedIndex: 1 },
  parameters: {
    docs: { description: { story: curveStepperContract.docs.orientations.horizontal } },
  },
  render: renderStepper,
};

export const Vertical: Story = {
  tags: ['!autodocs'],
  args: { orientation: 'vertical', selectedIndex: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.orientations.vertical } } },
  render: renderStepper,
};

export const LabelEnd: Story = {
  tags: ['!autodocs'],
  args: { labelPosition: 'end', selectedIndex: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.labelPositions.end } } },
  render: renderStepper,
};

export const LabelBottom: Story = {
  tags: ['!autodocs'],
  args: { labelPosition: 'bottom', selectedIndex: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.labelPositions.bottom } } },
  render: renderStepper,
};

export const HeaderTop: Story = {
  tags: ['!autodocs'],
  args: { headerPosition: 'top', selectedIndex: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.headerPositions.top } } },
  render: renderStepper,
};

export const HeaderBottom: Story = {
  tags: ['!autodocs'],
  args: { headerPosition: 'bottom', selectedIndex: 1 },
  parameters: {
    docs: { description: { story: curveStepperContract.docs.headerPositions.bottom } },
  },
  render: renderStepper,
};

export const IndicatorState: Story = {
  tags: ['!autodocs'],
  args: { indicatorMode: 'state', selectedIndex: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.indicatorModes.state } } },
  render: renderStepper,
};

export const IndicatorNumber: Story = {
  tags: ['!autodocs'],
  args: { indicatorMode: 'number', selectedIndex: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.indicatorModes.number } } },
  render: renderStepper,
};

export const IndicatorIcon: Story = {
  tags: ['!autodocs'],
  args: { indicatorMode: 'icon', selectedIndex: 1 },
  parameters: { docs: { description: { story: curveStepperContract.docs.indicatorModes.icon } } },
  render: renderStepper,
};

/** With `linear`, a step that isn't complete blocks the steps after it. */
export const Linear: Story = {
  render: () => ({
    props: {
      identity: new FormGroup({ name: new FormControl('', Validators.required) }),
    },
    template: `
        <curve-stepper [linear]="true">
          <curve-step label="Identity" [stepControl]="identity" errorMessage="Name is required">
            <form [formGroup]="identity">
              <hlm-field>
                <label hlmFieldLabel for="stepper-name">Name</label>
                <input
                  hlmInput
                  id="stepper-name"
                  formControlName="name"
                  placeholder="Required before continuing"
                />
                <hlm-field-error>This field is required.</hlm-field-error>
              </hlm-field>
              <div curveStepperActions>
                <button hlmBtn curveStepperNext>Next</button>
              </div>
            </form>
          </curve-step>
          <curve-step label="Security" optional>
            ${placeholder('Content of step 2.')}
            <div curveStepperActions>
              <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
              <button hlmBtn curveStepperNext>Next</button>
            </div>
          </curve-step>
          <curve-step label="Review">
            ${placeholder('Content of step 3.')}
            <div curveStepperActions>
              <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
              <button hlmBtn>Finish</button>
            </div>
          </curve-step>
        </curve-stepper>
    `,
  }),
};

/** A step with `hasError` shows a warning icon and its `errorMessage`. */
export const WithError: Story = {
  render: () => ({
    template: `
        <curve-stepper [selectedIndex]="2">
          <curve-step label="Account">${placeholder('Content of step 1.')}</curve-step>
          <curve-step label="Payment" hasError errorMessage="Card was declined">
            ${placeholder('Content of step 2.')}
          </curve-step>
          <curve-step label="Delivery">
            ${placeholder('Content of step 3.')}
            <div curveStepperActions>
              <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
              <button hlmBtn>Finish</button>
            </div>
          </curve-step>
        </curve-stepper>
    `,
  }),
};
