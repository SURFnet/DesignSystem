/**
 * Enforces the repo conventions that used to live only as prose in AGENTS.md and
 * the add-component skill, so people and agents get the same guardrails in CI.
 *
 * Known, accepted exceptions live in scripts/conventions.allowlist.json as
 * { "<rule>": [{ "subject": "<subject>", "reason": "<why this is accepted>" }, …] }.
 * Every entry needs a reason. Rules that check each file of a component
 * (react-no-tailwind, angular-no-tailwind, angular-css-imported, contracts-not-published) also need a
 * "file" (relative to the component directory), so the entry covers only that
 * file. Entries that no longer fail are reported so the list only ever shrinks.
 *
 * Usage: pnpm check:conventions
 */

import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

import { createJiti } from 'jiti';

import { camel, listFiles, packageDir, repoRoot } from './lib/repo';

const jiti = createJiti(import.meta.url);

interface Violation {
  rule: string;
  subject: string;
  /** Set by rules that check each file of a component, relative to its directory. */
  file?: string;
  message: string;
}

const violations: Violation[] = [];
const fail = (rule: string, subject: string, message: string, file?: string) =>
  violations.push({ rule, subject, file, message });

const read = (rel: string) => readFileSync(join(repoRoot, rel), 'utf8');
const subdirs = (rel: string) =>
  readdirSync(join(repoRoot, rel), { withFileTypes: true })
    .filter((d) => d.isDirectory())
    .map((d) => d.name)
    .sort();

// Directories under src/lib/ui that are shared helpers, not components.
const ANGULAR_NON_COMPONENTS = ['utils', 'icon'];

const reactUi = `${packageDir.react}/src/components/ui`;
const angularUi = `${packageDir.angular}/src/lib/ui`;
const reactNames = subdirs(reactUi);
const angularNames = subdirs(angularUi).filter((n) => !ANGULAR_NON_COMPONENTS.includes(n));

// ── Contracts ────────────────────────────────────────────────────────────────

const contractsIndex = read(`${packageDir.contracts}/src/index.ts`);
for (const name of new Set([...reactNames, ...angularNames])) {
  const file = `${packageDir.contracts}/src/${name}.ts`;
  if (!existsSync(join(repoRoot, file))) {
    fail('contract-exists', name, `No contract: ${file}`);
    continue;
  }
  if (!read(file).includes(`export const ${camel(name)}Contract`)) {
    fail('contract-exists', name, `${file} does not export ${camel(name)}Contract`);
  }
  if (!contractsIndex.includes(`from './${name}.js'`)) {
    fail('contract-exported', name, `${name} contract is not exported from contracts/src/index.ts`);
  }
  if (/TODO/.test(read(file))) {
    fail('contract-complete', name, `${file} still has TODO placeholders`);
  }
}

// ── Axis / story coverage ────────────────────────────────────────────────────
// Every non-default axis value in a component's contract must have a story named
// after it. The `variants` axis is named by the value alone in PascalCase
// (`outline` → `Outline`, `icon-xs` → `IconXs`); any other axis is prefixed by its
// singular name (`sizes` → `SizeSm`, `mediaVariants` → `MediaVariantIcon`,
// `necessities` → `NecessityOptional`). An axis's default value is covered by the
// component's `Default` story — no dedicated story for it — and a `Default` story is
// required whenever a contract declares defaults.

const pascalWord = (word: string) => word.charAt(0).toUpperCase() + word.slice(1);

const pascalValue = (value: string) => value.split('-').map(pascalWord).join('');

/** `mediaVariants` → `MediaVariant`, `sizes` → `Size`, `necessities` → `Necessity`. */
const singularAxis = (axis: string) => {
  const head = axis.match(/^[a-z]+(?=[A-Z])/)?.[0] ?? '';
  const tail = axis.slice(head.length);
  const singularTail = tail.endsWith('ies')
    ? tail.slice(0, -3) + 'y'
    : tail.endsWith('s')
      ? tail.slice(0, -1)
      : tail;
  return pascalWord(head) + pascalWord(singularTail);
};

const expectedStoryName = (axis: string, value: string) =>
  (axis === 'variants' ? '' : singularAxis(axis)) + pascalValue(value);

const storyExportNames = (file: string) =>
  new Set(Array.from(read(file).matchAll(/export const (\w+):/g), (m) => m[1]!));

type ContractShape = {
  props?: Record<string, readonly string[]>;
  defaults?: Record<string, string>;
};

