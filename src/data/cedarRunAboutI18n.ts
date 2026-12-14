/**
 * @license MIT
 * ============================================================================
 * src/data/cedarRunAboutI18n.ts — 9-Language `/about`, `/about/characters`,
 * `/about/locations`, Interior Navigation Sidebar & Episode 2 Crossroads Data
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL MULTILINGUAL WORLDBUILDING GUIDE):
 *   Why does this separate TypeScript module exist?
 *     Keeping our new interior encyclopedia sections (`/about`, `/about/characters`,
 *     `/about/locations`), the sticky two-column Interior Page Navigation Sidebar,
 *     and Episode 2's Autumn Winterization Crossroads (`27` total homestead
 *     combinations) in their own dedicated, strongly typed module keeps each
 *     source file readable and well-organized while guaranteeing 100% compile-time
 *     coverage across all 9 languages of the RaggieSoft Consumer Network:
 *       1. `en-us`       — English (United States)
 *       2. `x-valdauran` — Valdauràn (6-rule Alpine Romance conlang, grave accents only!)
 *       3. `fr-ca`       — Français (Canada)
 *       4. `en-gb`       — English (United Kingdom)
 *       5. `en-ca`       — English (Canada)
 *       6. `de`          — Deutsch
 *       7. `fr`          — Français (Europe)
 *       8. `cs`          — Čeština
 *       9. `la`          — Latina (Romana — Classical Roman Latin)
 *
 *   Consumer-Friendly Language & Valdauràn Orthography Rules:
 *     - Every string on screen is written warmly for everyday readers and music
 *       listeners—zero technical web or operating-system jargon.
 *     - Every `RouteMeta` entry enforces `<= 60` characters for `seoTitle` and
 *       `<= 155` characters for `seoDescription` (checked automatically by
 *       `scripts/prerender.mjs`).
 *     - Every `x-valdauran` string uses grave accents (`à, è, ì, ò, ù`)
 *       exclusively—never acute accents (`á, é, í, ó, ú`).
 * ============================================================================
 */

import { CDN_BASE, BOOK_BASE, type RouteMeta } from './cedarRunData';
import type { LocaleCode, AugustCraftOption } from './cedarRunI18nTypes';

export interface SidebarJumpAnchor {
  id: string;
  label: string;
}

export interface AboutCharacterDossier {
  id: string;
  badge: string;
  name: string;
  role: string;
  summary: string;
  bondAndHabits: string;
  signatureDetailLabel: string;
  signatureDetail: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
}

export interface AboutLocationDossier {
  id: string;
  badge: string;
  name: string;
  elevationAndTerrain: string;
  summary: string;
  storySignificanceLabel: string;
  storySignificance: string;
  imageUrl: string;
  imageAlt: string;
  imageCaption: string;
}

export interface AboutTimelineEpisode {
  badge: string;
  title: string;
  dateSpan: string;
  summary: string;
  ctaLabel: string;
  ctaUrl: string;
}

export interface CedarRunAboutLocalePack {
  // Three new canonical SEO routes (`/about`, `/about/characters`, `/about/locations`)
  aboutRoutes: [RouteMeta, RouteMeta, RouteMeta];

  // Sticky Interior Sidebar Chrome (rendered on every interior route!)
  sidebarAriaLabel: string;
  sidebarAboutGroupHeading: string;
  sidebarGuidesGroupHeading: string;
  sidebarOnThisPageHeading: string;
  sidebarReadGroupHeading: string;
  sidebarNavHome: string;
  sidebarNavAbout: string;
  sidebarNavCharacters: string;
  sidebarNavLocations: string;
  sidebarNavTripletsPack: string;
  sidebarNavShelters: string;
  sidebarNavCrossroads: string;
  sidebarNavSky: string;
  sidebarNavSongbook: string;
  sidebarBtnEpisode1: string;
  sidebarBtnEpisode2: string;

  // Route `/about` — Story Overview, Untouched Sanctuary & 27-Combination Architecture
  aboutKicker: string;
  aboutHeading: string;
  aboutLead: string;
  aboutHeroImgUrl: string;
  aboutHeroImgAlt: string;
  aboutHeroCaption: string;

  aboutPremiseId: string;
  aboutPremiseAnchorLabel: string;
  aboutPremiseKicker: string;
  aboutPremiseHeading: string;
  aboutPremisePara1: string;
  aboutPremisePara2: string;

  aboutSanctuaryId: string;
  aboutSanctuaryAnchorLabel: string;
  aboutSanctuaryKicker: string;
  aboutSanctuaryHeading: string;
  aboutSanctuaryPara1: string;
  aboutSanctuaryPara2: string;

  aboutDiamondsId: string;
  aboutDiamondsAnchorLabel: string;
  aboutDiamondsKicker: string;
  aboutDiamondsHeading: string;
  aboutDiamondsPara1: string;
  aboutDiamondsPara2: string;

