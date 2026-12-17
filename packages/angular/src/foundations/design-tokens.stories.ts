import { Component, Input, type OnInit } from '@angular/core';
import { type Meta, moduleMetadata, type StoryObj } from '@storybook/angular';
import {
  CONTRAST_THRESHOLDS,
  type ContrastColumnKind,
  type ContrastMatrix,
  getContrastMatrix,
  getTokenDescription,
  getTokenGroups,
  getTokenValue,
  getTypographyScale,
  type TokenGroupWithTokens,
} from '@surfnet/curve-storybook-config';

/**
 * Renders the named token groups. The selected `theme` / `mode` come in as inputs
 * (read from the toolbar globals in the story), and values are looked up straight
 * from the `@surfnet/curve-tokens` map. Swatch visuals still use `var(--token)` so they
 * reflect the live painted theme.
 */
@Component({
  selector: 'surf-design-tokens',
  standalone: true,
  template: `
    <div class="text-fg">
      @for (entry of groups; track entry.group.id) {
        <section class="mb-12">
          <h3 class="text-lg font-semibold text-fg">{{ entry.group.title }}</h3>
          <p class="mb-5 max-w-prose text-sm text-fg-subtle">
            {{ entry.group.description }}
          </p>

          @switch (entry.group.kind) {
            @case ('color') {
              <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                @for (t of entry.tokens; track t.name) {
                  <div class="flex items-center gap-3">
                    <div
                      class="size-10 shrink-0 overflow-hidden rounded-md border border-border"
                      [style.background-image]="checker.image"
                      [style.background-size]="checker.size"
                    >
                      <div class="size-full" [style.background-color]="cssVar(t.name)"></div>
                    </div>
                    <div class="min-w-0">
                      <div class="truncate font-mono text-sm">{{ t.name }}</div>
                      <div class="truncate font-mono text-xs text-fg-subtle">
                        {{ val(t.name) || '—' }}
                      </div>
                      @if (t.description; as text) {
                        <p class="mt-1 text-xs text-fg-subtle">{{ text }}</p>
                      }
                    </div>
                  </div>
                }
              </div>
            }
            @case ('radius') {
              <div class="flex flex-wrap gap-6">
                @for (t of entry.tokens; track t.name) {
                  <div class="flex max-w-xs flex-col items-center gap-2 text-center">
                    <div
                      class="size-16 border-2 border-theme-bg-primary bg-bg-base"
                      [style.border-radius]="cssVar(t.name)"
                    ></div>
                    <div class="font-mono text-xs">{{ t.name }}</div>
                    <div class="font-mono text-xs text-fg-subtle">{{ val(t.name) }}</div>
                    @if (t.description; as text) {
                      <p class="mt-1 text-xs text-fg-subtle">{{ text }}</p>
                    }
                  </div>
                }
              </div>
            }
            @case ('font-family') {
              @for (t of entry.tokens; track t.name) {
                <div class="border-b border-border py-3 last:border-b-0">
                  <div class="flex items-baseline justify-between gap-6">
                    <span class="font-mono text-sm">{{ t.name }}</span>
                    <span class="shrink-0 font-mono text-xs text-fg-subtle">{{ val(t.name) }}</span>
                  </div>
                  <p class="mt-1 text-xl" [style.font-family]="cssVar(t.name)">
                    The quick brown fox jumps over the lazy dog
                  </p>
                  @if (t.description; as text) {
                    <p class="mt-1 text-xs text-fg-subtle">{{ text }}</p>
                  }
                </div>
              }
            }
            @case ('font-weight') {
              @for (t of entry.tokens; track t.name) {
                <div class="border-b border-border py-2 last:border-b-0">
                  <div class="flex items-baseline justify-between gap-6">
                    <span class="text-lg" [style.font-weight]="val(t.name)">{{
                      weightLabel(t.name)
                    }}</span>
                    <span class="shrink-0 font-mono text-xs text-fg-subtle">{{ val(t.name) }}</span>
                  </div>
                  @if (t.description; as text) {
                    <p class="mt-1 text-xs text-fg-subtle">{{ text }}</p>
                  }
                </div>
              }
            }
            @case ('font-size') {
              @for (s of typeScale; track s.id) {
                <div class="border-b border-border py-3 last:border-b-0">
                  <div class="flex items-baseline justify-between gap-6">
                    <span
                      class="truncate"
                      [style.font-size]="cssVar(s.fontSizeName)"
                      [style.line-height]="cssVar(s.lineHeightName)"
                      >{{ s.id }} — Almost before we knew it</span
                    >
                    <span class="shrink-0 font-mono text-xs text-fg-subtle"
                      >{{ val(s.fontSizeName) }} / {{ val(s.lineHeightName) }}</span
                    >
                  </div>
                  @if (describe(s.fontSizeName); as text) {
                    <p class="mt-1 text-xs text-fg-subtle">{{ text }}</p>
                  }
                </div>
              }
            }
            @default {
              @for (t of entry.tokens; track t.name) {
                <div class="border-b border-border py-1.5 last:border-b-0">
                  <div class="flex items-center justify-between gap-6">
                    <span class="font-mono text-sm">{{ t.name }}</span>
                    <span class="shrink-0 font-mono text-xs text-fg-subtle">{{
                      val(t.name) || '—'
                    }}</span>
                  </div>
                  @if (t.description; as text) {
                    <p class="mt-1 text-xs text-fg-subtle">{{ text }}</p>
                  }
                </div>
              }
            }
          }
        </section>
      }
    </div>
  `,
})
export class DesignTokensComponent implements OnInit {
  @Input({ required: true }) ids: string[] = [];
  @Input() theme = 'default';
  @Input() mode = 'light';

