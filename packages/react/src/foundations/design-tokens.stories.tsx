import type { Meta, StoryObj } from '@storybook/react-vite';
import {
  CONTRAST_THRESHOLDS,
  getContrastMatrix,
  getTokenDescription,
  getTokenGroups,
  getTokenValue,
  getTypographyScale,
  type TokenEntry,
  type TokenGroupWithTokens,
} from '@surfnet/curve-storybook-config';
import { createContext, useContext } from 'react';
import { useGlobals } from 'storybook/preview-api';

// A small checkerboard so translucent colours read correctly against it.
const checker: React.CSSProperties = {
  backgroundImage: 'repeating-conic-gradient(#cbd5e1 0% 25%, #ffffff 0% 50%)',
  backgroundSize: '12px 12px',
};

// The selected theme/mode is read once at the story level (where `useGlobals` is
// valid) and handed down via context. Token values come straight from the
// `@surfnet/curve-tokens` map, so no DOM reads are needed; the swatch visuals still use
// `var(--token)` to reflect the live painted theme.
const ThemeContext = createContext<{ theme: string; mode: string }>({
  theme: 'default',
  mode: 'light',
});

function useTokenValue(name: string): string {
  const { theme, mode } = useContext(ThemeContext);
  return getTokenValue(theme, mode, name);
}

/** The token's Figma description, or nothing when it has none. */
function Description({ text }: { text: string }) {
  if (!text) return null;
  return <p className="mt-1 text-xs text-fg-subtle">{text}</p>;
}

function ColorSwatch({ name, cssVar, description }: TokenEntry) {
  const value = useTokenValue(name);
  return (
    <div className="flex items-center gap-3">
      <div
        className="size-10 shrink-0 overflow-hidden rounded-md border border-border"
        style={checker}
      >
        <div className="size-full" style={{ backgroundColor: cssVar }} />
      </div>
      <div className="min-w-0">
        <div className="truncate font-mono text-sm">{name}</div>
        <div className="truncate font-mono text-xs text-fg-subtle">{value || '—'}</div>
        <Description text={description} />
      </div>
    </div>
  );
}

function RadiusSwatch({ name, cssVar, description }: TokenEntry) {
  const value = useTokenValue(name);
  return (
    <div className="flex max-w-xs flex-col items-center gap-2 text-center">
      <div
        className="size-16 border-2 border-theme-bg-primary bg-bg-base"
        style={{ borderRadius: cssVar }}
      />
      <div className="font-mono text-xs">{name}</div>
      <div className="font-mono text-xs text-fg-subtle">{value}</div>
      <Description text={description} />
    </div>
  );
}

function RawRow({ name, description }: TokenEntry) {
  const value = useTokenValue(name);
  return (
    <div className="border-b border-border py-1.5 last:border-b-0">
      <div className="flex items-center justify-between gap-6">
        <span className="font-mono text-sm">{name}</span>
        <span className="shrink-0 font-mono text-xs text-fg-subtle">{value || '—'}</span>
      </div>
      <Description text={description} />
    </div>
  );
}

function FontFamilyRow({ name, cssVar, description }: TokenEntry) {
  const value = useTokenValue(name);
  return (
    <div className="border-b border-border py-3 last:border-b-0">
      <div className="flex items-baseline justify-between gap-6">
        <span className="font-mono text-sm">{name}</span>
        <span className="shrink-0 font-mono text-xs text-fg-subtle">{value}</span>
      </div>
      <p className="mt-1 text-xl" style={{ fontFamily: cssVar }}>
        The quick brown fox jumps over the lazy dog
      </p>
      <Description text={description} />
    </div>
  );
}

function FontWeightRow({ name, cssVar, description }: TokenEntry) {
  const value = useTokenValue(name);
  return (
    <div className="border-b border-border py-2 last:border-b-0">
      <div className="flex items-baseline justify-between gap-6">
        <span className="text-lg" style={{ fontWeight: cssVar }}>
          {name.replace('font-weight-', '')}
        </span>
        <span className="shrink-0 font-mono text-xs text-fg-subtle">{value}</span>
      </div>
      <Description text={description} />
    </div>
  );
}

function TypeScale() {
  const scale = getTypographyScale();
  return (
    <div>
      {scale.map(({ id, fontSizeName, lineHeightName }) => (
        <TypeRow key={id} id={id} fontSizeName={fontSizeName} lineHeightName={lineHeightName} />
      ))}
    </div>
  );
}

function TypeRow({
  id,
  fontSizeName,
  lineHeightName,
}: {
  id: string;
  fontSizeName: string;
  lineHeightName: string;
}) {
  const fontSize = useTokenValue(fontSizeName);
  const lineHeight = useTokenValue(lineHeightName);
  return (
    <div className="border-b border-border py-3 last:border-b-0">
      <div className="flex items-baseline justify-between gap-6">
        <span
          className="truncate"
          style={{ fontSize: `var(--${fontSizeName})`, lineHeight: `var(--${lineHeightName})` }}
        >
          {id} — Almost before we knew it
        </span>
        <span className="shrink-0 font-mono text-xs text-fg-subtle">
          {fontSize} / {lineHeight}
        </span>
      </div>
      <Description text={getTokenDescription(fontSizeName)} />
    </div>
  );
}