  aboutTimelineId: string;
  aboutTimelineAnchorLabel: string;
  aboutTimelineHeading: string;
  aboutEpisodes: [AboutTimelineEpisode, AboutTimelineEpisode];

  aboutExploreCardsHeading: string;
  aboutCardCharactersTitle: string;
  aboutCardCharactersBody: string;
  aboutCardCharactersCta: string;
  aboutCardLocationsTitle: string;
  aboutCardLocationsBody: string;
  aboutCardLocationsCta: string;

  // Route `/about/characters` — Luke, Tessa, Sadie, Pebble & Grandpa Owen Sawyer
  charactersKicker: string;
  charactersHeading: string;
  charactersLead: string;
  charactersBondLabel: string;
  characterDossiers: AboutCharacterDossier[];

  // Route `/about/locations` — Non-Volcanic Kettle Range & Cedar Run Valley Landmarks
  locationsKicker: string;
  locationsHeading: string;
  locationsLead: string;
  locationsTerrainLabel: string;
  locationDossiers: AboutLocationDossier[];

  // Episode 2 Third Story Crossroads (`autumn-winterization-craft-2000` on `/crossroads`)
  autumnCrossroadsKicker: string;
  autumnCrossroadsHeading: string;
  autumnCrossroadsLead: string;
  autumnDecisionBtn: string;
  autumnCraftBenefitLabel: string;
  autumnCraftReadBtn: string;
  autumnCrafts: AugustCraftOption[];
}

