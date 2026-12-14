/**
 * @license MIT
 * ============================================================================
 * src/App.tsx — Root 9-Language SolidJS Application & 16-Page World Guide
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL SOLIDJS, I18N & ACCESSIBILITY GUIDE):
 *   How SolidJS Fine-Grained Reactivity Powers Instant 9-Language Switching:
 *     1. Unlike Virtual-DOM frameworks that re-execute component functions on
 *        every state change, SolidJS runs `App()` ONLY ONCE when mounted!
 *     2. `const [localeCode, setLocaleCode] = createSignal<LocaleCode>(...)`
 *        and reactive memos `t()`, `a()`, and `enc()` bind every heading,
 *        dropdown menu item, dossier card, 27-route builder summary, and
 *        gallery caption directly to its exact DOM text node.
 *     3. When a visitor clicks ANY of the 9 language flags in the top RaggieSoft
 *        Network Bar (`en-us`, `x-valdauran`, `fr-ca`, `en-gb`, `en-ca`, `de`,
 *        `fr`, `cs`, `la`), `raggiesoft-network.js` broadcasts
 *        `CustomEvent('rs:locale-change', { detail: { locale } })`.
 *     4. Our `onMount()` listener calls `setLocaleCode(nextLocale)`, updating
 *        all 16 pages in microseconds with zero page reload and zero lost state!
 *
 *   How the Layout Matches RaggieSoft Network UI & Icon Standards:
 *     - Self-Hosted Phosphor Icons (`assets.raggiesoft.com/fonts/phosphor/phosphor.min.css`):
 *       Uses the exact same crisp `ph-duotone ph-*` and `ph-bold ph-*` icons
 *       as `books.raggiesoft.com` (marked `aria-hidden="true"` so screen readers
 *       read clean visible labels without phonetic icon noise).
 *     - Slim Single-Row Sticky Header (`3.25rem` / `52px`) + Accessible Dropdowns:
 *       Full-width `.cr-header-bar` with compact `1.8rem` brand emblem, 4 direct
 *       hub links (`/`, `/shelters`, `/sky-and-seasons`, `/gallery`), 3 accessible
 *       `<button aria-expanded aria-controls>` dropdown menus (`About ▾`,
 *       `Story Crossroads ▾`, and `1975 Songbook ▾`) exposing all 16 routes in
 *       natural keyboard `Tab` order (hover preview + click pin + `Escape` focus
 *       return on desktop, inline accordion inside `#header-navigation-panel`
 *       on `< 768px`), and a compact 1-button Sky Mode Cycler.
 *     - Flush-Left Viewport Sidebar (`aside.cr-left-sidebar` on all 15 interior
 *       routes): Pinned 100% flush to `left: 0` beneath the sticky header on
 *       `>= 768px` (matching the RaggieSoft Network interior sidebar standard).
 *     - True `16:9` Widescreen Scene Plates: Every `1200×675` illustration uses
 *       `.cr-media-frame` / `.cr-widescreen-img` (`aspect-ratio: 16 / 9;
 *       width: 100%; height: auto`) so plates NEVER crop vertically into `2:3`.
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
import {
  PLATES,
  type TimelineSeasonFilter,
  type GallerySeasonFilter,
  type GalleryPlateItem
} from './data/cedarRunEncyclopediaTypes';
import { getCedarRunEncyclopediaPack } from './data/cedarRunEncyclopediaWorld';

export interface AppProps {
  /** Initial URL pathname passed during static build-time prerendering or client boot */
  initialPath?: string;
  /** Initial language code passed during static `_locales/<code>/` prerendering or client hydration */
  initialLocale?: LocaleCode;
}

type SkyMode = 'auto' | 'light' | 'dark';
type HeaderDropdownKey = 'about' | 'crossroads' | 'songbook';

interface NavLinkItem {
  path: string;
  label: string;
  icon: string;
}

/**
 * Maps each of the 16 canonical routes on `cedarrun.raggiesoft.com` to its
 * domain-appropriate self-hosted Phosphor Icon (`books.raggiesoft.com` standard,
 * zero sparkle/AI-shorthand glyphs).
 */
const ROUTE_ICON_MAP: Record<string, string> = {
  '/': 'ph-duotone ph-tent',
  '/about': 'ph-duotone ph-compass',
  '/about/characters': 'ph-duotone ph-paw-print',
  '/about/locations': 'ph-duotone ph-map-trifold',
  '/about/timeline': 'ph-duotone ph-calendar-dots',
  '/about/field-guide': 'ph-duotone ph-tree-evergreen',
  '/about/crafts': 'ph-duotone ph-hammer',
  '/about/gear': 'ph-duotone ph-backpack',
  '/triplets': 'ph-duotone ph-users-three',
  '/shelters': 'ph-duotone ph-campfire',
  '/crossroads': 'ph-duotone ph-signpost',
  '/crossroads/builder': 'ph-duotone ph-git-fork',
  '/sky-and-seasons': 'ph-duotone ph-cloud-rain',
  '/songbook': 'ph-duotone ph-music-notes',
  '/songbook/instruments': 'ph-duotone ph-guitar',
  '/gallery': 'ph-duotone ph-images'
};