function GroupBody({ group, tokens }: TokenGroupWithTokens) {
  switch (group.kind) {
    case 'color':
      return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {tokens.map((t) => (
            <ColorSwatch key={t.name} {...t} />
          ))}
        </div>
      );
    case 'radius':
      return (
        <div className="flex flex-wrap gap-6">
          {tokens.map((t) => (
            <RadiusSwatch key={t.name} {...t} />
          ))}
        </div>
      );
    case 'font-family':
      return (
        <div>
          {tokens.map((t) => (
            <FontFamilyRow key={t.name} {...t} />
          ))}
        </div>
      );
    case 'font-weight':
      return (
        <div>
          {tokens.map((t) => (
            <FontWeightRow key={t.name} {...t} />
          ))}
        </div>
      );
    case 'font-size':
      return <TypeScale />;
    case 'raw':
    default:
      return (
        <div>
          {tokens.map((t) => (
            <RawRow key={t.name} {...t} />
          ))}
        </div>
      );
  }
}

function GroupSection(entry: TokenGroupWithTokens) {
  return (
    <section className="mb-12">
      <h3 className="text-lg font-semibold text-fg">{entry.group.title}</h3>
      <p className="mb-5 max-w-prose text-sm text-fg-subtle">{entry.group.description}</p>
      <GroupBody {...entry} />
    </section>
  );
}

/** Render the named groups, in the order given, for the selected theme/mode. */
function Sections({ ids }: { ids: string[] }) {
  const byId = new Map(getTokenGroups().map((g) => [g.group.id, g]));
  return (
    <div className="text-fg">
      {ids
        .map((id) => byId.get(id))
        .filter((g): g is TokenGroupWithTokens => Boolean(g))
        .map((g) => (
          <GroupSection key={g.group.id} {...g} />
        ))}
    </div>
  );
}

function Swatch({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      className="contrast-matrix__swatch"
      style={{ backgroundColor: color }}
    />
  );
}

/** The X shown for a failing pairing. The cell's `title` and screen-reader text give the ratio. */
function FailIcon() {
  return (
    <svg className="contrast-matrix__x" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
      <path d="M4 4l8 8M12 4l-8 8" />
    </svg>
  );
}

/** Joins the class names that are set, skipping `false` / `undefined`. */
const classes = (...names: (string | false | undefined)[]) => names.filter(Boolean).join(' ');

/**
 * Every background token (rows) against every foreground and border token
 * (columns). Styled by the `contrast-matrix` classes in story-chrome.css. Each
 * table shows the colours of its own `mode`, whatever the toolbar's mode is, so
 * those colours come from the token map as CSS variables on the wrapper.
 */
