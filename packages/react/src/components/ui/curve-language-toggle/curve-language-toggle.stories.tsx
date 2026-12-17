import * as React from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { curveLanguageToggleContract } from '@surfnet/curve-contracts';

import { NativeSelectOption } from '@/components/ui/native-select';

import {
  CurveLanguageToggle,
  CurveLanguageToggleItem,
  CurveLanguageToggleSelect,
} from './curve-language-toggle';

const meta = {
  title: 'Components/CurveLanguageToggle',
  component: CurveLanguageToggle,
  parameters: {
    docs: {
      description: {
        component: curveLanguageToggleContract.docs.description,
      },
    },
  },
} satisfies Meta<typeof CurveLanguageToggle>;

export default meta;

type Story = StoryObj<typeof meta>;

/** Dutch and English as short codes. Each link goes to the same page in that language. */
export const Default: Story = {
  render: () => (
    <CurveLanguageToggle>
      <CurveLanguageToggleItem href="#nl" lang="nl" hrefLang="nl">
        NL
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#en" lang="en" hrefLang="en" active>
        EN
      </CurveLanguageToggleItem>
    </CurveLanguageToggle>
  ),
};

/** Each language written in that language itself. */
export const FullNames: Story = {
  render: () => (
    <CurveLanguageToggle>
      <CurveLanguageToggleItem href="#nl" lang="nl" hrefLang="nl" active>
        Nederlands
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#en" lang="en" hrefLang="en">
        English
      </CurveLanguageToggleItem>
    </CurveLanguageToggle>
  ),
};

/** The same row works for more than two languages. */
export const MoreLanguages: Story = {
  render: () => (
    <CurveLanguageToggle>
      <CurveLanguageToggleItem href="#nl" lang="nl" hrefLang="nl" active>
        NL
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#en" lang="en" hrefLang="en">
        EN
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#de" lang="de" hrefLang="de">
        DE
      </CurveLanguageToggleItem>
      <CurveLanguageToggleItem href="#fr" lang="fr" hrefLang="fr">
        FR
      </CurveLanguageToggleItem>
    </CurveLanguageToggle>
  ),
};

/**
 * Buttons instead of links, for an app that switches language without loading a new page.
 * Click a language to make it the current one.
 */
export const Buttons: Story = {
  render: function Render() {
    const [language, setLanguage] = React.useState('nl');
    const languages = [
      { code: 'nl', label: 'NL' },
      { code: 'en', label: 'EN' },
    ];
    return (
      <CurveLanguageToggle>
        {languages.map(({ code, label }) => (
          <CurveLanguageToggleItem
            key={code}
            render={<button type="button" />}
            lang={code}
            active={language === code}
            onClick={() => setLanguage(code)}
          >
            {label}
          </CurveLanguageToggleItem>
        ))}
      </CurveLanguageToggle>
    );
  },
};

/**
 * The select variant, for more than two languages. Each option is written in its own
 * language. Switch the language (or go to that page) when the value changes.
 */
export const Select: Story = {
  render: function Render() {
    const [language, setLanguage] = React.useState('nl');
    return (
      <CurveLanguageToggle variant="select">
        <CurveLanguageToggleSelect
          value={language}
          onChange={(event) => setLanguage(event.target.value)}
        >
          <NativeSelectOption value="nl" lang="nl">
            Nederlands
          </NativeSelectOption>
          <NativeSelectOption value="en" lang="en">
            English
          </NativeSelectOption>
          <NativeSelectOption value="de" lang="de">
            Deutsch
          </NativeSelectOption>
          <NativeSelectOption value="fr" lang="fr">
            Français
          </NativeSelectOption>
        </CurveLanguageToggleSelect>
      </CurveLanguageToggle>
    );
  },
};
