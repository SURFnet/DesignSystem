// Shared MDX docs (Curve, accessibility) are framework-agnostic prose, so they
// live in `docs/` and are pulled into both Storybooks via their `stories`
// globs — no copy is exported from here.
export { A11Y_GAP_TAG, A11Y_MINOR_TAG, a11yTagConfig } from './a11y-tags.js';
export { FRAMEWORKS, frameworkGlobalTypes, frameworkSwitcher } from './frameworks.js';
export type { Framework, FrameworkTarget } from './frameworks.js';
export {
  LANGUAGE_TITLES,
  languageInitialGlobals,
  languageSwitcher,
  storyLocale,
  storyText,
  type StoryLocale,
} from './language.js';
export { THEME_NAMES, themeGlobalTypes, themeInitialGlobals, themeSwitcher } from './themes.js';
export { visualReadyMarker } from './visual-ready.js';
export {
  TOKEN_GROUPS,
  getTokenDescription,
  getTokenGroups,
  getTokenValue,
  getTypographyScale,
} from './tokens.js';
export type {
  TokenEntry,
  TokenGroup,
  TokenGroupWithTokens,
  TokenKind,
  TypeScaleEntry,
} from './tokens.js';
export { CONTRAST_THRESHOLDS, getContrastMatrix } from './contrast.js';
export type {
  ContrastAxisEntry,
  ContrastCell,
  ContrastColumn,
  ContrastColumnKind,
  ContrastMatrix,
} from './contrast.js';
// Browser-safe a11y config; the audit lives behind the `./test-runner` subpath.
export { WCAG_22_AA_TAGS, a11yParameters } from './a11y.js';

// Angular-only docs "Show code" cleanup; see the file for why.
export { simplifyAngularDocsSource } from './angular-docs-source.js';

// Shared preview parameters so every framework's Storybook renders stories the
// same way.
//
// `options.storySort` isn't here: Storybook reads it via static analysis of
// each preview.ts, not by executing this module, so it must be a literal in
// every preview.ts instead (see those files for the actual value).
export const sharedParameters = {
  layout: 'centered',
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/i,
    },
  },
};
