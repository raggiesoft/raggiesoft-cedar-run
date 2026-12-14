/**
 * @license MIT
 * ============================================================================
 * src/data/cedarRunI18nTypes.ts — 9-Language Schema, English Variants & Valdauràn
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL MULTILINGUAL ARCHITECTURE GUIDE):
 *   What is this file?
 *     This module defines the TypeScript data blueprint (`CedarRunLocalePack`)
 *     for localizing 100% of the Cedar Run Wilderness World Guide across all
 *     nine languages of the RaggieSoft Consumer & Creative Network:
 *       1. `en-us`       — English (United States) [Default canonical root]
 *       2. `x-valdauran` — Valdauràn (6-rule Alpine Romance conlang, grave accents only)
 *       3. `fr-ca`       — Français (Canada)
 *       4. `en-gb`       — English (United Kingdom)
 *       5. `en-ca`       — English (Canada)
 *       6. `de`          — Deutsch
 *       7. `fr`          — Français (Europe)
 *       8. `cs`          — Čeština
 *       9. `la`          — Latina (Romana — Classical Roman Latin)
 *
 *   How Slug-Free `.raggiesoft.com` Language Synchronization Works:
 *     - Public URLs NEVER carry `/en-us/` or `/fr-ca/` prefixes (`/shelters` is
 *       always `/shelters` in every language!).
 *     - Instead, the visitor's chosen language is stored in the shared first-party
 *       cookie `rs_valdaura_locale` on `Domain=.raggiesoft.com`.
 *     - On initial request, Nginx maps `rs_valdaura_locale` (or `?lang=<code>`)
 *       straight to pre-rendered `dist/_locales/<code>/...` HTML in microseconds.
 *     - Once hydrated in the browser, SolidJS listens for `rs:locale-change`
 *       events fired by the shared RaggieSoft Network Bar flag selector and
 *       swaps every heading, tab, card, button, and caption instantaneously
 *       with zero page reload!
 * ============================================================================
 */

import {
  CDN_BASE,
  BOOK_BASE,
  type RouteMeta,
  type TripletProfile,
  type ShelterStage,
  type CrossroadsFoothold,
  type SongbookEntry
} from './cedarRunData';

/**
 * Union type of all 9 canonical language codes supported across `raggiesoft.com`
 * and every `*.raggiesoft.com` consumer/creative subdomain.
 */
export type LocaleCode =
  | 'en-us'
  | 'x-valdauran'
  | 'fr-ca'
  | 'en-gb'
  | 'en-ca'
  | 'de'
  | 'fr'
  | 'cs'
  | 'la';

/**
 * Runtime array of supported locale codes used by both `scripts/prerender.mjs`
 * (to build `dist/_locales/<code>/`) and client-side cookie validation.
 */
export const SUPPORTED_CEDAR_RUN_LOCALES: readonly LocaleCode[] = [
  'en-us',
  'x-valdauran',
  'fr-ca',
  'en-gb',
  'en-ca',
  'de',
  'fr',
  'cs',
  'la'
] as const;

/**
 * Describes one of the three August homestead craft options from Split 2
 * (`august-larder-and-craft-2000`), pairing with Split 1's 3 shelter footholds
 * to form 9 distinct summer homestead combinations.
 */
export interface AugustCraftOption {
  id: string;
  badge: string;
  title: string;
  summary: string;
  preservedStores: string;
  bookRouteUrl: string;
  imageUrl: string;
  imageAlt: string;
}

/**
 * Complete strongly typed translation bundle for one language on `cedarrun.raggiesoft.com`.
 * Because TypeScript checks every single key at compile time, it is impossible
 * to ship a new language missing a button label, route description, or disclaimer!
 */
export interface CedarRunLocalePack {
  code: LocaleCode;
  htmlLang: string;
  ogLocale: string;
  nativeName: string;
  /** True ONLY for `x-valdauran` so browser auto-translate never corrupts Valdauràn spelling */
  suppressTranslate?: boolean;

  // Global Chrome, Skip Link, Header & Sky Switcher
  skipLink: string;
  brandHomeAria: string;
  brandTitle: string;
  brandSub: string;
  brandEmblemAlt: string;
  menuOpenLabel: string;
  menuCloseLabel: string;
  sectionsNavAria: string;
  skyGroupAria: string;
  skyAuto: string;
  skyDaylight: string;
  skyNight: string;

  // SEO Routes (`/` through `/songbook`) & 404 Metadata
  routes: RouteMeta[];
  notFoundSeoTitle: string;
  notFoundSeoDescription: string;
  notFoundKicker: string;
  notFoundHeading: string;
  notFoundLead: string;
  notFoundBtnHome: string;
  notFoundBtnBook: string;
  notFoundBtnMusic: string;

  // Shared Reusable Component Labels (Shelter Explorer, Crossroads Cards, Songbook Deck)
  shelterTablistAria: string;
  shelterMaterialsHeading: string;
  shelterRainLabel: string;
  shelterStagePrefix: string;

  footholdTerrainLabel: string;
  footholdShelterLabel: string;
  footholdFoodLabel: string;
  footholdRainLabel: string;
  footholdReadBtn: string;

  augustCraftPreservedLabel: string;
  augustCraftReadBtn: string;

  songbookTablistAria: string;
  songTrackPrefix: string;
  songFeelLabel: string;
  songArrangementLabel: string;
  songReadChapterBtn: string;
  songListeningRoomBtn: string;
  songLyricHeading: string;
  /** Polite companion note shown above original English campfire lyrics on non-English locales */
  songOriginalProseNotice?: string;

  // Route 1: Home (`/`)
  homeHeroKicker: string;
  homeHeroTitle: string;
  homeHeroLead: string;
  homeHeroCtaRead: string;
  homeHeroCtaCrossroads: string;
  homeHeroCtaMusic: string;
  homeHeroCoverAlt: string;
  homeHeroCaption: string;

  homeTripletsKicker: string;
  homeTripletsHeading: string;
  homeTripletsLead: string;
  homeTripletVoiceLabel: string;
  homeTripletPackLink: string;

  homeCrossroadsKicker: string;
  homeCrossroadsHeading: string;
  homeCrossroadsLead: string;

  homeShelterKicker: string;
  homeShelterHeading: string;
  homeShelterLead: string;

  homeSkyKicker: string;
  homeSkyHeading: string;
  homeSkyPara1: string;
  homeSkyPara2: string;
  homeSkyCta: string;
  homeSkyImgAlt: string;
  homeSkyCaption: string;

  homeSongbookKicker: string;
  homeSongbookHeading: string;
  homeSongbookLead: string;

  // Route 2: The Triplets (`/triplets`)
  tripletsPageKicker: string;
  tripletsPageHeading: string;
  tripletsPageLead: string;
  tripletsHeroAlt: string;
  tripletsHeroCaption: string;
  tripletSpotLabel: string;
  tripletPackLabel: string;
  tripletSkillsHeading: string;
  tripletHarmonyLabel: string;
  triplets: TripletProfile[];

  // Route 3: Shelters (`/shelters`)
  sheltersPageKicker: string;
  sheltersPageHeading: string;
  sheltersPageLead: string;
  shelterStages: ShelterStage[];

  // Route 4: Story Crossroads (`/crossroads`)
  crossroadsPageKicker: string;
  crossroadsPageHeading: string;
  crossroadsPageLead: string;
  crossroadsDecisionBtn: string;
  footholds: CrossroadsFoothold[];
  augustCrossroadsKicker: string;
  augustCrossroadsHeading: string;
  augustCrossroadsLead: string;
  augustDecisionBtn: string;
  augustCrafts: AugustCraftOption[];

  // Route 5: Sky & Seasons (`/sky-and-seasons`)
  skyPageKicker: string;
  skyPageHeading: string;
  skyPageLead: string;
  skyPageCaption: string;
  skyCard1Kicker: string;
  skyCard1Title: string;
  skyCard1Body: string;
  skyCard2Kicker: string;
  skyCard2Title: string;
  skyCard2Body: string;
  skyCard3Kicker: string;
  skyCard3Title: string;
  skyCard3Body: string;

  // Route 6: 1975 Songbook (`/songbook`)
  songbookPageKicker: string;
  songbookPageHeading: string;
  songbookPageLead: string;
  songs: SongbookEntry[];

  // Global Footer & Legal Disclaimers
  footerHeading: string;
  footerCreditText: string;
  footerPillBook: string;
  footerPillMusic: string;
  footerPillLore: string;
  footerPillBackstage: string;
  footerLicenseLabel: string;
  footerLicenseBodyBeforeMit: string;
  footerLicenseBodyBetween: string;
  footerLicenseBodyCommercialPrefix: string;
  footerLicenseBodyAfter: string;
  footerGovernanceLabel: string;
  footerPrivacy: string;
  footerTerms: string;
  footerAiGovernance: string;
  footerDisclaimerAria: string;
  footerDisclaimerLabel: string;
  footerDisclaimerBody: string;
}

/**
 * Checks whether a candidate string is one of our 9 valid `LocaleCode` values.
 */
export function isSupportedLocaleCode(raw: string | null | undefined): raw is LocaleCode {
  if (!raw) return false;
  return (SUPPORTED_CEDAR_RUN_LOCALES as readonly string[]).includes(raw.toLowerCase());
}

/**
 * Synchronously resolves the active language in the browser on initial hydration
 * so SolidJS matches whatever pre-rendered HTML Nginx served (zero flash!):
 *   1. `?lang=<code>` / `?locale=<code>` query parameter
 *   2. `<html data-site-locale="...">` stamped by `prerender.mjs` (when Nginx served `/_locales/<code>/`)
 *   3. `window.RaggieSoftI18n.getLocale()` (if `raggiesoft-network.js` already booted)
 *   4. `rs_valdaura_locale` cookie on `.raggiesoft.com`
 *   5. `localStorage['rs_valdaura_locale']` fallback
 */
export function detectInitialBrowserLocale(fallback: LocaleCode = 'en-us'): LocaleCode {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return fallback;
  }

  // 1. Check explicit `?lang=` query parameter
  try {
    const params = new URLSearchParams(window.location.search || '');
    const q = (params.get('lang') || params.get('locale') || '').toLowerCase();
    if (isSupportedLocaleCode(q)) return q;
  } catch {
    // Ignore malformed query strings
  }

  // 2. Check shared `.raggiesoft.com` cookie `rs_valdaura_locale`
  try {
    const parts = (document.cookie || '').split(';');
    for (const part of parts) {
      const trimmed = part.trim();
      if (trimmed.startsWith('rs_valdaura_locale=')) {
        const val = decodeURIComponent(trimmed.slice('rs_valdaura_locale='.length)).toLowerCase();
        if (isSupportedLocaleCode(val)) return val;
      }
    }
  } catch {
    // Ignore restricted cookie contexts
  }

  // 3. Check `<html data-site-locale="...">` stamped at build time or pre-paint script
  const attrLocale = (document.documentElement.getAttribute('data-site-locale') || '').toLowerCase();
  if (isSupportedLocaleCode(attrLocale)) return attrLocale;

  // 4. Check `window.RaggieSoftI18n` helper from `raggiesoft-network.js`
  const netI18n = (window as unknown as { RaggieSoftI18n?: { getLocale?: () => string } }).RaggieSoftI18n;
  if (netI18n && typeof netI18n.getLocale === 'function') {
    const netCode = (netI18n.getLocale() || '').toLowerCase();
    if (isSupportedLocaleCode(netCode)) return netCode;
  }

  // 5. Fallback to stored browser preference
  try {
    const stored = (window.localStorage.getItem('rs_valdaura_locale') || '').toLowerCase();
    if (isSupportedLocaleCode(stored)) return stored;
  } catch {
    // Ignore private-mode storage restrictions
  }

  return fallback;
}

