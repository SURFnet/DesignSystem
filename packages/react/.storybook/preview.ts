import { createElement } from 'react';
import type { Decorator } from '@storybook/react-vite';
import {
  a11yParameters,
  frameworkGlobalTypes,
  frameworkSwitcher,
  languageInitialGlobals,
  languageSwitcher,
  sharedParameters,
  storyLocale,
  themeGlobalTypes,
  themeInitialGlobals,
  themeSwitcher,
  visualReadyMarker,
} from '@surfnet/curve-storybook-config';

import { CurveMicrocopyProvider } from '../src/lib/microcopy';

import '../src/index.css';
import './storybook-docs.css';
import '@surfnet/curve-storybook-config/story-chrome.css';

// Gives every story the texts of the language picked in the toolbar (English / Nederlands).
const microcopyDecorator: Decorator = (Story, { globals }) =>
  createElement(CurveMicrocopyProvider, { locale: storyLocale(globals) }, createElement(Story));

// Keep this a literal object so Storybook's static analyzer can read `tags`
// (project-level autodocs) — a factory call can't be parsed statically.
export default {
  tags: ['autodocs'],
  initialGlobals: { framework: 'react', ...themeInitialGlobals, ...languageInitialGlobals },
  globalTypes: { ...frameworkGlobalTypes, ...themeGlobalTypes },
  decorators: [
    microcopyDecorator,
    frameworkSwitcher('react'),
    themeSwitcher(),
    languageSwitcher(),
    visualReadyMarker(),
  ],
  parameters: {
    ...sharedParameters,
    ...a11yParameters,
    // Force the React jsxDecorator to always serialize the rendered JSX for the
    // "Show code" panel. Without this, a story with `render: () => (...)` (no
    // `args` param) is treated as a non-args story, so Storybook prints the whole
    // story object instead of the JSX. See @storybook/react's `skipJsxRender`.
    docs: { codePanel: true, source: { type: 'dynamic' } },
    // Must be a literal (Storybook reads it via static analysis, not
    // execution). Keep in sync with packages/angular/.storybook/preview.ts.
    options: {
      storySort: {
        // `includeNames` is required: without it Storybook sorts on title only,
        // so a page whose title has no subgroup always sorts before the groups,
        // whatever `order` says.
        // `configure` leaves anything not listed below in file order, which
        // keeps each component's stories in the sequence they were authored.
        method: 'configure',
        includeNames: true,
        order: [
          'Curve',
          [
            'Overzicht',
            'Voor designers',
            [
              'Overzicht',
              'Toegankelijk ontwerpen',
              'Microcopy',
              'Validatie van formulieren',
              'Verplichte en optionele velden',
              'Touch en vergroting',
              'Meer leren',
              ['Overzicht', 'Toegankelijkheid in andere design systems'],
            ],
            'Voor developers',
            [
              'Curve gebruiken',
              'Formulieren bouwen',
              'Microcopy',
              'Toegankelijk bouwen',
              'Je werk testen',
              [
                'Overzicht',
                'Handmatig testen',
                'Geautomatiseerd testen',
                'Wanneer je gebruik maakt van AI',
              ],
              'Wat vaak mis gaat',
              [
                'Naamloze knoppen',
                'Teveel ARIA',
                'Verkeerde ARIA',
                'Ontbrekende pagina-structuur',
                'Ontbrekende skiplinks',
                'Ontbreken van unieke pagina-titel',
                'Tabellen zonder koppen',
                'Afbeeldingen zonder beschrijving',
                'Slechte alt-tekst',
                'Ontbrekende bijschriften',
                'Video die automatisch afspeelt',
                'Vaste breedtes',
                'Te licht contrast',
                'Tekst in afbeeldingen',
                'Taalwissels zonder markering',
                'Status alleen in kleur',
                'Rood/groen-combinaties',
                'Ongelabelde grafieken',
                'Video zonder ondertiteling',
                'Geen transcript',
                'Kleine klikdoelen',
                'Alleen slepen',
                "Hover-menu's",
                'Korte time-outs',
                'Automatische beweging',
                'Tijdsdruk',
                'Vage foutmeldingen',
                'Onduidelijke validatie',
                'Op het slechtst denkbare moment',
              ],
              'Meer leren',
            ],
            'Toegankelijkheid',
            'Updates en releases',
            'Changelog en beslissingen',
          ],
          'Foundations',
          'Components',
          // A–Z. A component missing here lands at the bottom of Components:
          // add it when you add a component. 'Input Group' (Angular) and
          // 'InputGroup' (React) are the same component; see
          // scripts/conventions.allowlist.json.
          [
            'Accordion',
            'Alert',
            'AlertDialog',
            'AspectRatio',
            'Avatar',
            'Badge',
            'Breadcrumb',
            'Button',
            'ButtonGroup',
            'Calendar',
            'Card',
            'Carousel',
            'Checkbox',
            'Combobox',
            'Command',
            'ContextMenu',
            'CurveDataTable',
            'CurveFilter',
            'CurvePageFooter',
            'CurvePageHeader',
            'CurveStepper',
            'DataTable',
            'DatePicker',
            'Dialog',
            'DropdownMenu',
            'Empty',
            'Field',
            'HoverCard',
            'Input',
            'Input Group',
            'InputGroup',
            'InputOTP',
            'Item',
            'Kbd',
            'Label',
            'Link',
            'NativeSelect',
            'NavigationMenu',
            'Pagination',
            'Popover',
            'Progress',
            'RadioGroup',
            'Resizable',
            'ScrollArea',
            'Select',
            'Separator',
            'Sheet',
            'Sidebar',
            'Skeleton',
            'SkipLink',
            'Slider',
            'Sonner',
            'Spinner',
            'Switch',
            'Table',
            'Tabs',
            'Textarea',
            'Toggle',
            'ToggleGroup',
            'Tooltip',
          ],
          'Examples',
        ],
      },
    },
  },
};
