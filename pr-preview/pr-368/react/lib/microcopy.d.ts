import { microcopy, Microcopy, MicrocopyKey, MicrocopyLocale } from './microcopy.generated';
import * as React from '../../../../node_modules/.pnpm/react@19.2.7/node_modules/react';
type CurveMicrocopyProviderProps = {
    /** The language of every built-in text inside. Leave it out to keep the surrounding language. */
    locale?: MicrocopyLocale;
    /** Your own texts for some keys, on top of the language, e.g. `{ 'dialog.close': 'Dicht' }`. */
    messages?: Partial<Microcopy>;
    children: React.ReactNode;
};
/**
 * Sets the language of Curve's built-in texts (close buttons, screen-reader labels, error messages)
 * for everything inside. Without it, components use English. A prop on a component still wins.
 */
declare function CurveMicrocopyProvider({ locale, messages, children }: CurveMicrocopyProviderProps): React.JSX.Element;
/** The built-in texts for the current language, keyed like `dialog.close`. */
declare function useMicrocopy(): Microcopy;
/** The current microcopy language, e.g. `'nl'`. English by default. */
declare function useMicrocopyLocale(): MicrocopyLocale;
export { CurveMicrocopyProvider, microcopy, useMicrocopy, useMicrocopyLocale };
export type { CurveMicrocopyProviderProps, Microcopy, MicrocopyKey, MicrocopyLocale };