/**
 * Strips any known `/<locale>` URL prefix (in case a visitor typed one manually
 * in local dev) and normalizes trailing slashes so `'/about/timeline/'` matches `'/about/timeline'`.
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
function syncDocumentHtmlLocaleAttributes(
  code: LocaleCode,
  htmlLang: string,
  suppressTranslate?: boolean
) {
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

  // Reactive 9-language dictionaries for core pages (`t`), `/about*` (`a`),
  // and the 7 new encyclopedia, 27-route builder, instruments & gallery pages (`enc`):
  const t = createMemo(() => getCedarRunLocalePack(localeCode()));
  const a = createMemo(() => getCedarRunAboutPack(localeCode()));
  const enc = createMemo(() => getCedarRunEncyclopediaPack(localeCode()));

  // Complete 16-route canonical registry across all 9 languages:
  const allRoutes = createMemo(() => [
    t().routes[0], // /
    ...a().aboutRoutes, // /about, /about/characters, /about/locations
    ...enc().extraRoutes.slice(0, 4), // /about/timeline, /about/field-guide, /about/crafts, /about/gear
    ...t().routes.slice(1, 4), // /triplets, /shelters, /crossroads
    enc().extraRoutes[4], // /crossroads/builder
    t().routes[4], // /sky-and-seasons
    t().routes[5], // /songbook
    enc().extraRoutes[5], // /songbook/instruments
    enc().extraRoutes[6] // /gallery
  ]);

  // 3. REACTIVE HEADER DROPDOWN STATE (`openDropdown` + `pinnedDropdown` for hover vs. click):
  const [openDropdown, setOpenDropdown] = createSignal<HeaderDropdownKey | null>(null);
  const [pinnedDropdown, setPinnedDropdown] = createSignal<HeaderDropdownKey | null>(null);

  // 4. REACTIVE SKY MODE SIGNAL (`skyMode`: 'auto' | 'light' | 'dark'):
  const [skyMode, setSkyMode] = createSignal<SkyMode>('auto');

  // 5. INTERACTIVE SHELTER STAGE TAB SIGNAL (`0`..`3` -> Stages 1..4):
  const [activeStageIdx, setActiveStageIdx] = createSignal<number>(0);

  // 6. INTERACTIVE SONGBOOK TRACK TAB SIGNAL (`0`..`5` -> Tracks 01..06):
  const [activeSongIdx, setActiveSongIdx] = createSignal<number>(0);

  // 7. INTERACTIVE CHRONICLE TIMELINE SEASON FILTER (`/about/timeline`):
  const [timelineFilter, setTimelineFilter] = createSignal<TimelineSeasonFilter>('all');

  // 8. INTERACTIVE 27-HOMESTEAD COMBINATION PLANNER SIGNALS (`/crossroads/builder`):
  const [builderFootholdIdx, setBuilderFootholdIdx] = createSignal<number>(0);
  const [builderAugustIdx, setBuilderAugustIdx] = createSignal<number>(0);
  const [builderOctoberIdx, setBuilderOctoberIdx] = createSignal<number>(0);

  // 9. INTERACTIVE 25-PLATE WIDESCREEN GALLERY FILTER & LIGHTBOX (`/gallery`):
  const [galleryFilter, setGalleryFilter] = createSignal<GallerySeasonFilter>('all');
  const [lightboxPlate, setLightboxPlate] = createSignal<GalleryPlateItem | null>(null);
  let lightboxDialogRef: HTMLDialogElement | undefined;

  // Derived filtered arrays & active 1..27 combination snapshot:
  const filteredTimelineEntries = createMemo(() => {
    const filter = timelineFilter();
    const entries = enc().timelineEntries;
    if (filter === 'all') return entries;
    return entries.filter((item) => item.season === filter);
  });

  const filteredGalleryPlates = createMemo(() => {
    const filter = galleryFilter();
    const plates = enc().galleryPlates;
    if (filter === 'all') return plates;
    return plates.filter((plate) => plate.season === filter);
  });

  const activeCombinationNumber = createMemo(
    () => builderFootholdIdx() * 9 + builderAugustIdx() * 3 + builderOctoberIdx() + 1
  );
  const selectedFoothold = createMemo(
    () => t().footholds[builderFootholdIdx()] || t().footholds[0]
  );
  const selectedAugustCraft = createMemo(
    () => t().augustCrafts[builderAugustIdx()] || t().augustCrafts[0]
  );
  const selectedOctoberCraft = createMemo(
    () => a().autumnCrafts[builderOctoberIdx()] || a().autumnCrafts[0]
  );

  // Check whether `currentPath()` matches one of our 16 canonical routes:
  const isKnownRoute = createMemo(() => {
    const p = currentPath();
    if (p === '/404' || p === '/404.html') return false;
    return allRoutes().some((r) => r.path === p);
  });

  // Render the flush-left viewport sidebar on ALL 15 interior pages (`currentPath() !== '/'`):
  const showInteriorSidebar = createMemo(() => isKnownRoute() && currentPath() !== '/');

  // Compute dynamic `#anchor` "On This Page" jump links for whichever interior route is active:
  const currentJumpAnchors = createMemo<SidebarJumpAnchor[]>(() => {
    const p = currentPath();
    if (p === '/about') {
      return [
        { id: a().aboutPremiseId, label: a().aboutPremiseAnchorLabel },
        { id: a().aboutSanctuaryId, label: a().aboutSanctuaryAnchorLabel },
        { id: a().aboutDiamondsId, label: a().aboutDiamondsAnchorLabel },
        { id: a().aboutTimelineId, label: a().aboutTimelineAnchorLabel }
      ];
    }
    if (p === '/about/characters') {
      return a().characterDossiers.map((c) => ({ id: c.id, label: c.name }));
    }
    if (p === '/about/locations') {
      return a().locationDossiers.map((loc) => ({ id: loc.id, label: loc.name }));
    }
    if (p === '/about/timeline') {
      return filteredTimelineEntries().map((entry) => ({
        id: entry.id,
        label: entry.dateLabel
      }));
    }
    if (p === '/about/field-guide') {
      return [
        { id: enc().fieldGuideTreesId, label: enc().fieldGuideTreesHeading },
        { id: enc().fieldGuidePantryId, label: enc().fieldGuidePantryHeading },
        { id: enc().fieldGuideWoodratId, label: enc().fieldGuideWoodratHeading }
      ];
    }
    if (p === '/about/crafts') {
      return enc().craftCards.map((card) => ({ id: card.id, label: card.title }));
    }
    if (p === '/about/gear') {
      return enc().gearCards.map((card) => ({ id: card.id, label: card.title }));
    }
    if (p === '/triplets') {
      return t().triplets.map((tr) => ({ id: `pack-${tr.id}`, label: tr.name }));
    }
    if (p === '/crossroads') {
      return [
        { id: 'june-footholds', label: t().crossroadsPageHeading },
        { id: 'august-crossroads-heading', label: t().augustCrossroadsHeading },
        { id: 'october-crossroads-heading', label: a().autumnCrossroadsHeading }
      ];
    }
    if (p === '/crossroads/builder') {
      return [
        { id: 'builder-step-june', label: enc().builderStep1Heading },
        { id: 'builder-step-august', label: enc().builderStep2Heading },
        { id: 'builder-step-october', label: enc().builderStep3Heading },
        { id: 'homestead-combination-result', label: enc().builderResultHeading }
      ];
    }
    if (p === '/sky-and-seasons') {
      return [
        { id: 'sky-rain', label: t().skyCard1Title },
        { id: 'sky-snow', label: t().skyCard2Title },
        { id: 'sky-stars', label: t().skyCard3Title }
      ];
    }
    if (p === '/songbook/instruments') {
      return [
        ...enc().instrumentCards.map((inst) => ({ id: inst.id, label: inst.name })),
        { id: enc().acousticsSectionId, label: enc().acousticsHeading }
      ];
    }
    return [];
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
      setOpenDropdown(null);
      setPinnedDropdown(null);
    };

    // Dismiss any open header dropdown when clicking outside `.cr-nav-dropdown`
    const onDocumentClick = (ev: MouseEvent) => {
      if (!openDropdown()) return;
      const target = ev.target as Element | null;
      if (target && typeof target.closest === 'function' && target.closest('.cr-nav-dropdown')) {
        return;
      }
      setOpenDropdown(null);
      setPinnedDropdown(null);
    };

    // Dismiss open header dropdown on `Escape` and restore keyboard focus to its trigger button
    const onDocumentKeyDown = (ev: KeyboardEvent) => {
      const activeKey = openDropdown();
      if (ev.key === 'Escape' && activeKey) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
        const triggerEl = document.getElementById(`cr-dropdown-trigger-${activeKey}`);
        if (triggerEl && typeof triggerEl.focus === 'function') {
          triggerEl.focus();
        }
      }
    };

    window.addEventListener('rs:locale-change', onLocaleChange);
    window.addEventListener('popstate', onPopState);
    document.addEventListener('click', onDocumentClick);
    document.addEventListener('keydown', onDocumentKeyDown);

    onCleanup(() => {
      window.removeEventListener('rs:locale-change', onLocaleChange);
      window.removeEventListener('popstate', onPopState);
      document.removeEventListener('click', onDocumentClick);
      document.removeEventListener('keydown', onDocumentKeyDown);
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
   * Cycles `Auto -> Daylight -> Night Sky -> Auto` from a single compact header
   * button so the top bar stays on one slim row.
   */
  function cycleSkyMode() {
    const current = skyMode();
    if (current === 'auto') applySkyMode('light');
    else if (current === 'light') applySkyMode('dark');
    else applySkyMode('auto');
  }

  const currentSkyLabel = createMemo(() => {
    const m = skyMode();
    if (m === 'light') return t().skyDaylight;
    if (m === 'dark') return t().skyNight;
    return t().skyAuto;
  });

  const currentSkyIconClass = createMemo(() => {
    const m = skyMode();
    if (m === 'light') return 'ph-duotone ph-sun';
    if (m === 'dark') return 'ph-duotone ph-moon';
    return 'ph-duotone ph-circle-half';
  });

  /**
   * Header Dropdown Interaction Helpers (Hover Preview + Click Pin + Tab Focusout):
   *   - Fine pointers (`hover: hover` on `>= 768px`) preview the submenu on hover.
   *   - Clicking while hover-previewed pins it open instead of toggling it shut.
   *   - Clicking while pinned (or on touch/mobile) toggles it open/closed.
   */
  function handleDropdownButtonClick(key: HeaderDropdownKey) {
    if (openDropdown() !== key) {
      setOpenDropdown(key);
      setPinnedDropdown(key);
    } else if (pinnedDropdown() !== key) {
      setPinnedDropdown(key);
    } else {
      setOpenDropdown(null);
      setPinnedDropdown(null);
    }
  }

  function handleDropdownPointerEnter(key: HeaderDropdownKey, ev: PointerEvent) {
    if (typeof window === 'undefined') return;
    if (
      window.innerWidth >= 768 &&
      ev.pointerType !== 'touch' &&
      window.matchMedia('(hover: hover)').matches
    ) {
      setOpenDropdown(key);
    }
  }

  function handleDropdownPointerLeave(key: HeaderDropdownKey, ev: PointerEvent) {
    if (typeof window === 'undefined') return;
    if (window.innerWidth >= 768 && ev.pointerType !== 'touch' && pinnedDropdown() !== key) {
      if (openDropdown() === key) {
        setOpenDropdown(null);
      }
    }
  }

  function handleDropdownFocusOut(key: HeaderDropdownKey, ev: FocusEvent) {
    const container = ev.currentTarget as HTMLElement | null;
    const nextTarget = ev.relatedTarget as Node | null;
    if (container && nextTarget && !container.contains(nextTarget)) {
      if (openDropdown() === key) {
        setOpenDropdown(null);
        setPinnedDropdown(null);
      }
    }
  }

  /**
   * Opens the accessible native `<dialog>` widescreen lightbox on `/gallery`.
   */
  function openGalleryLightbox(plate: GalleryPlateItem) {
    setLightboxPlate(plate);
    if (lightboxDialogRef && typeof lightboxDialogRef.showModal === 'function') {
      if (!lightboxDialogRef.open) {
        lightboxDialogRef.showModal();
      }
    }
  }

  function closeGalleryLightbox() {
    if (lightboxDialogRef && lightboxDialogRef.open) {
      lightboxDialogRef.close();
    }
    setLightboxPlate(null);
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

  // Dropdown menu item lists + Flush-Left Sidebar link groups (all paired with Phosphor Icons):
  const aboutDropdownLinks = createMemo<NavLinkItem[]>(() => [
    { path: '/about', label: a().sidebarNavAbout, icon: ROUTE_ICON_MAP['/about'] },
    {
      path: '/about/characters',
      label: a().sidebarNavCharacters,
      icon: ROUTE_ICON_MAP['/about/characters']
    },
    {
      path: '/about/locations',
      label: a().sidebarNavLocations,
      icon: ROUTE_ICON_MAP['/about/locations']
    },
    {
      path: '/about/timeline',
      label: enc().sidebarNavTimeline,
      icon: ROUTE_ICON_MAP['/about/timeline']
    },
    {
      path: '/about/field-guide',
      label: enc().sidebarNavFieldGuide,
      icon: ROUTE_ICON_MAP['/about/field-guide']
    },
    {
      path: '/about/crafts',
      label: enc().sidebarNavCrafts,
      icon: ROUTE_ICON_MAP['/about/crafts']
    },
    { path: '/about/gear', label: enc().sidebarNavGear, icon: ROUTE_ICON_MAP['/about/gear'] },
    { path: '/triplets', label: a().sidebarNavTripletsPack, icon: ROUTE_ICON_MAP['/triplets'] }
  ]);

  const crossroadsDropdownLinks = createMemo<NavLinkItem[]>(() => [
    { path: '/crossroads', label: a().sidebarNavCrossroads, icon: ROUTE_ICON_MAP['/crossroads'] },
    {
      path: '/crossroads/builder',
      label: enc().sidebarNavBuilder,
      icon: ROUTE_ICON_MAP['/crossroads/builder']
    }
  ]);

  const songbookDropdownLinks = createMemo<NavLinkItem[]>(() => [
    { path: '/songbook', label: a().sidebarNavSongbook, icon: ROUTE_ICON_MAP['/songbook'] },
    {
      path: '/songbook/instruments',
      label: enc().sidebarNavInstruments,
      icon: ROUTE_ICON_MAP['/songbook/instruments']
    }
  ]);

  const aboutSidebarLinks = createMemo<NavLinkItem[]>(() => [
    { path: '/', label: a().sidebarNavHome, icon: ROUTE_ICON_MAP['/'] },
    ...aboutDropdownLinks().slice(0, 7)
  ]);

  const guideSidebarLinks = createMemo<NavLinkItem[]>(() => [
    { path: '/triplets', label: a().sidebarNavTripletsPack, icon: ROUTE_ICON_MAP['/triplets'] },
    { path: '/shelters', label: a().sidebarNavShelters, icon: ROUTE_ICON_MAP['/shelters'] },
    ...crossroadsDropdownLinks(),
    {
      path: '/sky-and-seasons',
      label: a().sidebarNavSky,
      icon: ROUTE_ICON_MAP['/sky-and-seasons']
    },
    ...songbookDropdownLinks(),
    { path: '/gallery', label: enc().sidebarNavGallery, icon: ROUTE_ICON_MAP['/gallery'] }
  ]);

  /**
   * Renders an accessible `<li class="cr-nav-dropdown">` menu in the slim top header
   * (links stay in normal keyboard `Tab` order per WAI-ARIA site-navigation best practices).
   */
  const renderHeaderDropdown = (opts: {
    key: HeaderDropdownKey;
    label: string;
    icon: string;
    isActiveSection: boolean;
    alignEnd?: boolean;
    items: NavLinkItem[];
  }) => (
    <li
      class={`cr-nav-dropdown${opts.alignEnd ? ' cr-nav-dropdown-end' : ''}`}
      onPointerEnter={(e) => handleDropdownPointerEnter(opts.key, e)}
      onPointerLeave={(e) => handleDropdownPointerLeave(opts.key, e)}
      onFocusOut={(e) => handleDropdownFocusOut(opts.key, e)}
    >
      <button
        type="button"
        id={`cr-dropdown-trigger-${opts.key}`}
        class={`cr-nav-link cr-dropdown-trigger${opts.isActiveSection ? ' is-section-active' : ''}`}
        aria-expanded={openDropdown() === opts.key ? 'true' : 'false'}
        aria-controls={`cr-submenu-${opts.key}`}
        onClick={() => handleDropdownButtonClick(opts.key)}
      >
        <span class="cr-dropdown-trigger-label">
          <i class={`${opts.icon} cr-nav-icon`} aria-hidden="true" />
          <span>{opts.label}</span>
        </span>
        <i class="ph-bold ph-caret-down cr-dropdown-caret" aria-hidden="true" />
      </button>

      <ul
        id={`cr-submenu-${opts.key}`}
        class="cr-dropdown-panel"
        hidden={openDropdown() !== opts.key}
      >
        <For each={opts.items}>
          {(item) => (
            <li>
              <a
                href={item.path}
                class="cr-dropdown-link"
                aria-current={currentPath() === item.path ? 'page' : undefined}
              >
                <i class={`${item.icon} cr-nav-icon`} aria-hidden="true" />
                <span>{item.label}</span>
              </a>
            </li>
          )}
        </For>
      </ul>
    </li>
  );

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
            <div class="cr-tabpanel-inner cr-grid-2" style={{ 'align-items': 'center' }}>
              <div>
                <span class="cr-kicker">
                  <i class="ph-duotone ph-campfire" aria-hidden="true" />
                  <span>{stage.timeline}</span>
                </span>
                <h3>{stage.headline}</h3>
                <p>{stage.summary}</p>
                <h4>{t().shelterMaterialsHeading}</h4>
                <ul>
                  <For each={stage.materialsUsed}>{(item) => <li>{item}</li>}</For>
                </ul>
                <p style={{ 'margin-bottom': '0' }}>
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
                class="cr-widescreen-img"
              />
              <div class="cr-card-body">
                <span class="cr-kicker">
                  <i class="ph-duotone ph-signpost" aria-hidden="true" />
                  <span>{foothold.badge}</span>
                </span>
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
                <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                <span>{t().footholdReadBtn}</span>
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
                class="cr-widescreen-img"
              />
              <div class="cr-card-body">
                <span class="cr-kicker">
                  <i class="ph-duotone ph-hammer" aria-hidden="true" />
                  <span>{craft.badge}</span>
                </span>
                <h3>{craft.title}</h3>
                <p>{craft.summary}</p>
                <p>
                  <strong>{t().augustCraftPreservedLabel}</strong> {craft.preservedStores}
                </p>
              </div>
            </div>
            <div class="cr-card-footer">
              <a href={craft.bookRouteUrl} class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                <span>{t().augustCraftReadBtn}</span>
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
                class="cr-widescreen-img"
              />
              <div class="cr-card-body">
                <span class="cr-kicker">
                  <i class="ph-duotone ph-snowflake" aria-hidden="true" />
                  <span>{craft.badge}</span>
                </span>
                <h3>{craft.title}</h3>
                <p>{craft.summary}</p>
                <p>
                  <strong>{a().autumnCraftBenefitLabel}</strong> {craft.preservedStores}
                </p>
              </div>
            </div>
            <div class="cr-card-footer">
              <a href={craft.bookRouteUrl} class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                <span>{a().autumnCraftReadBtn}</span>
              </a>
            </div>
          </article>
        )}
      </For>
    </div>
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
                <span class="cr-kicker">
                  <i class="ph-duotone ph-music-notes" aria-hidden="true" />
                  <span>{song.chapterTieIn}</span>
                </span>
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
                    <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                    <span>{t().songReadChapterBtn}</span>
                  </a>
                  <a href={MUSIC_BASE} class="cr-btn">
                    <i class="ph-duotone ph-headphones" aria-hidden="true" />
                    <span>{t().songListeningRoomBtn}</span>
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
      {/* ====================================================================
       * SLIM SINGLE-ROW STICKY HEADER (`3.25rem` / `52px`) + DROPDOWN MENUS
       * ==================================================================== */}
      <header class="cr-site-header">
        <div class="cr-header-bar cr-header-inner">
          <a href="/" class="cr-brand" aria-label={t().brandHomeAria}>
            <img
              src={`${CDN_BASE}/raggiesoft-books/images/logos/story-crossroads-seal-3way.svg`}
              alt={t().brandEmblemAlt}
              width="29"
              height="29"
              class="cr-brand-emblem"
            />
            <span class="cr-brand-title">{t().brandTitle}</span>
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
            <svg
              class="rs-icon-bars"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.25"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <line x1="3" y1="6" x2="21" y2="6" />
              <line x1="3" y1="12" x2="21" y2="12" />
              <line x1="3" y1="18" x2="21" y2="18" />
            </svg>
            <svg
              class="rs-icon-close"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2.25"
              stroke-linecap="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>

          <div id="header-navigation-panel" class="cr-nav-cluster" data-rs-collapsible="true">
            <nav aria-label={t().sectionsNavAria}>
              <ul class="cr-nav-list">
                {/* 1. Forest Camp Home (`/`) */}
                <li>
                  <a
                    href="/"
                    class="cr-nav-link"
                    aria-current={currentPath() === '/' ? 'page' : undefined}
                  >
                    <i class="ph-duotone ph-tent cr-nav-icon" aria-hidden="true" />
                    <span>{t().routes[0].navLabel}</span>
                  </a>
                </li>

                {/* 2. About Dropdown Menu (`/about`, `/about/characters`, `/about/locations`,
                    `/about/timeline`, `/about/field-guide`, `/about/crafts`, `/about/gear`, `/triplets`) */}
                {renderHeaderDropdown({
                  key: 'about',
                  label: a().aboutRoutes[0].navLabel,
                  icon: 'ph-duotone ph-compass',
                  isActiveSection:
                    currentPath() === '/about' ||
                    currentPath().startsWith('/about/') ||
                    currentPath() === '/triplets',
                  items: aboutDropdownLinks()
                })}

                {/* 3. Shelter & Forage (`/shelters`) */}
                <li>
                  <a
                    href="/shelters"
                    class="cr-nav-link"
                    aria-current={currentPath() === '/shelters' ? 'page' : undefined}
                  >
                    <i class="ph-duotone ph-campfire cr-nav-icon" aria-hidden="true" />
                    <span>{t().routes[2].navLabel}</span>
                  </a>
                </li>

                {/* 4. Story Crossroads Dropdown Menu (`/crossroads`, `/crossroads/builder`) */}
                {renderHeaderDropdown({
                  key: 'crossroads',
                  label: t().routes[3].navLabel,
                  icon: 'ph-duotone ph-signpost',
                  isActiveSection: currentPath().startsWith('/crossroads'),
                  items: crossroadsDropdownLinks()
                })}

                {/* 5. Rain & Night Sky (`/sky-and-seasons`) */}
                <li>
                  <a
                    href="/sky-and-seasons"
                    class="cr-nav-link"
                    aria-current={currentPath() === '/sky-and-seasons' ? 'page' : undefined}
                  >
                    <i class="ph-duotone ph-cloud-rain cr-nav-icon" aria-hidden="true" />
                    <span>{t().routes[4].navLabel}</span>
                  </a>
                </li>

                {/* 6. 1975 Songbook Dropdown Menu (`/songbook`, `/songbook/instruments`) */}
                {renderHeaderDropdown({
                  key: 'songbook',
                  label: t().routes[5].navLabel,
                  icon: 'ph-duotone ph-music-notes',
                  isActiveSection: currentPath().startsWith('/songbook'),
                  alignEnd: true,
                  items: songbookDropdownLinks()
                })}

                {/* 7. 25-Plate 16:9 Gallery (`/gallery`) */}
                <li>
                  <a
                    href="/gallery"
                    class="cr-nav-link"
                    aria-current={currentPath() === '/gallery' ? 'page' : undefined}
                  >
                    <i class="ph-duotone ph-images cr-nav-icon" aria-hidden="true" />
                    <span>{enc().extraRoutes[6].navLabel}</span>
                  </a>
                </li>
              </ul>
            </nav>

            {/* Compact 1-Button Cycle Sky Mode Switcher with Self-Hosted Phosphor Icons */}
            <button
              type="button"
              class="cr-sky-cycle-btn"
              onClick={cycleSkyMode}
              aria-label={`${t().skyGroupAria}: ${currentSkyLabel()}`}
              title={`${t().skyGroupAria}: ${currentSkyLabel()}`}
            >
              <i class={currentSkyIconClass()} aria-hidden="true" />
              <span>{currentSkyLabel()}</span>
            </button>

            {/* Mobile (`< 768px`) "On This Page" Section Jumps inside Hamburger Drawer */}
            <Show when={currentJumpAnchors().length > 0}>
              <div class="cr-mobile-drawer-extras">
                <h2 class="cr-sidebar-heading">{a().sidebarOnThisPageHeading}</h2>
                <ul class="cr-mobile-drawer-grid">
                  <For each={currentJumpAnchors()}>
                    {(anchor) => (
                      <li>
                        <a href={`#${anchor.id}`} class="cr-sidebar-anchor">
                          <i class="ph-bold ph-caret-right cr-nav-icon" aria-hidden="true" />
                          <span>{anchor.label}</span>
                        </a>
                      </li>
                    )}
                  </For>
                </ul>
              </div>
            </Show>
          </div>
        </div>
      </header>

      {/* ====================================================================
       * OUTER FLEX SHELL: FLUSH-LEFT SIDEBAR (`left: 0`) + MAIN CONTENT PANE
       * ==================================================================== */}
      <div class="cr-shell-layout">
        <Show when={showInteriorSidebar()}>
          <aside class="cr-left-sidebar" aria-label={a().sidebarAriaLabel}>
            <Show when={currentJumpAnchors().length > 0}>
              <div class="cr-sidebar-group">
                <h2 class="cr-sidebar-heading">{a().sidebarOnThisPageHeading}</h2>
                <ul class="cr-sidebar-list">
                  <For each={currentJumpAnchors()}>
                    {(anchor) => (
                      <li>
                        <a href={`#${anchor.id}`} class="cr-sidebar-anchor">
                          <i class="ph-bold ph-caret-right cr-nav-icon" aria-hidden="true" />
                          <span>{anchor.label}</span>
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
                <For each={aboutSidebarLinks()}>
                  {(item) => (
                    <li>
                      <a
                        href={item.path}
                        class="cr-sidebar-link"
                        aria-current={currentPath() === item.path ? 'page' : undefined}
                      >
                        <i class={`${item.icon} cr-nav-icon`} aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </div>

            <div class="cr-sidebar-group">
              <h2 class="cr-sidebar-heading">{a().sidebarGuidesGroupHeading}</h2>
              <ul class="cr-sidebar-list">
                <For each={guideSidebarLinks()}>
                  {(item) => (
                    <li>
                      <a
                        href={item.path}
                        class="cr-sidebar-link"
                        aria-current={currentPath() === item.path ? 'page' : undefined}
                      >
                        <i class={`${item.icon} cr-nav-icon`} aria-hidden="true" />
                        <span>{item.label}</span>
                      </a>
                    </li>
                  )}
                </For>
              </ul>
            </div>

            <div class="cr-sidebar-group">
              <h2 class="cr-sidebar-heading">{a().sidebarReadGroupHeading}</h2>
              <div style={{ display: 'flex', 'flex-direction': 'column', gap: '0.55rem' }}>
                <a
                  href={`${BOOK_BASE}/e001/c001/p001`}
                  class="cr-btn cr-btn-primary"
                  style={{ width: '100%', 'font-size': '0.84rem', padding: '0.52rem 0.8rem' }}
                >
                  <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                  <span>{a().sidebarBtnEpisode1}</span>
                </a>
                <a
                  href={`${BOOK_BASE}/e002/c001/p001`}
                  class="cr-btn"
                  style={{ width: '100%', 'font-size': '0.84rem', padding: '0.52rem 0.8rem' }}
                >
                  <i class="ph-duotone ph-snowflake" aria-hidden="true" />
                  <span>{a().sidebarBtnEpisode2}</span>
                </a>
              </div>
            </div>
          </aside>
        </Show>

        <div class="cr-shell-main">
          {/* Main Landmark Targeted by Skip Link */}
          <main id="main-content" tabIndex={-1}>
            <Show
              when={isKnownRoute()}
              fallback={
                /* Genuine 404 Not Found Recovery Screen */
                <section class="cr-section">
                  <div class="cr-container">
                    <div class="cr-tabpanel-inner" style={{ 'text-align': 'center' }}>
                      <span class="cr-kicker">
                        <i class="ph-duotone ph-compass" aria-hidden="true" />
                        <span>{t().notFoundKicker}</span>
                      </span>
                      <h1>{t().notFoundHeading}</h1>
                      <p class="cr-lead" style={{ 'margin-inline': 'auto' }}>
                        {t().notFoundLead}
                      </p>
                      <div class="cr-btn-row" style={{ 'justify-content': 'center' }}>
                        <a href="/" class="cr-btn cr-btn-primary">
                          <i class="ph-duotone ph-tent" aria-hidden="true" />
                          <span>{t().notFoundBtnHome}</span>
                        </a>
                        <a href={BOOK_BASE} class="cr-btn">
                          <i class="ph-duotone ph-books" aria-hidden="true" />
                          <span>{t().notFoundBtnBook}</span>
                        </a>
                        <a href={MUSIC_BASE} class="cr-btn">
                          <i class="ph-duotone ph-headphones" aria-hidden="true" />
                          <span>{t().notFoundBtnMusic}</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </section>
              }
            >
              {/* ============================================================
               * ROUTE 1: HOME LAUNCHPAD (`/`)
               * ============================================================ */}
              <Show when={currentPath() === '/'}>
                <section class="cr-hero">
                  <div class="cr-container">
                    <div class="cr-hero-card">
                      <div>
                        <span class="cr-kicker">
                          <i class="ph-duotone ph-tree-evergreen" aria-hidden="true" />
                          <span>{t().homeHeroKicker}</span>
                        </span>
                        <h1 class="cr-hero-title">{t().homeHeroTitle}</h1>
                        <p class="cr-lead">{t().homeHeroLead}</p>
                        <div class="cr-btn-row">
                          <a href={`${BOOK_BASE}/e001/c001/p001`} class="cr-btn cr-btn-primary">
                            <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                            <span>{t().homeHeroCtaRead}</span>
                          </a>
                          <a href="/crossroads/builder" class="cr-btn">
                            <i class="ph-duotone ph-git-fork" aria-hidden="true" />
                            <span>{enc().sidebarNavBuilder}</span>
                          </a>
                          <a href="/about" class="cr-btn">
                            <i class="ph-duotone ph-compass" aria-hidden="true" />
                            <span>{a().sidebarNavAbout}</span>
                          </a>
                        </div>
                      </div>

                      <figure class="cr-media-frame" style={{ margin: '0' }}>
                        <img
                          src={`${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`}
                          alt={t().homeHeroCoverAlt}
                          width="1200"
                          height="675"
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
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-users-three" aria-hidden="true" />
                      <span>{t().homeTripletsKicker}</span>
                    </span>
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
                              <a href="/about/characters">
                                <i class="ph-duotone ph-paw-print" aria-hidden="true" />{' '}
                                {a().sidebarNavCharacters}
                              </a>
                            </div>
                          </article>
                        )}
                      </For>
                    </div>
                  </div>
                </section>

                {/* Complete World Encyclopedia & Interactive Field Guide Directory */}
                <section class="cr-section" aria-labelledby="home-encyclopedia-heading">
                  <div class="cr-container">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-compass" aria-hidden="true" />
                      <span>{a().aboutKicker}</span>
                    </span>
                    <h2 id="home-encyclopedia-heading">{a().aboutExploreCardsHeading}</h2>
                    <p class="cr-lead">{a().aboutLead}</p>
                    <div class="cr-grid-3" style={{ 'margin-block-start': '1.25rem' }}>
                      <For each={[...a().aboutRoutes.slice(1), ...enc().extraRoutes]}>
                        {(route) => (
                          <article class="cr-card">
                            <div>
                              <img
                                src={route.ogImage}
                                alt={route.navLabel}
                                width="1200"
                                height="675"
                                loading="lazy"
                                class="cr-widescreen-img"
                              />
                              <div class="cr-card-body">
                                <h3>
                                  <i
                                    class={`${ROUTE_ICON_MAP[route.path] || 'ph-duotone ph-compass'}`}
                                    aria-hidden="true"
                                  />{' '}
                                  {route.navLabel}
                                </h3>
                                <p style={{ 'margin-bottom': '0' }}>{route.seoDescription}</p>
                              </div>
                            </div>
                            <div class="cr-card-footer">
                              <a href={route.path} class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                                <i
                                  class={`${ROUTE_ICON_MAP[route.path] || 'ph-duotone ph-compass'}`}
                                  aria-hidden="true"
                                />
                                <span>{route.navLabel}</span>
                              </a>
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
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-signpost" aria-hidden="true" />
                      <span>{t().homeCrossroadsKicker}</span>
                    </span>
                    <h2 id="home-crossroads-heading">{t().homeCrossroadsHeading}</h2>
                    <p class="cr-lead">{t().homeCrossroadsLead}</p>
                    {renderCrossroadsGrid()}
                  </div>
                </section>

                {/* Interactive 4-Stage Shelter Progression */}
                <section class="cr-section" aria-labelledby="home-shelter-heading">
                  <div class="cr-container">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-campfire" aria-hidden="true" />
                      <span>{t().homeShelterKicker}</span>
                    </span>
                    <h2 id="home-shelter-heading">{t().homeShelterHeading}</h2>
                    <p class="cr-lead">{t().homeShelterLead}</p>
                    {renderShelterExplorer()}
                  </div>
                </section>

                {/* Rain, Mild Snow & Pristine Milky Way Section */}
                <section class="cr-section" aria-labelledby="home-sky-heading">
                  <div class="cr-container cr-grid-2" style={{ 'align-items': 'center' }}>
                    <div>
                      <span class="cr-kicker">
                        <i class="ph-duotone ph-cloud-rain" aria-hidden="true" />
                        <span>{t().homeSkyKicker}</span>
                      </span>
                      <h2 id="home-sky-heading">{t().homeSkyHeading}</h2>
                      <p>{t().homeSkyPara1}</p>
                      <p>{t().homeSkyPara2}</p>
                      <div class="cr-btn-row">
                        <a href="/sky-and-seasons" class="cr-btn cr-btn-primary">
                          <i class="ph-duotone ph-snowflake" aria-hidden="true" />
                          <span>{t().homeSkyCta}</span>
                        </a>
                      </div>
                    </div>
                    <figure class="cr-media-frame" style={{ margin: '0' }}>
                      <img
                        src={PLATES.milkyWay}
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
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-music-notes" aria-hidden="true" />
                      <span>{t().homeSongbookKicker}</span>
                    </span>
                    <h2 id="home-songbook-heading">{t().homeSongbookHeading}</h2>
                    <p class="cr-lead">{t().homeSongbookLead}</p>
                    {renderSongbookDeck()}
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 2: ABOUT CEDAR RUN (`/about`)
               * ============================================================ */}
              <Show when={currentPath() === '/about'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-compass" aria-hidden="true" />
                      <span>{a().aboutKicker}</span>
                    </span>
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

                    <div
                      id={a().aboutTimelineId}
                      style={{ 'margin-block-start': '2.5rem', 'scroll-margin-top': '5.5rem' }}
                    >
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
                                  <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                                  <span>{ep.ctaLabel}</span>
                                </a>
                              </div>
                            </article>
                          )}
                        </For>
                      </div>
                    </div>

                    <div style={{ 'margin-block-start': '2.5rem' }}>
                      <h2>{a().aboutExploreCardsHeading}</h2>
                      <div class="cr-grid-3" style={{ 'margin-block-start': '1rem' }}>
                        <article class="cr-card">
                          <div class="cr-card-body">
                            <h3>
                              <i class="ph-duotone ph-paw-print" aria-hidden="true" />{' '}
                              {a().aboutCardCharactersTitle}
                            </h3>
                            <p>{a().aboutCardCharactersBody}</p>
                          </div>
                          <div class="cr-card-footer">
                            <a href="/about/characters" class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                              <i class="ph-duotone ph-paw-print" aria-hidden="true" />
                              <span>{a().aboutCardCharactersCta}</span>
                            </a>
                          </div>
                        </article>

                        <article class="cr-card">
                          <div class="cr-card-body">
                            <h3>
                              <i class="ph-duotone ph-map-trifold" aria-hidden="true" />{' '}
                              {a().aboutCardLocationsTitle}
                            </h3>
                            <p>{a().aboutCardLocationsBody}</p>
                          </div>
                          <div class="cr-card-footer">
                            <a href="/about/locations" class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                              <i class="ph-duotone ph-map-trifold" aria-hidden="true" />
                              <span>{a().aboutCardLocationsCta}</span>
                            </a>
                          </div>
                        </article>

                        <For each={enc().extraRoutes}>
                          {(route) => (
                            <article class="cr-card">
                              <div class="cr-card-body">
                                <h3>
                                  <i
                                    class={ROUTE_ICON_MAP[route.path] || 'ph-duotone ph-compass'}
                                    aria-hidden="true"
                                  />{' '}
                                  {route.navLabel}
                                </h3>
                                <p>{route.seoDescription}</p>
                              </div>
                              <div class="cr-card-footer">
                                <a href={route.path} class="cr-btn cr-btn-primary" style={{ width: '100%' }}>
                                  <i
                                    class={ROUTE_ICON_MAP[route.path] || 'ph-duotone ph-compass'}
                                    aria-hidden="true"
                                  />
                                  <span>{route.navLabel}</span>
                                </a>
                              </div>
                            </article>
                          )}
                        </For>
                      </div>
                    </div>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 3: CHARACTERS & PEBBLE (`/about/characters`) — TRUE 16:9
               * ============================================================ */}
              <Show when={currentPath() === '/about/characters'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-paw-print" aria-hidden="true" />
                      <span>{a().charactersKicker}</span>
                    </span>
                    <h1>{a().charactersHeading}</h1>
                    <p class="cr-lead">{a().charactersLead}</p>

                    <div class="cr-dossier-stack">
                      <For each={a().characterDossiers}>
                        {(char) => (
                          <article id={char.id} class="cr-dossier-card">
                            <div class="cr-dossier-grid">
                              <div>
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
                              <figure class="cr-media-frame" style={{ margin: '0' }}>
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
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 4: VALLEY LOCATIONS (`/about/locations`) — TRUE 16:9
               * ============================================================ */}
              <Show when={currentPath() === '/about/locations'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-map-trifold" aria-hidden="true" />
                      <span>{a().locationsKicker}</span>
                    </span>
                    <h1>{a().locationsHeading}</h1>
                    <p class="cr-lead">{a().locationsLead}</p>

                    <div class="cr-dossier-stack">
                      <For each={a().locationDossiers}>
                        {(loc) => (
                          <article id={loc.id} class="cr-dossier-card">
                            <div class="cr-dossier-grid">
                              <div>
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
                              <figure class="cr-media-frame" style={{ margin: '0' }}>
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
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 5: CHRONICLE TIMELINE (`/about/timeline`) — DAYS 1 TO 145
               * ============================================================ */}
              <Show when={currentPath() === '/about/timeline'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-calendar-dots" aria-hidden="true" />
                      <span>{enc().timelineKicker}</span>
                    </span>
                    <h1>{enc().timelineHeading}</h1>
                    <p class="cr-lead">{enc().timelineLead}</p>

                    <div class="cr-filter-bar" role="group" aria-label={enc().timelineFilterAria}>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={timelineFilter() === 'all' ? 'true' : 'false'}
                        onClick={() => setTimelineFilter('all')}
                      >
                        {enc().timelineFilterAll}
                      </button>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={timelineFilter() === 'summer' ? 'true' : 'false'}
                        onClick={() => setTimelineFilter('summer')}
                      >
                        {enc().timelineFilterSummer}
                      </button>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={timelineFilter() === 'autumn' ? 'true' : 'false'}
                        onClick={() => setTimelineFilter('autumn')}
                      >
                        {enc().timelineFilterAutumn}
                      </button>
                    </div>

                    <div class="cr-dossier-stack">
                      <For each={filteredTimelineEntries()}>
                        {(entry) => (
                          <article id={entry.id} class="cr-dossier-card">
                            <div class="cr-dossier-grid">
                              <div>
                                <span class="cr-kicker">{entry.dayBadge}</span>
                                <h2>{entry.title}</h2>
                                <p>
                                  <strong>{entry.dateLabel}</strong>
                                </p>
                                <p>{entry.summary}</p>
                                <Show when={entry.pebbleNote}>
                                  <p>
                                    <i class="ph-duotone ph-paw-print" aria-hidden="true" />{' '}
                                    <strong>{enc().timelinePebbleLabel}</strong> {entry.pebbleNote}
                                  </p>
                                </Show>
                                <div class="cr-btn-row">
                                  <a href={entry.chapterUrl} class="cr-btn cr-btn-primary">
                                    <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                                    <span>{enc().timelineReadChapterBtn}</span>
                                  </a>
                                </div>
                              </div>
                              <figure class="cr-media-frame" style={{ margin: '0' }}>
                                <img
                                  src={entry.imageUrl}
                                  alt={entry.imageAlt}
                                  width="1200"
                                  height="675"
                                  loading="lazy"
                                />
                                <figcaption class="cr-caption">{entry.dateLabel}</figcaption>
                              </figure>
                            </div>
                          </article>
                        )}
                      </For>
                    </div>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 6: TREES, WILD PANTRY & PEBBLE (`/about/field-guide`)
               * ============================================================ */}
              <Show when={currentPath() === '/about/field-guide'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-tree-evergreen" aria-hidden="true" />
                      <span>{enc().fieldGuideKicker}</span>
                    </span>
                    <h1>{enc().fieldGuideHeading}</h1>
                    <p class="cr-lead">{enc().fieldGuideLead}</p>

                    {/* Foundational Homestead Trees */}
                    <div
                      id={enc().fieldGuideTreesId}
                      style={{ 'margin-block-start': '2rem', 'scroll-margin-top': '5.5rem' }}
                    >
                      <h2>{enc().fieldGuideTreesHeading}</h2>
                      <p class="cr-lead">{enc().fieldGuideTreesLead}</p>
                      <div class="cr-grid-2" style={{ 'margin-block-start': '1rem' }}>
                        <For each={enc().fieldGuideTrees}>
                          {(tree) => (
                            <article id={tree.id} class="cr-card">
                              <div class="cr-card-body">
                                <span class="cr-kicker">
                                  <i class="ph-duotone ph-tree-evergreen" aria-hidden="true" />
                                  <span>{tree.badge}</span>
                                </span>
                                <h3>{tree.name}</h3>
                                <p>
                                  <em>{tree.latinOrLocalName}</em>
                                </p>
                                <p>{tree.summary}</p>
                                <p style={{ 'margin-bottom': '0' }}>
                                  <strong>{tree.homesteadUseLabel}</strong> {tree.homesteadUse}
                                </p>
                              </div>
                            </article>
                          )}
                        </For>
                      </div>
                    </div>

                    {/* Wild Pantry Staples */}
                    <div
                      id={enc().fieldGuidePantryId}
                      style={{
                        'margin-block-start': '3rem',
                        'padding-block-start': '2.25rem',
                        'border-block-start': '1px solid var(--cr-border)',
                        'scroll-margin-top': '5.5rem'
                      }}
                    >
                      <h2>{enc().fieldGuidePantryHeading}</h2>
                      <p class="cr-lead">{enc().fieldGuidePantryLead}</p>
                      <div class="cr-grid-3" style={{ 'margin-block-start': '1rem' }}>
                        <For each={enc().fieldGuidePantry}>
                          {(item) => (
                            <article id={item.id} class="cr-card">
                              <div class="cr-card-body">
                                <span class="cr-kicker">
                                  <i class="ph-duotone ph-leaf" aria-hidden="true" />
                                  <span>{item.badge}</span>
                                </span>
                                <h3>{item.name}</h3>
                                <p>
                                  <em>{item.latinOrLocalName}</em>
                                </p>
                                <p>{item.summary}</p>
                                <p style={{ 'margin-bottom': '0' }}>
                                  <strong>{item.homesteadUseLabel}</strong> {item.homesteadUse}
                                </p>
                              </div>
                            </article>
                          )}
                        </For>
                      </div>
                    </div>

                    {/* Pebble's Real Neotoma cinerea Biology */}
                    <div
                      id={enc().fieldGuideWoodratId}
                      style={{
                        'margin-block-start': '3rem',
                        'padding-block-start': '2.25rem',
                        'border-block-start': '1px solid var(--cr-border)',
                        'scroll-margin-top': '5.5rem'
                      }}
                    >
                      <span class="cr-kicker">
                        <i class="ph-duotone ph-paw-print" aria-hidden="true" />
                        <span>{enc().fieldGuideWoodratKicker}</span>
                      </span>
                      <h2>{enc().fieldGuideWoodratHeading}</h2>
                      <p class="cr-lead">{enc().fieldGuideWoodratLead}</p>

                      <figure class="cr-media-frame" style={{ 'margin-block': '1.5rem 2rem' }}>
                        <img
                          src={PLATES.sepFrostPebble}
                          alt={enc().fieldGuideWoodratImgAlt}
                          width="1200"
                          height="675"
                          loading="lazy"
                        />
                        <figcaption class="cr-caption">{enc().fieldGuideWoodratCaption}</figcaption>
                      </figure>

                      <div class="cr-grid-2">
                        <For each={enc().fieldGuideWoodratFacts}>
                          {(fact) => (
                            <article class="cr-card">
                              <div class="cr-card-body">
                                <h3>
                                  <i class="ph-duotone ph-paw-print" aria-hidden="true" />{' '}
                                  {fact.title}
                                </h3>
                                <p style={{ 'margin-bottom': '0' }}>{fact.detail}</p>
                              </div>
                            </article>
                          )}
                        </For>
                      </div>
                    </div>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 7: SIX-HANDED WORKSHOP (`/about/crafts`) — TRUE 16:9
               * ============================================================ */}
              <Show when={currentPath() === '/about/crafts'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-hammer" aria-hidden="true" />
                      <span>{enc().craftsKicker}</span>
                    </span>
                    <h1>{enc().craftsHeading}</h1>
                    <p class="cr-lead">{enc().craftsLead}</p>

                    <div class="cr-dossier-stack">
                      <For each={enc().craftCards}>
                        {(craft) => (
                          <article id={craft.id} class="cr-dossier-card">
                            <div class="cr-dossier-grid">
                              <div>
                                <span class="cr-kicker">{craft.badge}</span>
                                <h2>{craft.title}</h2>
                                <p>
                                  <strong>{enc().craftsProblemLabel}</strong> {craft.problemSolved}
                                </p>
                                <p>
                                  <strong>{enc().craftsMethodLabel}</strong> {craft.materialsAndMethod}
                                </p>
                                <div class="cr-btn-row">
                                  <a href={craft.chapterUrl} class="cr-btn cr-btn-primary">
                                    <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                                    <span>{enc().craftsReadBtn}</span>
                                  </a>
                                </div>
                              </div>
                              <figure class="cr-media-frame" style={{ margin: '0' }}>
                                <img
                                  src={craft.imageUrl}
                                  alt={craft.imageAlt}
                                  width="1200"
                                  height="675"
                                  loading="lazy"
                                />
                                <figcaption class="cr-caption">{craft.title}</figcaption>
                              </figure>
                            </div>
                          </article>
                        )}
                      </For>
                    </div>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 8: PACKS & UNTOUCHED $412 (`/about/gear`) — TRUE 16:9
               * ============================================================ */}
              <Show when={currentPath() === '/about/gear'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-backpack" aria-hidden="true" />
                      <span>{enc().gearKicker}</span>
                    </span>
                    <h1>{enc().gearHeading}</h1>
                    <p class="cr-lead">{enc().gearLead}</p>

                    <div class="cr-dossier-stack">
                      <For each={enc().gearCards}>
                        {(gear) => (
                          <article id={gear.id} class="cr-dossier-card">
                            <div class="cr-dossier-grid">
                              <div>
                                <span class="cr-kicker">{gear.carrierBadge}</span>
                                <h2>{gear.title}</h2>
                                <p>{gear.summary}</p>
                                <h3>{enc().gearContentsHeading}</h3>
                                <ul style={{ 'margin-bottom': '0' }}>
                                  <For each={gear.itemsList}>{(line) => <li>{line}</li>}</For>
                                </ul>
                              </div>
                              <figure class="cr-media-frame" style={{ margin: '0' }}>
                                <img
                                  src={gear.imageUrl}
                                  alt={gear.imageAlt}
                                  width="1200"
                                  height="675"
                                  loading="lazy"
                                />
                                <figcaption class="cr-caption">{gear.carrierBadge}</figcaption>
                              </figure>
                            </div>
                          </article>
                        )}
                      </For>
                    </div>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 9: THE TRIPLETS PACK SUMMARY (`/triplets`)
               * ============================================================ */}
              <Show when={currentPath() === '/triplets'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-users-three" aria-hidden="true" />
                      <span>{t().tripletsPageKicker}</span>
                    </span>
                    <h1>{t().tripletsPageHeading}</h1>
                    <p class="cr-lead">{t().tripletsPageLead}</p>

                    <figure class="cr-media-frame" style={{ 'margin-block': '1.5rem 2.25rem' }}>
                      <img
                        src={PLATES.dayTwoPool}
                        alt={t().tripletsHeroAlt}
                        width="1200"
                        height="675"
                      />
                      <figcaption class="cr-caption">{t().tripletsHeroCaption}</figcaption>
                    </figure>

                    <div class="cr-grid-3">
                      <For each={t().triplets}>
                        {(triplet) => (
                          <article
                            id={`pack-${triplet.id}`}
                            class="cr-card"
                            style={{ 'scroll-margin-top': '5.5rem' }}
                          >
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
                                <For each={triplet.wildernessSkills}>
                                  {(skill) => <li>{skill}</li>}
                                </For>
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
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 10: SHELTER & FORAGE (`/shelters`)
               * ============================================================ */}
              <Show when={currentPath() === '/shelters'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-campfire" aria-hidden="true" />
                      <span>{t().sheltersPageKicker}</span>
                    </span>
                    <h1>{t().sheltersPageHeading}</h1>
                    <p class="cr-lead">{t().sheltersPageLead}</p>
                    {renderShelterExplorer()}
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 11: STORY CROSSROADS (`/crossroads`) — 3 DIAMONDS
               * ============================================================ */}
              <Show when={currentPath() === '/crossroads'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <div id="june-footholds" style={{ 'scroll-margin-top': '5.5rem' }}>
                      <span class="cr-kicker">
                        <i class="ph-duotone ph-signpost" aria-hidden="true" />
                        <span>{t().crossroadsPageKicker}</span>
                      </span>
                      <h1>{t().crossroadsPageHeading}</h1>
                      <p class="cr-lead">{t().crossroadsPageLead}</p>
                      <div class="cr-btn-row" style={{ 'margin-block': '1.25rem 2rem' }}>
                        <a href={`${BOOK_BASE}/e001/c002/p001`} class="cr-btn cr-btn-primary">
                          <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                          <span>{t().crossroadsDecisionBtn}</span>
                        </a>
                        <a href="/crossroads/builder" class="cr-btn">
                          <i class="ph-duotone ph-git-fork" aria-hidden="true" />
                          <span>{enc().sidebarNavBuilder}</span>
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
                        'scroll-margin-top': '5.5rem'
                      }}
                    >
                      <span class="cr-kicker">
                        <i class="ph-duotone ph-hammer" aria-hidden="true" />
                        <span>{t().augustCrossroadsKicker}</span>
                      </span>
                      <h2>{t().augustCrossroadsHeading}</h2>
                      <p class="cr-lead">{t().augustCrossroadsLead}</p>
                      <div style={{ 'margin-block': '1.25rem 2rem' }}>
                        <a href={`${BOOK_BASE}/e001/c006/p001`} class="cr-btn cr-btn-primary">
                          <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                          <span>{t().augustDecisionBtn}</span>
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
                        'scroll-margin-top': '5.5rem'
                      }}
                    >
                      <span class="cr-kicker">
                        <i class="ph-duotone ph-snowflake" aria-hidden="true" />
                        <span>{a().autumnCrossroadsKicker}</span>
                      </span>
                      <h2>{a().autumnCrossroadsHeading}</h2>
                      <p class="cr-lead">{a().autumnCrossroadsLead}</p>
                      <div class="cr-btn-row" style={{ 'margin-block': '1.25rem 2rem' }}>
                        <a href={`${BOOK_BASE}/e002/c002/p001`} class="cr-btn cr-btn-primary">
                          <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                          <span>{a().autumnDecisionBtn}</span>
                        </a>
                        <a href="/crossroads/builder" class="cr-btn">
                          <i class="ph-duotone ph-git-fork" aria-hidden="true" />
                          <span>{enc().sidebarNavBuilder}</span>
                        </a>
                      </div>
                      {renderAutumnCraftsGrid()}
                    </div>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 12: INTERACTIVE 27-HOMESTEAD PLANNER (`/crossroads/builder`)
               * ============================================================ */}
              <Show when={currentPath() === '/crossroads/builder'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-git-fork" aria-hidden="true" />
                      <span>{enc().builderKicker}</span>
                    </span>
                    <h1>{enc().builderHeading}</h1>
                    <p class="cr-lead">{enc().builderLead}</p>

                    {/* Step 1: June Foothold */}
                    <div
                      id="builder-step-june"
                      class="cr-builder-step"
                      style={{ 'margin-block-start': '2rem', 'scroll-margin-top': '5.5rem' }}
                    >
                      <h2>{enc().builderStep1Heading}</h2>
                      <div class="cr-grid-3">
                        <For each={t().footholds}>
                          {(foothold, idx) => (
                            <button
                              type="button"
                              class="cr-builder-option"
                              aria-pressed={builderFootholdIdx() === idx() ? 'true' : 'false'}
                              onClick={() => setBuilderFootholdIdx(idx())}
                            >
                              <img
                                src={foothold.imageUrl}
                                alt={foothold.imageAlt}
                                width="1200"
                                height="675"
                                loading="lazy"
                                class="cr-widescreen-img"
                              />
                              <div class="cr-card-body">
                                <span class="cr-kicker">
                                  {builderFootholdIdx() === idx()
                                    ? enc().builderSelectedBadge
                                    : enc().builderChooseBadge}
                                </span>
                                <h3>{foothold.title}</h3>
                                <p style={{ 'margin-bottom': '0' }}>{foothold.shelterStrategy}</p>
                              </div>
                            </button>
                          )}
                        </For>
                      </div>
                    </div>

                    {/* Step 2: August Homestead Craft */}
                    <div
                      id="builder-step-august"
                      class="cr-builder-step"
                      style={{ 'scroll-margin-top': '5.5rem' }}
                    >
                      <h2>{enc().builderStep2Heading}</h2>
                      <div class="cr-grid-3">
                        <For each={t().augustCrafts}>
                          {(craft, idx) => (
                            <button
                              type="button"
                              class="cr-builder-option"
                              aria-pressed={builderAugustIdx() === idx() ? 'true' : 'false'}
                              onClick={() => setBuilderAugustIdx(idx())}
                            >
                              <img
                                src={craft.imageUrl}
                                alt={craft.imageAlt}
                                width="1200"
                                height="675"
                                loading="lazy"
                                class="cr-widescreen-img"
                              />
                              <div class="cr-card-body">
                                <span class="cr-kicker">
                                  {builderAugustIdx() === idx()
                                    ? enc().builderSelectedBadge
                                    : enc().builderChooseBadge}
                                </span>
                                <h3>{craft.title}</h3>
                                <p style={{ 'margin-bottom': '0' }}>{craft.preservedStores}</p>
                              </div>
                            </button>
                          )}
                        </For>
                      </div>
                    </div>

                    {/* Step 3: October Winterization Craft */}
                    <div
                      id="builder-step-october"
                      class="cr-builder-step"
                      style={{ 'scroll-margin-top': '5.5rem' }}
                    >
                      <h2>{enc().builderStep3Heading}</h2>
                      <div class="cr-grid-3">
                        <For each={a().autumnCrafts}>
                          {(craft, idx) => (
                            <button
                              type="button"
                              class="cr-builder-option"
                              aria-pressed={builderOctoberIdx() === idx() ? 'true' : 'false'}
                              onClick={() => setBuilderOctoberIdx(idx())}
                            >
                              <img
                                src={craft.imageUrl}
                                alt={craft.imageAlt}
                                width="1200"
                                height="675"
                                loading="lazy"
                                class="cr-widescreen-img"
                              />
                              <div class="cr-card-body">
                                <span class="cr-kicker">
                                  {builderOctoberIdx() === idx()
                                    ? enc().builderSelectedBadge
                                    : enc().builderChooseBadge}
                                </span>
                                <h3>{craft.title}</h3>
                                <p style={{ 'margin-bottom': '0' }}>{craft.preservedStores}</p>
                              </div>
                            </button>
                          )}
                        </For>
                      </div>
                    </div>

                    {/* Live First-Snow Homestead Snapshot (`1..27`) */}
                    <section
                      id="homestead-combination-result"
                      class="cr-builder-result"
                      aria-live="polite"
                      style={{ 'scroll-margin-top': '5.5rem' }}
                    >
                      <div class="cr-grid-2" style={{ 'align-items': 'center' }}>
                        <div>
                          <span class="cr-kicker">
                            <i class="ph-duotone ph-snowflake" aria-hidden="true" />
                            <span>
                              {enc().builderResultKickerPrefix}
                              {activeCombinationNumber()} {enc().builderResultOf27}
                            </span>
                          </span>
                          <h2>{enc().builderResultHeading}</h2>
                          <p>
                            <strong>{enc().builderSnowRoofLabel}</strong>{' '}
                            {selectedFoothold().title} — {selectedFoothold().shelterStrategy}
                          </p>
                          <p>
                            <strong>{enc().builderWinterLarderLabel}</strong>{' '}
                            {selectedAugustCraft().title} — {selectedAugustCraft().preservedStores}
                          </p>
                          <p>
                            <strong>{enc().builderEveningWarmthLabel}</strong>{' '}
                            {selectedOctoberCraft().title} — {selectedOctoberCraft().preservedStores}
                          </p>
                          <p>
                            <i class="ph-duotone ph-paw-print" aria-hidden="true" />{' '}
                            <strong>{enc().builderPebblePerchLabel}</strong>{' '}
                            {enc().builderPebblePerchNotes[builderFootholdIdx()]}
                          </p>
                          <div class="cr-btn-row">
                            <a
                              href={selectedFoothold().bookRouteUrl}
                              class="cr-btn cr-btn-primary"
                            >
                              <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                              <span>{enc().builderStartEp1Btn}</span>
                            </a>
                            <a href={selectedOctoberCraft().bookRouteUrl} class="cr-btn">
                              <i class="ph-duotone ph-snowflake" aria-hidden="true" />
                              <span>{enc().builderStartEp2Btn}</span>
                            </a>
                          </div>
                        </div>

                        <figure class="cr-media-frame" style={{ margin: '0' }}>
                          <img
                            src={PLATES.novFirstSnow}
                            alt={enc().galleryPlates[enc().galleryPlates.length - 1].imageAlt}
                            width="1200"
                            height="675"
                          />
                          <figcaption class="cr-caption">
                            {selectedFoothold().title} + {selectedAugustCraft().title} +{' '}
                            {selectedOctoberCraft().title}
                          </figcaption>
                        </figure>
                      </div>
                    </section>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 13: RAIN, SNOW & MILKY WAY NIGHTS (`/sky-and-seasons`)
               * ============================================================ */}
              <Show when={currentPath() === '/sky-and-seasons'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-cloud-rain" aria-hidden="true" />
                      <span>{t().skyPageKicker}</span>
                    </span>
                    <h1>{t().skyPageHeading}</h1>
                    <p class="cr-lead">{t().skyPageLead}</p>

                    <figure class="cr-media-frame" style={{ 'margin-block': '1.5rem 2.25rem' }}>
                      <img
                        src={PLATES.milkyWay}
                        alt={t().homeSkyImgAlt}
                        width="1200"
                        height="675"
                      />
                      <figcaption class="cr-caption">{t().skyPageCaption}</figcaption>
                    </figure>

                    <div class="cr-grid-3">
                      <article id="sky-rain" class="cr-card" style={{ 'scroll-margin-top': '5.5rem' }}>
                        <div class="cr-card-body">
                          <span class="cr-kicker">
                            <i class="ph-duotone ph-cloud-rain" aria-hidden="true" />
                            <span>{t().skyCard1Kicker}</span>
                          </span>
                          <h2>{t().skyCard1Title}</h2>
                          <p>{t().skyCard1Body}</p>
                        </div>
                      </article>

                      <article id="sky-snow" class="cr-card" style={{ 'scroll-margin-top': '5.5rem' }}>
                        <div class="cr-card-body">
                          <span class="cr-kicker">
                            <i class="ph-duotone ph-snowflake" aria-hidden="true" />
                            <span>{t().skyCard2Kicker}</span>
                          </span>
                          <h2>{t().skyCard2Title}</h2>
                          <p>{t().skyCard2Body}</p>
                        </div>
                      </article>

                      <article id="sky-stars" class="cr-card" style={{ 'scroll-margin-top': '5.5rem' }}>
                        <div class="cr-card-body">
                          <span class="cr-kicker">
                            <i class="ph-duotone ph-moon" aria-hidden="true" />
                            <span>{t().skyCard3Kicker}</span>
                          </span>
                          <h2>{t().skyCard3Title}</h2>
                          <p>{t().skyCard3Body}</p>
                        </div>
                      </article>
                    </div>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 14: 1975 SONGBOOK (`/songbook`)
               * ============================================================ */}
              <Show when={currentPath() === '/songbook'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-music-notes" aria-hidden="true" />
                      <span>{t().songbookPageKicker}</span>
                    </span>
                    <h1>{t().songbookPageHeading}</h1>
                    <p class="cr-lead">{t().songbookPageLead}</p>
                    <div class="cr-btn-row" style={{ 'margin-block': '0.5rem 1.75rem' }}>
                      <a href="/songbook/instruments" class="cr-btn">
                        <i class="ph-duotone ph-guitar" aria-hidden="true" />
                        <span>{enc().sidebarNavInstruments}</span>
                      </a>
                    </div>
                    {renderSongbookDeck()}
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 15: INSTRUMENTS & SNOW ACOUSTICS (`/songbook/instruments`)
               * ============================================================ */}
              <Show when={currentPath() === '/songbook/instruments'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-guitar" aria-hidden="true" />
                      <span>{enc().instrumentsKicker}</span>
                    </span>
                    <h1>{enc().instrumentsHeading}</h1>
                    <p class="cr-lead">{enc().instrumentsLead}</p>

                    <div class="cr-dossier-stack">
                      <For each={enc().instrumentCards}>
                        {(inst) => (
                          <article id={inst.id} class="cr-dossier-card">
                            <div class="cr-dossier-grid">
                              <div>
                                <span class="cr-kicker">{inst.badge}</span>
                                <h2>{inst.name}</h2>
                                <p>
                                  <strong>{enc().instrumentsPlayerLabel}</strong>{' '}
                                  {inst.playerAndTuning}
                                </p>
                                <p>{inst.constructionAndTone}</p>
                                <p style={{ 'margin-bottom': '0' }}>
                                  <strong>{enc().instrumentsStoryLabel}</strong> {inst.storyRole}
                                </p>
                              </div>
                              <figure class="cr-media-frame" style={{ margin: '0' }}>
                                <img
                                  src={inst.imageUrl}
                                  alt={inst.imageAlt}
                                  width="1200"
                                  height="675"
                                  loading="lazy"
                                />
                                <figcaption class="cr-caption">{inst.name}</figcaption>
                              </figure>
                            </div>
                          </article>
                        )}
                      </For>
                    </div>

                    <div
                      id={enc().acousticsSectionId}
                      style={{
                        'margin-block-start': '3rem',
                        'padding-block-start': '2.25rem',
                        'border-block-start': '1px solid var(--cr-border)',
                        'scroll-margin-top': '5.5rem'
                      }}
                    >
                      <h2>{enc().acousticsHeading}</h2>
                      <div class="cr-grid-2" style={{ 'margin-block-start': '1rem' }}>
                        <article class="cr-card">
                          <div class="cr-card-body">
                            <h3>
                              <i class="ph-duotone ph-cloud-rain" aria-hidden="true" />{' '}
                              {enc().acousticsRainTitle}
                            </h3>
                            <p style={{ 'margin-bottom': '0' }}>{enc().acousticsRainBody}</p>
                          </div>
                        </article>
                        <article class="cr-card">
                          <div class="cr-card-body">
                            <h3>
                              <i class="ph-duotone ph-snowflake" aria-hidden="true" />{' '}
                              {enc().acousticsSnowTitle}
                            </h3>
                            <p style={{ 'margin-bottom': '0' }}>{enc().acousticsSnowBody}</p>
                          </div>
                        </article>
                      </div>
                    </div>
                  </div>
                </section>
              </Show>

              {/* ============================================================
               * ROUTE 16: 25-PLATE WIDESCREEN GALLERY (`/gallery`) + LIGHTBOX
               * ============================================================ */}
              <Show when={currentPath() === '/gallery'}>
                <section class="cr-section">
                  <div class="cr-main-inner">
                    <span class="cr-kicker">
                      <i class="ph-duotone ph-images" aria-hidden="true" />
                      <span>{enc().galleryKicker}</span>
                    </span>
                    <h1>{enc().galleryHeading}</h1>
                    <p class="cr-lead">{enc().galleryLead}</p>

                    <div class="cr-filter-bar" role="group" aria-label={enc().galleryFilterAria}>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={galleryFilter() === 'all' ? 'true' : 'false'}
                        onClick={() => setGalleryFilter('all')}
                      >
                        {enc().galleryFilterAll}
                      </button>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={galleryFilter() === 'june' ? 'true' : 'false'}
                        onClick={() => setGalleryFilter('june')}
                      >
                        {enc().galleryFilterJune}
                      </button>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={galleryFilter() === 'july' ? 'true' : 'false'}
                        onClick={() => setGalleryFilter('july')}
                      >
                        {enc().galleryFilterJuly}
                      </button>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={galleryFilter() === 'august' ? 'true' : 'false'}
                        onClick={() => setGalleryFilter('august')}
                      >
                        {enc().galleryFilterAugust}
                      </button>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={galleryFilter() === 'october' ? 'true' : 'false'}
                        onClick={() => setGalleryFilter('october')}
                      >
                        {enc().galleryFilterOctober}
                      </button>
                      <button
                        type="button"
                        class="cr-filter-chip"
                        aria-pressed={galleryFilter() === 'snow' ? 'true' : 'false'}
                        onClick={() => setGalleryFilter('snow')}
                      >
                        {enc().galleryFilterSnow}
                      </button>
                    </div>

                    <div class="cr-grid-2">
                      <For each={filteredGalleryPlates()}>
                        {(plate) => (
                          <article id={plate.id} class="cr-card">
                            <div>
                              <img
                                src={plate.imageUrl}
                                alt={plate.imageAlt}
                                width="1200"
                                height="675"
                                loading="lazy"
                                class="cr-widescreen-img"
                              />
                              <div class="cr-card-body">
                                <span class="cr-kicker">{plate.badge}</span>
                                <h2>{plate.title}</h2>
                                <p style={{ 'margin-bottom': '0' }}>{plate.caption}</p>
                              </div>
                            </div>
                            <div class="cr-card-footer">
                              <div class="cr-btn-row" style={{ 'margin-block-start': '0' }}>
                                <button
                                  type="button"
                                  class="cr-btn cr-btn-primary"
                                  onClick={() => openGalleryLightbox(plate)}
                                >
                                  <i class="ph-bold ph-magnifying-glass-plus" aria-hidden="true" />
                                  <span>{enc().galleryZoomBtn}</span>
                                </button>
                                <a href={plate.chapterUrl} class="cr-btn">
                                  <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                                  <span>{enc().galleryReadChapterBtn}</span>
                                </a>
                              </div>
                            </div>
                          </article>
                        )}
                      </For>
                    </div>

                    {/* Native Accessible `<dialog>` Full-Resolution 16:9 Lightbox */}
                    <dialog
                      ref={(el) => {
                        lightboxDialogRef = el;
                      }}
                      class="cr-lightbox"
                      aria-label={lightboxPlate()?.title || enc().galleryHeading}
                      onClose={() => setLightboxPlate(null)}
                      onClick={(ev) => {
                        if (ev.target === lightboxDialogRef) {
                          closeGalleryLightbox();
                        }
                      }}
                    >
                      <Show when={lightboxPlate()}>
                        {(active) => (
                          <div>
                            <img
                              src={active().imageUrl}
                              alt={active().imageAlt}
                              width="1200"
                              height="675"
                              class="cr-widescreen-img"
                            />
                            <div class="cr-card-body">
                              <span class="cr-kicker">{active().badge}</span>
                              <h2>{active().title}</h2>
                              <p>{active().caption}</p>
                              <div class="cr-btn-row">
                                <a href={active().chapterUrl} class="cr-btn cr-btn-primary">
                                  <i class="ph-duotone ph-book-open-text" aria-hidden="true" />
                                  <span>{enc().galleryReadChapterBtn}</span>
                                </a>
                                <button
                                  type="button"
                                  class="cr-btn"
                                  onClick={closeGalleryLightbox}
                                >
                                  <i class="ph-bold ph-x" aria-hidden="true" />
                                  <span>{enc().galleryCloseModalBtn}</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        )}
                      </Show>
                    </dialog>
                  </div>
                </section>
              </Show>
            </Show>
          </main>

          {/* Global Ecosystem Footer & Mandatory Fictitious Persons & Entities Disclaimer */}
          <footer class="cr-footer">
            <div class={showInteriorSidebar() ? 'cr-main-inner' : 'cr-container'}>
              <div class="cr-grid-2">
                <div>
                  <h2 style={{ 'font-size': '1.15rem' }}>{t().footerHeading}</h2>
                  <p>{t().footerCreditText}</p>
                  <ul class="cr-pill-list">
                    <li>
                      <a href={BOOK_BASE} class="cr-pill">
                        <i class="ph-duotone ph-books" aria-hidden="true" /> {t().footerPillBook}
                      </a>
                    </li>
                    <li>
                      <a href={MUSIC_BASE} class="cr-pill">
                        <i class="ph-duotone ph-headphones" aria-hidden="true" />{' '}
                        {t().footerPillMusic}
                      </a>
                    </li>
                    <li>
                      <a href={LORE_BASE} class="cr-pill">
                        <i class="ph-duotone ph-compass" aria-hidden="true" /> {t().footerPillLore}
                      </a>
                    </li>
                    <li>
                      <a href={BACKSTAGE_BASE} class="cr-pill">
                        <i class="ph-duotone ph-film-slate" aria-hidden="true" />{' '}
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
      </div>
    </div>
  );
}