  protected groups: TokenGroupWithTokens[] = [];
  protected readonly typeScale = getTypographyScale();
  protected readonly checker = {
    image: 'repeating-conic-gradient(#cbd5e1 0% 25%, #ffffff 0% 50%)',
    size: '12px 12px',
  };

  ngOnInit(): void {
    const byId = new Map(getTokenGroups().map((g) => [g.group.id, g]));
    this.groups = this.ids
      .map((id) => byId.get(id))
      .filter((g): g is TokenGroupWithTokens => Boolean(g));
  }

  protected val(name: string): string {
    return getTokenValue(this.theme, this.mode, name);
  }

  protected describe(name: string): string {
    return getTokenDescription(name);
  }

  protected cssVar(name: string): string {
    return `var(--${name})`;
  }

  protected weightLabel(name: string): string {
    return name.replace('font-weight-', '');
  }
}

/**
 * Every background token (rows) against every foreground and border token
 * (columns). Styled by the `contrast-matrix` classes in story-chrome.css. Each
 * table shows the colours of its own `mode`, whatever the toolbar's mode is, so
 * those colours come from the token map as CSS variables on the wrapper.
 */
@Component({
  selector: 'surf-contrast-matrix',
  standalone: true,
  template: `
    <div class="contrast-matrix" [class.contrast-matrix--dark]="mode === 'dark'" [style]="colors">
      <p class="contrast-matrix__legend">
        In de tabel hieronder wordt de contrastverhouding van elke achtergrondkleur (rijen) tegen
        elke voorgrondkleur en randkleur (kolommen) getoond.<br />
        Vereist voorgrondcontrast met de achtergrond is meer dan, of gelijk aan,
        {{ fgThreshold }}.<br />
        De rand of focusring is meer dan, of gelijk aan {{ borderThreshold }}. <br />
        <strong class="contrast-matrix__pass">Getallen in het groen</strong> = voldoet aan de WCAG
        AA-vereisten voor tekst van normale grootte.<br />
      </p>
      <p class="contrast-matrix__legend">
        <svg class="contrast-matrix__x" viewBox="0 0 16 16" aria-hidden="true" focusable="false">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
        <span class="sr-only">X</span> = onder de drempel: een combinatie die niet hoort voor te
        komen. Hover hierover heen om te zien waarom de verhouding niet volstaat.<br />
        <span class="contrast-matrix__na">nvt</span> = niet van toepassing op deze combinatie (een
        <code>fg-on-*</code>-token op een andere achtergrond, of <code>fg-disabled</code>, waarvoor
        WCAG een uitzondering maakt).
      </p>
      <div
        role="region"
        [attr.aria-label]="'Contrast matrix, ' + mode + ' mode'"
        tabindex="0"
        class="contrast-matrix__scroll"
      >
        <table class="contrast-matrix__table">
          <caption class="contrast-matrix__caption">
            {{
              label
            }}
            mode
          </caption>
          <thead>
            <tr>
              <td rowspan="2" class="contrast-matrix__corner"></td>
              <th scope="colgroup" [attr.colspan]="fgCount" class="contrast-matrix__group">
                Foreground (≥ {{ fgThreshold }})
              </th>
              <th
                scope="colgroup"
                [attr.colspan]="matrix.columns.length - fgCount"
                class="contrast-matrix__group contrast-matrix__group-start"
              >
                Border and focus (≥ {{ borderThreshold }})
              </th>
            </tr>
            <tr>
              @for (col of matrix.columns; track col.name; let i = $index) {
                <th
                  scope="col"
                  class="contrast-matrix__col"
                  [class.contrast-matrix__group-start]="i === fgCount"
                  [class.contrast-matrix__stripe]="isOdd(i)"
                >
                  <span class="contrast-matrix__col-label">
                    <span
                      aria-hidden="true"
                      class="contrast-matrix__swatch"
                      [style.background-color]="col.value"
                    ></span>
                    {{ col.name }}
                  </span>
                </th>
              }
            </tr>
          </thead>
          <tbody>
            @for (row of matrix.rows; track row.name; let r = $index) {
              <tr>
                <th
                  scope="row"
                  class="contrast-matrix__row"
                  [class.contrast-matrix__stripe]="isOdd(r)"
                >
                  <span class="contrast-matrix__row-label">
                    <span
                      aria-hidden="true"
                      class="contrast-matrix__swatch"
                      [style.background-color]="row.value"
                    ></span>
                    {{ row.name }}
                  </span>
                </th>
                @for (cell of matrix.cells[r]; track $index; let c = $index) {
                  <td
                    class="contrast-matrix__cell"
                    [class.contrast-matrix__na]="cell.pass === null"
                    [class.contrast-matrix__pass]="cell.pass === true"
                    [class.contrast-matrix__fail]="cell.pass === false"
                    [class.contrast-matrix__group-start]="c === fgCount"
                    [class.contrast-matrix__stripe]="isOdd(r) || isOdd(c)"
                    [attr.title]="
                      cell.pass === false
                        ? cell.label + ':1, needs ' + thresholdFor(matrix.columns[c]!.kind)
                        : null
                    "
                  >
                    @if (cell.pass === false) {
                      <svg
                        class="contrast-matrix__x"
                        viewBox="0 0 16 16"
                        aria-hidden="true"
                        focusable="false"
                      >
                        <path d="M4 4l8 8M12 4l-8 8" />
                      </svg>
                      <span class="sr-only">Fails: {{ cell.label }}:1</span>
                    } @else {
                      {{ cell.label }}
                    }
                  </td>
                }
              </tr>
            }
          </tbody>
        </table>
      </div>
    </div>
  `,
})
export class ContrastMatrixComponent implements OnInit {
  @Input({ required: true }) mode: 'light' | 'dark' = 'light';
  @Input() theme = 'default';

