import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

import StyleDictionary from 'style-dictionary';
import type { Dictionary } from 'style-dictionary/types';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const srcDir = resolve(root, 'src');
const dist = resolve(root, 'dist');

type TokenMap = Record<string, string>;
type Theme = { cls: string; light: TokenMap; dark: TokenMap };

// Reads the DTCG sources from `pnpm sync:figma` (tokens.json → :root,
// tokens.dark.json → .dark, tokens.<class>[.dark].json → .theme-<class>) and
// emits tokens.css with per-theme/per-mode diffs against the default theme.
// src/local/tokens[.dark].json holds tokens that are not in Figma yet; they sit
// under the Figma tokens, so a token Figma adds with the same name wins.

/**
 * Read a DTCG file into a flat { '--prop': value } map (or null if absent).
 * A `{token-name}` reference becomes `var(--token-name)`, so it follows the theme.
 */
function readTokens(filename: string): TokenMap | null {
  let raw: string;
  try {
    raw = readFileSync(resolve(srcDir, filename), 'utf8');
  } catch {
    return null;
  }
  const out: TokenMap = {};
  for (const [key, token] of Object.entries(JSON.parse(raw))) {
    if (key.startsWith('$')) continue;
    if (token && typeof token === 'object' && '$value' in token) {
      const value = String((token as { $value: unknown }).$value);
      out[`--${key}`] = value.replace(/^\{([a-z0-9-]+)\}$/, 'var(--$1)');
    }
  }
  return out;
}

/** Read the `$description` of every token in a DTCG file (empty if absent). */
function readDescriptions(filename: string): TokenMap {
  let raw: string;
  try {
    raw = readFileSync(resolve(srcDir, filename), 'utf8');
  } catch {
    return {};
  }
  const out: TokenMap = {};
  for (const [key, token] of Object.entries(JSON.parse(raw))) {
    if (key.startsWith('$') || !token || typeof token !== 'object') continue;
    const text = (token as { $description?: unknown }).$description;
    if (typeof text === 'string' && text.trim()) out[key] = text.trim();
  }
  return out;
}

const figmaLight = readTokens('tokens.json');
if (!figmaLight) {
  console.error('No src/tokens.json found. Run `pnpm sync:figma` first.');
  process.exit(1);
}
const figmaDark = readTokens('tokens.dark.json') ?? {};

// Local tokens only fill gaps: drop any that Figma now defines itself.
const onlyMissing = (map: TokenMap): TokenMap =>
  Object.fromEntries(Object.entries(map).filter(([key]) => !(key in figmaLight)));
const localLight = onlyMissing(readTokens('local/tokens.json') ?? {});
const localDark = onlyMissing(readTokens('local/tokens.dark.json') ?? {});

const defaultLight: TokenMap = { ...localLight, ...figmaLight };

// Token descriptions (name without `--` → text). A Figma token takes Figma's
// description only, so a stale local note doesn't stick once Figma owns the token.
const localDescriptions = readDescriptions('local/tokens.json');
const figmaDescriptions = readDescriptions('tokens.json');
const descriptions: TokenMap = {};
for (const prop of Object.keys(defaultLight)) {
  const key = prop.replace(/^--/, '');
  const text = `--${key}` in figmaLight ? figmaDescriptions[key] : localDescriptions[key];
  if (text) descriptions[key] = text;
}
const defaultDark: TokenMap = { ...localDark, ...figmaDark };

// Per-theme override files: tokens.<class>.json (+ optional dark).
const themes: Theme[] = [];
for (const file of readdirSync(srcDir).sort()) {
  const cls = /^tokens\.(.+)\.json$/.exec(file)?.[1];
  if (!cls || cls === 'dark' || cls.endsWith('.dark')) continue;
  themes.push({
    cls,
    light: readTokens(`tokens.${cls}.json`) ?? {},
    dark: readTokens(`tokens.${cls}.dark.json`) ?? {},
  });
}