const ABOUT_IMAGES = {
  aboutHero: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e002/nov_2000_first_snow_porch_harmony_pebble_flannel_collar.jpg`,
  portraitTrio: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`,
  luke: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e002/oct_2000_golden_tamarack_needles_double_wall_enclosure.jpg`,
  tessa: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_cedar_run_high_summer_percussion_box_songbook.jpg`,
  sadie: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/sep_2000_cedar_run_end_of_summer_golden_crest_harmony.jpg`,
  pebbleTrade: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_pebble_woodrat_quartz_trade_rafter_beam.jpg`,
  pebbleFrost: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e002/sep_2000_pebble_hazelnut_trading_saucer_first_frost.jpg`,
  creekBench: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route1_completed_cedar_shake_porch_thimbleberries.jpg`,
  floodSandbar: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_cedar_run_raging_flood_burying_sandbar.jpg`,
  graniteOverhang: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route2_granite_overhang_completed_hearth_drying_berries.jpg`,
  stoneSpringhouse: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route3_stone_springhouse_completed_bark_porch_chanterelles.jpg`,
  snowlineRidge: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e002/oct_2000_white_snowline_walking_down_ridge_hearth_pebble.jpg`,
  autumnCraft1: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/oct_2000_craft1_hot_stone_cedar_steam_alcove_exterior.jpg`,
  autumnCraft2: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/oct_2000_craft2_beaten_cedar_bark_wool_pitch_boots_cattail.jpg`,
  autumnCraft3: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/oct_2000_craft3_frost_rosehip_larder_carved_cedar_dulcimer.jpg`
} as const;

const AUTUMN_CRAFT_URLS = {
  craft1: `${BOOK_BASE}/paths/hot-stone-cedar-bathhouse/e002/c003/p001`,
  craft2: `${BOOK_BASE}/paths/cedar-bark-winter-gear-and-loft/e002/c003/p001`,
  craft3: `${BOOK_BASE}/paths/frost-harvest-and-cedar-dulcimer/e002/c003/p001`
} as const;

/**
 * ============================================================================
 * 1. `en-us` — ENGLISH (UNITED STATES)
 * ============================================================================
 */
const EN_US_ABOUT: CedarRunAboutLocalePack = {
  aboutRoutes: [
    {
      path: '/about',
      navLabel: 'About',
      seoTitle: 'About Cedar Run | Wilderness Story Crossroads Novel',
      seoDescription:
        'Discover the story behind Cedar Run: three inseparable triplets, a wild woodrat named Pebble, and 27 homestead combinations in Northeast Washington.',
      ogImage: ABOUT_IMAGES.aboutHero
    },
    {
      path: '/about/characters',
      navLabel: 'Characters',
      seoTitle: 'Characters & Pebble | Luke, Tessa & Sadie Bridger',
      seoDescription:
        'Meet Luke, Tessa, and Sadie Bridger—plus Pebble, the wild female bushy-tailed woodrat who claimed their warm rafters and her three pet humans.',
      ogImage: ABOUT_IMAGES.pebbleTrade
    },
    {
      path: '/about/locations',
      navLabel: 'Locations',
      seoTitle: 'Cedar Run Valley Locations | Colville Forest Guide',
      seoDescription:
        'Explore the Kettle Range landmarks of Cedar Run: the 35-foot cedar shelf, flood-scoured plunge pool, granite overhang, and 1930s stone springhouse.',
      ogImage: ABOUT_IMAGES.creekBench
    }
  ],

  sidebarAriaLabel: 'Cedar Run World Guide Navigation',
  sidebarAboutGroupHeading: 'About the Story',
  sidebarGuidesGroupHeading: 'Interactive Field Guides',
  sidebarOnThisPageHeading: 'On This Page',
  sidebarReadGroupHeading: 'Read in Book Reader',
  sidebarNavHome: 'Forest Camp Home',
  sidebarNavAbout: 'About Cedar Run',
  sidebarNavCharacters: 'Characters & Pebble',
  sidebarNavLocations: 'Valley Locations',
  sidebarNavTripletsPack: 'Pack & Gear Inventory',
  sidebarNavShelters: '4-Stage Shelter Builder',
  sidebarNavCrossroads: '3 Story Crossroads (27 Routes)',
  sidebarNavSky: 'Rain, Snow & Milky Way',
  sidebarNavSongbook: '1975 Acoustic Songbook',
  sidebarBtnEpisode1: 'Read Episode 1 (June 2000)',
  sidebarBtnEpisode2: 'Read Episode 2 (Autumn & Snow)',

  aboutKicker: 'About the Interactive Novel • RaggieSoft Story Crossroads',
  aboutHeading: 'Six Hands, One Roof, and a Forest That Took Them In Whole',
  aboutLead:
    'Cedar Run is RaggieSoft’s original wilderness Story Crossroads novel—chronicling eighteen-year-old triplets Luke, Tessa, and Sadie Bridger from the afternoon they step past their back boundary fence into Colville National Forest through summer storms, golden autumn larches, and November’s first hushed snowfall.',
  aboutHeroImgUrl: ABOUT_IMAGES.aboutHero,
  aboutHeroImgAlt:
    'On a quiet snowy November morning on their dry covered cedar porch above unfrozen Cedar Run, Tessa, Luke, and Sadie Bridger sing with Grandpa Owen’s acoustic guitar while Pebble peeks her velvety chinchilla ears out of Luke’s olive flannel collar.',
  aboutHeroCaption:
    'Day 145 past the back fence: eight inches of quiet November powder, steaming rosehip tea, and Pebble keeping watch from inside Luke’s warm flannel collar.',

  aboutPremiseId: 'story-premise',
  aboutPremiseAnchorLabel: 'The Back-Fence Departure',
  aboutPremiseKicker: 'June 20, 2000 • Turning Eighteen Together',
  aboutPremiseHeading: 'Why Luke, Tessa, and Sadie Never Walked Down the Driveway',
  aboutPremisePara1:
    'All their lives, fraternal brother Luke Bridger and his identical twin sisters Tessa and Sadie genuinely preferred doing everything as one three-person team—working summers in Grandpa Owen Sawyer’s carpentry shop, studying, and harmonizing around his 1974 acoustic guitar. And all their lives, their parents shouted at them to act like ordinary siblings, split up, and go separate ways.',
  aboutPremisePara2:
    'Thrown out on their eighteenth birthday for refusing to separate, they do not walk toward the highway. Instead, they shoulder three canvas packs, Grandpa Owen’s waxed-canvas tool roll, his guitar, and four hundred and twelve saved dollars, step through the rusted barbed wire behind their woodshed into Colville National Forest just to clear their heads—and discover that one unbroken night without shouting feels like paradise.',

  aboutSanctuaryId: 'untouched-sanctuary',
  aboutSanctuaryAnchorLabel: 'Pure Wilderness Sanctuary & Pebble',
  aboutSanctuaryKicker: 'Zero Outside Intrusions • Cozy Ingenuity',
  aboutSanctuaryHeading: 'An Untouched Forest World—Plus One Four-Ounce Landlord',
  aboutSanctuaryPara1:
    'Across its entire first two episodes (June through November 2000), Cedar Run unfolds as an unhurried, deeply tactile wilderness sanctuary—zero outside humans, zero large predator scares, and every single dollar of their birthday cash still zipped untouched inside Sadie’s waterproof map pouch while six capable hands solve shelter, food, pottery, soap, and winter warmth from scratch.',
  aboutSanctuaryPara2:
    'During July’s massive forty-hour flooding rainstorm, one permanent neighbor moves in: Pebble, a wild young female bushy-tailed woodrat with soft chinchilla fur, rounded velvety ears, white paws, and a squirrel-fluffy tail. Free to roam the pines whenever she pleases, Pebble claims the warm chimney rafters—and her three quiet, guitar-playing pet humans—as her rightful domain.',

  aboutDiamondsId: 'three-diamonds',
  aboutDiamondsAnchorLabel: '27 Homestead Combinations',
  aboutDiamondsKicker: 'Diamond Story Crossroads Architecture',
  aboutDiamondsHeading: 'Three Signposts That Diverge, Rejoin, and Remember Every Choice',
  aboutDiamondsPara1:
    'Unlike old branching books with trick trapdoors or dead ends, every option in Cedar Run is a complete, coequal story. When branches rejoin ahead of major seasonal milestones—July’s forty-hour canyon flood, September’s first cool breath, and late October’s marching snowline—every chapter remembers the exact shelter and homestead crafts you built earlier.',
  aboutDiamondsPara2:
    'Choosing your June shelter foothold (3 routes), your August preservation craft (3 routes), and your October winterization project (3 routes) creates twenty-seven distinct, seamless homestead combinations—all playable free on the web or offline in RaggieSoft Book Reader.',

  aboutTimelineId: 'episodes-timeline',
  aboutTimelineAnchorLabel: 'Episodes 1 & 2 Timeline',
  aboutTimelineHeading: 'Current Story Episodes (June – November 2000)',
  aboutEpisodes: [
    {
      badge: 'Episode 1 • Summer 2000 (Days 1–75)',
      title: 'Episode 1: Past the Back Fence',
      dateSpan: 'June 20 – September 3, 2000',
      summary:
        'Rejecting a low waterside cove on sound canyon-drainage instinct, building their first permanent shelter, surviving forty hours of torrential July floodwater that buries that low cove twelve feet deep, welcoming Pebble after she swaps a fir-cone scale for Tessa’s white quartz pebble, and crafting August winter stores.',
      ctaLabel: 'Start Episode 1',
      ctaUrl: `${BOOK_BASE}/e001/c001/p001`
    },
    {
      badge: 'Episode 2 • Autumn & First Snow (Days 91–145)',
      title: 'Episode 2: Before First Snow',
      dateSpan: 'September 19 – November 12, 2000',
      summary:
        'Following Pebble’s morning trading-saucer hazelnuts to a hidden south-draw thicket after the first twenty-seven-degree frost, packing a six-inch double front wall with honey-gold tamarack needles, crafting deep-cold winter gear or a hot-stone cedar steam washhouse, and singing into eight inches of hushed November powder.',
      ctaLabel: 'Start Episode 2',
      ctaUrl: `${BOOK_BASE}/e002/c001/p001`
    }
  ],

  aboutExploreCardsHeading: 'Continue Exploring the World Guide',
  aboutCardCharactersTitle: 'Characters & Pebble',
  aboutCardCharactersBody:
    'Read full profiles for Luke, Tessa, and Sadie Bridger, their self-appointed bushy-tailed woodrat landlord Pebble, and Grandpa Owen Sawyer’s lasting legacy.',
  aboutCardCharactersCta: 'Meet the Characters',
  aboutCardLocationsTitle: 'Cedar Run Valley Locations',
  aboutCardLocationsBody:
    'Tour the non-volcanic granite landmarks of Colville National Forest—from the 35-foot cedar terrace and flood-scoured plunge pool to Pebble’s sunny hazelnut draw.',
  aboutCardLocationsCta: 'Explore the Valley',

  charactersKicker: 'About Cedar Run • Character & Companion Dossiers',
  charactersHeading: 'Three Inseparable Triplets—and One Fluffy-Tailed Landlord',
  charactersLead:
    'Born minutes apart on June 20, 1982, Luke, Tessa, and Sadie Bridger think, build, and harmonize like halves of one quiet mind—supervised from the warm chimney rafters by Pebble, the wild bushy-tailed woodrat who adopted all three of them.',
  charactersBondLabel: 'Role in the Cabin Family:',
  characterDossiers: [
    {
      id: 'luke-bridger',
      badge: 'First-Person ("I") Narrator • Born June 20, 1982',
      name: 'Luke Bridger',
      role: 'Fraternal Triplet Brother • Timber Framer, Stone Mason & Baritone Anchor',
      summary:
        'Calm, observant, and protective without ever raising his voice, Luke spent boyhood summers in Grandpa Owen Sawyer’s workshop learning mortise-and-peg joinery, dry-stone hearth masonry, and how to split straight-grained western red cedar shakes with a steel froe and hardwood mallet.',
      bondAndHabits:
        'Anchors the middle spot under their shared sleeping-bag quilt, holds the warm low baritone foundation in their three-part harmonies, and serves as Pebble’s favorite heated flannel perch on frosty mornings.',
      signatureDetailLabel: 'Carried Over the Fence:',
      signatureDetail:
        'Faded olive flannel overshirt over a gray crew tee, scuffed leather work boots, and Grandpa Owen’s waxed-canvas carpentry tool roll.',
      imageUrl: ABOUT_IMAGES.luke,
      imageAlt:
        'Luke and Tessa Bridger packing dry golden tamarack needles into the double-walled cedar cabin front while Sadie tests the wooden latch door and Pebble watches from the beam.',
      imageCaption: 'Luke and Tessa packing dry golden October larch needles into the cabin’s six-inch thermal front wall.'
    },
    {
      id: 'tessa-bridger',
      badge: 'Identical Twin Sister #1 • Born June 20, 1982',
      name: 'Tessa Bridger',
      role: 'Trail Mechanic, Forager, Hearth Cook & Cedar Percussionist',
      summary:
        'Kinetic, fearless, and quick with warm dry humor, Tessa processes every challenge by building or weaving something physical right away—from passive red-osier willow trout traps and clay-chinked seams to rosehip winter cakes and cattail-down insulation.',
      bondAndHabits:
        'Dives to the bottom of the flood-scoured plunge pool for the three white quartz pebbles that spark Pebble’s very first trade, and taps steady 1975 acoustic grooves on the pegged cedar rhythm box Luke carved for her.',
      signatureDetailLabel: 'How to Spot Her Instantly:',
      signatureDetail:
        'Chestnut hair pulled half-back or braided clear of campfire smoke, cream henley under a tan canvas utility vest, and a braided brown leather cord on her left wrist.',
      imageUrl: ABOUT_IMAGES.tessa,
      imageAlt:
        'Luke shaving the front soundboard of Tessa’s pegged cedar percussion box while Tessa tests the bass tone and Sadie writes lyrics beside Grandpa Owen’s guitar.',
      imageCaption: 'Tessa testing the bass thump of her newly pegged cedar rhythm box on Day 35.'
    },
    {
      id: 'sadie-bridger',
      badge: 'Identical Twin Sister #2 • Born June 20, 1982',
      name: 'Sadie Bridger',
      role: 'Wilderness Strategist, Camp Medic, Lyricist & Lead Guitarist',
      summary:
        'Gentle on the surface with a spine of pure Kettle Range granite underneath, Sadie reads contour lines three ridges ahead—ruling out the low flood-chute cove in June before a single cloud forms, guarding their untouched $412 cash and birth certificates, and identifying wild plants and woodrat biology from memory.',
      bondAndHabits:
        'Hears three-part sibling vocal harmonies like architecture, fingerpicks Grandpa Owen’s 1974 Clearwater guitar in warm open tunings, and welcomes Pebble curled onto her burgundy cardigan shoulder during October rehearsals.',
      signatureDetailLabel: 'How to Spot Her Instantly:',
      signatureDetail:
        'Identical twin face to Tessa with long chestnut hair worn loose over her shoulders, navy-and-white striped shirt under a burgundy cardigan, and a woven burgundy-and-navy wrist thread.',
      imageUrl: ABOUT_IMAGES.sadie,
      imageAlt:
        'Tessa, Luke, and Sadie Bridger singing three-part harmony around their morning campfire on a crisp September dawn as distant high-ridge larches turn light yellow-gold.',
      imageCaption: 'Sadie fingerpicking "Gold on the Tamarack" on September 3 while Tessa and Luke join in three-part harmony.'
    },
    {
      id: 'pebble-woodrat',
      badge: 'Wild Bushy-Tailed Woodrat (Neotoma cinerea) • Joined July 6, 2000',
      name: 'Pebble',
      role: 'Self-Appointed Cabin Landlord, Treasure Trader & Fourth Band Member',
      summary:
        'Technically 100% wild—never caged, trapped, or fenced in—Pebble is a sleek young female bushy-tailed woodrat with soft cinnamon-gray chinchilla fur, large velvety round ears, spotless odor-free snow-white belly fur and paws, and a squirrel-fluffy tail. After climbing into their dry rafters during July’s forty-hour rainstorm, she simply decided the cabin and her three quiet pet humans belonged to her.',
      bondAndHabits:
        'As a solitary den owner, she naturally keeps mice away, swaps fir-cone scales and wild hazelnuts for white quartz pebbles on her stone trading saucer, drums her white hind foot on cedar beams in time with Tessa’s rhythm box, grooms Luke’s thumb knuckle like family, and watches November’s first snow from inside Luke’s warm flannel collar.',
      signatureDetailLabel: 'Favorite Treasures & Treats:',
      signatureDetail:
        'Tessa’s smooth white quartz creek pebble, tufts of white autumn cattail fluff for her chimney-beam nest, and sweet cracked hazelnut kernels from Sadie’s fingers.',
      imageUrl: ABOUT_IMAGES.pebbleFrost,
      imageAlt:
        'Pebble, a fluffy-tailed bushy-tailed woodrat with big rounded chinchilla ears and white paws, perched on Luke Bridger’s olive flannel wrist nibbling a hazelnut beside three hazelnuts on her stone trading saucer.',
      imageCaption: 'Pebble perched on Luke’s wrist on the first 27-degree frost morning after delivering three wild hazelnuts to her trading saucer.'
    },
    {
      id: 'owen-sawyer',
      badge: 'Late Maternal Grandfather (Passed 1998) • Guiding Legacy',
      name: 'Grandpa Owen Sawyer',
      role: 'Master Ferry County Carpenter, Quiet Protector & Luthier’s Soul',
      summary:
        'Though Owen Sawyer passed away two years before the triplets turned eighteen, his calm voice and patient craftsmanship live inside every pegged beam and guitar chord in Cedar Run Valley. Grandpa Owen was the one adult in their childhood who never tried to split the three of them apart—teaching them that six patient hands working together could build anything that lasted.',
      bondAndHabits:
        'His waxed-canvas carpentry tool roll splits every red-cedar shake over their heads, his 1974 Clearwater dreadnought guitar anchors every evening by the hearth, and three spare bronze strings tucked inside his case pocket become Tessa’s October mountain drone dulcimer.',
      signatureDetailLabel: 'Enduring Lesson:',
      signatureDetail:
        'Never sleep down in a narrow mountain flood chute when clean granite bedrock sits thirty-five feet higher—and never saw a living tree when dry windfall cedar lies waiting.',
      imageUrl: ABOUT_IMAGES.portraitTrio,
      imageAlt:
        'Portrait of eighteen-year-old triplets Tessa, Luke, and Sadie Bridger leaning together in a sunlit Colville National Forest meadow beside their canvas pack and Grandpa Owen’s 1974 acoustic guitar.',
      imageCaption: 'Grandpa Owen’s 1974 Clearwater guitar and canvas tool roll accompanied the triplets over the back wire on June 20, 2000.'
    }
  ],

  locationsKicker: 'About Cedar Run • Non-Volcanic Colville National Forest Geography',
  locationsHeading: 'Landmarks of Cedar Run Valley (1,900 – 5,000 Feet)',
  locationsLead:
    'Tucked deep inside the ancient granite Kettle River Range of Ferry County in remote Northeast Washington—hundreds of miles away from the Cascade volcanoes—Cedar Run winds through a sheltered 1,900-foot bench valley of western red cedars, honey-gold autumn tamaracks, and crystal snowmelt pools.',
  locationsTerrainLabel: 'Elevation & Microclimate:',
  locationDossiers: [
    {
      id: 'creek-bend-terrace',
      badge: 'Shared Anchor & Foothold Option 1 • 1,900 ft Elevation',
      name: 'Cedar Run Creek & The 35-Foot Bedrock Cedar Shelf',
      elevationAndTerrain: '1,900 ft sheltered granite bench, 35 vertical feet above the main snowmelt channel.',
      summary:
        'Where the triplets pitch their weathered dome tent on Night One beside an eighty-foot windfall western red cedar. High above the canyon chute, old-growth ponderosas and red cedars break the winter wind while emerald pools below teem with native cutthroat trout.',
      storySignificanceLabel: 'Why It Matters:',
      storySignificance:
        'Home to the Creek-Bend Cedar Bench cabin route, the four-foot covered guitar porch, and the high granite overlook from which they witness July’s flood safely beneath their boots.',
      imageUrl: ABOUT_IMAGES.creekBench,
      imageAlt:
        'Completed hand-split western red cedar cabin with a four-foot covered porch perched high on a sunlit pine terrace above Cedar Run while Tessa roasts trout, Luke hangs tools, and Sadie plays guitar.',
      imageCaption: 'The 35-foot bedrock terrace cabin built entirely from split deadfall western red cedar.'
    },
    {
      id: 'flood-scoured-plunge-pool',
      badge: 'Canyon Floor Lesson • 1,865 ft Gorge Bottom',
      name: 'The Buried Sandy Cove & Newly Scoured Granite Plunge Pool',
      elevationAndTerrain: 'Narrow bedrock gorge floor carrying five square miles of upper Kettle Range runoff.',
      summary:
        'On June 20, a flat white-sand and young-alder cove two feet above the water looked like a campsite postcard—yet the triplets rejected it on practical mountain-drainage instinct. Sixteen days later, forty hours of July rain turned the gorge into a twelve-foot boulder-rolling torrent that would have killed all three of them.',
      storySignificanceLabel: 'What the Flood Left Behind:',
      storySignificance:
        'Once the floodwaters receded, the sandbar was gone—scoured down to a gleaming, sunlit six-foot-deep white-granite amphitheater swimming pool and a clean seam of blue-gray glacial pottery clay.',
      imageUrl: ABOUT_IMAGES.floodSandbar,
      imageAlt:
        'Standing safe together on the high thirty-five-foot granite rim, Tessa, Luke, and Sadie look down at raging twelve-foot brown floodwaters burying the low canyon cove where they refused to camp.',
      imageCaption: 'July 8, 2000: twelve feet of roaring floodwater burying the low sandy cove they wisely ruled out in June.'
    },
    {
      id: 'south-granite-overhang',
      badge: 'Foothold Option 2 • 2,150 ft South-Facing Slope',
      name: 'The South-Facing Granite Overhang & Huckleberry Meadow',
      elevationAndTerrain: '2,150 ft living Kettle Range granite cliff alcove facing due south across five sunny acres.',
      summary:
        'Half a mile upslope from the main gorge, a bone-dry twelve-foot-deep bedrock ceiling overhangs a natural stone apron overlooking five unbroken acres of mountain huckleberries, serviceberries, wild onions, and blue camas.',
      storySignificanceLabel: 'Autumn Solar Advantage:',
      storySignificance:
        'As the sun drops lower in the southern sky across September and October, sunlight reaches even deeper beneath the rock lip—baking the solid granite back wall like a natural radiant hearth behind their insulated double wall.',
      imageUrl: ABOUT_IMAGES.graniteOverhang,
      imageAlt:
        'Clay-mortared dry-stone granite shelter nestled beneath a massive bone-dry rock overhang overlooking a sunny mountain huckleberry meadow as Tessa dries berries and Sadie plays guitar.',
      imageCaption: 'The South-Facing Granite Overhang stronghold overlooking five acres of wild mountain huckleberries.'
    },
    {
      id: 'stone-springhouse-saddle',
      badge: 'Foothold Option 3 • 2,350 ft Tamarack Saddle',
      name: 'The Forgotten 1930s Stone Springhouse Saddle',
      elevationAndTerrain: '2,350 ft wind-sheltered western-larch saddle fed by a constant 42-degree indoor rock spring.',
      summary:
        'Hidden under sixty years of emerald feather-moss up a cold spring trickle stand four intact fieldstone walls laid by depression-era grazing crews, complete with a chiseled stone water trough that runs clear and unfrozen summer and winter.',
      storySignificanceLabel: 'Autumn Transformation:',
      storySignificance:
        'Ringed by shady chanterelle woods in July and towering western larches that blaze deep honey-gold in October, shedding ankle-deep dry golden needles right outside their four-foot flagstone porch.',
      imageUrl: ABOUT_IMAGES.stoneSpringhouse,
      imageAlt:
        'Restored 1930s mossy fieldstone springhouse topped with hand-split cedar shakes and a covered timber porch beside golden baskets of chanterelle mushrooms.',
      imageCaption: 'The restored 1930s stone springhouse with its constant 42-degree spring water trough.'
    },
    {
      id: 'pebble-hazelnut-draw',
      badge: 'Episode 2 Discovery • Sunny South Talus Seep',
      name: 'Pebble’s South-Draw Hazelnut & Frost-Sweetened Rosehip Hollow',
      elevationAndTerrain: 'Wind-blocked south-facing granite crease three hundred yards behind camp.',
      summary:
        'Hidden behind wind-thrown firs until Pebble drops three fresh beaked hazelnuts onto her stone trading saucer on the morning of the first twenty-seven-degree September frost. Groundwater seeping below sun-warmed rock feeds dense groves of wild hazelnuts and scarlet wild rosehips.',
      storySignificanceLabel: 'Winter Larder Lifeline:',
      storySignificance:
        'Yields fourteen-plus pounds of sweet hard-shelled hazelnuts and gallons of frost-sweetened crimson rosehips rich in winter vitamin C—with Pebble collecting every fifth nut kernel as her rightful finder’s fee.',
      imageUrl: ABOUT_IMAGES.pebbleTrade,
      imageAlt:
        'Pebble the fluffy-tailed bushy-tailed woodrat perched on a rough cedar crossbeam holding a white quartz pebble above Tessa, Luke, and Sadie by the evening campfire.',
      imageCaption: 'Pebble’s nocturnal foraging trips mapped out the south-slope hazelnut hollow before the triplets ever spotted it.'
    },
    {
      id: 'kettle-crest-and-spur',
      badge: 'High Horizon & Boundary Buffer • 1,900 – 5,000+ ft',
      name: 'Washed-Out Logging Spur 470-B & The Non-Volcanic Kettle Crest',
      elevationAndTerrain: 'Five miles of washed-out, drivable-vehicle-proof granite ravine beneath a 5,000-foot divide.',
      summary:
        'Winter runoff tore out the old 1960s logging culvert down to bare bedrock decades ago, sealing Cedar Run Valley off from trucks and road noise while the ancient rounded granite spine of the Kettle Crest rises miles north under pristine Bortle Class 1 starry skies.',
      storySignificanceLabel: 'Nature’s Calendar:',
      storySignificance:
        'The 5,000-foot divide serves as their living seasonal barometer—catching the very first light-yellow tamarack tint on September 3 and showing the white snowline marching steadily down toward 1,900 feet at the end of October.',
      imageUrl: ABOUT_IMAGES.snowlineRidge,
      imageAlt:
        'Looking out the open wooden doorway of their warm firelit cabin toward rounded conifer ridges dusted halfway down with a crisp white late-October snowline while Pebble sleeps on Luke’s quilt.',
      imageCaption: 'Late October: watching the white snowline walk down the rounded Kettle Range ridges from inside a 70-degree room.'
    }
  ],

  autumnCrossroadsKicker: 'Episode 2 • Third 3-Way Story Crossroads • 27 Total Homestead Combinations',
  autumnCrossroadsHeading: 'October Winterization: Preparing for First Snow',
  autumnCrossroadsLead:
    'After Pebble leads them to wild hazelnuts and all six hands pack a six-inch double front wall with dry golden tamarack needles, Cedar Run’s pools chill to thirty-eight degrees while all $412 remains untouched. Which late-October winterization project do they build before eight inches of November powder arrive?',
  autumnDecisionBtn: 'Jump to the October Decision Chapter (Ep. 2, Ch. 2)',
  autumnCraftBenefitLabel: 'Winter Comfort Gained:',
  autumnCraftReadBtn: 'Read This October Craft Chapter',
  autumnCrafts: [
    {
      id: 'hot-stone-cedar-bathhouse',
      badge: 'October Craft 1 • Hot Granite & Cedar Steam',
      title: 'The Hot-Stone Cedar Steam Alcove',
      summary:
        'Frame and moss-chink a snug five-by-five split-cedar washhouse beside the water, carrying red-hot dry granite cobbles from the fire pit into a sunken stone cradle and ladling mint-and-cedar water for clouds of eighty-eight-degree steam.',
      preservedStores:
        'Warm winter bathing, painless hot-water clothes rinsing, and bone-deep heat recovery even when outdoor air drops below freezing.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft1,
      imageUrl: ABOUT_IMAGES.autumnCraft1,
      imageAlt:
        'Luke lifting a glowing hot granite cobble with wooden tongs toward a moss-chinked split-cedar steam washhouse among golden October larches while Tessa seals the wall, Sadie brings a steaming kettle, and Pebble watches from the roof peak.'
    },
    {
      id: 'cedar-bark-winter-gear-and-loft',
      badge: 'October Craft 2 • Cedar Fleece & Waterproof Boots',
      title: 'Beaten Cedar-Bark Thermal Gear, Pitch-Waxed Boots & Cattail Loft',
      summary:
        'Pound fibrous inner red-cedar bark from windfall logs into soft wool-warm vest liners, boot insoles, and indoor camp moccasins (while Pebble trades a hazelnut for cattail fluff), waterproof leather boots with pine pitch, and stuff a six-inch cattail-down mattress.',
      preservedStores:
        'Doubled core clothing warmth, snow-proofed leather work boots, plush indoor moccasins, and a springy six-inch insulated mattress tick.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft2,
      imageUrl: ABOUT_IMAGES.autumnCraft2,
      imageAlt:
        'On their sunny October porch, Tessa beats inner cedar bark into soft fleece, Sadie stitches a cattail-lined moccasin, Luke rubs pine-pitch waterproofing onto leather boots, and Pebble holds a big puff of cattail fluff beside a hazelnut.'
    },
    {
      id: 'frost-harvest-and-cedar-dulcimer',
      badge: 'October Craft 3 • Frost Larder & Three Strings',
      title: 'Frost-Sweetened Winter Larder & Carved Cedar Drone Dulcimer',
      summary:
        'Simmer frost-sweetened scarlet rosehips and pounded hazelnuts into twenty ruby winter energy cakes alongside cured October brook trout, while shaving seasoned red-cedar heartwood and Grandpa Owen’s spare bronze strings into a three-string mountain drone dulcimer.',
      preservedStores:
        'Overflowing vitamin-rich winter rations plus shimmering open D-A-D dulcimer drones beside Grandpa Owen’s guitar (with Pebble perched on Sadie’s shoulder).',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft3,
      imageUrl: ABOUT_IMAGES.autumnCraft3,
      imageAlt:
        'Inside their warm firelit cabin surrounded by baskets of scarlet rosehips and hazelnuts, Tessa plays a hand-carved three-string red-cedar mountain lap dulcimer beside Sadie on guitar with Pebble on her shoulder and Luke singing harmony.'
    }
  ]
};

export function getCedarRunAboutPack(_locale?: LocaleCode | string): CedarRunAboutLocalePack {
  void _locale;
  return EN_US_ABOUT;
}