function ContrastMatrix({ mode }: { mode: 'light' | 'dark' }) {
  const { theme } = useContext(ThemeContext);
  const { rows, columns, cells } = getContrastMatrix(theme, mode);
  const color = (name: string) => getTokenValue(theme, mode, name);
  const colors = {
    '--contrast-panel': color('bg-panel'),
    '--contrast-fg': color('fg'),
    '--contrast-line': color('border'),
    '--contrast-edge': color('border-strong'),
    '--contrast-pass': color('fg-success'),
    '--contrast-fail': color('fg-danger'),
    '--contrast-na': color('fg-subtle'),
  } as React.CSSProperties;
  const fgCount = columns.filter((c) => c.kind === 'foreground').length;
  const threshold = (n: number) => `${n.toFixed(2)}:1`;
  const label = mode === 'light' ? 'Light' : 'Dark';
  // Odd = 1st, 3rd, … (counting from 1), so even indexes.
  const isOdd = (index: number) => index % 2 === 0;

  return (
    <div
      className={classes('contrast-matrix', mode === 'dark' && 'contrast-matrix--dark')}
      style={colors}
    >
      <p className="contrast-matrix__legend">
        In de tabel hieronder wordt de contrastverhouding van elke achtergrondkleur (rijen) tegen
        elke voorgrondkleur en randkleur (kolommen) getoond.
        <br />
        Vereist voorgrondcontrast met de achtergrond is meer dan, of gelijk aan,{' '}
        {threshold(CONTRAST_THRESHOLDS.foreground)}.
        <br />
        De rand of focusring is meer dan, of gelijk aan {threshold(
          CONTRAST_THRESHOLDS.border,
        )}. <br />
        <strong className="contrast-matrix__pass">Getallen in het groen</strong> = voldoet aan de
        WCAG AA-vereisten voor tekst van normale grootte.
        <br />
      </p>
      <p className="contrast-matrix__legend">
        <FailIcon />
        <span className="sr-only">X</span> = onder de drempel: een combinatie die niet hoort voor te
        komen. Hover hierover heen om te zien waarom de verhouding niet volstaat.
        <br />
        <span className="contrast-matrix__na">nvt</span> = niet van toepassing op deze combinatie
        (een <code>fg-on-*</code>-token op een andere achtergrond, of <code>fg-disabled</code>,
        waarvoor WCAG een uitzondering maakt).
      </p>
      <div
        role="region"
        aria-label={`Contrast matrix, ${label.toLowerCase()} mode`}
        tabIndex={0}
        className="contrast-matrix__scroll"
      >
        <table className="contrast-matrix__table">
          <caption className="contrast-matrix__caption">{label} mode</caption>
          <thead>
            <tr>
              <td rowSpan={2} className="contrast-matrix__corner" />
              <th scope="colgroup" colSpan={fgCount} className="contrast-matrix__group">
                Foreground (≥ {threshold(CONTRAST_THRESHOLDS.foreground)})
              </th>
              <th
                scope="colgroup"
                colSpan={columns.length - fgCount}
                className="contrast-matrix__group contrast-matrix__group-start"
              >
                Border and focus (≥ {threshold(CONTRAST_THRESHOLDS.border)})
              </th>
            </tr>
            <tr>
              {columns.map((col, i) => (
                <th
                  key={col.name}
                  scope="col"
                  className={classes(
                    'contrast-matrix__col',
                    i === fgCount && 'contrast-matrix__group-start',
                    isOdd(i) && 'contrast-matrix__stripe',
                  )}
                >
                  <span className="contrast-matrix__col-label">
                    <Swatch color={col.value} />
                    {col.name}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, r) => (
              <tr key={row.name}>
                <th
                  scope="row"
                  className={classes('contrast-matrix__row', isOdd(r) && 'contrast-matrix__stripe')}
                >
                  <span className="contrast-matrix__row-label">
                    <Swatch color={row.value} />
                    {row.name}
                  </span>
                </th>
                {cells[r]!.map((cell, c) => (
                  <td
                    key={columns[c]!.name}
                    title={
                      cell.pass === false
                        ? `${cell.label}:1, needs ${threshold(CONTRAST_THRESHOLDS[columns[c]!.kind])}`
                        : undefined
                    }
                    className={classes(
                      'contrast-matrix__cell',
                      cell.pass === null
                        ? 'contrast-matrix__na'
                        : cell.pass
                          ? 'contrast-matrix__pass'
                          : 'contrast-matrix__fail',
                      c === fgCount && 'contrast-matrix__group-start',
                      (isOdd(r) || isOdd(c)) && 'contrast-matrix__stripe',
                    )}
                  >
                    {cell.pass === false ? (
                      <>
                        <FailIcon />
                        <span className="sr-only">Fails: {cell.label}:1</span>
                      </>
                    ) : (
                      cell.label
                    )}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

/** Reads the toolbar globals (valid in a decorator) and feeds them to the swatches. */
function withThemeContext(Story: () => React.ReactElement) {
  const [{ theme, mode }] = useGlobals();
  return (
    <ThemeContext.Provider value={{ theme: theme ?? 'default', mode: mode ?? 'light' }}>
      <Story />
    </ThemeContext.Provider>
  );
}

const meta = {
  title: 'Foundations/Design Tokens',
  decorators: [withThemeContext],
  parameters: {
    layout: 'padded',
    docs: {
      description: {
        component:
          'The design tokens shipped by `@surfnet/curve-tokens`. Use the **Theme** and **Mode** ' +
          'toolbar selectors to see each token’s resolved value in any theme or in light / dark mode.',
      },
    },
  },
  // Documentation pages with nothing to control: open without the addon panel.
  tags: ['autodocs', 'no-panel'],
} satisfies Meta;

export default meta;

type Story = StoryObj<typeof meta>;

export const Colors: Story = {
  render: () => <Sections ids={['semantic', 'primitive', 'chart', 'sidebar', 'alpha', 'custom']} />,
};

/** The type scale, font families and font weights. */
export const Typography: Story = {
  render: () => <Sections ids={['typography', 'font-family', 'font-weight']} />,
};

/** Corner radii, container widths and breakpoints. */
export const RadiusAndSpacing: Story = {
  render: () => <Sections ids={['radius', 'container', 'breakpoint']} />,
};

/** Shadow primitives and blur radii. */
export const ShadowsAndEffects: Story = {
  render: () => <Sections ids={['shadow', 'blur']} />,
};

/**
 * Contrast of every background against every foreground and border token, in light
 * mode. Follows the **Theme** toolbar selector.
 */
export const ContrastLightMatrix: Story = {
  name: 'Contrast (light)',
  // Shown on the contrast-light.mdx / contrast-dark.mdx docs pages, not in the sidebar
  // (!dev) or on the Docs page (!autodocs). Documentation: no visual-regression screenshot.
  tags: ['skip-visual', '!dev', '!autodocs'],
  render: () => <ContrastMatrix mode="light" />,
};

/**
 * Contrast of every background against every foreground and border token, in dark
 * mode. Follows the **Theme** toolbar selector.
 */
export const ContrastDarkMatrix: Story = {
  name: 'Contrast (dark)',
  tags: ['skip-visual', '!dev', '!autodocs'],
  render: () => <ContrastMatrix mode="dark" />,
};
