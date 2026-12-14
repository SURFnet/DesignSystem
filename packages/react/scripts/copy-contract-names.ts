/**
 * Copies the generated contract names of `@surfnet/curve-contracts` (`dist/names.ts`: each
 * `…Name` type as a plain list of strings) into this package as
 * `src/lib/contract-names.generated.ts`. Components import their variant and size names from that
 * copy, so the published types don't point at the private contracts package. Runs before build,
 * lint and Storybook; the copy is git-ignored.
 */
import { copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const source = createRequire(import.meta.url).resolve('@surfnet/curve-contracts/names');

copyFileSync(source, resolve(root, 'src/lib/contract-names.generated.ts'));
