import { tokenNames } from '@surfnet/curve-tokens';

import { getTokenValue } from './tokens.js';

// Shared, framework-agnostic data for the "Foundations / Design Tokens" contrast
// matrix stories. React and Angular both render from `getContrastMatrix` so the two
// Storybooks show the same numbers. No JSX / no framework imports here.

/** WCAG 2.2 minimum ratios: 1.4.3 for text, 1.4.11 for borders (non-text). */
export const CONTRAST_THRESHOLDS = { foreground: 4.5, border: 3 } as const;

export type ContrastColumnKind = keyof typeof CONTRAST_THRESHOLDS;

export interface ContrastAxisEntry {
  name: string;
  /** The token's resolved value in the requested theme / mode. */
  value: string;
}

export interface ContrastColumn extends ContrastAxisEntry {
  kind: ContrastColumnKind;
}

export interface ContrastCell {
  /** `null` when the pairing is not applicable. */
  ratio: number | null;
  /** The ratio rounded to two decimals, e.g. `4.51`, or `nvt` (niet van toepassing) when not applicable. */
  label: string;
  /** Uses the unrounded ratio. `null` when not applicable. */
  pass: boolean | null;
}

export interface ContrastMatrix {
  rows: ContrastAxisEntry[];
  columns: ContrastColumn[];
  /** `cells[row][column]`, in the same order as `rows` and `columns`. */
  cells: ContrastCell[][];
}

type Rgba = [number, number, number, number];

function parseColor(value: string): Rgba | null {
  const rgb = value.match(/rgba?\(([^)]+)\)/);
  if (rgb) {
    const [r = 0, g = 0, b = 0, a = 1] = rgb[1]!
      .split(/[\s,/]+/)
      .filter(Boolean)
      .map(Number);
    return [r, g, b, a];
  }
  const hex = value.match(/^#([0-9a-f]{6})([0-9a-f]{2})?$/i);
  if (hex) {
    const n = parseInt(hex[1]!, 16);
    const a = hex[2] ? parseInt(hex[2], 16) / 255 : 1;
    return [(n >> 16) & 255, (n >> 8) & 255, n & 255, a];
  }
  return null;
}

/** Paint a (possibly translucent) colour over an opaque one. */
function composite([r, g, b, a]: Rgba, [br, bg, bb]: Rgba): Rgba {
  return [r * a + br * (1 - a), g * a + bg * (1 - a), b * a + bb * (1 - a), 1];
}

function luminance([r, g, b]: Rgba): number {
  const channel = (c: number) => {
    const s = c / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(a: Rgba, b: Rgba): number {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x) as [number, number];
  return (hi + 0.05) / (lo + 0.05);
}

const isBackground = (n: string) => n.startsWith('bg-') || n.startsWith('theme-bg-');
const isForeground = (n: string) => n === 'fg' || n.startsWith('fg-') || n.startsWith('theme-fg-');
/** Borders, plus the focus ring: both are non-text, so they need 3:1 (WCAG 1.4.11). */
const isBorder = (n: string) =>
  n === 'border' ||
  n.startsWith('border-') ||
  n.startsWith('theme-border-') ||
  n === 'custom-outline-focus';

/** `bg-info-subtle-hover` -> `info-subtle`, `theme-bg-primary` -> `primary`. */
const backgroundFamily = (n: string) =>
  n.replace(/^(theme-)?bg-/, '').replace(/-(hover|pressed)$/, '');

/**
 * Whether a foreground / border makes sense on a background:
 * - `fg-on-<x>` is only meant for `bg-<x>` (and its hover / pressed states);
 * - `fg-disabled` is exempt from WCAG contrast (1.4.3 "inactive components").
 */
function isApplicable(row: string, column: string): boolean {
  if (column === 'fg-disabled') return false;
  const on = column.match(/^(?:theme-)?fg-on-(.+)$/);
  if (on) return backgroundFamily(row) === on[1];
  return true;
}

/**
 * Every background token against every foreground and border token, for one
 * theme / mode. Translucent backgrounds sit over `bg-panel`; translucent
 * foregrounds and borders sit over the row's background.
 */
export function getContrastMatrix(theme: string, mode: string): ContrastMatrix {
  const value = (name: string) => getTokenValue(theme, mode, name);
  const panel = parseColor(value('bg-panel')) ?? [255, 255, 255, 1];

  const rows = tokenNames.filter(isBackground).map((name) => ({ name, value: value(name) }));
  const columns: ContrastColumn[] = [
    ...tokenNames
      .filter(isForeground)
      .map((name) => ({ name, value: value(name), kind: 'foreground' as const })),
    ...tokenNames
      .filter(isBorder)
      .map((name) => ({ name, value: value(name), kind: 'border' as const })),
  ];

  const cells = rows.map((row) => {
    const rowColor = parseColor(row.value);
    const bg = rowColor && composite(rowColor, panel);
    return columns.map((col): ContrastCell => {
      const colColor = parseColor(col.value);
      if (!bg || !colColor || !isApplicable(row.name, col.name)) {
        return { ratio: null, label: 'nvt', pass: null };
      }
      const ratio = contrastRatio(composite(colColor, bg), bg);
      return {
        ratio,
        label: ratio.toFixed(2),
        pass: ratio >= CONTRAST_THRESHOLDS[col.kind],
      };
    });
  });

  return { rows, columns, cells };
}
