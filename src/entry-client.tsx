/**
 * @license MIT
 * ============================================================================
 * src/entry-client.tsx — Browser Hydration & Initial 9-Language Sync Entrypoint
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL SOLIDJS & MULTILINGUAL HYDRATION GUIDE):
 *   What happens when `cedarrun.raggiesoft.com` boots in a visitor's browser?
 *     1. Nginx sends pre-rendered HTML straight from `dist/_locales/<code>/`
 *        when `rs_valdaura_locale` (or `?lang=<code>`) is set, or default
 *        `en-us` HTML for first-time cookie-less visitors.
 *     2. Notice a subtle hydration detail: if a visitor had previously saved a
 *        language only in `localStorage` without a cookie yet, `<html data-site-locale>`
 *        on the server-sent HTML is `'en-us'`. To keep SolidJS `hydrate()` 100%
 *        aligned with the exact DOM nodes currently in `#app`, we hydrate using
 *        the HTML's stamped `data-site-locale` first, and then `App`'s `onMount()`
 *        immediately upgrades to any newer cookie / `RaggieSoftI18n` locale!
 *     3. During `vite dev` (when `#app` is empty), we render directly into `#app`
 *        using `detectInitialBrowserLocale('en-us')`.
 * ============================================================================
 */

import { hydrate, render } from 'solid-js/web';
import { App } from './App';
import {
  detectInitialBrowserLocale,
  isSupportedLocaleCode,
  type LocaleCode
} from './data/cedarRunI18nTypes';
import './styles/forest.css';

const mountEl = document.getElementById('app');

if (mountEl) {
  // Read the exact locale that was stamped onto `<html data-site-locale="...">`
  // when `scripts/prerender.mjs` built this specific HTML document:
  const stampedAttr = (document.documentElement.getAttribute('data-site-locale') || '').toLowerCase();
  const hydratedLocale: LocaleCode = isSupportedLocaleCode(stampedAttr) ? stampedAttr : 'en-us';

  const hasPrerenderedHtml = mountEl.firstElementChild !== null;
  if (hasPrerenderedHtml) {
    hydrate(
      () => <App initialPath={window.location.pathname} initialLocale={hydratedLocale} />,
      mountEl
    );
  } else {
    render(
      () => (
        <App
          initialPath={window.location.pathname}
          initialLocale={detectInitialBrowserLocale('en-us')}
        />
      ),
      mountEl
    );
  }
}
