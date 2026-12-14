/**
 * @license MIT
 * ============================================================================
 * src/entry-server.tsx — Build-Time Node.js 9-Language Static HTML Renderer
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL SOLIDJS MULTILINGUAL SSG GUIDE):
 *   Why do we pass both `routePath` AND `localeCode` into `renderRoute()`?
 *     - At build time (`npm run build` -> `scripts/prerender.mjs`), Node.js
 *       loops over all 9 RaggieSoft Network locales (`en-us`, `x-valdauran`,
 *       `fr-ca`, `en-gb`, `en-ca`, `de`, `fr`, `cs`, `la`) and calls
 *       `renderRoute(route.path, localeCode)`.
 *     - SolidJS's `renderToString()` renders `<App />` directly in that target
 *       language, producing 153 pure static HTML files (`16` canonical routes
 *       + `404.html` = `17` pages × `9` locales) inside `dist/_locales/<code>/`
 *       so Nginx serves localized HTML in sub-millisecond time with zero
 *       Node.js server running in production!
 * ============================================================================
 */

import { generateHydrationScript, renderToString } from 'solid-js/web';
import { App } from './App';
import {
  SUPPORTED_CEDAR_RUN_LOCALES,
  type LocaleCode
} from './data/cedarRunI18nTypes';
import {
  CEDAR_RUN_LOCALES,
  getCedarRunLocalePack
} from './data/cedarRunI18nWorld';
import { getCedarRunAboutPack } from './data/cedarRunAboutI18n';
import { getCedarRunEncyclopediaPack } from './data/cedarRunEncyclopediaWorld';

export {
  SUPPORTED_CEDAR_RUN_LOCALES,
  CEDAR_RUN_LOCALES,
  getCedarRunLocalePack,
  getCedarRunAboutPack,
  getCedarRunEncyclopediaPack
};

/**
 * Renders `<App />` for a specific `routePath` and `localeCode` into a static
 * HTML string alongside SolidJS's inline `<script>` hydration bootstrap tag.
 */
export function renderRoute(
  routePath: string,
  localeCode: LocaleCode = 'en-us'
): { html: string; hydrationScript: string } {
  const html = renderToString(() => (
    <App initialPath={routePath} initialLocale={localeCode} />
  ));
  const hydrationScript = generateHydrationScript();
  return { html, hydrationScript };
}
