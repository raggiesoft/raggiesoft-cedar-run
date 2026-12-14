/**
 * @license MIT
 * ============================================================================
 * src/App.tsx — Root 9-Language SolidJS Application & Wilderness World Guide
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL SOLIDJS, I18N & ACCESSIBILITY GUIDE):
 *   How SolidJS Fine-Grained Reactivity Powers Instant 9-Language Switching:
 *     1. Unlike Virtual-DOM frameworks that re-execute component functions on
 *        every state change, SolidJS runs `App()` ONLY ONCE when mounted!
 *     2. `const [localeCode, setLocaleCode] = createSignal<LocaleCode>(...)`
 *        and `const t = createMemo(() => getCedarRunLocalePack(localeCode()))`
 *        create a reactive dictionary binding: every JSX text expression like
 *        `{t().homeHeroTitle}` subscribes directly to that exact DOM text node.
 *     3. When a visitor clicks ANY of the 9 language flags in the top RaggieSoft
 *        Network Bar (`en-us`, `x-valdauran`, `fr-ca`, `en-gb`, `en-ca`, `de`,
 *        `fr`, `cs`, `la`), `raggiesoft-network.js` broadcasts
 *        `CustomEvent('rs:locale-change', { detail: { locale } })`.
 *     4. Our `onMount()` listener calls `setLocaleCode(nextLocale)`, updating
 *        every heading, menu item, shelter stage, Crossroads card, song note,
 *        `document.title`, skip link, and `<html lang>` attribute in
 *        microseconds with zero page reload and zero lost tab/sky state!
 *
 *   What Pages & Interactive Controls This File Renders:
 *     - Sticky forest header with single-hamburger `< 768px` mobile drawer
 *       (`#header-navigation-panel`), current-page indicator (`aria-current="page"`),
 *       and accessible 3-button Sky Mode Switcher (`Auto`, `Daylight`, `Night Sky`).
 *     - Six pre-rendered slug-free routes (`/`, `/triplets`, `/shelters`,
 *       `/crossroads`, `/sky-and-seasons`, `/songbook`) + genuine `/404` screen.
 *     - Both three-way Story Crossroads diamonds (`3 Footholds × 3 August Crafts
 *       = 9 Summer Homestead Combinations`) on `/crossroads`.
 *     - Accessible WAI-ARIA Tablists (`role="tablist"`, Left/Right/Home/End
 *       arrow-key focus navigation) for Shelter Stages 1–4 and all 6 1975 songs
 *       (preserving original authored English lyrics with a polite localized
 *       companion note on non-English locales).
 * ============================================================================
 */

import { createSignal, createMemo, createEffect, onMount, onCleanup, For, Show } from 'solid-js';
import {
  BOOK_BASE,
  CDN_BASE,
  MUSIC_BASE,
  LORE_BASE,
  BACKSTAGE_BASE
} from './data/cedarRunData';
import {
  detectInitialBrowserLocale,
  isSupportedLocaleCode,
  type LocaleCode
} from './data/cedarRunI18nTypes';
import { getCedarRunLocalePack } from './data/cedarRunI18nWorld';
import { getCedarRunAboutPack, type SidebarJumpAnchor } from './data/cedarRunAboutI18n';

export interface AppProps {
  /** Initial URL pathname passed during static build-time prerendering or client boot */
  initialPath?: string;
  /** Initial language code passed during static `_locales/<code>/` prerendering or client hydration */
  initialLocale?: LocaleCode;
}

type SkyMode = 'auto' | 'light' | 'dark';

/**
 * Strips any known `/<locale>` URL prefix (just in case a visitor typed one manually
 * in dev mode) and normalizes trailing slashes so `'/shelters/'` matches `'/shelters'`.
 */
function normalizeRoutePath(rawPath: string): string {
  if (!rawPath || rawPath === '/') return '/';
  const withoutLocale = rawPath.replace(
    /^\/(?:x-valdauran|en-us|en-gb|en-ca|fr-ca|de|fr|cs|la)(?=\/|$)/i,
    ''
  );
  const cleaned = (withoutLocale || '/').replace(/\/+$/, '');
  return cleaned || '/';
}

/**
 * Updates `<html lang="...">`, `data-site-locale`, and Valdauràn's mandatory
 * `translate="no"` / `class="notranslate"` + `<meta name="google" content="notranslate">`
 * attributes so browser auto-translate never corrupts 6-rule Valdauràn spelling.
 */
function syncDocumentHtmlLocaleAttributes(code: LocaleCode, htmlLang: string, suppressTranslate?: boolean) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('lang', htmlLang);
  root.setAttribute('data-site-locale', code);

  const existingMeta = document.head?.querySelector('meta[name="google"][content="notranslate"]');
  if (suppressTranslate) {
    root.setAttribute('translate', 'no');
    root.classList.add('notranslate');
    if (!existingMeta && document.head) {
      const meta = document.createElement('meta');
      meta.setAttribute('name', 'google');
      meta.setAttribute('content', 'notranslate');
      document.head.appendChild(meta);
    }
  } else {
    root.removeAttribute('translate');
    root.classList.remove('notranslate');
    if (existingMeta?.parentNode) {
      existingMeta.parentNode.removeChild(existingMeta);
    }
  }
}