/** Keys in `next` differing from `base` (base order first, then next-only keys). */
function diff(base: TokenMap, next: TokenMap): TokenMap {
  const out: TokenMap = {};
  for (const key of Object.keys(base)) {
    const v = next[key];
    if (v !== undefined && v !== base[key]) out[key] = v;
  }
  for (const key of Object.keys(next)) {
    const v = next[key];
    if (v !== undefined && !(key in base)) out[key] = v;
  }
  return out;
}

const darkDiff = diff(defaultLight, defaultDark);
const fullDark = { ...defaultLight, ...defaultDark };

const themeBlocks = themes.map(({ cls, light, dark }) => {
  const lightDiff = diff(defaultLight, light);
  // `.theme-<cls>` beats `.dark` (same specificity, later in source), so diff
  // against what the cascade resolves to *before* `.dark.theme-<cls>` applies —
  // not against defaultDark — or matching tokens get omitted and the theme's
  // light override leaks into dark mode.
  const cascadeBeforeThemeDark = { ...defaultLight, ...darkDiff, ...lightDiff };
  const fullResolvedDark = { ...fullDark, ...light, ...dark };
  return { cls, lightDiff, darkDiff: diff(cascadeBeforeThemeDark, fullResolvedDark) };
});

// Full resolved value sets per theme/mode, mirroring how the CSS cascade resolves
// (theme + mode layered over the default :root). Keyed by theme class; the default
// theme is keyed `default`. Keys drop the leading `--`.
const themeModes = ['light', 'dark'] as const;
// A `var(--x)` reference is resolved to x's value in the same theme/mode.
const resolveRefs = (map: TokenMap): TokenMap =>
  Object.fromEntries(
    Object.entries(map).map(([k, v]) => [
      k,
      v.replace(/^var\((--[a-z0-9-]+)\)$/, (m, ref: string) => map[ref] ?? m),
    ]),
  );
const themeValues: Record<string, { light: TokenMap; dark: TokenMap }> = {
  default: { light: resolveRefs(defaultLight), dark: resolveRefs(fullDark) },
};
for (const { cls, light, dark } of themes) {
  themeValues[cls] = {
    light: resolveRefs({ ...defaultLight, ...light }),
    dark: resolveRefs({ ...fullDark, ...light, ...dark }),
  };
}