/**
 * Shared August Homestead Craft image URLs reused across all 9 locale packs.
 */
export const AUGUST_CRAFT_IMAGES = {
  craft1: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/aug_2000_craft1_alder_smokehouse_drying_racks.jpg`,
  craft2: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/aug_2000_craft2_creek_clay_pottery_kiln_slate_cache.jpg`,
  craft3: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/aug_2000_craft3_mint_soap_herbs_four_cord_woodshed.jpg`
} as const;

export const AUGUST_CRAFT_URLS = {
  craft1: `${BOOK_BASE}/paths/alder-smokehouse-and-weir/e001/c007/p001`,
  craft2: `${BOOK_BASE}/paths/creek-clay-kiln-and-root-cellar/e001/c007/p001`,
  craft3: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001`
} as const;

/**
 * ============================================================================
 * 1. `en-us` — ENGLISH (UNITED STATES) [CANONICAL BASE PACK]
 * ============================================================================
 */
export const EN_US_PACK: CedarRunLocalePack = {
  code: 'en-us',
  htmlLang: 'en-US',
  ogLocale: 'en_US',
  nativeName: 'English (US)',

  skipLink: 'Skip to main forest guide',
  brandHomeAria: 'Cedar Run Wilderness Launchpad — Home',
  brandTitle: 'Cedar Run',
  brandSub: 'Colville Wilderness • Story Crossroads',
  brandEmblemAlt: 'RaggieSoft Story Crossroads three-way signpost emblem',
  menuOpenLabel: 'Open menu',
  menuCloseLabel: 'Close menu',
  sectionsNavAria: 'Cedar Run sections',
  skyGroupAria: 'Forest sky lighting mode',
  skyAuto: 'Auto',
  skyDaylight: '☀️ Daylight',
  skyNight: '🌌 Night Sky',

  routes: [
    {
      path: '/',
      navLabel: 'Forest Camp',
      seoTitle: 'Cedar Run | Wilderness Story Crossroads & World Guide',
      seoDescription:
        'Step into Colville National Forest with eighteen-year-old triplets Luke, Tessa, and Sadie Bridger—explore their shelters, songs, and Story Crossroads.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    },
    {
      path: '/triplets',
      navLabel: 'The Triplets',
      seoTitle: 'Luke, Tessa & Sadie Bridger | Cedar Run Field Guide',
      seoDescription:
        'Meet fraternal brother Luke and identical twin sisters Tessa and Sadie Bridger, plus Grandpa Owen Sawyer’s 1974 guitar and canvas tool roll.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`
    },
    {
      path: '/shelters',
      navLabel: 'Shelter & Forage',
      seoTitle: 'Building Shelter & Gathering Food | Cedar Run Guide',
      seoDescription:
        'Follow how Luke, Tessa, and Sadie expand a two-person nylon tent into a hand-built western red cedar and river-stone wilderness shelter.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route1_creek_bend_splitting_cedar_shakes.jpg`
    },
    {
      path: '/crossroads',
      navLabel: 'Story Crossroads',
      seoTitle: 'Nine Homestead Combinations | Cedar Run Crossroads',
      seoDescription:
        'Preview both three-way Story Crossroads diamonds in Cedar Run: three high-ground shelters before the July flood and three August homestead crafts.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_scouting_three_footholds.jpg`
    },
    {
      path: '/sky-and-seasons',
      navLabel: 'Rain & Night Sky',
      seoTitle: 'Rain on Cedar & Milky Way Nights | Cedar Run Valley',
      seoDescription:
        'Experience Cedar Run’s sheltered Northeast Washington valley: mountain rain on cedar shakes, starry Milky Way skies, and quiet snowfalls.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`
    },
    {
      path: '/songbook',
      navLabel: '1975 Songbook',
      seoTitle: 'Songs from Cedar Run | Three-Part Mountain Folk',
      seoDescription:
        'Read lyrics and story notes for the Bridger triplets’ warm 1970s-inspired acoustic guitar, wooden rhythm box, and three-part harmony songbook.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    }
  ],
  notFoundSeoTitle: 'Trail Not Found (404) | Cedar Run',
  notFoundSeoDescription:
    'That forest trail could not be found. Return to the Cedar Run camp guide or read Episode 1 on RaggieSoft Book Reader.',
  notFoundKicker: 'Trail Marker Not Found • 404',
  notFoundHeading: 'That Trail Washed Out Years Ago',
  notFoundLead:
    'We couldn’t find that page along Cedar Run Creek. Head back to the main camp clearing or jump straight into Episode 1 of the interactive novel.',
  notFoundBtnHome: 'Return to Forest Camp',
  notFoundBtnBook: 'Read Cedar Run on Book Reader',
  notFoundBtnMusic: 'Open The Listening Room',

  shelterTablistAria: 'Shelter building progression stages',
  shelterMaterialsHeading: 'Gathered & Hand-Worked Materials',
  shelterRainLabel: 'Rain & Night Comfort:',
  shelterStagePrefix: 'Stage',

  footholdTerrainLabel: 'Terrain:',
  footholdShelterLabel: 'Shelter Plan:',
  footholdFoodLabel: 'Wild Food & Water:',
  footholdRainLabel: 'When It Rains:',
  footholdReadBtn: 'Follow This Route in Book Reader →',

  augustCraftPreservedLabel: 'August Stores & Craft:',
  augustCraftReadBtn: 'Explore This August Craft →',

  songbookTablistAria: 'Cedar Run 1975 acoustic songbook',
  songTrackPrefix: 'Track',
  songFeelLabel: 'Musical Feel:',
  songArrangementLabel: 'Arrangement:',
  songReadChapterBtn: 'Read Matching Chapter →',
  songListeningRoomBtn: 'Visit The Listening Room →',
  songLyricHeading: 'Campfire Lyric Notebook',

  homeHeroKicker: '🌲 RaggieSoft Story Crossroads • Colville National Forest, Summer 2000',
  homeHeroTitle: 'Five Miles Past the Back Fence, Nobody Screams—and Nobody Splits Them Up.',
  homeHeroLead:
    'All their lives, eighteen-year-old triplets Luke, Tessa, and Sadie Bridger loved doing everything together—and all their lives, their parents yelled at them to spread their wings and go separate ways. Thrown out on their eighteenth birthday for refusing to separate, they step through the back barbed-wire fence into a million volcano-free acres of Northeast Washington forest with three canvas packs, a dome tent, Grandpa Owen’s tool roll, and his 1974 acoustic guitar.',
  homeHeroCtaRead: 'Start Reading Episode 1 →',
  homeHeroCtaCrossroads: 'Explore Both 3-Way Crossroads',
  homeHeroCtaMusic: 'Visit The Listening Room',
  homeHeroCoverAlt:
    'Cedar Run widescreen cover showing eighteen-year-old triplets Tessa, Luke, and Sadie Bridger sitting on a mossy cedar log over a clear mountain creek with their blue-and-white tent and campfire behind them, stamped with the three-way RaggieSoft Story Crossroads seal.',
  homeHeroCaption:
    'An interactive branching novel where two three-way Story Crossroads diamonds create nine distinct summer homestead stories.',

  homeTripletsKicker: 'Six Hands, One Unbreakable Rule',
  homeTripletsHeading: 'Meet Luke, Tessa, and Sadie Bridger',
  homeTripletsLead:
    'Fraternal brother Luke and his identical twin sisters Tessa and Sadie turn a single blissful night away from shouting into a hand-built life in the deep woods.',
  homeTripletVoiceLabel: 'Musical Voice:',
  homeTripletPackLink: 'Full Field Pack & Skills →',

  homeCrossroadsKicker: 'First Story Crossroads • High Ground Above the Flood Chute',
  homeCrossroadsHeading: 'Three High-Ground Footholds in Cedar Run Valley',
  homeCrossroadsLead:
    'Having wisely ruled out the low sandy cove next to the water before July’s forty-hour mountain deluge, Luke, Tessa, and Sadie choose among three high, wild footholds—each reconverging seamlessly while remembering the exact home you built.',

  homeShelterKicker: 'Hand-Built Homestead Progression',
  homeShelterHeading: 'From a Two-Person Nylon Tent to Cedar & Stone',
  homeShelterLead:
    'Step through all four stages to see how fallen western red cedar, Kettle Range granite, and creek clay become a dry, flood-proof refuge.',

  homeSkyKicker: 'Forty-Hour Deluge, Quiet Snow & Star-Filled Canopy',
  homeSkyHeading: 'White Noise on Cedar Shakes—and the Milky Way Overhead',
  homeSkyPara1:
    'Tucked inside a sheltered 1,900-foot valley bench of Colville National Forest—hundreds of miles away from the Cascade volcanoes—Cedar Run endures dramatic summer rainstorms on safe high bedrock and welcomes mild, powdery interior snowfalls in winter.',
  homeSkyPara2:
    'After eighteen years in a loud, tense house, the triplets love the rain: standing in warm showers splashing off their faces, or curling up dry together listening to forty hours of rainwater drumming overhead. And when the clouds clear at midnight—eighty miles from city glare—the Milky Way blazes bright enough to cast starlight across wet cedar and stone.',
  homeSkyCta: 'Explore Valley Weather & Night Skies →',
  homeSkyImgAlt:
    'Luke, Tessa, and Sadie Bridger wrapped in a shared wool camp blanket on the firelit porch of their split-cedar shelter after evening rain, looking up in awe at the bright Milky Way galaxy stretching between tall Colville National Forest pines.',
  homeSkyCaption:
    'Eighty miles from any streetlamp, clear nights after rain reveal the full river of stars above Cedar Run.',

  homeSongbookKicker: '1970s Acoustic Singer-Songwriter Warmth',
  homeSongbookHeading: 'The Cedar Run Campfire Songbook',
  homeSongbookLead:
    'Inspired by the warm 1975 era of fingerpicked acoustic guitars, hand-carved wooden percussion, and three-part sibling harmonies—played on Grandpa Owen’s 1974 Clearwater guitar.',

  tripletsPageKicker: 'Character & Pack Guide • Born June 20, 1982',
  tripletsPageHeading: 'Luke, Tessa, and Sadie Bridger',
  tripletsPageLead:
    'Fraternal brother Luke and identical twin sisters Tessa and Sadie left with only what fit in three canvas packs—plus eighteen years of working seamlessly with six hands.',
  tripletsHeroAlt:
    'Casually tossed jeans, rumpled olive flannel, cream henley, striped tee, and kicked-off unlaced leather boots resting dry on a sunlit granite boulder beside Cedar Run while Luke, Tessa, and Sadie laugh collarbone-deep in the brisk emerald snowmelt pool.',
  tripletsHeroCaption:
    'Morning One on Cedar Run: keeping their only cotton clothes bone-dry on warm granite boulders while washing eighteen years of house tension away in snowmelt.',
  tripletSpotLabel: 'How to Spot at a Glance:',
  tripletPackLabel: 'Carried Past the Fence:',
  tripletSkillsHeading: 'Wilderness Specialties',
  tripletHarmonyLabel: 'Harmony Part:',
  triplets: [
    {
      id: 'luke',
      name: 'Luke Bridger',
      role: 'Fraternal Triplet Brother • First-Person ("I") Narrator & Timber Framer',
      birthNote: 'Born June 20, 1982 (Age 18 in Summer 2000)',
      visualSignature:
        'Tousled sandy-brown hair bleached lighter by July sun, hazel-brown eyes, heather-gray crew shirt under a faded olive flannel overshirt, denim jeans, and weathered work boots.',
      wildernessSkills: [
        'Splitting straight western red cedar planks & roof shakes with froe and wooden maul',
        'Dry-stacking Kettle Range granite hearth walls & reading mountain flood-gorge contours',
        'Carving pegged cedar rhythm boxes, spoons, and notched Douglas fir ridgepoles'
      ],
      musicalVoice: 'Warm baritone-tenor harmony anchor and steady open-tuning rhythm guitar.',
      carriedInPack:
        'Grandpa Owen Sawyer’s waxed-canvas tool roll (shingle froe, hickory camp hatchet, curved drawknife, coiled bow-saw blade, chisels, whetstone, cordage, and trout hooks).',
      bio: 'Steady, observant, and fiercely protective of his sisters, Luke learned traditional timber framing and dry-stone masonry spending summers in Grandpa Owen’s workshop. When their parents demanded the three triplets scatter onto separate lives at eighteen, Luke stepped up to hold the barbed wire open into the forest instead.'
    },
    {
      id: 'tessa',
      name: 'Tessa Bridger',
      role: 'Identical Twin Sister #1 • Trail Mechanic, Forager & Hearth-Keeper',
      birthNote: 'Born June 20, 1982 (Age 18 in Summer 2000)',
      visualSignature:
        'Long chestnut-brown hair pulled half-back with a leather thong to stay clear of saw blades and campfire smoke, gray-hazel eyes, cream cotton henley under a tan canvas work vest, and a braided brown leather wrist cord.',
      wildernessSkills: [
        'Weaving passive red-osier willow funnel traps for cutthroat trout',
        'Foraging mountain huckleberries, thimbleberries, cattail flour, camas bulbs, and golden chanterelles',
        'Tending cold-smoke alder trenches and playing her hand-pegged split-cedar percussion box'
      ],
      musicalVoice: 'Clear, earthy alto-mezzo twin harmony and wooden rhythm-box pulse.',
      carriedInPack:
        'The weathered blue-and-white dome tent, ferrocerium fire-starter rod, braided nylon cordage, and half of their dry pantry oats and pinto beans.',
      bio: 'Direct, fearless, and happiest when solving a physical problem with her hands, Tessa turns anxiety into immediate motion. Give her an armful of willow switches, a pile of river stones, or a hillside of ripening huckleberries, and camp feels like a home before sundown.'
    },
    {
      id: 'sadie',
      name: 'Sadie Bridger',
      role: 'Identical Twin Sister #2 • Navigator, Camp Medic & Songwriter',
      birthNote: 'Born June 20, 1982 (Age 18 in Summer 2000)',
      visualSignature:
        'Exact identical twin face and gray-hazel eyes to Tessa with her chestnut-brown hair worn loose over her shoulders, navy-and-white striped crew tee under a soft burgundy cardigan, and a woven burgundy-and-navy thread bracelet.',
      wildernessSkills: [
        'Reading watershed flood funnels, cold-air drainage, and spring seeps on Forest Service topo maps',
        'Leaching white alder wood-ash for wild-mint camp soap & preserving sun-dried berry leather',
        'Wilderness apothecary teas, ration math, and cold-spring food preservation'
      ],
      musicalVoice:
        'Crystalline 1970s-style soprano-mezzo lead vocal, fingerstyle acoustic guitar, and three-part harmony arranger.',
      carriedInPack:
        'Grandpa Owen’s 1974 Clearwater steel-string dreadnought guitar in its duct-taped black case, laminated quadrangle maps, scarred enamel kettle, and waterproof document pouch with $412 untouched cash.',
      bio: 'Thoughtful and steel-spined beneath a quiet smile, Sadie sees terrain patterns and seasonal weather shifts three moves ahead. Every evening by the keyhole fire, her thumb-picked 1970s acoustic chords turn three tired eighteen-year-olds into a band.'
    }
  ],

  sheltersPageKicker: 'Wilderness Engineering & Wild Pantry',
  sheltersPageHeading: 'How Their Makeshift Shelter Grows Over Time',
  sheltersPageLead:
    'Without felling live old-growth trees or visiting a single store, the triplets build outward from their two-person dome tent on safe high bedrock using fallen western red cedar, peeled Douglas fir, river stone, glacial clay, and wild mountain harvests.',
  shelterStages: [
    {
      stageNumber: 1,
      id: 'stage-1-dome-tent',
      label: 'Stage 1: High-Shelf Tent',
      timeline: 'Days 1–2 • Late June 2000',
      headline: 'Thirty-Five Feet Above the Gorge: Dome Tent, Keyhole Fire & Unbroken Peace',
      summary:
        'Rejecting the low sandy cove next to the water so they never sleep inside a granite flood chute, Luke, Tessa, and Sadie pitch their blue-and-white nylon tent thirty-five feet up on solid bedrock pine duff, unzipping both sleeping bags into one shared quilt.',
      materialsUsed: [
        'Weathered blue-and-white fiberglass-pole dome tent on 35-foot granite shelf',
        'Dry wrist-thick lower ponderosa branches & shredded cedar inner-bark tinder',
        'Keyhole stone fire ring dug down to bare mineral sand'
      ],
      rainAndWarmthNote:
        'Protected beneath a hundred-foot ponderosa canopy well clear of canyon floodwaters, with three sharp stars visible through the roof mesh vent and zero shouting anywhere in the dark.',
      imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`,
      imageAlt:
        'Luke, Tessa, and Sadie Bridger sitting peacefully on a fallen log by a small stone campfire in front of their blue-and-white dome tent under twilight pines as Sadie plays acoustic guitar.'
    },
    {
      stageNumber: 2,
      id: 'stage-2-cedar-frame',
      label: 'Stage 2: Raised Timber Frame',
      timeline: 'Week 1 • Late June 2000',
      headline: 'Getting Off the Cold Ground With Windfall Cedar & Peeled Fir',
      summary:
        'Without felling a single live tree, the triplets buck seasoned corner blocks and split laser-straight red heartwood planks using Grandpa Owen’s steel froe and a hand-carved tamarack maul—lifting their sleeping deck eighteen inches clear of damp soil.',
      materialsUsed: [
        '80-foot wind-toppled western red cedar heartwood',
        'Peeled Douglas fir floor stringers & forked ridgepole uprights',
        'Spruce-root & cedar-bark lashings preserving their nylon cord'
      ],
      rainAndWarmthNote:
        'When summer rain sweeps down the Kettle Range, water runs harmlessly beneath the elevated cedar floorboards while the U-shaped stone hearth bounces heat inward.',
      imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route1_creek_bend_splitting_cedar_shakes.jpg`,
      imageAlt:
        'Luke splitting straight western red cedar planks beside a raised timber lean-to frame while Tessa checks a woven willow fish trap at the emerald creek edge and Sadie lays river hearth stones.'
    },
    {
      stageNumber: 3,
      id: 'stage-3-stone-and-shakes',
      label: 'Stage 3: Flood-Tested Porch & Hearth',
      timeline: 'Weeks 2–4 • July 2000',
      headline: 'Weatherproof Walls, Forty Hours of Floodwater & The Rain-Listening Porch',
      summary:
        'Finished just as the last flake of pantry oats runs out, overlapping split-cedar shakes, gray clay-and-moss chinking, and four-foot porch eaves keep all three triplets bone-dry while a massive forty-hour July cloudburst buries the low creek cove below.',
      materialsUsed: [
        'Two-on-one dry-stacked Kettle Range granite slabs sealed with seep-clay mortar',
        'Double-overlapped split-cedar roof shakes & triple cedar-bark shingles',
        'Wooden hearth drying pegs and four-foot covered guitar porch eaves'
      ],
      rainAndWarmthNote:
        'Even during a forty-hour mountain deluge, not one drop leaks inside—turning storm days into warm afternoon songwriting sessions for “Rain on Split Cedar.”',
      imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_storm_deluge_route1_cedar_cabin.jpg`,
      imageAlt:
        'While heavy July mountain rain pours off their four-foot split-cedar porch eaves, Luke, Tessa, and Sadie sit warm and dry under a plaid wool blanket beside their glowing river-stone hearth as Sadie plays acoustic guitar.'
    },
    {
      stageNumber: 4,
      id: 'stage-4-four-season-sanctuary',
      label: 'Stage 4: August Larder & First Gold',
      timeline: 'August–September 2000',
      headline: 'Smoked Trout, Fired Clay Crocks, Four Cords of Tamarack & First Crest Gold',
      summary:
        'Across peak August abundance, the triplets add cold-smoked alder trout and berry leather, pit-fired glacial-clay storage crocks, or wild-mint wood-ash soap and a four-cord tamarack woodshed—standing ready as early September tints the distant high larches gold.',
      materialsUsed: [
        'Cold-smoke cedar-bark teepee & raised split-willow sun-drying tables',
        'Granite-tempered earthenware crocks with pine-pitch slate lids',
        'Four cords of seasoned split tamarack & V-shaped cedar wood-ash soap hopper'
      ],
      rainAndWarmthNote:
        'Seventy-five days past the fence—with all $412 untouched—when midnight clears after rain, the three wrap in wool blankets beneath a blazing horizon-to-horizon Milky Way.',
      imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`,
      imageAlt:
        'Under a crystal-clear night sky blazing with the Milky Way galaxy between tall pines and cedars, Luke, Tessa, and Sadie sit wrapped in a wool blanket on the warm firelit porch of their cedar shelter.'
    }
  ],

  crossroadsPageKicker: 'RaggieSoft Story Crossroads • Two 3-Way Diamonds = Nine Homesteads',
  crossroadsPageHeading: 'Nine Summer Homestead Combinations in Cedar Run',
  crossroadsPageLead:
    'In RaggieSoft Story Crossroads interactive novels, branches diverge for dedicated chapters and reconverge seamlessly while remembering every choice you made. In Episode 1, your June shelter choice and your August craft choice combine into nine distinct wilderness homesteads:',
  crossroadsDecisionBtn: 'Read Chapter 2 Foothold Decision on Book Reader →',
  footholds: [
    {
      id: 'creek-bend-cedar-frame',
      badge: 'Crossroads 1 • Option 1',
      title: 'The Creek-Bend Cedar Bench',
      locationSummary: 'Thirty-five feet up on solid granite bedrock above three emerald pools of Cedar Run',
      shelterStrategy:
        'Passing up the low sandy cove beside the water so they never sleep in a flood chute, the triplets use an eighty-foot wind-toppled western red cedar giant on the upper shelf as a north back wall—splitting straight planks and roof shakes with Grandpa Owen’s froe.',
      forageAndWater:
        'Woven red-osier willow funnel traps for pan-sized cutthroat trout, wild strawberries, crimson thimbleberries, cattail-root ash-cakes, and boiled young nettle and fireweed greens.',
      rainExperience:
        'Even during forty-hour July mountain deluges, rainwater pours cleanly off hand-split red-cedar shakes thirty-five feet above the roaring canyon gorge.',
      bookRouteUrl: `${BOOK_BASE}/paths/creek-bend-cedar-frame/e001/c003/p001`,
      imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route1_completed_cedar_shake_porch_thimbleberries.jpg`,
      imageAlt:
        'On the high thirty-five-foot pine terrace, Luke checks the lashed roof binder pole of their completed split-cedar porch cabin while Tessa tends broiled trout and red thimbleberries by the stone hearth and Sadie holds Grandpa Owen’s guitar.'
    },
    {
      id: 'granite-overhang-hearth',
      badge: 'Crossroads 1 • Option 2',
      title: 'The South-Facing Granite Overhang',
      locationSummary: 'Half a mile upslope above five rolling acres of sunlit meadow',
      shelterStrategy:
        'Enclose a bone-dry, twelve-foot-deep bedrock cliff alcove with dry-stacked granite slabs, peeled lodgepole poles, and gray seep-clay mortar beneath a natural vertical rock chimney flue.',
      forageAndWater:
        'Gallons of sweet purple mountain huckleberries sun-dried on hot granite tables, pit-roasted blue camas bulbs, crisp white wild onions, and a cobble-lined cold spring seep sixty steps east.',
      rainExperience:
        'A silver waterfall of rain pours past the dry stone overhang lip into the berry meadow while ten thousand tons of sun-warmed granite radiate stored heat behind your back.',
      bookRouteUrl: `${BOOK_BASE}/paths/granite-overhang-hearth/e001/c003/p001`,
      imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route2_granite_overhang_completed_hearth_drying_berries.jpg`,
      imageAlt:
        'Beneath a wide south-facing granite rock overhang overlooking a sunny huckleberry meadow, Luke smooths clay mortar onto the stone wall while Tessa dries purple huckleberries on cedar bark and Sadie plays guitar.'
    },
    {
      id: 'old-lookout-ridge',
      badge: 'Crossroads 1 • Option 3',
      title: 'The Forgotten Stone Springhouse',
      locationSummary: 'Wind-sheltered Douglas fir and tamarack saddle at the upper springhead',
      shelterStrategy:
        'Hoist a sixteen-foot seasoned Douglas fir ridgepole, peeled tamarack rafters, triple-layered cedar-bark shingles, and a four-foot south porch atop four intact 1930s dry-stone walls.',
      forageAndWater:
        'Apricot-scented Pacific golden chanterelles strung dry under the rafters, wild red raspberries, roasted biscuitroot cakes, and a 42-degree indoor stone spring trough.',
      rainExperience:
        'Steady mountain rain whispers across thick cedar-bark shingles overhead while the crystal indoor spring trickles musically along the northern slate wall.',
      bookRouteUrl: `${BOOK_BASE}/paths/old-lookout-ridge/e001/c003/p001`,
      imageUrl: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route3_stone_springhouse_completed_bark_porch_chanterelles.jpg`,
      imageAlt:
        'At the restored 1930s mossy stone springhouse on a high tamarack saddle, Luke and Tessa lash the final covered porch binder pole while Sadie arranges baskets of golden chanterelles and red raspberries.'
    }
  ],
  augustCrossroadsKicker: 'Second Story Crossroads • Peak August Abundance (Chapter 6 → Chapter 8)',
  augustCrossroadsHeading: 'Which August Homestead Craft Do Six Hands Build?',
  augustCrossroadsLead:
    'After surviving July’s forty-hour floodstorm and shaking out their final pinch of store-bought salt, all three shelter paths rejoin for high summer before branching again across three pure-wilderness August engineering projects:',
  augustDecisionBtn: 'Read Chapter 6 August Crossroads on Book Reader →',
  augustCrafts: [
    {
      id: 'alder-smokehouse-and-weir',
      badge: 'Crossroads 2 • Craft 1',
      title: 'The Sweet-Alder Smokehouse & Willow Drying Racks',
      summary:
        'Dig a ten-foot stone-roofed cooling trench feeding a six-foot cedar-bark cold-smokehouse teepee alongside waist-high peeled-willow sun tables.',
      preservedStores:
        'Five dozen mahogany-gold smoked cutthroat trout strips and eighteen bark-wrapped cylinders of huckleberry and serviceberry fruit leather—preserved without a grain of store salt.',
      bookRouteUrl: AUGUST_CRAFT_URLS.craft1,
      imageUrl: AUGUST_CRAFT_IMAGES.craft1,
      imageAlt:
        'In a golden August clearing, Luke adjusts the stone damper on a trench-fed cedar-bark smokehouse teepee venting thin blue smoke while Tessa and Sadie tend three woven willow tables of purple berry leather and smoked trout.'
    },
    {
      id: 'creek-clay-kiln-and-root-cellar',
      badge: 'Crossroads 2 • Craft 2',
      title: 'The Flood-Bank Clay Kiln & Slate Storage Cache',
      summary:
        'Mine pure blue-gray glacial pottery clay exposed by the July floodwaters, temper four-to-one with crushed granite sand, and pit-fire real ceramic jars.',
      preservedStores:
        'Twelve ringing earthenware storage crocks sealed airtight under pine-pitch slate lids inside a cool moss-and-slate pantry cache packed with roasted camas and dried wild onions.',
      bookRouteUrl: AUGUST_CRAFT_URLS.craft2,
      imageUrl: AUGUST_CRAFT_IMAGES.craft2,
      imageAlt:
        'Beside an ash-filled stone firing pit in Colville National Forest, Luke lifts a fire-mottled earthenware crock with forked green sticks while Sadie packs dried wild onions and berries into jars and Tessa covers a slate cache.'
    },
    {
      id: 'ash-lye-soap-and-cordwood-shed',
      badge: 'Crossroads 2 • Craft 3',
      title: 'Wood-Ash Mint Soap, Apothecary & Four-Cord Shed',
      summary:
        'Leach six weeks of white alder hearth-ash through a tilted cedar hopper to render creamy wild-mint and pine-resin camp soap beside a dedicated woodshed.',
      preservedStores:
        'Cured bars of fragrant wild-mint soap (keeping wash water thirty yards clear of the creek), rafters of rosehip and peppermint tea, and four full cords of split tamarack under bark eaves.',
      bookRouteUrl: AUGUST_CRAFT_URLS.craft3,
      imageUrl: AUGUST_CRAFT_IMAGES.craft3,
      imageAlt:
        'Beside a four-cord split-tamarack woodshed stacked neat under cedar-bark eaves, Luke splits seasoned firewood while Sadie and Tessa tend a dripping V-shaped cedar wood-ash hopper, cured bars of mint soap, and hanging herbs.'
    }
  ],

  skyPageKicker: 'Colville National Forest • Zero Volcanoes',
  skyPageHeading: 'Summer Deluges, Quiet Interior Snow & The Milky Way Overhead',
  skyPageLead:
    'Northeast Washington’s Kettle River Range is ancient granite, pine, cedar, and golden autumn tamarack in the Cascade rain shadow—far removed from coastal volcanoes and blessed with some of the darkest night skies in North America.',
  skyPageCaption:
    'Try clicking “🌌 Night Sky” at the top right to view the entire site in Cedar Run’s starlit forest palette.',
  skyCard1Kicker: 'High-Ground Sanctuary',
  skyCard1Title: 'Why They Love the Rain',
  skyCard1Body:
    'Safe thirty-five feet or higher above the narrow granite flood gorge, Luke, Tessa, and Sadie welcome every storm. Warm summer rain splashing onto upturned faces feels clean and freeing, and forty hours of steady white noise drumming overhead drowns out every memory of a loud house.',
  skyCard2Kicker: 'Cascade Rain-Shadow Powder',
  skyCard2Title: 'Sheltered Bench & Dry Interior Snow',
  skyCard2Body:
    'Sitting 150 miles inland in the rain shadow of the North Cascades, Cedar Run’s 1,900-foot valley bench avoids crushing coastal slush—welcoming golden October tamaracks followed by hushed, feathery powder snowfalls that insulate cedar roofs while spring-fed water keeps running clear.',
  skyCard3Kicker: 'Looking Up Together',
  skyCard3Title: 'Pristine Milky Way Skies',
  skyCard3Body:
    'More than eighty miles from any city light dome, a midnight sky washed clean by mountain rain unveils tens of thousands of stars and the silver-amber band of the Milky Way stretching from ridge to ridge—bright enough to cast soft shadows across wet porch stone.',

  songbookPageKicker: 'Engine Room Records • Warm 1975 Folk-Rock Spirit',
  songbookPageHeading: 'Songs from Cedar Run',
  songbookPageLead:
    'Every evening once the hearth is banked, Sadie lifts Grandpa Owen Sawyer’s 1974 Clearwater steel-string guitar, Tessa straddles her hand-pegged cedar rhythm box, and all three triplets lock into warm three-part harmonies.',
  songs: [
    {
      trackNumber: '01',
      title: 'Cedar Run',
      chapterTieIn: 'Episode 1, Chapter 1 • Snowmelt and Red Cedar',
      chapterUrl: `${BOOK_BASE}/e001/c001/p002`,
      tempoAndFeel: '1975 Pastoral Mountain Folk-Rock Ballad • Warm Analog Tape',
      instruments:
        'Fingerpicked 6-string & shimmering 12-string acoustic guitars, rolling upright parlor piano, fretless bass, brushed snare, three-part sibling harmonies',
      storyContext:
        'Written after their very first silent night beyond the barbed-wire fence and their morning dip in the snowmelt granite pool—celebrating the nameless stream where nobody can split the three of them apart.',
      excerptLyrics: `Eighteen summers screaming through the hallway and the floor
Saying normal kids scatter when they reach an open door
So we shouldered canvas rucksacks and Grandpa's old guitar
Stepped across the back-fence wire beneath the evening star

Carry me up to Cedar Run
Where the cold spring meets the morning sun
Three voices rising through the tall green pine
No fence on the ridge, no dividing line`
    },
    {
      trackNumber: '02',
      title: 'Rain on Split Cedar',
      chapterTieIn: 'Episode 1, Chapter 5 • When the Sky Opened Over the Kettle Range',
      chapterUrl: `${BOOK_BASE}/e001/c005/p001`,
      tempoAndFeel: 'Mellow 1975 Drop-D Acoustic Fingerpicking & Rain-Hush Harmony',
      instruments:
        'Drop-D Sitka spruce dreadnought guitar, soft wooden porch percussion, close twin-sister alto/soprano & brother baritone vocal blend',
      storyContext:
        'Composed beneath their shared sleeping-bag quilt while storm-drenched jeans steam dry on hearth pegs and forty hours of July deluge drum harmlessly across their hand-built roof.',
      excerptLyrics: `Let the gray cloud settle down the Kettle River draw
Wash the sawdust off our knuckles, turn the pine duff soft and raw
Every drop upon the roof-shakes is a wall against the past
Just the white noise of the rainwater and peace that's built to last`
    },
    {
      trackNumber: '03',
      title: 'Straight Grain and Silver Water',
      chapterTieIn: 'Route 1 • The Creek-Bend Cedar Bench',
      chapterUrl: `${BOOK_BASE}/paths/creek-bend-cedar-frame/e001/c003/p001`,
      tempoAndFeel: 'Sunny Mid-Tempo 1970s Acoustic Storyteller Groove',
      instruments: 'Twin steel-string guitars, pegged cedar rhythm box, warm upright bass',
      storyContext:
        'Scored to the crisp crack of Grandpa Owen’s shingle froe splitting straight red heartwood thirty-five feet above the gorge and Tessa lifting silver-gold cutthroat trout from her woven willow trap.',
      excerptLyrics: `Eighty feet of fallen heartwood seasoned ten years off the ground
Every plank splits straight as music when the wooden maul comes down
Willow basket in the riffle where the spotted cutthroat glide
Supper sizzling on green alder with my sisters at my side`
    },
    {
      trackNumber: '04',
      title: 'Huckleberry Sun (Three Walls of Stone)',
      chapterTieIn: 'Route 2 • The South-Facing Granite Overhang',
      chapterUrl: `${BOOK_BASE}/paths/granite-overhang-hearth/e001/c003/p001`,
      tempoAndFeel: 'Warm 1975 Canyon-Meadow Acoustic & Parlor Piano Ballad',
      instruments: 'Acoustic guitar arpeggios, warm upright piano chords, three-part chorus swell',
      storyContext:
        'Inspired by stained purple fingers in five acres of sunny mountain huckleberries and feeling the ancient granite cliff radiate stored daytime sunshine long after midnight.',
      excerptLyrics: `Ten thousand tons of granite soaking June light all day long
Breathing warmth back through the darkness like an ember in a song
Purple berries on the flat rock, wild onion in the pot
We got three walls built by glaciers and we love the roof we've got`
    },
    {
      trackNumber: '05',
      title: 'Sixty Years Under the Moss',
      chapterTieIn: 'Route 3 • The Forgotten Stone Springhouse',
      chapterUrl: `${BOOK_BASE}/paths/old-lookout-ridge/e001/c003/p001`,
      tempoAndFeel: 'Reflective 1975 High-Ridge Acoustic & Harmonica Waltz',
      instruments: '3/4 fingerpicked dreadnought guitar, gentle harmonica, soaring sibling harmonies',
      storyContext:
        'Sung beneath freshly peeled tamarack rafters atop the mossy 1930s fieldstone springhouse while forty-two-degree mountain water purls through the indoor stone trough.',
      excerptLyrics: `Whoever laid these gable stones back in nineteen-thirty-three
Left a doorway facing southward and a cold spring running free
Sixty summers under feather-moss waiting on the hill
For three kids to raise the ridgepole while the evening turns to still`
    },
    {
      trackNumber: '06',
      title: 'River of Stars Above the Pines',
      chapterTieIn: 'Episode 1, Chapter 5 • Where the Sandbar Used to Be (Midnight Clearing)',
      chapterUrl: `${BOOK_BASE}/e001/c005/p002`,
      tempoAndFeel: 'Sweeping 1975 Nocturne • Cascading Piano & 12-String Shimmer',
      instruments:
        'Cascading acoustic piano, 12-string guitar harmonics, sustained vocal harmonies echoing into quiet forest night',
      storyContext:
        'After forty hours of flood-rain wash every speck of pollen from the Kettle Range air, Luke, Tessa, and Sadie sit wrapped in wool blankets watching the Milky Way blaze from ridge to ridge.',
      excerptLyrics: `Eighty miles from any streetlamp, after rain has washed the air
There's an ocean made of starlight hanging silver up the stair
Every world we used to dream of on a glowing living-room screen
Shining real above the cedars in the deepest night we've seen`
    }
  ],

  footerHeading: 'Cedar Run • A RaggieSoft Story Crossroads World',
  footerCreditText:
    'Written, produced, and published by Michael P. Ragsdale across RaggieSoft Story Crossroads, Ocean View Archives, and Engine Room Records.',
  footerPillBook: '📚 Read on Book Reader',
  footerPillMusic: '🎧 Stream in The Listening Room',
  footerPillLore: '🧭 Universal Lore Archive',
  footerPillBackstage: '🎬 RaggieSoft Backstage',
  footerLicenseLabel: 'Open Licensing:',
  footerLicenseBodyBeforeMit: 'Application source code is licensed under the ',
  footerLicenseBodyBetween: '. Narrative chapters, characters, artwork, and lyrics are licensed under ',
  footerLicenseBodyCommercialPrefix: ' (with commercial licensing inquiries via ',
  footerLicenseBodyAfter: ').',
  footerGovernanceLabel: 'RaggieSoft Governance:',
  footerPrivacy: 'Privacy Policy',
  footerTerms: 'Terms of Service',
  footerAiGovernance: 'AI & Creative Process | RaggieSoft Governance',
  footerDisclaimerAria: 'Fictitious entities disclaimer',
  footerDisclaimerLabel: 'Fictitious Persons & Entities Disclaimer:',
  footerDisclaimerBody:
    'Cedar Run is a work of creative fiction. All narrative characters (including Luke, Tessa, and Sadie Bridger, Owen Sawyer, and Richard and Evelyn Bridger), bands, biographies, universities (including CPI, VDU, The Forgers, and The Crucible), corporations (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire, Clearwater), transit agencies (BRT, CVTA), in-universe legal filings, and events across the RaggieSoft network are fictitious. Any resemblance to actual persons, living or dead, businesses, or events is purely coincidental. Real-world public geographic names such as Colville National Forest and the Kettle River Range are used solely as geographic settings for fictional locations such as Cedar Run Creek. RaggieSoft, RaggieSoft Media, Engine Room Records, Ocean View Archives, and RaggieSoft Story Crossroads are unincorporated personal brand names of Michael P. Ragsdale.'
};

/**
 * ============================================================================
 * 2. `en-gb` — ENGLISH (UNITED KINGDOM)
 * ============================================================================
 */
export const EN_GB_PACK: CedarRunLocalePack = {
  ...EN_US_PACK,
  code: 'en-gb',
  htmlLang: 'en-GB',
  ogLocale: 'en_GB',
  nativeName: 'English (UK)',
  homeHeroLead:
    'All their lives, eighteen-year-old triplets Luke, Tessa, and Sadie Bridger loved doing everything together—and all their lives, their parents shouted at them to spread their wings and go separate ways. Turned out on their eighteenth birthday for refusing to separate, they step through the back barbed-wire fence into a million volcano-free acres of Northeast Washington forest with three canvas rucksacks, a dome tent, Grandpa Owen’s tool roll, and his 1974 acoustic guitar.',
  triplets: EN_US_PACK.triplets.map((t) =>
    t.id === 'luke'
      ? {
          ...t,
          visualSignature:
            'Tousled sandy-brown hair bleached lighter by July sun, hazel-brown eyes, heather-grey crew shirt under a faded olive flannel overshirt, denim jeans, and weathered work boots.'
        }
      : {
          ...t,
          visualSignature: t.visualSignature.replace(/gray-hazel/g, 'grey-hazel')
        }
  )
};

/**
 * ============================================================================
 * 3. `en-ca` — ENGLISH (CANADA)
 * ============================================================================
 */
export const EN_CA_PACK: CedarRunLocalePack = {
  ...EN_US_PACK,
  code: 'en-ca',
  htmlLang: 'en-CA',
  ogLocale: 'en_CA',
  nativeName: 'English (CA)',
  homeSkyPara1:
    'Tucked inside a sheltered 1,900-foot valley bench of Colville National Forest—just south of the British Columbia border and hundreds of miles from the Cascade volcanoes—Cedar Run endures dramatic summer rainstorms on safe high bedrock and welcomes mild, powdery interior snowfalls in winter.',
  triplets: EN_US_PACK.triplets.map((t) =>
    t.id === 'luke'
      ? {
          ...t,
          visualSignature:
            'Tousled sandy-brown hair bleached lighter by July sun, hazel-brown eyes, heather-grey crew shirt under a faded olive flannel overshirt, denim jeans, and weathered work boots.'
        }
      : {
          ...t,
          visualSignature: t.visualSignature.replace(/gray-hazel/g, 'grey-hazel')
        }
  )
};

/**
 * ============================================================================
 * 4. `x-valdauran` — VALDAURÀN (CANONICAL 6-RULE ALPINE ROMANCE, GRAVE ACCENTS ONLY)
 * ============================================================================
 */
export const X_VALDAURAN_PACK: CedarRunLocalePack = {
  ...EN_US_PACK,
  code: 'x-valdauran',
  htmlLang: 'x-valdauran',
  ogLocale: 'en_US',
  nativeName: 'Valdauràn',
  suppressTranslate: true,

  skipLink: 'Anàr al guìda principàld del bòsc',
  brandHomeAria: 'Cedar Run Guìda Salvàtge — Acuèld',
  brandTitle: 'Cedar Run',
  brandSub: 'Bòsc de Colville • Story Crossroads',
  brandEmblemAlt: 'Emblèma a tres camìns RaggieSoft Story Crossroads',
  menuOpenLabel: 'Obrìr el menù',
  menuCloseLabel: 'Tancàr el menù',
  sectionsNavAria: 'Secziòns de Cedar Run',
  skyGroupAria: 'Lùm del cèld del bòsc',
  skyAuto: 'Àuto',
  skyDaylight: '☀️ Dzòrn',
  skyNight: '🌌 Cèld d’Estèlas',

  routes: [
    {
      path: '/',
      navLabel: 'Càmp del Bòsc',
      seoTitle: 'Cedar Run | Guìda del Bòsc e Story Crossroads',
      seoDescription:
        'Entràtz dins el bòsc de Colville amb els triplèts Luke, Tessa e Sadie Bridger : abrics de cèdre, canzòns e Story Crossroads.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    },
    {
      path: '/triplets',
      navLabel: 'Els Triplèts',
      seoTitle: 'Luke, Tessa e Sadie Bridger | Guìda Cedar Run',
      seoDescription:
        'Descobrìtz el fràire Luke e las sorèldas dzemèldas Tessa e Sadie Bridger, els otìls e la guitàrra de 1974 de l’àvi Owen.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`
    },
    {
      path: '/shelters',
      navLabel: 'Abrìc e Recòlta',
      seoTitle: 'Bastìr l’Abrìc e Culhìr | Guìda Cedar Run',
      seoDescription:
        'Seguìtz còm Luke, Tessa e Sadie bastìsson un abrìc de cèdre ròtz e de pièra de rìu sus la ròca nàuta.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route1_creek_bend_splitting_cedar_shakes.jpg`
    },
    {
      path: '/crossroads',
      navLabel: 'Story Crossroads',
      seoTitle: 'Nòu Combinaziòns d’Abrìc | Cedar Run Crossroads',
      seoDescription:
        'Exploràtz els dòs cairefòrcs a tres camìns de Cedar Run : tres abrics nàuts abàns el delùvi e tres mestièrs d’agòst.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_scouting_three_footholds.jpg`
    },
    {
      path: '/sky-and-seasons',
      navLabel: 'Plùia e Estèlas',
      seoTitle: 'Plùia sus el Cèdre e Via Lactèa | Cedar Run',
      seoDescription:
        'Vivètz la vàld abrigàda de Cedar Run : plùia de montànha sus el cèdre, cèld d’estèlas e nèu dòlza d’ivèrn.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`
    },
    {
      path: '/songbook',
      navLabel: 'Canzonièr 1975',
      seoTitle: 'Canzòns de Cedar Run | Armonìas a Tres Vòtzes',
      seoDescription:
        'Legètz las nòtas e paràulas del canzonièr acùstic d’inspiraziòn 1975 dels triplèts Bridger a tres vòtzes.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    }
  ],
  notFoundSeoTitle: 'Sentièr Introuvàble (404) | Cedar Run',
  notFoundSeoDescription:
    'Aquèld sentièr del bòsc es introuvàble. Tornàtz al càmp de Cedar Run o legètz l’Episòdi 1 en Book Reader.',
  notFoundKicker: 'Bòrna Introuvàble • 404',
  notFoundHeading: 'Aquèld Sentièr s’es Esfondràt fa d’Àns',
  notFoundLead:
    'Avèm pas trobàt aquèlda pàgina lùng de Cedar Run. Tornàtz a la clarièra del càmp o començàtz l’Episòdi 1 del romàn interactìv.',
  notFoundBtnHome: 'Tornàr al Càmp del Bòsc',
  notFoundBtnBook: 'Legìr Cedar Run en Book Reader',
  notFoundBtnMusic: 'Obrìr The Listening Room',

  shelterTablistAria: 'Etàpas de costrucziòn de l’abrìc',
  shelterMaterialsHeading: 'Materiàls Culhìts e Trabalhàts a la Màn',
  shelterRainLabel: 'Plùia e Confòrt de Nuòit :',
  shelterStagePrefix: 'Etàpa',

  footholdTerrainLabel: 'Terrèn :',
  footholdShelterLabel: 'Plàn d’Abrìc :',
  footholdFoodLabel: 'Recòlta e Àiga :',
  footholdRainLabel: 'Quànd Plòu :',
  footholdReadBtn: 'Seguìr Aquèld Camìn en Book Reader →',

  augustCraftPreservedLabel: 'Resèrvas e Mestièr d’Agòst :',
  augustCraftReadBtn: 'Exploràr Aquèld Mestièr d’Agòst →',

  songbookTablistAria: 'Canzonièr acùstic 1975 de Cedar Run',
  songTrackPrefix: 'Pìsta',
  songFeelLabel: 'Estìl Musicàld :',
  songArrangementLabel: 'Arrandzamènt :',
  songReadChapterBtn: 'Legìr el Capìtold →',
  songListeningRoomBtn: 'Visitàr The Listening Room →',
  songLyricHeading: 'Quasèrn de Canzòns al Fuòc',
  songOriginalProseNotice:
    'Nòta d’ediziòn : Las paràulas cantàdas per Sadie, Tessa e Luke demòran dins lor tèxte anglès originàld d’autòr.',

  homeHeroKicker: '🌲 RaggieSoft Story Crossroads • Bòsc Nacionàld de Colville, Estìu 2000',
  homeHeroTitle: 'Cìnc Mìlhas Pàssat la Clotùra, Degùn Crìda—e Degùn els Sepàra.',
  homeHeroLead:
    'Tòta lor vìda, els triplèts de dètz-e-uèit àns Luke, Tessa e Sadie Bridger an aimàt tòt fàire ensèmps—e tòta lor vìda, lors parènts an cridàt per els separàr. Fòrabandìts el dzòrn de lors dètz-e-uèit àns per avèr refusàt de se partìr, pàssan la clotùra vèrs un miliòn d’àcres de bòsc sèns volcans amb tres sàcs de tèla, una tènda, els otìls de l’àvi Owen e sa guitàrra acùstica de 1974.',
  homeHeroCtaRead: 'Legìr l’Episòdi 1 →',
  homeHeroCtaCrossroads: 'Exploràr els Dòs Cairefòrcs',
  homeHeroCtaMusic: 'Visitàr The Listening Room',
  homeHeroCaption:
    'Un romàn interactìv ònt dòs cairefòrcs Story Crossroads a tres camìns crèan nòu istòrias d’estìu al bòsc.',

  homeTripletsKicker: 'Sièis Màns, Una Règla Inseparàbla',
  homeTripletsHeading: 'Rencontràtz Luke, Tessa e Sadie Bridger',
  homeTripletsLead:
    'El fràire Luke e sas sorèldas dzemèldas Tessa e Sadie càmbian una primièra nuòit de patz sèns crìts en una vìda bastìda a la màn al bòsc profònd.',
  homeTripletVoiceLabel: 'Vòtz Musicàlda :',
  homeTripletPackLink: 'Sàc e Saber-Fàire →',

  homeCrossroadsKicker: 'Primièr Story Crossroads • Ròca Nàuta Sòbre la Gòrdza',
  homeCrossroadsHeading: 'Tres Refùgis de Ròca Nàuta dins la Vàld de Cedar Run',
  homeCrossroadsLead:
    'Aprèp avèr escartàt la plàdza bàssa prèp de l’àiga abàns el delùvi de quarànta òras de julhèt, Luke, Tessa e Sadie causìsson èntre tres refùgis nàuts que se tòrnan dzònher en gardànt l’abrìc exàct qu’avètz bastìt.',

  homeShelterKicker: 'Progressiòn de l’Abrìc Bastìt a la Màn',
  homeShelterHeading: 'D’una Tènda de Nilòn al Cèdre e a la Pièra',
  homeShelterLead:
    'Percorrètz las quàtre etàpas per veire còm el cèdre ròtz casùt, el granìt e l’ardzìla venon un refùgi sèc e segùr.',

  homeSkyKicker: 'Delùvi d’Estìu, Nèu Dòlza e Vòlta d’Estèlas',
  homeSkyHeading: 'Plùia Dòlza sus el Cèdre—e la Via Lactèa Sòbre els Pìns',
  homeSkyPara1:
    'Abrigàda dins una vàld a 1 900 pès dins el bòsc de Colville—luènh dels volcans de las Cascades—Cedar Run travèrsa las gràndas plùias d’estìu sus la ròca nàuta e acuèlh una nèu leugièra e silenciòsa en ivèrn.',
  homeSkyPara2:
    'Aprèp dètz-e-uèit àns dins un ostàld plèn de crìts, els triplèts àiman la plùia : escòltan quarànta òras d’àiga batènt lor tèit sèc, puèi admìran a mièdzanuòit la Via Lactèa lusènta a uetànta mìlhas de tòta vìla.',
  homeSkyCta: 'Exploràr las Saisòns e el Cèld de Nuòit →',
  homeSkyCaption:
    'A uetànta mìlhas de tòt fanàld, las nuòits clàras aprèp la plùia revèlan el flùme d’estèlas sòbre Cedar Run.',

  homeSongbookKicker: 'Calòr Acùstica de las Annàdas 1975',
  homeSongbookHeading: 'El Canzonièr del Fuòc de Cedar Run',
  homeSongbookLead:
    'Inspiràt per las canzòns pastoràldas de 1975 amb guitàrra acùstica, càissa de fùsta e armonìas fratèrnàldas a tres vòtzes sus la guitàrra Clearwater 1974 de l’àvi Owen.',

  tripletsPageKicker: 'Guìda dels Personàtges e dels Sàcs • Nascùts el 20 de Dzùnh de 1982',
  tripletsPageHeading: 'Luke, Tessa e Sadie Bridger',
  tripletsPageLead:
    'El fràire Luke e las sorèldas dzemèldas Tessa e Sadie son partìts amb sòmament tres sàcs de tèla—e dètz-e-uèit àns d’abitud de trabalhàr a sièis màns.',
  tripletsHeroAlt:
    'Pantalòns de tèla blàva, camìsa de flanèla olìva, camìsa crèma, tricòt raiàt e bòtas de cuèr gitats sens òrdre al sèc sus una ròca de granìt al solèlh vèrs Cedar Run mentre Luke, Tessa e Sadie rìson dins l’àiga esmeràlda.',
  tripletsHeroCaption:
    'Primièr matìn a Cedar Run : gardàr lors sòlas vèstis de cotòn sècas sus el granìt càld mentre l’àiga frèsca làva dètz-e-uèit àns de tensiòn.',
  tripletSpotLabel: 'Còm el Reconèisser :',
  tripletPackLabel: 'Portàt Pàssat la Clotùra :',
  tripletSkillsHeading: 'Especialitàts del Bòsc',
  tripletHarmonyLabel: 'Vòtz d’Armonìa :',
  triplets: [
    {
      ...EN_US_PACK.triplets[0],
      role: 'Fràire Triplèt • Narratòr ("Ièu") e Fustièr',
      birthNote: 'Nascùt el 20 de dzùnh de 1982 (18 àns a l’estìu de 2000)',
      visualSignature:
        'Cabèls castànhs clàrs esclairìts pel sòld, uèlhs avellàna, camisòla grìsa sòta una flanèla olìva, jeans de cotòn e bòtas de cuèr.',
      wildernessSkills: [
        'Fèndre de pòsts e de teulètas de cèdre ròtz amb el departidòr d’acièr e el màlh de fùsta',
        'Bastìr de muràlhas de granìt a pièra sèca e ledzèr las gòrdzas de crèissa',
        'Escultàr la càissa de percussiòn de cèdre, culhièras e bìgas d’avèt'
      ],
      musicalVoice: 'Baritòn-tenòr càld e guitàrra ritmìca en acòrd dubèrt.',
      carriedInPack:
        'El rotlèu d’otìls de tèla ciràda de l’àvi Owen Sawyer (departidòr, destràld, cotèld de dòas màns, làma de sèga, cisèlds, pièra d’afilar, còrda e amòs).',
      bio: 'Càlme, observatòr e protectòr de sas sorèldas, Luke aprenguèt la fustarìa e la pièra sèca dins el talhièr de l’àvi Owen. Quànd lors parènts volguèron separàr els tres triplèts a dètz-e-uèit àns, Luke tinguèt el filfèrre dubèrt vèrs el bòsc.'
    },
    {
      ...EN_US_PACK.triplets[1],
      role: 'Sorèlda Dzemèlda #1 • Mecànica de Sentièr, Culhidòra e Gardiàna del Fuòc',
      birthNote: 'Nascùda el 20 de dzùnh de 1982 (18 àns a l’estìu de 2000)',
      visualSignature:
        'Lùngs cabèls castànhs estacàts a mièdza-tèsta amb un cordòn de cuèr, uèlhs grìs-avellàna, camisòla crèma sòta una vèsta de tèla ocre e bracialèt de cuèr trenàt.',
      wildernessSkills: [
        'Trenàr de nàssas de sàlze ròtz per las trùitas de rìu',
        'Culhìr mirtìls de montànha, frambòisas salvàtges, farìna de bòa, bùlbs de camàs e cantarèldas dauràdas',
        'Mantenìr el fumadòr de vèrnhe dòlz e dzogàr sus sa càissa de percussiòn de cèdre'
      ],
      musicalVoice: 'Àlto-mèzzo clàra e rìtme de percussiòn sus fùsta.',
      carriedInPack:
        'La tènda blàva e blànca, la bàrra de fèrre a belùgas, la còrda trenàda e la mitàt de la civàda e dels fasòls sècs.',
      bio: 'Dirècta, sèns pòur e uròsa quànd resòlv un problèma amb sas màns, Tessa càmbia el estrès en acziòn. Donàtz-li de bràncas de sàlze, de pièras de rìu o un pendìs de mirtìls, e el càmp vèn un ostàld abàns el sòld colcàt.'
    },
    {
      ...EN_US_PACK.triplets[2],
      role: 'Sorèlda Dzemèlda #2 • Navigatrìtz, Sògns e Compositòra',
      birthNote: 'Nascùda el 20 de dzùnh de 1982 (18 àns a l’estìu de 2000)',
      visualSignature:
        'Visàtge idèntic a Tessa amb els cabèls castànhs liùres sus las espàldas, camisòla raiàda marìna e blànca sòta un gilet bordèu e bracialèt trenàt.',
      wildernessSkills: [
        'Ledzèr els embuts de crèissa, l’àire frèsc e las fònts sus las càrtas topografìcas',
        'Filtràr la cèndra blanca de vèrnhe per fàire de sabòn a la mènta salvàtge e secàr els frùits al sòld',
        'Tisànas del bòsc, càlcul de las resèrvas e conservaziòn en àiga frèsca'
      ],
      musicalVoice: 'Sopràn-mèzzo cristallìna d’estìl 1975, guitàrra als dèts e arrandzàira a tres vòtzes.',
      carriedInPack:
        'La guitàrra Clearwater 1974 de l’àvi Owen dins son estùtz nègre, las càrtas plastificàdas, el pairòld esmaltàt e la pòcha estanca amb els 412 dolàrs intàctes.',
      bio: 'Pensadìssa e valènta sòta un sorìre dòlz, Sadie vei el terrèn e las saisòns tres pàsses a l’avànça. Càda sèr al fuòc, sos acòrds acùstics fàn dels tres triplèts un verài grùp.'
    }
  ],

  sheltersPageKicker: 'Engenharìa del Bòsc e Despènsa Salvàtge',
  sheltersPageHeading: 'Còm Lor Abrìc Crèis al Fìl de las Setmànas',
  sheltersPageLead:
    'Sèns talhàr un sòld àrbre vìu ni visitàr cap de botèga, els triplèts bastìsson sus la ròca nàuta amb de cèdre ròtz casùt, d’avèt pelàt, de pièra de rìu, d’ardzìla glaciària e las recòltas de la montànha.',
  shelterStages: [
    {
      ...EN_US_PACK.shelterStages[0],
      label: 'Etàpa 1 : Tènda Nàuta',
      timeline: 'Dzòrns 1–2 • Fìn de Dzùnh 2000',
      headline: 'Trènta-Cìnc Pès Sòbre la Gòrdza : Tènda, Fuòc de Pièra e Patz Complèta',
      summary:
        'En escartànt la plàdza de sàbla bàssa prèp de l’àiga, Luke, Tessa e Sadie plàntan lor tènda trènta-cìnc pès mài nàut sus el granìt sèc e dzònhon lors dòs sàcs de dormìr en una sòla flassàda.',
      materialsUsed: [
        'Tènda blàva e blànca sus la terràssa de granìt a 35 pès',
        'Bràncas sècas de pìn ponderòsa e escòrça intèrna de cèdre',
        'Fògàlha de pièra cavàda fins a la sàbla mineràlda'
      ],
      rainAndWarmthNote:
        'Abrigàts sòta cènt pès de pìns luènh de las crèissas, amb tres estèlas clàras pel tèit e zèro crìt dins la nuòit.'
    },
    {
      ...EN_US_PACK.shelterStages[1],
      label: 'Etàpa 2 : Solièr de Cèdre',
      timeline: 'Setmàna 1 • Fìn de Dzùnh 2000',
      headline: 'S’Auzàr del Sòld Frèsc amb el Cèdre Casùt e l’Avèt Pelàt',
      summary:
        'Sèns abàtre cap d’àrbre vìu, els triplèts fèndon de pòsts drèitas de cèdre ròtz amb el departidòr d’acièr de l’àvi Owen e un màlh de mèlsa, auzànt lor lèit de dètz-e-uèit pòlzes.',
      materialsUsed: [
        'Còr de cèdre ròtz casùt de uetànta pès',
        'Travèrsas d’avèt pelàt e forcas de carenàtge',
        'Ligàms de racìna d’avèt e d’escòrça de cèdre'
      ],
      rainAndWarmthNote:
        'Quànd la plùia d’estìu davàla la vàld, l’àiga còla sòta el solièr auzàt mentre la pièra del fuòc reenvìa la calòr.'
    },
    {
      ...EN_US_PACK.shelterStages[2],
      label: 'Etàpa 3 : Pòrgue e Delùvi',
      timeline: 'Setmànas 2–4 • Julhèt 2000',
      headline: 'Muràlhas Estàncas, Quarànta Òras de Delùvi e Pòrgue de Guitàrra',
      summary:
        'Acabàt dzùst quànd s’acàba el darrièr flòc de civàda, el tèit de teulètas de cèdre, el mortièr d’ardzìla e el pòrgue de quàtre pès gàrdan els triplèts sècs pendent quarànta òras de plùia diluviàna.',
      materialsUsed: [
        'Làuvas de granìt a pièra sèca sagelàdas amb d’ardzìla e de mòssa',
        'Dòble tèit de teulètas de cèdre e trìpla escòrça',
        'Cavìlhas de secàtge prèp del fuòc e pòrgue cobèrt de quàtre pès'
      ],
      rainAndWarmthNote:
        'Memè pendent quarànta òras de tempèsta, cap de gòta tràversa el tèit—inspirànt la canzòn « Rain on Split Cedar ».'
    },
    {
      ...EN_US_PACK.shelterStages[3],
      label: 'Etàpa 4 : Resèrvas d’Agòst',
      timeline: 'Agòst–Setèmbre 2000',
      headline: 'Trùita Fumàda, Pòts de Terrìssa, Quàtre Còrdas de Fùsta e Primièr Àur',
      summary:
        'Al còr de l’abondànzia d’agòst, els triplèts apòndon trùita fumàda al vèrnhe, pòts de terrìssa cuòits al fuòc o sabòn a la mènta salvàtge e quatre còrdas de mèlsa sèca abàns las primièras fuèlhas dauràdas.',
      materialsUsed: [
        'Fumadòr d’escòrça de cèdre e tàulas de sàlze al sòld',
        'Pòts d’ardzìla glaciària sagelàts amb de resìna de pìn e làuvas',
        'Quàtre còrdas de mèlsa fendùda e tremuèdza de cèndra pel sabòn'
      ],
      rainAndWarmthNote:
        'Setànta-cìnc dzòrns pàssat la clotùra—amb tots els 412 dolàrs intàctes—la Via Lactèa resplendìs sòbre lor pòrgue.'
    }
  ],

  crossroadsPageKicker: 'RaggieSoft Story Crossroads • Dòs Cairefòrcs = Nòu Refùgis d’Estìu',
  crossroadsPageHeading: 'Nòu Combinaziòns d’Abrìc dins Cedar Run',
  crossroadsPageLead:
    'Dins els romàns interactìvs RaggieSoft Story Crossroads, las bràncas se sepàran puèi se tòrnan dzònher en gardànt en memòria càda causìda. Dins l’Episòdi 1, vòstre abrìc de dzùnh e vòstre mestièr d’agòst fòrman nòu refùgis salvàtges :',
  crossroadsDecisionBtn: 'Legìr el Capìtold 2 en Book Reader →',
  footholds: [
    {
      ...EN_US_PACK.footholds[0],
      badge: 'Cairefòrc 1 • Opziòn 1',
      title: 'La Terràssa del Cèdre al Revolt del Rìu',
      locationSummary: 'Trènta-cìnc pès sus la ròca de granìt sòbre tres gòrgs esmeràlda',
      shelterStrategy:
        'Luènh de la sàbla bàssa inondàbla, els triplèts s’apòian contra un cèdre ròtz casùt de uetànta pès per fèndre de pòsts e de teulètas amb el departidòr de l’àvi Owen.',
      forageAndWater:
        'Nàssas de sàlze per las trùitas, fràisas e frambòisas salvàtges, galètas de bòa e ortìgas tendras.',
      rainExperience:
        'Memè pendent quarànta òras de delùvi, l’àiga còla sus las teulètas de cèdre trènta-cìnc pès sòbre el torrènt.'
    },
    {
      ...EN_US_PACK.footholds[1],
      badge: 'Cairefòrc 1 • Opziòn 2',
      title: 'L’Abrìc Sòta la Bàuma de Granìt al Sud',
      locationSummary: 'Mièdza-mìlha mài nàut sòbre cìnc àcres de pràda ensolelhàda',
      shelterStrategy:
        ' Tancàr una bàuma sèca de dòtze pès de fònd amb de làuvas de granìt, de pèrdzas de pìn e de mortièr d’ardzìla sòta una chaminèia naturàlda.',
      forageAndWater:
        'Mirtìls de montànha secàts sus el granìt càld, bùlbs de camàs rostìts, cèbas salvàtges e una fònt frèsca a seissànta pàsses.',
      rainExperience:
        'Una cortìna d’àiga tòmba davànt el bòrd de ròca mentre dètz mìla tònas de granìt gardan la calòr del sòld tòta la nuòit.'
    },
    {
      ...EN_US_PACK.footholds[2],
      badge: 'Cairefòrc 1 • Opziòn 3',
      title: 'La Fònt de Pièra Oblidàda dels Àns 1930',
      locationSummary: 'Còld abrigàt d’avèts e de mèlsas al cap de la fònt',
      shelterStrategy:
        'Auzàr una bìga d’avèt de sètze pès, de cabiròns de mèlsa, trìpla escòrça de cèdre e un pòrgue al sud sus quatre muràlhas de pièra de 1930.',
      forageAndWater:
        'Cantarèldas dauràdas secàdas sòta els cabiròns, frambòisas salvàtges, racìnas rostìdas e un bacin intèrne d’àiga a 42 gràds.',
      rainExperience:
        'La plùia de montànha murmùra sus l’escòrça espèssa mentre la fònt intèrna cànta dòlzament contra la pièra.'
    }
  ],
  augustCrossroadsKicker: 'Segònd Story Crossroads • Abondànzia d’Agòst (Capìtold 6 → Capìtold 8)',
  augustCrossroadsHeading: 'Quàld Mestièr d’Agòst Bastìsson las Sièis Màns ?',
  augustCrossroadsLead:
    'Aprèp el delùvi de julhèt e el darrièr gràn de sàld, las tres bràncas se tòrnan dzònher abàns de causìr èntre tres grànds mestièrs d’agòst al bòsc :',
  augustDecisionBtn: 'Legìr el Cairefòrc d’Agòst (Capìtold 6) →',
  augustCrafts: [
    {
      ...EN_US_PACK.augustCrafts[0],
      badge: 'Cairefòrc 2 • Mestièr 1',
      title: 'El Fumadòr de Vèrnhe Dòlz e las Tàulas de Sàlze',
      summary:
        'Cavàr un canàld de pièra de dètz pès per menàr un fùm frèsc dins un tipi d’escòrça de cèdre a costàt de tàulas de sàlze al sòld.',
      preservedStores:
        'Cìnc dotzènas de filèts de trùita fumàts e dètz-e-uèit rotlèus de pàsta de mirtìls conservàts sèns cap de sàld.'
    },
    {
      ...EN_US_PACK.augustCrafts[1],
      badge: 'Cairefòrc 2 • Mestièr 2',
      title: 'El Fòrn de Terrìssa Glaciària e la Càva de Làuvas',
      summary:
        'Culhìr l’ardzìla blàva-grìsa descobèrta per la crèissa, la mesclàr amb de sàbla de granìt e cuòire al fuòc de veràis pòts estancs.',
      preservedStores:
        'Dòtze pòts de terrìssa sagelàts amb de resìna de pìn dins una càva frèsca de mòssa plèna de camàs rostìts e cèbas secàdas.'
    },
    {
      ...EN_US_PACK.augustCrafts[2],
      badge: 'Cairefòrc 2 • Mestièr 3',
      title: 'Sabòn a la Mènta, Tisànas e Legnhièr de Quàtre Còrdas',
      summary:
        'Filtràr sièis setmànas de cèndra blanca de vèrnhe dins una tremuèdza de cèdre per fàire de sabòn dòlz a la mènta a costàt d’un grànd legnhièr.',
      preservedStores:
        'Pàns de sabòn a la mènta salvàtge, màzels de gratacùl e mènta sòta els cabiròns e quatre còrdas de mèlsa sèca.'
    }
  ],

  skyPageKicker: 'Bòsc Nacionàld de Colville • Zèro Volcàn',
  skyPageHeading: 'Delùvis d’Estìu, Nèu Leugièra e la Via Lactèa Sòbre els Pìns',
  skyPageLead:
    'La cadèna de Kettle River es fàita de granìt ancìan, de pìns, de cèdres e de mèlsas dauràdas d’autòmn a l’òmbra pluviòsa de las Cascades—amb un dels cèlds de nuòit mài pùrs del continènt.',
  skyPageCaption:
    'Clicàtz sus « 🌌 Cèld d’Estèlas » en nàut a drèita per veire tòt el sìte dins las colòrs noctùrnas de Cedar Run.',
  skyCard1Kicker: 'Refùgi de Ròca Nàuta',
  skyCard1Title: 'Perquè Àiman la Plùia',
  skyCard1Body:
    'En seguretàt trènta-cìnc pès sòbre la gòrdza, Luke, Tessa e Sadie acuèlhon càda tempèsta. Quarànta òras de plùia batènt lor tèit sèc esfàçan tòt sovenìr dels crìts d’autrefètz.',
  skyCard2Kicker: 'Nèu Sèca d’Interiòr',
  skyCard2Title: 'Vàld Abrigàda e Nèu Poudròsa',
  skyCard2Body:
    'A 150 mìlhas a l’èst de las Cascades, la vàld a 1 900 pès evìta la nèu pesùga de la còsta : aprèp l’àur de las mèlsas d’octòbre vèn una nèu leugièra qu’isòla els tèits mentre l’àiga vìva còla tòt l’ivèrn.',
  skyCard3Kicker: 'Agachàr Amònt Ensèmps',
  skyCard3Title: 'Cèld Pùr de la Via Lactèa',
  skyCard3Body:
    'A mài de uetànta mìlhas de tòta vìla, el cèld lavàt per la plùia desvèla desènas de milièrs d’estèlas e el rìu d’ardzènt de la Via Lactèa d’una crèsta a l’àutra.',

  songbookPageKicker: 'Engine Room Records • Esperìt Folk Pastoràld de 1975',
  songbookPageHeading: 'Canzòns de Cedar Run',
  songbookPageLead:
    'Càda sèr prèp de las bràsas, Sadie prèn la guitàrra Clearwater 1974 de l’àvi Owen, Tessa bàt el rìtme sus sa càissa de cèdre e els tres triplèts càntan a tres vòtzes.',
  songs: [
    {
      ...EN_US_PACK.songs[0],
      chapterTieIn: 'Episòdi 1, Capìtold 1 • Àiga de Nèu e Cèdre Ròtz',
      tempoAndFeel: 'Balàda Folk Pastoràlda 1975 • Bànda Analogìca Càlda',
      instruments: 'Guitàrras acùsticas 6 e 12 còrdas, piàno drèit, bàssa sèns trèstas, armonìas a tres vòtzes',
      storyContext:
        'Escrìcha aprèp lor primièra nuòit sèns crìts pàssat el filfèrre e lor bành matinièr dins el gòrg de granìt—celebrànt el rìu ònt degùn els pòt separàr.'
    },
    {
      ...EN_US_PACK.songs[1],
      chapterTieIn: 'Episòdi 1, Capìtold 5 • Quànd el Cèld se Dubriguèt Sòbre Kettle Range',
      tempoAndFeel: 'Guitàrra Acùstica Dòlza en Rè Bàs e Armonìa de Plùia',
      instruments: 'Guitàrra d’avèt en Rè bàs, percussiòn dòlza sus fùsta, vòtzes dzemèldas e baritòn',
      storyContext:
        'Compausàda sòta lor flassàda comuna mentre lors jeans sècan prèp del fuòc e quarànta òras de delùvi bàton el tèit sèns cap de gòta dedìns.'
    },
    {
      ...EN_US_PACK.songs[2],
      chapterTieIn: 'Camìn 1 • La Terràssa del Cèdre al Revolt del Rìu',
      tempoAndFeel: 'Rìtme Contàire Acùstic Ensolelhàt dels Àns 1970',
      instruments: 'Dòas guitàrras d’acièr, càissa de percussiòn de cèdre, contrabàssa càlda',
      storyContext:
        'Ritmàda pel clàc net del departidòr de l’àvi Owen fendènt el cèdre ròtz trènta-cìnc pès sòbre la gòrdza e las trùitas dauràdas de Tessa.'
    },
    {
      ...EN_US_PACK.songs[3],
      chapterTieIn: 'Camìn 2 • L’Abrìc Sòta la Bàuma de Granìt al Sud',
      tempoAndFeel: 'Balàda de Pràda Acùstica e Piàno de 1975',
      instruments: 'Arpèdzis de guitàrra, acòrds càlds de piàno drèit, refrành a tres vòtzes',
      storyContext:
        'Inspiràda pels dèts tenchàts de mirtìls dins cìnc àcres de sòld e la calòr gardàda per la falàisa de granìt tòta la nuòit.'
    },
    {
      ...EN_US_PACK.songs[4],
      chapterTieIn: 'Camìn 3 • La Fònt de Pièra Oblidàda',
      tempoAndFeel: 'Vàlsa Acùstica de Nàuta Crèsta e Armonìca 1975',
      instruments: 'Guitàrra a 3/4, armonìca dòlza, armonìas fratèrnàldas luminòsas',
      storyContext:
        'Cantàda sòta els cabiròns nuòus de mèlsa dins l’abrìc de pièra de 1930 mentre la fònt frèsca cànta dins son bacin.'
    },
    {
      ...EN_US_PACK.songs[5],
      chapterTieIn: 'Episòdi 1, Capìtold 5 • Ònt Èra la Plàdza de Sàbla (Mièdzanuòit)',
      tempoAndFeel: 'Noctùrn Àmple 1975 • Piàno e Armonìcas 12 Còrdas',
      instruments: 'Piàno acùstic en cascàda, guitàrra 12 còrdas, vòtzes sostengùdas dins la nuòit',
      storyContext:
        'Aprèp quarànta òras de plùia qu’an lavàt l’àire de la montànha, Luke, Tessa e Sadie admìran la Via Lactèa sòta lor flassàda de làna.'
    }
  ],

  footerHeading: 'Cedar Run • Un Mònd RaggieSoft Story Crossroads',
  footerCreditText:
    'Escrìch, prodùit e publicàt per Michael P. Ragsdale a travèrs RaggieSoft Story Crossroads, Ocean View Archives e Engine Room Records.',
  footerPillBook: '📚 Legìr en Book Reader',
  footerPillMusic: '🎧 Escoltàr en The Listening Room',
  footerPillLore: '🧭 Archìu Universàld de Lore',
  footerPillBackstage: '🎬 RaggieSoft Backstage',
  footerLicenseLabel: 'Licèncias Dubèrtas :',
  footerLicenseBodyBeforeMit: 'El còde fònt es publicàt sòta la ',
  footerLicenseBodyBetween: '. Els capìtolds, personàtges, imàtges e paràulas son sòta ',
  footerLicenseBodyCommercialPrefix: ' (demàndas comerciàldas via ',
  footerLicenseBodyAfter: ').',
  footerGovernanceLabel: 'Governànça RaggieSoft :',
  footerPrivacy: 'Confidencialitàt',
  footerTerms: 'Condiziòns d’Ùs',
  footerAiGovernance: 'IA e Creaziòn | Governànça RaggieSoft',
  footerDisclaimerAria: 'Avìs d’òbra de ficziòn',
  footerDisclaimerLabel: 'Avìs de Personàtges e Entitàts Fictìus :',
  footerDisclaimerBody:
    'Cedar Run es una òbra de ficziòn. Tots els personàtges (inclùs Luke, Tessa e Sadie Bridger, Owen Sawyer e Richard e Evelyn Bridger), grùps, universitats (CPI, VDU), entrepròsas (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire, Clearwater), transpòrts e evenimènts son fictìus. Els nòms geogràfics publìcs còm Colville National Forest e Kettle River Range sèrvon sòmament de càdre a de luòcs fictìus còm Cedar Run Creek. RaggieSoft, RaggieSoft Media, Engine Room Records, Ocean View Archives e RaggieSoft Story Crossroads son de nòms de màrca personàlds non constituìts en societàt de Michael P. Ragsdale.'
};