export function App(props: AppProps) {
  // 1. REACTIVE ROUTE SIGNAL (`currentPath`):
  const [currentPath, setCurrentPath] = createSignal<string>(
    normalizeRoutePath(props.initialPath || '/')
  );

  // 2. REACTIVE 9-LANGUAGE LOCALE SIGNAL (`localeCode`):
  // Initialized from `props.initialLocale` during Node.js SSR / hydration so the
  // initial DOM matches Nginx's pre-rendered HTML byte-for-byte!
  const [localeCode, setLocaleCode] = createSignal<LocaleCode>(
    props.initialLocale || 'en-us'
  );

  // `t()` memoizes the active `CedarRunLocalePack` and `a()` memoizes the active
  // `/about*`, Interior Sidebar & Episode 2 Crossroads pack for instantaneous lookups:
  const t = createMemo(() => getCedarRunLocalePack(localeCode()));
  const a = createMemo(() => getCedarRunAboutPack(localeCode()));

  // Combined 9-route registry (`/`, `/about`, `/about/characters`, `/about/locations`,
  // `/triplets`, `/shelters`, `/crossroads`, `/sky-and-seasons`, `/songbook`):
  const allRoutes = createMemo(() => [
    t().routes[0],
    ...a().aboutRoutes,
    ...t().routes.slice(1)
  ]);

  // Top header links keep single-row balance on 1280px laptops while the sticky
  // Interior Sidebar exposes 100% of all 9 destinations + `#section` jumps!
  const headerRoutes = createMemo(() =>
    allRoutes().filter((r) => r.path !== '/triplets')
  );

  // 3. REACTIVE SKY MODE SIGNAL (`skyMode`: 'auto' | 'light' | 'dark'):
  const [skyMode, setSkyMode] = createSignal<SkyMode>('auto');

  // 4. INTERACTIVE SHELTER STAGE TAB SIGNAL (`0`..`3` -> Stages 1..4):
  const [activeStageIdx, setActiveStageIdx] = createSignal<number>(0);

  // 5. INTERACTIVE SONGBOOK TRACK TAB SIGNAL (`0`..`5` -> Tracks 01..06):
  const [activeSongIdx, setActiveSongIdx] = createSignal<number>(0);

  // Check whether `currentPath()` matches one of our 9 canonical routes:
  const isKnownRoute = createMemo(() => {
    const p = currentPath();
    if (p === '/404' || p === '/404.html') return false;
    return allRoutes().some((r) => r.path === p);
  });

  // Whenever `localeCode()` or `currentPath()` changes in the browser, keep
  // `<html lang>`, `document.title`, and the top `#cr-skip-link` synchronized!
  createEffect(() => {
    const pack = t();
    const path = currentPath();
    if (typeof document === 'undefined') return;

    syncDocumentHtmlLocaleAttributes(pack.code, pack.htmlLang, pack.suppressTranslate);

    const matchedRoute = allRoutes().find((r) => r.path === path);
    document.title = matchedRoute ? matchedRoute.seoTitle : pack.notFoundSeoTitle;

    const skipEl = document.getElementById('cr-skip-link');
    if (skipEl) {
      skipEl.textContent = pack.skipLink;
    }
  });

  // `onMount()` runs strictly in the browser after hydration completes:
  onMount(() => {
    setCurrentPath(normalizeRoutePath(window.location.pathname));

    // Synchronize with any newer `.raggiesoft.com` `rs_valdaura_locale` cookie / storage choice
    const detected = detectInitialBrowserLocale(localeCode());
    if (detected !== localeCode()) {
      setLocaleCode(detected);
    }

    // Restore any saved Daylight / Night Sky preference
    try {
      const savedSky = localStorage.getItem('cedarrun_sky_mode');
      if (savedSky === 'light' || savedSky === 'dark') {
        setSkyMode(savedSky);
      }
    } catch {
      // Ignore private-browsing storage restrictions
    }

    // Subscribe to live 9-language flag clicks from `raggiesoft-network.js`!
    const onLocaleChange = (ev: Event) => {
      const custom = ev as CustomEvent<{ locale?: string }>;
      const rawNext = (custom.detail?.locale || '').toLowerCase();
      if (isSupportedLocaleCode(rawNext)) {
        setLocaleCode(rawNext);
      } else {
        setLocaleCode(detectInitialBrowserLocale('en-us'));
      }
    };

    const onPopState = () => {
      setCurrentPath(normalizeRoutePath(window.location.pathname));
      setLocaleCode(detectInitialBrowserLocale(localeCode()));
    };

    window.addEventListener('rs:locale-change', onLocaleChange);
    window.addEventListener('popstate', onPopState);

    onCleanup(() => {
      window.removeEventListener('rs:locale-change', onLocaleChange);
      window.removeEventListener('popstate', onPopState);
    });
  });

  /**
   * Updates `<html>`'s `data-forest-mode` attribute and persists the visitor's
   * Daylight / Night Sky preference with zero page reload.
   */
  function applySkyMode(nextMode: SkyMode) {
    setSkyMode(nextMode);
    if (typeof document !== 'undefined') {
      document.documentElement.setAttribute('data-forest-mode', nextMode);
    }
    try {
      if (nextMode === 'auto') {
        localStorage.removeItem('cedarrun_sky_mode');
      } else {
        localStorage.setItem('cedarrun_sky_mode', nextMode);
      }
    } catch {
      // Ignore storage quota / privacy restrictions
    }
  }

  /**
   * Implements WAI-ARIA Left / Right / Home / End arrow-key navigation inside
   * horizontal `role="tablist"` bars ("selection follows focus").
   */
  function handleTabKeyDown(
    event: KeyboardEvent,
    currentIndex: number,
    totalCount: number,
    selectIndex: (idx: number) => void,
    tabIdPrefix: string
  ) {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % totalCount;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + totalCount) % totalCount;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = totalCount - 1;
    }

    if (nextIndex !== null) {
      event.preventDefault();
      selectIndex(nextIndex);
      const targetBtn = document.getElementById(`${tabIdPrefix}-${nextIndex}`);
      if (targetBtn) {
        targetBtn.focus();
        targetBtn.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      }
    }
  }

  // Reusable interactive 4-Stage Shelter Progression Explorer rendered on `/` and `/shelters`
  const renderShelterExplorer = () => (
    <div>
      <div class="cr-tablist" role="tablist" aria-label={t().shelterTablistAria}>
        <For each={t().shelterStages}>
          {(stage, idx) => (
            <button
              type="button"
              role="tab"
              id={`shelter-tab-${idx()}`}
              class="cr-tab"
              aria-selected={activeStageIdx() === idx() ? 'true' : 'false'}
              tabIndex={activeStageIdx() === idx() ? 0 : -1}
              onClick={() => setActiveStageIdx(idx())}
              onKeyDown={(e) =>
                handleTabKeyDown(
                  e,
                  idx(),
                  t().shelterStages.length,
                  setActiveStageIdx,
                  'shelter-tab'
                )
              }
            >
              {stage.label}
            </button>
          )}
        </For>
      </div>

      <For each={t().shelterStages}>
        {(stage, idx) => (
          <div
            role="tabpanel"
            id={`shelter-panel-${idx()}`}
            aria-labelledby={`shelter-tab-${idx()}`}
            hidden={activeStageIdx() !== idx()}
          >
            <div class="cr-tabpanel-inner cr-grid-2">
              <div>
                <span class="cr-kicker">{stage.timeline}</span>
                <h3>{stage.headline}</h3>
                <p>{stage.summary}</p>
                <h4>{t().shelterMaterialsHeading}</h4>
                <ul>
                  <For each={stage.materialsUsed}>{(item) => <li>{item}</li>}</For>
                </ul>
                <p>
                  <strong>{t().shelterRainLabel}</strong> {stage.rainAndWarmthNote}
                </p>
              </div>
              <figure class="cr-media-frame" style={{ margin: '0' }}>
                <img
                  src={stage.imageUrl}
                  alt={stage.imageAlt}
                  width="1200"
                  height="675"
                  loading="lazy"
                />
                <figcaption class="cr-caption">
                  {t().shelterStagePrefix} {stage.stageNumber}: {stage.headline}
                </figcaption>
              </figure>
            </div>
          </div>
        )}
      </For>
    </div>
  );

  // Reusable 3-Card First Story Crossroads Foothold Grid rendered on `/` and `/crossroads`
  const renderCrossroadsGrid = () => (
    <div class="cr-grid-3">
      <For each={t().footholds}>
        {(foothold) => (
          <article class="cr-card">
            <div>
              <img
                src={foothold.imageUrl}
                alt={foothold.imageAlt}
                width="1200"
                height="675"
                loading="lazy"
              />
              <div class="cr-card-body">
                <span class="cr-kicker">{foothold.badge}</span>
                <h3>{foothold.title}</h3>
                <p>
                  <strong>{t().footholdTerrainLabel}</strong> {foothold.locationSummary}
                </p>
                <p>
                  <strong>{t().footholdShelterLabel}</strong> {foothold.shelterStrategy}
                </p>
                <p>
                  <strong>{t().footholdFoodLabel}</strong> {foothold.forageAndWater}
                </p>
                <p>
                  <strong>{t().footholdRainLabel}</strong> {foothold.rainExperience}
                </p>
              </div>
            </div>
            <div class="cr-card-footer">
              <a href={foothold.bookRouteUrl} class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                {t().footholdReadBtn}
              </a>
            </div>
          </article>
        )}
      </For>
    </div>
  );

  // Reusable 3-Card Second Story Crossroads (August Homestead Craft) Grid rendered on `/crossroads`
  const renderAugustCraftsGrid = () => (
    <div class="cr-grid-3">
      <For each={t().augustCrafts}>
        {(craft) => (
          <article class="cr-card">
            <div>
              <img
                src={craft.imageUrl}
                alt={craft.imageAlt}
                width="1200"
                height="675"
                loading="lazy"
              />
              <div class="cr-card-body">
                <span class="cr-kicker">{craft.badge}</span>
                <h3>{craft.title}</h3>
                <p>{craft.summary}</p>
                <p>
                  <strong>{t().augustCraftPreservedLabel}</strong> {craft.preservedStores}
                </p>
              </div>
            </div>
            <div class="cr-card-footer">
              <a href={craft.bookRouteUrl} class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                {t().augustCraftReadBtn}
              </a>
            </div>
          </article>
        )}
      </For>
    </div>
  );

  // Reusable 3-Card Third Story Crossroads (October Winterization Craft) Grid rendered on `/crossroads`
  const renderAutumnCraftsGrid = () => (
    <div class="cr-grid-3">
      <For each={a().autumnCrafts}>
        {(craft) => (
          <article class="cr-card">
            <div>
              <img
                src={craft.imageUrl}
                alt={craft.imageAlt}
                width="1200"
                height="675"
                loading="lazy"
              />
              <div class="cr-card-body">
                <span class="cr-kicker">{craft.badge}</span>
                <h3>{craft.title}</h3>
                <p>{craft.summary}</p>
                <p>
                  <strong>{a().autumnCraftBenefitLabel}</strong> {craft.preservedStores}
                </p>
              </div>
            </div>
            <div class="cr-card-footer">
              <a href={craft.bookRouteUrl} class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                {a().autumnCraftReadBtn}
              </a>
            </div>
          </article>
        )}
      </For>
    </div>
  );

  /**
   * Reusable Two-Column Interior Shell with Sticky Worldbuilding Sidebar.
   * Rendered on all 8 interior pages (`/about`, `/about/characters`, `/about/locations`,
   * `/triplets`, `/shelters`, `/crossroads`, `/sky-and-seasons`, `/songbook`).
   */
  const renderInteriorSidebar = (jumpAnchors: SidebarJumpAnchor[]) => (
    <aside class="cr-sidebar" aria-label={a().sidebarAriaLabel}>
      <Show when={jumpAnchors.length > 0}>
        <div class="cr-sidebar-group">
          <h2 class="cr-sidebar-heading">{a().sidebarOnThisPageHeading}</h2>
          <ul class="cr-sidebar-list">
            <For each={jumpAnchors}>
              {(anchor) => (
                <li>
                  <a href={`#${anchor.id}`} class="cr-sidebar-anchor">
                    {anchor.label}
                  </a>
                </li>
              )}
            </For>
          </ul>
        </div>
      </Show>

      <div class="cr-sidebar-group">
        <h2 class="cr-sidebar-heading">{a().sidebarAboutGroupHeading}</h2>
        <ul class="cr-sidebar-list">
          <li>
            <a
              href="/"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/' ? 'page' : undefined}
            >
              {a().sidebarNavHome}
            </a>
          </li>
          <li>
            <a
              href="/about"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/about' ? 'page' : undefined}
            >
              {a().sidebarNavAbout}
            </a>
          </li>
          <li>
            <a
              href="/about/characters"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/about/characters' ? 'page' : undefined}
            >
              {a().sidebarNavCharacters}
            </a>
          </li>
          <li>
            <a
              href="/about/locations"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/about/locations' ? 'page' : undefined}
            >
              {a().sidebarNavLocations}
            </a>
          </li>
        </ul>
      </div>

      <div class="cr-sidebar-group">
        <h2 class="cr-sidebar-heading">{a().sidebarGuidesGroupHeading}</h2>
        <ul class="cr-sidebar-list">
          <li>
            <a
              href="/triplets"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/triplets' ? 'page' : undefined}
            >
              {a().sidebarNavTripletsPack}
            </a>
          </li>
          <li>
            <a
              href="/shelters"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/shelters' ? 'page' : undefined}
            >
              {a().sidebarNavShelters}
            </a>
          </li>
          <li>
            <a
              href="/crossroads"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/crossroads' ? 'page' : undefined}
            >
              {a().sidebarNavCrossroads}
            </a>
          </li>
          <li>
            <a
              href="/sky-and-seasons"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/sky-and-seasons' ? 'page' : undefined}
            >
              {a().sidebarNavSky}
            </a>
          </li>
          <li>
            <a
              href="/songbook"
              class="cr-sidebar-link"
              aria-current={currentPath() === '/songbook' ? 'page' : undefined}
            >
              {a().sidebarNavSongbook}
            </a>
          </li>
        </ul>
      </div>

      <div class="cr-sidebar-group">
        <h2 class="cr-sidebar-heading">{a().sidebarReadGroupHeading}</h2>
        <div style={{ display: 'flex', 'flex-direction': 'column', gap: '0.55rem' }}>
          <a
            href={`${BOOK_BASE}/e001/c001/p001`}
            class="cr-btn cr-btn-primary"
            style={{ width: '100%', 'font-size': '0.86rem', padding: '0.55rem 0.85rem' }}
          >
            {a().sidebarBtnEpisode1}
          </a>
          <a
            href={`${BOOK_BASE}/e002/c001/p001`}
            class="cr-btn"
            style={{ width: '100%', 'font-size': '0.86rem', padding: '0.55rem 0.85rem' }}
          >
            {a().sidebarBtnEpisode2}
          </a>
        </div>
      </div>
    </aside>
  );

  // Reusable Interactive 1975 Mountain-Folk Songbook Deck rendered on `/` and `/songbook`
  const renderSongbookDeck = () => (
    <div>
      <div class="cr-tablist" role="tablist" aria-label={t().songbookTablistAria}>
        <For each={t().songs}>
          {(song, idx) => (
            <button
              type="button"
              role="tab"
              id={`song-tab-${idx()}`}
              class="cr-tab"
              aria-selected={activeSongIdx() === idx() ? 'true' : 'false'}
              tabIndex={activeSongIdx() === idx() ? 0 : -1}
              onClick={() => setActiveSongIdx(idx())}
              onKeyDown={(e) =>
                handleTabKeyDown(e, idx(), t().songs.length, setActiveSongIdx, 'song-tab')
              }
            >
              {song.trackNumber}. {song.title}
            </button>
          )}
        </For>
      </div>

      <For each={t().songs}>
        {(song, idx) => (
          <div
            role="tabpanel"
            id={`song-panel-${idx()}`}
            aria-labelledby={`song-tab-${idx()}`}
            hidden={activeSongIdx() !== idx()}
          >
            <div class="cr-tabpanel-inner cr-grid-2">
              <div>
                <span class="cr-kicker">{song.chapterTieIn}</span>
                <h3>
                  {t().songTrackPrefix} {song.trackNumber}: {song.title}
                </h3>
                <p>
                  <strong>{t().songFeelLabel}</strong> {song.tempoAndFeel}
                </p>
                <p>
                  <strong>{t().songArrangementLabel}</strong> {song.instruments}
                </p>
                <p>{song.storyContext}</p>
                <div class="cr-btn-row">
                  <a href={song.chapterUrl} class="cr-btn cr-btn-primary">
                    {t().songReadChapterBtn}
                  </a>
                  <a href={MUSIC_BASE} class="cr-btn">
                    {t().songListeningRoomBtn}
                  </a>
                </div>
              </div>
              <div>
                <h4>{t().songLyricHeading}</h4>
                <Show when={t().songOriginalProseNotice}>
                  <p style={{ 'font-size': '0.86rem', opacity: '0.86', 'margin-bottom': '0.55rem' }}>
                    <em>{t().songOriginalProseNotice}</em>
                  </p>
                </Show>
                <blockquote class="cr-lyric-sheet" lang="en-US" style={{ margin: '0' }}>
                  {song.excerptLyrics}
                </blockquote>
              </div>
            </div>
          </div>
        )}
      </For>
    </div>
  );

  return (
    <div>
      {/* Sticky Forest Navigation Header + Single-Hamburger Mobile Drawer + Sky Mode Switcher */}
      <header class="cr-site-header">
        <div class="cr-container cr-header-inner">
          <a href="/" class="cr-brand" aria-label={t().brandHomeAria}>
            <img
              src={`${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-3way.svg`}
              alt={t().brandEmblemAlt}
              width="40"
              height="40"
              class="cr-brand-emblem"
            />
            <span>
              <span class="cr-brand-title">{t().brandTitle}</span>
              <span class="cr-brand-sub">{t().brandSub}</span>
            </span>
          </a>

          <button
            type="button"
            class="rs-mobile-header-toggle"
            data-rs-mobile-toggle
            data-open-label={t().menuOpenLabel}
            data-close-label={t().menuCloseLabel}
            aria-expanded="false"
            aria-controls="header-navigation-panel"
            aria-label={t().menuOpenLabel}
          >
            <svg class="rs-icon-bars" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <svg class="rs-icon-close" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.25" stroke-linecap="round" aria-hidden="true">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div id="header-navigation-panel" class="cr-nav-cluster" data-rs-collapsible="true">
            <nav aria-label={t().sectionsNavAria}>
              <ul class="cr-nav-list">
                <For each={headerRoutes()}>
                  {(route) => (
                    <li>
                      <a
                        href={route.path}
                        class="cr-nav-link"
                        aria-current={
                          currentPath() === route.path ||
                          (route.path === '/about/characters' && currentPath() === '/triplets')
                            ? 'page'
                            : undefined
                        }
                      >
                        {route.navLabel}
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </nav>

            {/* Accessible 3-Button Forest Sky Mode Switcher */}
            <div class="cr-sky-switcher" role="group" aria-label={t().skyGroupAria}>
              <button
                type="button"
                class="cr-sky-btn"
                aria-pressed={skyMode() === 'auto' ? 'true' : 'false'}
                onClick={() => applySkyMode('auto')}
              >
                {t().skyAuto}
              </button>
              <button
                type="button"
                class="cr-sky-btn"
                aria-pressed={skyMode() === 'light' ? 'true' : 'false'}
                onClick={() => applySkyMode('light')}
              >
                {t().skyDaylight}
              </button>
              <button
                type="button"
                class="cr-sky-btn"
                aria-pressed={skyMode() === 'dark' ? 'true' : 'false'}
                onClick={() => applySkyMode('dark')}
              >
                {t().skyNight}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Landmark Targeted by Skip Link */}
      <main id="main-content" tabIndex={-1}>
        <Show
          when={isKnownRoute()}
          fallback={
            /* Genuine 404 Not Found Recovery Screen */
            <section class="cr-section">
              <div class="cr-container">
                <div class="cr-tabpanel-inner" style={{ 'text-align': 'center' }}>
                  <span class="cr-kicker">{t().notFoundKicker}</span>
                  <h1>{t().notFoundHeading}</h1>
                  <p class="cr-lead" style={{ 'margin-inline': 'auto' }}>
                    {t().notFoundLead}
                  </p>
                  <div class="cr-btn-row" style={{ 'justify-content': 'center' }}>
                    <a href="/" class="cr-btn cr-btn-primary">
                      {t().notFoundBtnHome}
                    </a>
                    <a href={BOOK_BASE} class="cr-btn">
                      {t().notFoundBtnBook}
                    </a>
                    <a href={MUSIC_BASE} class="cr-btn">
                      {t().notFoundBtnMusic}
                    </a>
                  </div>
                </div>
              </div>
            </section>
          }
        >
          {/* ==============================================================
           * ROUTE 1: HOME LAUNCHPAD (`/`)
           * ============================================================== */}
          <Show when={currentPath() === '/'}>
            <section class="cr-hero">
              <div class="cr-container">
                <div class="cr-hero-card">
                  <div>
                    <span class="cr-kicker">{t().homeHeroKicker}</span>
                    <h1 class="cr-hero-title">{t().homeHeroTitle}</h1>
                    <p class="cr-lead">{t().homeHeroLead}</p>
                    <div class="cr-btn-row">
                      <a href={`${BOOK_BASE}/e001/c001/p001`} class="cr-btn cr-btn-primary">
                        {t().homeHeroCtaRead}
                      </a>
                      <a href="/crossroads" class="cr-btn">
                        {t().homeHeroCtaCrossroads}
                      </a>
                      <a href={MUSIC_BASE} class="cr-btn">
                        {t().homeHeroCtaMusic}
                      </a>
                    </div>
                  </div>

                  <figure class="cr-media-frame" style={{ margin: '0' }}>
                    <img
                      src={`${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`}
                      alt={t().homeHeroCoverAlt}
                      width="1376"
                      height="768"
                      fetchpriority="high"
                    />
                    <figcaption class="cr-caption">{t().homeHeroCaption}</figcaption>
                  </figure>
                </div>
              </div>
            </section>

            {/* Quick Triplet Trio Overview */}
            <section class="cr-section" aria-labelledby="home-triplets-heading">
              <div class="cr-container">
                <span class="cr-kicker">{t().homeTripletsKicker}</span>
                <h2 id="home-triplets-heading">{t().homeTripletsHeading}</h2>
                <p class="cr-lead">{t().homeTripletsLead}</p>
                <div class="cr-grid-3">
                  <For each={t().triplets}>
                    {(triplet) => (
                      <article class="cr-card">
                        <div class="cr-card-body">
                          <span class="cr-kicker">{triplet.birthNote}</span>
                          <h3>{triplet.name}</h3>
                          <p>
                            <strong>{triplet.role}</strong>
                          </p>
                          <p>{triplet.bio}</p>
                          <p>
                            <strong>{t().homeTripletVoiceLabel}</strong> {triplet.musicalVoice}
                          </p>
                        </div>
                        <div class="cr-card-footer">
                          <a href="/triplets">{t().homeTripletPackLink}</a>
                        </div>
                      </article>
                    )}
                  </For>
                </div>
              </div>
            </section>

            {/* Interactive 3-Way Crossroads Chooser Preview */}
            <section class="cr-section" aria-labelledby="home-crossroads-heading">
              <div class="cr-container">
                <span class="cr-kicker">{t().homeCrossroadsKicker}</span>
                <h2 id="home-crossroads-heading">{t().homeCrossroadsHeading}</h2>
                <p class="cr-lead">{t().homeCrossroadsLead}</p>
                {renderCrossroadsGrid()}
              </div>
            </section>

            {/* Interactive 4-Stage Shelter Progression */}
            <section class="cr-section" aria-labelledby="home-shelter-heading">
              <div class="cr-container">
                <span class="cr-kicker">{t().homeShelterKicker}</span>
                <h2 id="home-shelter-heading">{t().homeShelterHeading}</h2>
                <p class="cr-lead">{t().homeShelterLead}</p>
                {renderShelterExplorer()}
              </div>
            </section>

            {/* Rain, Mild Snow & Pristine Milky Way Section */}
            <section class="cr-section" aria-labelledby="home-sky-heading">
              <div class="cr-container cr-grid-2" style={{ 'align-items': 'center' }}>
                <div>
                  <span class="cr-kicker">{t().homeSkyKicker}</span>
                  <h2 id="home-sky-heading">{t().homeSkyHeading}</h2>
                  <p>{t().homeSkyPara1}</p>
                  <p>{t().homeSkyPara2}</p>
                  <div class="cr-btn-row">
                    <a href="/sky-and-seasons" class="cr-btn cr-btn-primary">
                      {t().homeSkyCta}
                    </a>
                  </div>
                </div>
                <figure class="cr-media-frame" style={{ margin: '0' }}>
                  <img
                    src={`${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`}
                    alt={t().homeSkyImgAlt}
                    width="1200"
                    height="675"
                    loading="lazy"
                  />
                  <figcaption class="cr-caption">{t().homeSkyCaption}</figcaption>
                </figure>
              </div>
            </section>

            {/* Interactive 1975 Songbook Preview */}
            <section class="cr-section" aria-labelledby="home-songbook-heading">
              <div class="cr-container">
                <span class="cr-kicker">{t().homeSongbookKicker}</span>
                <h2 id="home-songbook-heading">{t().homeSongbookHeading}</h2>
                <p class="cr-lead">{t().homeSongbookLead}</p>
                {renderSongbookDeck()}
              </div>
            </section>
          </Show>

          {/* ==============================================================
           * ROUTE 2: ABOUT CEDAR RUN (`/about`) — WITH INTERIOR SIDEBAR
           * ============================================================== */}
          <Show when={currentPath() === '/about'}>
            <section class="cr-section">
              <div class="cr-container cr-interior-shell">
                {renderInteriorSidebar([
                  { id: a().aboutPremiseId, label: a().aboutPremiseAnchorLabel },
                  { id: a().aboutSanctuaryId, label: a().aboutSanctuaryAnchorLabel },
                  { id: a().aboutDiamondsId, label: a().aboutDiamondsAnchorLabel },
                  { id: a().aboutTimelineId, label: a().aboutTimelineAnchorLabel }
                ])}

                <div class="cr-interior-main">
                  <span class="cr-kicker">{a().aboutKicker}</span>
                  <h1>{a().aboutHeading}</h1>
                  <p class="cr-lead">{a().aboutLead}</p>

                  <figure class="cr-media-frame" style={{ 'margin-block': '1.5rem 2.25rem' }}>
                    <img
                      src={a().aboutHeroImgUrl}
                      alt={a().aboutHeroImgAlt}
                      width="1200"
                      height="675"
                    />
                    <figcaption class="cr-caption">{a().aboutHeroCaption}</figcaption>
                  </figure>

                  <div class="cr-dossier-stack">
                    <article id={a().aboutPremiseId} class="cr-dossier-card">
                      <div class="cr-card-body">
                        <span class="cr-kicker">{a().aboutPremiseKicker}</span>
                        <h2>{a().aboutPremiseHeading}</h2>
                        <p>{a().aboutPremisePara1}</p>
                        <p style={{ 'margin-bottom': '0' }}>{a().aboutPremisePara2}</p>
                      </div>
                    </article>

                    <article id={a().aboutSanctuaryId} class="cr-dossier-card">
                      <div class="cr-card-body">
                        <span class="cr-kicker">{a().aboutSanctuaryKicker}</span>
                        <h2>{a().aboutSanctuaryHeading}</h2>
                        <p>{a().aboutSanctuaryPara1}</p>
                        <p style={{ 'margin-bottom': '0' }}>{a().aboutSanctuaryPara2}</p>
                      </div>
                    </article>

                    <article id={a().aboutDiamondsId} class="cr-dossier-card">
                      <div class="cr-card-body">
                        <span class="cr-kicker">{a().aboutDiamondsKicker}</span>
                        <h2>{a().aboutDiamondsHeading}</h2>
                        <p>{a().aboutDiamondsPara1}</p>
                        <p style={{ 'margin-bottom': '0' }}>{a().aboutDiamondsPara2}</p>
                      </div>
                    </article>
                  </div>

                  <div id={a().aboutTimelineId} style={{ 'margin-block-start': '2.5rem', 'scroll-margin-top': '6rem' }}>
                    <h2>{a().aboutTimelineHeading}</h2>
                    <div class="cr-grid-2" style={{ 'margin-block-start': '1rem' }}>
                      <For each={a().aboutEpisodes}>
                        {(ep) => (
                          <article class="cr-card">
                            <div class="cr-card-body">
                              <span class="cr-kicker">{ep.badge}</span>
                              <h3>{ep.title}</h3>
                              <p>
                                <strong>{ep.dateSpan}</strong>
                              </p>
                              <p>{ep.summary}</p>
                            </div>
                            <div class="cr-card-footer">
                              <a href={ep.ctaUrl} class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                                {ep.ctaLabel}
                              </a>
                            </div>
                          </article>
                        )}
                      </For>
                    </div>
                  </div>

                  <div style={{ 'margin-block-start': '2.5rem' }}>
                    <h2>{a().aboutExploreCardsHeading}</h2>
                    <div class="cr-grid-2" style={{ 'margin-block-start': '1rem' }}>
                      <article class="cr-card">
                        <div class="cr-card-body">
                          <h3>{a().aboutCardCharactersTitle}</h3>
                          <p>{a().aboutCardCharactersBody}</p>
                        </div>
                        <div class="cr-card-footer">
                          <a href="/about/characters" class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                            {a().aboutCardCharactersCta}
                          </a>
                        </div>
                      </article>

                      <article class="cr-card">
                        <div class="cr-card-body">
                          <h3>{a().aboutCardLocationsTitle}</h3>
                          <p>{a().aboutCardLocationsBody}</p>
                        </div>
                        <div class="cr-card-footer">
                          <a href="/about/locations" class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                            {a().aboutCardLocationsCta}
                          </a>
                        </div>
                      </article>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </Show>

          {/* ==============================================================
           * ROUTE 3: CHARACTERS & PEBBLE (`/about/characters`) — WITH SIDEBAR
           * ============================================================== */}
          <Show when={currentPath() === '/about/characters'}>
            <section class="cr-section">
              <div class="cr-container cr-interior-shell">
                {renderInteriorSidebar(
                  a().characterDossiers.map((c) => ({ id: c.id, label: c.name }))
                )}

                <div class="cr-interior-main">
                  <span class="cr-kicker">{a().charactersKicker}</span>
                  <h1>{a().charactersHeading}</h1>
                  <p class="cr-lead">{a().charactersLead}</p>

                  <div class="cr-dossier-stack">
                    <For each={a().characterDossiers}>
                      {(char) => (
                        <article id={char.id} class="cr-dossier-card">
                          <div class="cr-dossier-grid">
                            <div class="cr-card-body">
                              <span class="cr-kicker">{char.badge}</span>
                              <h2>{char.name}</h2>
                              <p>
                                <strong>{char.role}</strong>
                              </p>
                              <p>{char.summary}</p>
                              <p>
                                <strong>{a().charactersBondLabel}</strong> {char.bondAndHabits}
                              </p>
                              <p style={{ 'margin-bottom': '0' }}>
                                <strong>{char.signatureDetailLabel}</strong> {char.signatureDetail}
                              </p>
                            </div>
                            <figure class="cr-dossier-media" style={{ margin: '0' }}>
                              <img
                                src={char.imageUrl}
                                alt={char.imageAlt}
                                width="1200"
                                height="675"
                                loading="lazy"
                              />
                              <figcaption class="cr-caption">{char.imageCaption}</figcaption>
                            </figure>
                          </div>
                        </article>
                      )}
                    </For>
                  </div>
                </div>
              </div>
            </section>
          </Show>

          {/* ==============================================================
           * ROUTE 4: VALLEY LOCATIONS (`/about/locations`) — WITH SIDEBAR
           * ============================================================== */}
          <Show when={currentPath() === '/about/locations'}>
            <section class="cr-section">
              <div class="cr-container cr-interior-shell">
                {renderInteriorSidebar(
                  a().locationDossiers.map((loc) => ({ id: loc.id, label: loc.name }))
                )}

                <div class="cr-interior-main">
                  <span class="cr-kicker">{a().locationsKicker}</span>
                  <h1>{a().locationsHeading}</h1>
                  <p class="cr-lead">{a().locationsLead}</p>

                  <div class="cr-dossier-stack">
                    <For each={a().locationDossiers}>
                      {(loc) => (
                        <article id={loc.id} class="cr-dossier-card">
                          <div class="cr-dossier-grid">
                            <div class="cr-card-body">
                              <span class="cr-kicker">{loc.badge}</span>
                              <h2>{loc.name}</h2>
                              <p>
                                <strong>{a().locationsTerrainLabel}</strong> {loc.elevationAndTerrain}
                              </p>
                              <p>{loc.summary}</p>
                              <p style={{ 'margin-bottom': '0' }}>
                                <strong>{loc.storySignificanceLabel}</strong> {loc.storySignificance}
                              </p>
                            </div>
                            <figure class="cr-dossier-media" style={{ margin: '0' }}>
                              <img
                                src={loc.imageUrl}
                                alt={loc.imageAlt}
                                width="1200"
                                height="675"
                                loading="lazy"
                              />
                              <figcaption class="cr-caption">{loc.imageCaption}</figcaption>
                            </figure>
                          </div>
                        </article>
                      )}
                    </For>
                  </div>
                </div>
              </div>
            </section>
          </Show>

          {/* ==============================================================
           * ROUTE 5: THE TRIPLETS PACK GUIDE (`/triplets`) — WITH SIDEBAR
           * ============================================================== */}
          <Show when={currentPath() === '/triplets'}>
            <section class="cr-section">
              <div class="cr-container cr-interior-shell">
                {renderInteriorSidebar(
                  t().triplets.map((tr) => ({ id: `pack-${tr.id}`, label: tr.name }))
                )}

                <div class="cr-interior-main">
                  <span class="cr-kicker">{t().tripletsPageKicker}</span>
                  <h1>{t().tripletsPageHeading}</h1>
                  <p class="cr-lead">{t().tripletsPageLead}</p>

                  <figure class="cr-media-frame" style={{ 'margin-block': '1.5rem 2.25rem' }}>
                    <img
                      src={`${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_morning_creek_pool_folded_clothes_boulder.jpg`}
                      alt={t().tripletsHeroAlt}
                      width="1200"
                      height="675"
                    />
                    <figcaption class="cr-caption">{t().tripletsHeroCaption}</figcaption>
                  </figure>

                  <div class="cr-grid-3">
                    <For each={t().triplets}>
                      {(triplet) => (
                        <article id={`pack-${triplet.id}`} class="cr-card" style={{ 'scroll-margin-top': '6rem' }}>
                          <div class="cr-card-body">
                            <span class="cr-kicker">{triplet.birthNote}</span>
                            <h2>{triplet.name}</h2>
                            <p>
                              <strong>{triplet.role}</strong>
                            </p>
                            <p>{triplet.bio}</p>
                            <p>
                              <strong>{t().tripletSpotLabel}</strong> {triplet.visualSignature}
                            </p>
                            <p>
                              <strong>{t().tripletPackLabel}</strong> {triplet.carriedInPack}
                            </p>
                            <h3>{t().tripletSkillsHeading}</h3>
                            <ul>
                              <For each={triplet.wildernessSkills}>{(skill) => <li>{skill}</li>}</For>
                            </ul>
                          </div>
                          <div class="cr-card-footer">
                            <strong>{t().tripletHarmonyLabel}</strong> {triplet.musicalVoice}
                          </div>
                        </article>
                      )}
                    </For>
                  </div>
                </div>
              </div>
            </section>
          </Show>

          {/* ==============================================================
           * ROUTE 6: SHELTER & FORAGE (`/shelters`) — WITH SIDEBAR
           * ============================================================== */}
          <Show when={currentPath() === '/shelters'}>
            <section class="cr-section">
              <div class="cr-container cr-interior-shell">
                {renderInteriorSidebar([])}

                <div class="cr-interior-main">
                  <span class="cr-kicker">{t().sheltersPageKicker}</span>
                  <h1>{t().sheltersPageHeading}</h1>
                  <p class="cr-lead">{t().sheltersPageLead}</p>
                  {renderShelterExplorer()}
                </div>
              </div>
            </section>
          </Show>

          {/* ==============================================================
           * ROUTE 7: STORY CROSSROADS (`/crossroads`) — 3 DIAMONDS & SIDEBAR
           * ============================================================== */}
          <Show when={currentPath() === '/crossroads'}>
            <section class="cr-section">
              <div class="cr-container cr-interior-shell">
                {renderInteriorSidebar([
                  { id: 'june-footholds', label: t().crossroadsPageHeading },
                  { id: 'august-crossroads-heading', label: t().augustCrossroadsHeading },
                  { id: 'october-crossroads-heading', label: a().autumnCrossroadsHeading }
                ])}

                <div class="cr-interior-main">
                  <div id="june-footholds" style={{ 'scroll-margin-top': '6rem' }}>
                    <span class="cr-kicker">{t().crossroadsPageKicker}</span>
                    <h1>{t().crossroadsPageHeading}</h1>
                    <p class="cr-lead">{t().crossroadsPageLead}</p>
                    <div style={{ 'margin-block': '1.5rem 2rem' }}>
                      <a href={`${BOOK_BASE}/e001/c002/p001`} class="cr-btn cr-btn-primary">
                        {t().crossroadsDecisionBtn}
                      </a>
                    </div>
                    {renderCrossroadsGrid()}
                  </div>

                  <div
                    id="august-crossroads-heading"
                    style={{
                      'margin-block-start': '3rem',
                      'padding-block-start': '2.5rem',
                      'border-block-start': '1px solid var(--cr-border)',
                      'scroll-margin-top': '6rem'
                    }}
                  >
                    <span class="cr-kicker">{t().augustCrossroadsKicker}</span>
                    <h2>{t().augustCrossroadsHeading}</h2>
                    <p class="cr-lead">{t().augustCrossroadsLead}</p>
                    <div style={{ 'margin-block': '1.5rem 2rem' }}>
                      <a href={`${BOOK_BASE}/e001/c006/p001`} class="cr-btn cr-btn-primary">
                        {t().augustDecisionBtn}
                      </a>
                    </div>
                    {renderAugustCraftsGrid()}
                  </div>

                  <div
                    id="october-crossroads-heading"
                    style={{
                      'margin-block-start': '3rem',
                      'padding-block-start': '2.5rem',
                      'border-block-start': '1px solid var(--cr-border)',
                      'scroll-margin-top': '6rem'
                    }}
                  >
                    <span class="cr-kicker">{a().autumnCrossroadsKicker}</span>
                    <h2>{a().autumnCrossroadsHeading}</h2>
                    <p class="cr-lead">{a().autumnCrossroadsLead}</p>
                    <div style={{ 'margin-block': '1.5rem 2rem' }}>
                      <a href={`${BOOK_BASE}/e002/c002/p001`} class="cr-btn cr-btn-primary">
                        {a().autumnDecisionBtn}
                      </a>
                    </div>
                    {renderAutumnCraftsGrid()}
                  </div>
                </div>
              </div>
            </section>
          </Show>

          {/* ==============================================================
           * ROUTE 8: RAIN, SNOW & MILKY WAY NIGHTS (`/sky-and-seasons`)
           * ============================================================== */}
          <Show when={currentPath() === '/sky-and-seasons'}>
            <section class="cr-section">
              <div class="cr-container cr-interior-shell">
                {renderInteriorSidebar([
                  { id: 'sky-rain', label: t().skyCard1Title },
                  { id: 'sky-snow', label: t().skyCard2Title },
                  { id: 'sky-stars', label: t().skyCard3Title }
                ])}

                <div class="cr-interior-main">
                  <span class="cr-kicker">{t().skyPageKicker}</span>
                  <h1>{t().skyPageHeading}</h1>
                  <p class="cr-lead">{t().skyPageLead}</p>

                  <figure class="cr-media-frame" style={{ 'margin-block': '1.5rem 2.25rem' }}>
                    <img
                      src={`${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`}
                      alt={t().homeSkyImgAlt}
                      width="1200"
                      height="675"
                    />
                    <figcaption class="cr-caption">{t().skyPageCaption}</figcaption>
                  </figure>

                  <div class="cr-grid-3">
                    <article id="sky-rain" class="cr-card" style={{ 'scroll-margin-top': '6rem' }}>
                      <div class="cr-card-body">
                        <span class="cr-kicker">{t().skyCard1Kicker}</span>
                        <h2>{t().skyCard1Title}</h2>
                        <p>{t().skyCard1Body}</p>
                      </div>
                    </article>

                    <article id="sky-snow" class="cr-card" style={{ 'scroll-margin-top': '6rem' }}>
                      <div class="cr-card-body">
                        <span class="cr-kicker">{t().skyCard2Kicker}</span>
                        <h2>{t().skyCard2Title}</h2>
                        <p>{t().skyCard2Body}</p>
                      </div>
                    </article>

                    <article id="sky-stars" class="cr-card" style={{ 'scroll-margin-top': '6rem' }}>
                      <div class="cr-card-body">
                        <span class="cr-kicker">{t().skyCard3Kicker}</span>
                        <h2>{t().skyCard3Title}</h2>
                        <p>{t().skyCard3Body}</p>
                      </div>
                    </article>
                  </div>
                </div>
              </div>
            </section>
          </Show>

          {/* ==============================================================
           * ROUTE 9: 1975 SONGBOOK (`/songbook`) — WITH SIDEBAR
           * ============================================================== */}
          <Show when={currentPath() === '/songbook'}>
            <section class="cr-section">
              <div class="cr-container cr-interior-shell">
                {renderInteriorSidebar([])}

                <div class="cr-interior-main">
                  <span class="cr-kicker">{t().songbookPageKicker}</span>
                  <h1>{t().songbookPageHeading}</h1>
                  <p class="cr-lead">{t().songbookPageLead}</p>
                  {renderSongbookDeck()}
                </div>
              </div>
            </section>
          </Show>
        </Show>
      </main>

      {/* Global Ecosystem Footer & Mandatory Fictitious Persons & Entities Disclaimer */}
      <footer class="cr-footer">
        <div class="cr-container">
          <div class="cr-grid-2">
            <div>
              <h2 style={{ 'font-size': '1.15rem' }}>{t().footerHeading}</h2>
              <p>{t().footerCreditText}</p>
              <ul class="cr-pill-list">
                <li>
                  <a href={BOOK_BASE} class="cr-pill">
                    {t().footerPillBook}
                  </a>
                </li>
                <li>
                  <a href={MUSIC_BASE} class="cr-pill">
                    {t().footerPillMusic}
                  </a>
                </li>
                <li>
                  <a href={LORE_BASE} class="cr-pill">
                    {t().footerPillLore}
                  </a>
                </li>
                <li>
                  <a href={BACKSTAGE_BASE} class="cr-pill">
                    {t().footerPillBackstage}
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <p>
                <strong>{t().footerLicenseLabel}</strong> {t().footerLicenseBodyBeforeMit}
                <a href="https://opensource.org/licenses/MIT">MIT License</a>
                {t().footerLicenseBodyBetween}
                <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>
                {t().footerLicenseBodyCommercialPrefix}
                <a href="https://raggiesoft.com/raggiesoft-media/licensing/commercial">
                  RaggieSoft Media
                </a>
                {t().footerLicenseBodyAfter}
              </p>
              <p style={{ 'margin-top': '0.6rem', 'font-size': '0.88rem' }}>
                <strong>{t().footerGovernanceLabel}</strong>{' '}
                <a href="https://raggiesoft.com/about/privacy">{t().footerPrivacy}</a> &bull;{' '}
                <a href="https://raggiesoft.com/about/terms">{t().footerTerms}</a> &bull;{' '}
                <a href="https://raggiesoft.com/about/ai-disclaimer">{t().footerAiGovernance}</a>
              </p>
            </div>
          </div>

          <div class="cr-disclaimer-box" role="note" aria-label={t().footerDisclaimerAria}>
            <strong>{t().footerDisclaimerLabel}</strong> {t().footerDisclaimerBody}
          </div>
        </div>
      </footer>
    </div>
  );
}
