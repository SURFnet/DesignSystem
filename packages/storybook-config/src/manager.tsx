import React from 'react';
import { addons, types } from 'storybook/manager-api';
import { create } from 'storybook/theming/create';

import { registerA11yStatus } from './a11y-status.js';
import type { Framework } from './frameworks.js';
import { LANGUAGE_TOGGLE_ID, LanguageToggle } from './language-toggle.js';
import { LOGO_SVG } from './logo.js';
import { MODE_TOGGLE_ID, ModeToggle } from './mode-toggle.js';

const FRAMEWORK_TITLES: Record<Framework, string> = {
  react: 'React',
  angular: 'Angular',
};

// Leaving brandImage unset makes Storybook render brandTitle as raw HTML
// instead of plain text — the only way to show the logo and text together.
const brandMarkup = (framework: Framework) => `
  <span style="display: inline-flex; align-items: center; gap: 8px; line-height: 1; white-space: nowrap;">
    ${LOGO_SVG}
    <span style="font-weight: 600; font-size: 13px;">
      Design System
      <span style="font-weight: 400; opacity: 0.65;"> - ${FRAMEWORK_TITLES[framework]}</span>
    </span>
  </span>
`;

// Stories with this tag open without the addon panel (Controls, Accessibility, …),
// e.g. documentation pages that have nothing to control. Set it in the story's
// own `tags` array: Storybook reads tags from the source, so it must be a literal.
export const NO_PANEL_TAG = 'no-panel';

// Shared manager (chrome/sidebar) theme so every framework's Storybook is
// branded identically, save for the framework name in the title.
export function registerManager(framework: Framework): void {
  const theme = create({
    base: 'light',
    brandTitle: brandMarkup(framework),
    brandUrl: 'https://www.surf.nl',
    barBg: '#f5f5f5',
  });

  addons.setConfig({
    theme,
    layoutCustomisations: {
      // Decided per story, so the panel comes back on stories without the tag.
      showPanel(state, defaultValue) {
        const entry = state.storyId ? state.index?.[state.storyId] : undefined;
        return entry?.tags?.includes(NO_PANEL_TAG) ? false : defaultValue;
      },
    },
  });

  registerA11yStatus();

  addons.register(MODE_TOGGLE_ID, () => {
    addons.add(MODE_TOGGLE_ID, {
      type: types.TOOL,
      title: 'Mode',
      match: () => true,
      render: () => <ModeToggle />,
    });
  });

  addons.register(LANGUAGE_TOGGLE_ID, () => {
    addons.add(LANGUAGE_TOGGLE_ID, {
      type: types.TOOL,
      title: 'Language',
      match: () => true,
      render: () => <LanguageToggle />,
    });
  });
}