// Emit dist/tokens.css
//
// Font-family values need every custom name quoted to be valid CSS (an
// unquoted name must be a sequence of CSS identifiers, and e.g. the "3" in
// "Source Sans 3" is a number token, not a valid identifier — substituting an
// unquoted name via var() makes the whole declaration invalid at
// computed-value time). This is applied here, at the CSS text emitter, so it
// protects every build regardless of source (Figma sync, hand-edited JSON, a
// third-party token file) rather than relying on the source JSON always
// being correctly quoted. It deliberately does NOT touch readTokens()/the JS
// `themes` export below, which should keep exposing plain, unquoted strings.
const GENERIC_FONT_FAMILIES = new Set([
  'serif',
  'sans-serif',
  'monospace',
  'cursive',
  'fantasy',
  'system-ui',
  'ui-serif',
  'ui-sans-serif',
  'ui-monospace',
  'ui-rounded',
  'math',
  'emoji',
  'fangsong',
]);
const isFontFamilyProp = (prop: string): boolean => /^--font-(?!weight-)/.test(prop);
const formatFontFamilyValue = (value: string): string =>
  value
    .split(',')
    .map((part) => {
      const trimmed = part.trim();
      if (!trimmed || /^['"]/.test(trimmed) || GENERIC_FONT_FAMILIES.has(trimmed)) return trimmed;
      return `"${trimmed.replace(/"/g, '\\"')}"`;
    })
    .join(', ');

const block = (selector: string, map: TokenMap): string =>
  `${selector} {\n${Object.entries(map)
    .map(([p, v]) => `  ${p}: ${isFontFamilyProp(p) ? formatFontFamilyValue(v) : v};`)
    .join('\n')}\n}`;

const cssBlocks = [block(':root', defaultLight)];
if (Object.keys(darkDiff).length) cssBlocks.push(block('.dark', darkDiff));
for (const { cls, lightDiff, darkDiff: tDark } of themeBlocks) {
  if (Object.keys(lightDiff).length)
    cssBlocks.push(`/* theme-${cls} */`, block(`.theme-${cls}`, lightDiff));
  if (Object.keys(tDark).length) cssBlocks.push(block(`.dark.theme-${cls}`, tDark));
}
mkdirSync(dist, { recursive: true });
writeFileSync(resolve(dist, 'tokens.css'), cssBlocks.join('\n\n') + '\n', 'utf8');

// Emit the typed token map (index.js + index.d.ts). Token names are mode- and
// theme-independent, so the default :root set drives them; `themes` carries the
// full resolved values per theme/mode.
const valueObject = (map: TokenMap, indent: number): string => {
  const pad = ' '.repeat(indent);
  const lines = Object.entries(map).map(
    ([k, v]) => `${pad}"${k.replace(/^--/, '')}": ${JSON.stringify(v)}`,
  );
  return `{\n${lines.join(',\n')}\n${' '.repeat(indent - 2)}}`;
};

const themesJs = `export const themes = {\n${Object.entries(themeValues)
  .map(
    ([cls, { light, dark }]) =>
      `  "${cls}": {\n    light: ${valueObject(light, 6)},\n    dark: ${valueObject(dark, 6)},\n  }`,
  )
  .join(',\n')}\n};`;

const HEADER = '// Auto-generated by style-dictionary.config.ts — do not edit manually.';

StyleDictionary.registerFormat({
  name: 'surf/tokens-js',
  format: ({ dictionary }: { dictionary: Dictionary }) => {
    const entries = dictionary.allTokens.map((t) => `  "${t.name}": "var(--${t.name})"`);
    const names = dictionary.allTokens.map((t) => `"${t.name}"`);
    return [
      HEADER,
      `export const tokens = {\n${entries.join(',\n')}\n};`,
      '',
      `export const tokenNames = /** @type {const} */ ([${names.join(', ')}]);`,
      '',
      themesJs,
      '',
      `export const tokenDescriptions = ${JSON.stringify(descriptions, null, 2)};`,
      '',
    ].join('\n');
  },
});

StyleDictionary.registerFormat({
  name: 'surf/tokens-dts',
  format: ({ dictionary }: { dictionary: Dictionary }) => {
    const union = dictionary.allTokens.map((t) => `  | '${t.name}'`).join('\n');
    const themeNames = Object.keys(themeValues)
      .map((c) => `'${c}'`)
      .join(' | ');
    return [
      HEADER,
      `export type TokenName =\n${union};`,
      '',
      'export declare const tokens: Record<TokenName, string>;',
      'export declare const tokenNames: readonly TokenName[];',
      '',
      `export type ThemeName = ${themeNames};`,
      `export type ThemeMode = ${themeModes.map((m) => `'${m}'`).join(' | ')};`,
      'export declare const themes: Record<ThemeName, Record<ThemeMode, Record<TokenName, string>>>;',
      '/** What each token is for, from Figma (or src/local). Tokens without one are left out. */',
      'export declare const tokenDescriptions: Partial<Record<TokenName, string>>;',
      '',
    ].join('\n');
  },
});

const sd = new StyleDictionary({
  // Local first, so a Figma token with the same name overrides it.
  source: [resolve(srcDir, 'local/tokens.json'), resolve(srcDir, 'tokens.json')],
  platforms: {
    surf: {
      transforms: ['name/kebab'],
      buildPath: 'dist/',
      files: [
        { destination: 'index.js', format: 'surf/tokens-js' },
        { destination: 'index.d.ts', format: 'surf/tokens-dts' },
      ],
    },
  },
  log: { verbosity: 'silent' },
});
await sd.buildAllPlatforms();

const themeNote = themeBlocks.length ? ` + ${themeBlocks.length} theme override(s)` : '';
console.log(`Built dist/tokens.css${themeNote}, dist/index.js, dist/index.d.ts`);