const checkAxisCoverage = (framework: 'React' | 'Angular', name: string, storyFile: string) => {
  const contractFile = join(repoRoot, `${packageDir.contracts}/src/${name}.ts`);
  if (!existsSync(contractFile)) return; // reported by contract-exists
  const contract = (jiti(contractFile) as Record<string, ContractShape | undefined>)[
    `${camel(name)}Contract`
  ];
  if (!contract?.props) return; // no axes — nothing to cover
  const names = storyExportNames(storyFile);
  const hasDefaults = Object.keys(contract.defaults ?? {}).length > 0;
  if (hasDefaults && !names.has('Default')) {
    fail(
      'story-axis-values',
      name,
      `${framework}: ${name} contract has axis defaults but the story file has no Default story to cover them`,
    );
  }
  for (const [axis, values] of Object.entries(contract.props)) {
    for (const value of values) {
      if (contract.defaults?.[axis] === value) continue; // covered by the Default story
      const expected = expectedStoryName(axis, value);
      if (!names.has(expected)) {
        fail(
          'story-axis-values',
          name,
          `${framework}: ${name} has no story for ${axis} "${value}" — add a story named "${expected}"`,
        );
      }
    }
  }
};

// ── React ────────────────────────────────────────────────────────────────────

const reactIndex = read(`${packageDir.react}/src/index.ts`);
// Tailwind utility strings in className="…" / cn('…'). Heuristic; stories are exempt.
// Component code (not stories) imports contract names from the generated local copy
// (src/lib/contract-names.generated.ts). Importing the private contracts package would put it in
// the published types, where consumers can't resolve it.
const contractsImport = /from\s+['"]@surfnet\/curve-contracts['"]/;
const tailwindPattern =
  /(?:className=|cn\()\s*\{?\s*["'`][^"'`]*(?:^|\s)(?:flex|grid|gap-\d|[pm][xytrbl]?-\d|text-(?:xs|sm|base|lg)|bg-[a-z]|rounded(?:-\w+)?|[wh]-\d|size-\d)(?:\s|["'`])/m;

for (const name of reactNames) {
  const dir = `${reactUi}/${name}`;
  const files = listFiles(join(repoRoot, dir));
  if (!files.includes('index.ts')) fail('react-barrel', name, `${dir}/index.ts is missing`);
  const reactStoryFile = files.find((f) => f.endsWith('.stories.tsx'));
  if (!reactStoryFile) {
    fail('react-story', name, `${dir} has no *.stories.tsx`);
  } else {
    checkAxisCoverage('React', name, `${dir}/${reactStoryFile}`);
  }
  if (!reactIndex.includes(`export * from '@/components/ui/${name}';`)) {
    fail('react-exported', name, `${name} is not exported from packages/react/src/index.ts`);
  }
  for (const file of files.filter((f) => /\.tsx?$/.test(f) && !f.endsWith('.stories.tsx'))) {
    if (contractsImport.test(read(`${dir}/${file}`))) {
      fail(
        'contracts-not-published',
        name,
        `${dir}/${file} imports @surfnet/curve-contracts; import the names from @/lib/contract-names.generated`,
        file,
      );
    }
  }
  for (const file of files.filter((f) => f.endsWith('.tsx') && !f.endsWith('.stories.tsx'))) {
    if (tailwindPattern.test(read(`${dir}/${file}`))) {
      fail(
        'react-no-tailwind',
        name,
        `${dir}/${file} has Tailwind utility classes; move them to a CSS module`,
        file,
      );
    }
  }
}

const reactPkg = JSON.parse(read(`${packageDir.react}/package.json`));
if (!reactPkg.peerDependencies?.['@phosphor-icons/react']) {
  fail('react-phosphor-peer', 'package.json', '@phosphor-icons/react must stay a peerDependency');
}
if (reactPkg.dependencies?.['@surfnet/curve-contracts']) {
  fail('contracts-dev-only', 'react', '@surfnet/curve-contracts must be a devDependency only');
}

// ── Angular ──────────────────────────────────────────────────────────────────

const publicApi = read(`${packageDir.angular}/src/public-api.ts`);
const stylesCss = read(`${packageDir.angular}/src/styles.css`);

for (const name of angularNames) {
  const dir = `${angularUi}/${name}`;
  const files = listFiles(join(repoRoot, dir));
  if (!publicApi.includes(`export * from './lib/ui/${name}/src';`)) {
    fail(
      'angular-exported',
      name,
      `${name} is not exported from packages/angular/src/public-api.ts`,
    );
  }
  const angularStoryFile = files.find((f) => f.endsWith('.stories.ts'));
  if (!angularStoryFile) {
    fail('angular-story', name, `${dir} has no *.stories.ts`);
  } else {
    checkAxisCoverage('Angular', name, `${dir}/${angularStoryFile}`);
  }
  // Helm directives should only set curve-* classes (plus Tailwind group/peer
  // markers, kept for consumers). Anything else is leftover Tailwind.
  for (const file of files.filter((f) => f.endsWith('.ts') && !f.endsWith('.stories.ts'))) {
    const text = read(`${dir}/${file}`);
    if (contractsImport.test(text)) {
      fail(
        'contracts-not-published',
        name,
        `${dir}/${file} imports @surfnet/curve-contracts; import the names from contract-names.generated`,
        file,
      );
    }
    for (const [, literal] of text.matchAll(/classes\(\s*\(\)\s*=>\s*'([^']*)'/g)) {
      const stray = literal!
        .split(/\s+/)
        .filter((c) => c && !/^(curve-|group$|peer$|group\/|peer\/)/.test(c));
      if (stray.length) {
        fail(
          'angular-no-tailwind',
          name,
          `${dir}/${file} sets non-curve classes (${stray.slice(0, 3).join(' ')}…); move them to CSS`,
          file,
        );
        break;
      }
    }
  }
  for (const css of files.filter((f) => f.endsWith('.css'))) {
    if (!stylesCss.includes(`./lib/ui/${name}/${css}`)) {
      fail('angular-css-imported', name, `${dir}/${css} is not imported in src/styles.css`, css);
    }
  }
}

const angularPkg = JSON.parse(read(`${packageDir.angular}/package.json`));
if (angularPkg.dependencies?.['@surfnet/curve-contracts']) {
  fail('contracts-dev-only', 'angular', '@surfnet/curve-contracts must be a devDependency only');
}
const angularJson = JSON.parse(read(`${packageDir.angular}/angular.json`));
for (const target of ['storybook', 'build-storybook']) {
  const options = angularJson.projects?.angular?.architect?.[target]?.options;
  if (options?.browserTarget !== 'angular:build') {
    fail(
      'angular-browser-target',
      target,
      `angular.json ${target} target needs browserTarget "angular:build"`,
    );
  }
}

// ── Parity ───────────────────────────────────────────────────────────────────

const storyTitle = (text: string) => /^\s*title:\s*'([^']+)'/m.exec(text)?.[1];
for (const name of reactNames.filter((n) => angularNames.includes(n))) {
  const reactStory = listFiles(join(repoRoot, reactUi, name)).find((f) =>
    f.endsWith('.stories.tsx'),
  );
  const angularStory = listFiles(join(repoRoot, angularUi, name)).find((f) =>
    f.endsWith('.stories.ts'),
  );
  if (!reactStory || !angularStory) continue;
  const a = storyTitle(read(`${reactUi}/${name}/${reactStory}`));
  const b = storyTitle(read(`${angularUi}/${name}/${angularStory}`));
  if (a !== b)
    fail('story-title-parity', name, `Story titles differ: React "${a}" vs Angular "${b}"`);
}

// ── Report ───────────────────────────────────────────────────────────────────

const allowlistPath = join(repoRoot, 'scripts/conventions.allowlist.json');
interface AllowlistEntry {
  subject: string;
  /** Required for per-file rules, so a new violation in another file still fails. */
  file?: string;
  reason: string;
}
const allowlist: Record<string, AllowlistEntry[]> = existsSync(allowlistPath)
  ? JSON.parse(readFileSync(allowlistPath, 'utf8'))
  : {};
const covers = (entry: AllowlistEntry, rule: string, v: Violation) =>
  v.rule === rule && v.subject === entry.subject && v.file === entry.file;
const allowed = (v: Violation) =>
  allowlist[v.rule]?.some((entry) => covers(entry, v.rule, v)) ?? false;
const label = ({ subject, file }: AllowlistEntry) => (file ? `${subject} (${file})` : subject);
// The rule fails per file for this subject, but the entry names no file.
const missesFile = (entry: AllowlistEntry, rule: string) =>
  !entry.file && violations.some((v) => v.rule === rule && v.subject === entry.subject && v.file);

for (const [rule, entries] of Object.entries(allowlist)) {
  for (const entry of entries) {
    if (!entry.reason?.trim()) {
      fail(
        'allowlist-reason',
        `${rule}: ${label(entry)}`,
        `Allowlist entry ${rule}: ${label(entry)} has no reason`,
      );
    }
    if (missesFile(entry, rule)) {
      fail(
        'allowlist-file',
        `${rule}: ${label(entry)}`,
        `Allowlist entry ${rule}: ${label(entry)} needs a "file": this rule checks each file separately`,
      );
    }
  }
}

const errors = violations.filter((v) => !allowed(v));
const stale = Object.entries(allowlist).flatMap(([rule, entries]) =>
  entries
    .filter((entry) => !violations.some((v) => covers(entry, rule, v)) && !missesFile(entry, rule))
    .map((entry) => `${rule}: ${label(entry)}`),
);

if (stale.length) {
  console.warn(
    'Allowlist entries that now pass. Remove them from scripts/conventions.allowlist.json:',
  );
  for (const s of stale) console.warn(`  - ${s}`);
}

if (errors.length) {
  console.error(`\n${errors.length} convention violation(s):`);
  for (const v of errors) console.error(`  ✗ [${v.rule}] ${v.message}`);
  console.error(
    '\nFix them, or (for an accepted exception) add the subject (plus the file, for per-file rules) with a reason to scripts/conventions.allowlist.json.',
  );
  process.exit(1);
}

console.log(
  `✔ Conventions OK (${reactNames.length} React, ${angularNames.length} Angular components; ` +
    `${violations.length - errors.length} allowlisted).`,
);
