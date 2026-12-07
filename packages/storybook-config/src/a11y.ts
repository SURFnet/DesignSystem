// Browser-safe a11y config, imported into each framework's preview. Keep it free
// of Node/Playwright deps; those live in `./a11y-audit.ts`.

// WCAG 2.2 AA as axe-core tags. Scopes both the addon panel and the test-runner.
export const WCAG_22_AA_TAGS: string[] = ['wcag2a', 'wcag2aa', 'wcag22a', 'wcag22aa'];

// color-contrast is left on here, so the A11Y_CHECK_COLOR_CONTRAST toggle in
// a11y-audit.ts decides whether the audit checks it. (Story rules are merged over
// the audit's rules, so disabling it here would always win.)
const RULES = {};

// Merge into each preview's `parameters`. `test: 'error'` fails the addon on
// violations.
export const a11yParameters = {
  a11y: {
    options: { runOnly: { type: 'tag', values: WCAG_22_AA_TAGS }, rules: RULES },
    test: 'error' as const,
  },
};
