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

const placeholder = (text: string) => `
  <div class="flex h-32 items-center justify-center rounded-lg border-2 border-dashed text-muted-foreground">
    ${text}
  </div>
`;

const steps = `
  <curve-step label="Account" icon="phosphorUser">
    <div class="flex flex-col gap-4 py-2">
      ${placeholder('Content 1')}
      <div class="flex justify-end">
        <button hlmBtn curveStepperNext>Next</button>
      </div>
    </div>
  </curve-step>
  <curve-step label="Payment" icon="phosphorCreditCard">
    <div class="flex flex-col gap-4 py-2">
      ${placeholder('Content 2')}
      <div class="flex justify-between gap-2">
        <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
        <button hlmBtn curveStepperNext>Next</button>
      </div>
    </div>
  </curve-step>
  <curve-step label="Delivery" icon="phosphorPackage">
    <div class="flex flex-col gap-4 py-2">
      ${placeholder('Content 3')}
      <div class="flex justify-between gap-2">
        <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
        <button hlmBtn>Finish</button>
      </div>
    </div>
  </curve-step>
`;

/** Playground: every control above is live here. */
export const Default: Story = {
  render: (args) => ({
    props: args,
    template: `
      <div class="w-full max-w-3xl">
        <curve-stepper
          [orientation]="orientation"
          [labelPosition]="labelPosition"
          [headerPosition]="headerPosition"
          [indicatorMode]="indicatorMode"
          [linear]="linear"
          [animationsEnabled]="animationsEnabled"
        >
          ${steps}
        </curve-stepper>
      </div>
    `,
  }),
};

/** Horizontal (default) and vertical. Use vertical when content is dense or space is narrow. */
export const Orientations: Story = {
  render: () => ({
    props: { values: curveStepperContract.props.orientations },
    template: `
      <div class="flex w-full max-w-3xl flex-col gap-10">
        @for (value of values; track value) {
          <curve-stepper [orientation]="value" [selectedIndex]="1">${steps}</curve-stepper>
        }
      </div>
    `,
  }),
};

/** Label beside (`end`) or below (`bottom`) the indicator. */
export const LabelPositions: Story = {
  render: () => ({
    props: { values: curveStepperContract.props.labelPositions },
    template: `
      <div class="flex w-full max-w-3xl flex-col gap-10">
        @for (value of values; track value) {
          <curve-stepper [labelPosition]="value" [selectedIndex]="1">${steps}</curve-stepper>
        }
      </div>
    `,
  }),
};

/** Step headers above (`top`) or below (`bottom`) the content. */
export const HeaderPositions: Story = {
  render: () => ({
    props: { values: curveStepperContract.props.headerPositions },
    template: `
      <div class="flex w-full max-w-3xl flex-col gap-10">
        @for (value of values; track value) {
          <curve-stepper [headerPosition]="value" [selectedIndex]="1">${steps}</curve-stepper>
        }
      </div>
    `,
  }),
};

/** `state`: a check once reached. `number`: always the number. `icon`: the step's own icon. */
export const IndicatorModes: Story = {
  render: () => ({
    props: { values: curveStepperContract.props.indicatorModes },
    template: `
      <div class="flex w-full max-w-3xl flex-col gap-10">
        @for (value of values; track value) {
          <curve-stepper [indicatorMode]="value" [selectedIndex]="1">${steps}</curve-stepper>
        }
      </div>
    `,
  }),
};

/** With `linear`, a step that isn't complete blocks the steps after it. */
export const Linear: Story = {
  render: () => ({
    props: {
      identity: new FormGroup({ name: new FormControl('', Validators.required) }),
    },
    template: `
      <div class="w-full max-w-3xl">
        <curve-stepper [linear]="true">
          <curve-step label="Identity" [stepControl]="identity" errorMessage="Name is required">
            <form [formGroup]="identity" class="flex flex-col gap-4 py-2">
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
              <div class="flex justify-end">
                <button hlmBtn curveStepperNext>Next</button>
              </div>
            </form>
          </curve-step>
          <curve-step label="Security" optional>
            <div class="flex flex-col gap-4 py-2">
              ${placeholder('Content 2')}
              <div class="flex justify-between gap-2">
                <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
                <button hlmBtn curveStepperNext>Next</button>
              </div>
            </div>
          </curve-step>
          <curve-step label="Review">
            <div class="flex flex-col gap-4 py-2">
              ${placeholder('Content 3')}
              <div class="flex justify-between gap-2">
                <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
                <button hlmBtn>Finish</button>
              </div>
            </div>
          </curve-step>
        </curve-stepper>
      </div>
    `,
  }),
};

/** A step with `hasError` shows a warning icon and its `errorMessage`. */
export const WithError: Story = {
  render: () => ({
    template: `
      <div class="w-full max-w-3xl">
        <curve-stepper [selectedIndex]="2">
          <curve-step label="Account">${placeholder('Content 1')}</curve-step>
          <curve-step label="Payment" hasError errorMessage="Card was declined">
            ${placeholder('Content 2')}
          </curve-step>
          <curve-step label="Delivery">
            <div class="flex flex-col gap-4 py-2">
              ${placeholder('Content 3')}
              <div class="flex justify-between gap-2">
                <button hlmBtn variant="outline" curveStepperPrevious>Back</button>
                <button hlmBtn>Finish</button>
              </div>
            </div>
          </curve-step>
        </curve-stepper>
      </div>
    `,
  }),
};
