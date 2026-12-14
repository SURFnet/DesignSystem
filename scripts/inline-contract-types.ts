/**
 * Removes `@surfnet/curve-contracts` from a package's built type declarations.
 *
 * The contracts package is private and build-time only, but TypeScript keeps
 * the names of the types a component's public API mentions (e.g.
 * `variant?: ButtonVariantName`), so the built `.d.ts` files import them from a
 * package consumers can't install. This rewrites each such import into local
 * aliases with the literal union spelled out:
 *
 *   import { ButtonVariantName } from '@surfnet/curve-contracts';
 *   →
 *   type ButtonVariantName = "default" | "outline" | …;
 *
 * The source keeps importing the contract types, so the
 * `satisfies Record<…Name, string>` parity checks are unchanged.
 *
 * It then fails the build if any built `.d.ts` or `.js`/`.mjs` file still
 * mentions the contracts package (source maps are skipped: they embed the
 * original source text, which nothing resolves).
 *
 * Usage (from a package directory, after its build): jiti ../../scripts/inline-contract-types.ts <dist dir>
 */

import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join, relative } from 'node:path';

import { listFiles, packageDir, repoRoot } from './lib/repo';

// TypeScript is a dependency of the package being built, not of the repo root.
const ts = createRequire(join(process.cwd(), 'package.json'))(
  'typescript',
) as typeof import('typescript');

const CONTRACTS = '@surfnet/curve-contracts';
const importPattern = new RegExp(
  String.raw`^import\s+(?:type\s+)?\{([^}]*)\}\s+from\s+['"]${CONTRACTS}['"];?[ \t]*$`,
  'gm',
);

/** Every type exported by the contracts package, as its literal-union text. */
function contractTypes(): Map<string, string> {
  const entry = join(repoRoot, packageDir.contracts, 'src/index.ts');
  const program = ts.createProgram([entry], {
    module: ts.ModuleKind.ESNext,
    moduleResolution: ts.ModuleResolutionKind.Bundler,
    target: ts.ScriptTarget.ES2022,
    strict: true,
    noEmit: true,
  });
  const checker = program.getTypeChecker();
  const moduleSymbol = checker.getSymbolAtLocation(program.getSourceFile(entry)!)!;
  const types = new Map<string, string>();
  for (const exported of checker.getExportsOfModule(moduleSymbol)) {
    const symbol =
      exported.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(exported) : exported;
    if (!(symbol.flags & ts.SymbolFlags.TypeAlias)) continue;
    const text = checker.typeToString(
      checker.getDeclaredTypeOfSymbol(symbol),
      undefined,
      ts.TypeFormatFlags.NoTruncation | ts.TypeFormatFlags.InTypeAlias,
    );
    types.set(exported.name, text);
  }
  return types;
}

const distDir = process.argv[2];
if (!distDir) throw new Error('Usage: inline-contract-types.ts <dist dir>');

const types = contractTypes();
const files = listFiles(distDir).map((f) => join(distDir, f));
let changed = 0;
for (const file of files.filter((f) => f.endsWith('.d.ts'))) {
  const source = readFileSync(file, 'utf8');
  if (!source.includes(CONTRACTS)) continue;
  const output = source.replace(importPattern, (_line, names: string) =>
    names
      .split(',')
      .map((name) => name.trim().replace(/^type\s+/, ''))
      .filter(Boolean)
      .map((name) => {
        if (/\sas\s/.test(name)) throw new Error(`${file}: renamed import "${name}" not supported`);
        const text = types.get(name);
        if (!text) throw new Error(`${file}: ${name} is not a type exported by ${CONTRACTS}`);
        return `type ${name} = ${text};`;
      })
      .join('\n'),
  );
  if (output.includes(CONTRACTS)) {
    throw new Error(`${file} still references ${CONTRACTS} in a form this script can't rewrite`);
  }
  writeFileSync(file, output);
  changed++;
}
const leftovers = files.filter(
  (f) => /\.(?:d\.ts|[cm]?js)$/.test(f) && readFileSync(f, 'utf8').includes(CONTRACTS),
);
if (leftovers.length) {
  throw new Error(`Built files still reference ${CONTRACTS}:\n  ${leftovers.join('\n  ')}`);
}
console.log(
  `inline-contract-types: rewrote ${changed} file(s) in ${relative(process.cwd(), distDir) || '.'}`,
);