  protected matrix: ContrastMatrix = { rows: [], columns: [], cells: [] };
  protected fgCount = 0;
  protected label = '';
  protected colors: Record<string, string> = {};
  protected readonly fgThreshold = `${CONTRAST_THRESHOLDS.foreground.toFixed(2)}:1`;
  protected readonly borderThreshold = `${CONTRAST_THRESHOLDS.border.toFixed(2)}:1`;

  ngOnInit(): void {
    this.matrix = getContrastMatrix(this.theme, this.mode);
    this.fgCount = this.matrix.columns.filter((c) => c.kind === 'foreground').length;
    this.label = this.mode === 'light' ? 'Light' : 'Dark';
    this.colors = {
      '--contrast-panel': this.color('bg-panel'),
      '--contrast-fg': this.color('fg'),
      '--contrast-line': this.color('border'),
      '--contrast-edge': this.color('border-strong'),
      '--contrast-pass': this.color('fg-success'),
      '--contrast-fail': this.color('fg-danger'),
      '--contrast-na': this.color('fg-subtle'),
    };
  }

  protected thresholdFor(kind: ContrastColumnKind): string {
    return kind === 'foreground' ? this.fgThreshold : this.borderThreshold;
  }

  /** Odd = 1st, 3rd, … (counting from 1), so even indexes. */
  protected isOdd(index: number): boolean {
    return index % 2 === 0;
  }

  private color(name: string): string {
    return getTokenValue(this.theme, this.mode, name);
  }
}

const meta: Meta<DesignTokensComponent> = {
  title: 'Foundations/Design Tokens',
  component: DesignTokensComponent,
  decorators: [moduleMetadata({ imports: [DesignTokensComponent, ContrastMatrixComponent] })],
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
};

export default meta;

type Story = StoryObj<DesignTokensComponent>;

const story = (ids: string[]): Story => ({
  render: (_args, { globals }) => ({
    props: { ids, theme: globals['theme'] ?? 'default', mode: globals['mode'] ?? 'light' },
    template: `<surf-design-tokens [ids]="ids" [theme]="theme" [mode]="mode"></surf-design-tokens>`,
  }),
});

export const Colors: Story = story([
  'semantic',
  'primitive',
  'chart',
  'sidebar',
  'alpha',
  'custom',
]);

/** The type scale, font families and font weights. */
export const Typography: Story = story(['typography', 'font-family', 'font-weight']);

/** Corner radii, container widths and breakpoints. */
export const RadiusAndSpacing: Story = story(['radius', 'container', 'breakpoint']);

/** Shadow primitives and blur radii. */
export const ShadowsAndEffects: Story = story(['shadow', 'blur']);

// `name` and `tags` sit on each story below, not in here: Storybook reads them from
// the source without running it, so it can't see values returned by a function.
const contrastStory = (mode: 'light' | 'dark'): Story => ({
  render: (_args, { globals }) => ({
    props: { mode, theme: globals['theme'] ?? 'default' },
    template: `<surf-contrast-matrix [mode]="mode" [theme]="theme"></surf-contrast-matrix>`,
  }),
});

/**
 * Contrast of every background against every foreground and border token, in light
 * mode. Follows the **Theme** toolbar selector.
 */
export const ContrastLightMatrix: Story = {
  ...contrastStory('light'),
  name: 'Contrast (light)',
  // Shown on the contrast-light.mdx / contrast-dark.mdx docs pages, not in the sidebar
  // (!dev) or on the Docs page (!autodocs). Documentation: no visual-regression screenshot.
  tags: ['skip-visual', '!dev', '!autodocs'],
};

/**
 * Contrast of every background against every foreground and border token, in dark
 * mode. Follows the **Theme** toolbar selector.
 */
export const ContrastDarkMatrix: Story = {
  ...contrastStory('dark'),
  name: 'Contrast (dark)',
  tags: ['skip-visual', '!dev', '!autodocs'],
};
