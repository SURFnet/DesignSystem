import type { Meta, StoryObj } from '@storybook/angular';
import { moduleMetadata } from '@storybook/angular';
import { curveLanguageToggleContract } from '@surfnet/curve-contracts';
import { HlmNativeSelectImports } from '../../../native-select/src';
import { CurveLanguageToggleComponent, CurveLanguageToggleImports } from '..';

const meta: Meta<CurveLanguageToggleComponent> = {
  title: 'Components/CurveLanguageToggle',
  component: CurveLanguageToggleComponent,
  decorators: [
    moduleMetadata({
      imports: [CurveLanguageToggleImports, HlmNativeSelectImports],
    }),
  ],
  parameters: {
    docs: {
      description: {
        component: curveLanguageToggleContract.docs.description,
      },
    },
  },
};

export default meta;
type Story = StoryObj<CurveLanguageToggleComponent>;

/**
 * Each story spells out its whole template, so "Show code" in the docs shows the exact,
 * readable markup to copy.
 */
const story = (template: string, props: Record<string, unknown> = {}): Story => ({
  render: () => ({ props, template: template.trim() }),
});

/** Dutch and English as short codes. Each link goes to the same page in that language. */
export const Default: Story = story(`
<curve-language-toggle>
  <a curveLanguageToggleItem href="#nl" lang="nl" hreflang="nl">NL</a>
  <a curveLanguageToggleItem href="#en" lang="en" hreflang="en" active>EN</a>
</curve-language-toggle>
`);

/** Each language written in that language itself. */
export const FullNames: Story = story(`
<curve-language-toggle>
  <a curveLanguageToggleItem href="#nl" lang="nl" hreflang="nl" active>Nederlands</a>
  <a curveLanguageToggleItem href="#en" lang="en" hreflang="en">English</a>
</curve-language-toggle>
`);

/** The same row works for more than two languages. */
export const MoreLanguages: Story = story(`
<curve-language-toggle>
  <a curveLanguageToggleItem href="#nl" lang="nl" hreflang="nl" active>NL</a>
  <a curveLanguageToggleItem href="#en" lang="en" hreflang="en">EN</a>
  <a curveLanguageToggleItem href="#de" lang="de" hreflang="de">DE</a>
  <a curveLanguageToggleItem href="#fr" lang="fr" hreflang="fr">FR</a>
</curve-language-toggle>
`);

/**
 * Buttons instead of links, for an app that switches language without loading a new page.
 * Click a language to make it the current one.
 */
export const Buttons: Story = story(
  `
<curve-language-toggle>
  <button type="button" curveLanguageToggleItem lang="nl" [active]="language === 'nl'" (click)="language = 'nl'">NL</button>
  <button type="button" curveLanguageToggleItem lang="en" [active]="language === 'en'" (click)="language = 'en'">EN</button>
</curve-language-toggle>
`,
  { language: 'nl' },
);

/**
 * The select variant, for more than two languages. Each option is written in its own
 * language. Switch the language (or go to that page) when the value changes.
 */
export const Select: Story = story(
  `
<curve-language-toggle variant="select">
  <curve-language-toggle-select [(value)]="language">
    <option hlmNativeSelectOption value="nl" lang="nl">Nederlands</option>
    <option hlmNativeSelectOption value="en" lang="en">English</option>
    <option hlmNativeSelectOption value="de" lang="de">Deutsch</option>
    <option hlmNativeSelectOption value="fr" lang="fr">Français</option>
  </curve-language-toggle-select>
</curve-language-toggle>
`,
  { language: 'nl' },
);
