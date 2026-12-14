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
  portraitTrio: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_meadow_tent_portrait_luke_tessa_sadie.jpg`,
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

/**
 * ============================================================================
 * 2. `en-gb` & 3. `en-ca` — REGIONAL ENGLISH VARIANTS
 * ============================================================================
 */
const EN_GB_ABOUT: CedarRunAboutLocalePack = {
  ...EN_US_ABOUT,
  aboutPremisePara1:
    'All their lives, fraternal brother Luke Bridger and his identical twin sisters Tessa and Sadie genuinely preferred doing everything as one three-person team—working summers in Grandpa Owen Sawyer’s carpentry shop, studying, and harmonising around his 1974 acoustic guitar. And all their lives, their parents shouted at them to act like ordinary siblings, split up, and go separate ways.',
  autumnCrafts: EN_US_ABOUT.autumnCrafts.map((c) => ({
    ...c,
    summary: c.summary.replace('fibrous', 'fibrous').replace('color', 'colour')
  }))
};

const EN_CA_ABOUT: CedarRunAboutLocalePack = {
  ...EN_US_ABOUT
};

/**
 * ============================================================================
 * 4. `x-valdauran` — VALDAURÀN (GRAVE ACCENTS `à, è, ì, ò, ù` EXCLUSIVELY!)
 * ============================================================================
 */
const X_VALDAURAN_ABOUT: CedarRunAboutLocalePack = {
  aboutRoutes: [
    {
      path: '/about',
      navLabel: 'Sus Cedar Run',
      seoTitle: 'Sus Cedar Run | Romàn Interactìu dels Bòscs',
      seoDescription:
        'Descobrìtz l’istòria de Cedar Run : tres triplèts inseparàbles, Pebble la ratòta dels bòscs e vint-e-sèt camìns dins las montànhas de Washington.',
      ogImage: ABOUT_IMAGES.aboutHero
    },
    {
      path: '/about/characters',
      navLabel: 'Personàtges',
      seoTitle: 'Personàtges e Pebble | Luke, Tessa e Sadie Bridger',
      seoDescription:
        'Rencontràtz Luke, Tessa e Sadie Bridger, amài Pebble, la ratòta salvàtja a còa pelùda qu’adòpta lor cabàna e sos tres umàns.',
      ogImage: ABOUT_IMAGES.pebbleTrade
    },
    {
      path: '/about/locations',
      navLabel: 'Luòcs de la Vàl',
      seoTitle: 'Luòcs de Cedar Run | Guìda del Bòsc de Colville',
      seoDescription:
        'Exploràtz las crèstas de granìt sens volcàns de Cedar Run : la terràssa de cèdre, el bacin d’esmeràlda, l’abrìc de ròca e la fònt de pèira.',
      ogImage: ABOUT_IMAGES.creekBench
    }
  ],

  sidebarAriaLabel: 'Navigaciòn de la Guìda de Cedar Run',
  sidebarAboutGroupHeading: 'Sus l’Istòria',
  sidebarGuidesGroupHeading: 'Guìdas Interactìvas',
  sidebarOnThisPageHeading: 'Sus Aquèsta Pàgina',
  sidebarReadGroupHeading: 'Legìr dins Book Reader',
  sidebarNavHome: 'Camp del Bòsc (Acuèlh)',
  sidebarNavAbout: 'Sus Cedar Run',
  sidebarNavCharacters: 'Personàtges e Pebble',
  sidebarNavLocations: 'Luòcs de la Vàl',
  sidebarNavTripletsPack: 'Inventàri dels Sàcs',
  sidebarNavShelters: 'Constructòr d’Abrìc (4 Etàpas)',
  sidebarNavCrossroads: '3 Crossroads (27 Camìns)',
  sidebarNavSky: 'Pluèia, Nèu e Vìa Lactèa',
  sidebarNavSongbook: 'Canzonièr Acùstic 1975',
  sidebarBtnEpisode1: 'Legìr l’Episòdi 1 (Dzùnh 2000)',
  sidebarBtnEpisode2: 'Legìr l’Episòdi 2 (Autòmne e Nèu)',

  aboutKicker: 'Sus el Romàn Interactìu • RaggieSoft Story Crossroads',
  aboutHeading: 'Sièis Màns, un Tèit e un Bòsc que els Acuelhèc Entièrs',
  aboutLead:
    'Cedar Run es el romàn salvàtge Story Crossroads de RaggieSoft—seguènt els triplèts de dètz-e-uèit àns Luke, Tessa e Sadie Bridger dempuèi la clèda del bòsc de Colville fins als auràtges d’estìu, als mèlses dauràts d’autòmne e a la primièra nèu silenciòsa de novèmbre.',
  aboutHeroImgUrl: ABOUT_IMAGES.aboutHero,
  aboutHeroImgAlt:
    'En un matìn silenciòs de novèmbre jos uèit pòlces de nèu frèsca, Tessa, Luke e Sadie càntan jos lor pòrge de cèdre sèc amb la guitàrra de l’àvi Owen mentre Pebble mòstra sas aurelhas redòndas dins el còl de flanèla de Luke.',
  aboutHeroCaption:
    'Dzòrn 145 luènh de la clèda : uèit pòlces de nèu poudròsa, tisàna càlda de gratacùl e Pebble al càld dins el còl de flanèla de Luke.',

  aboutPremiseId: 'story-premise',
  aboutPremiseAnchorLabel: 'La Partènsa pel Bòsc',
  aboutPremiseKicker: '20 de Dzùnh de 2000 • Dètz-e-uèit Àns Ensèmble',
  aboutPremiseHeading: 'Perquè Luke, Tessa e Sadie Causiguèron els Àrbres',
  aboutPremisePara1:
    'Tòta lor vìda, el fràire Luke Bridger e sas sorèldas dzemèldas Tessa e Sadie aimèron tot fàire coma una sòla equìpa a sièis màns—trabalhànt dins el talhièr de fustarià de l’àvi Owen Sawyer e cantànt a tres vòtzes sus sa guitàrra de 1974, mentre lors parènts cridàvan per els separàr.',
  aboutPremisePara2:
    'Fòragitàts el dzòrn de lors dètz-e-uèit àns per avèr refusàt de se quitàr, pàssan la clèda de fèrre darrièr l’ostàl vèrs el Bòsc Nacionàl de Colville amb tres sàcs de tèla, els utìsses de l’àvi Owen, sa guitàrra e 412 dolàrs intactes—e descobrìsson una pàtz absolùda.',

  aboutSanctuaryId: 'untouched-sanctuary',
  aboutSanctuaryAnchorLabel: 'Santuàri Pùr e Pebble',
  aboutSanctuaryKicker: 'Zèro Intrusìon Umàna • Engènh dels Bòscs',
  aboutSanctuaryHeading: 'Un Mònde Salvàtge Intàcte—e una Petìta Proprietària de Quàtre Ònzas',
  aboutSanctuaryPara1:
    'Durànt els dos primièrs episòdis (dzùnh a novèmbre de 2000), Cedar Run demòra un santuàri naturàl pùr : zèro intrusìon umàna, zèro fèra perilhòsa, e els 412 dolàrs totdzòrn saràts dins la pòcha estanca de Sadie mentre sièis màns bastìsson l’abrìc, la terralha, el sabòn e la calòr d’ivèrn.',
  aboutSanctuaryPara2:
    'Durànt el grand dilùvi de quarànta òras en dzulhèt, una vesìna s’instàlda : Pebble, una dzòve ratòta salvàtja a còa pelùda (Neotoma cinerea) amb pelàtge dòlz coma una chinchìlla, gràndas aurelhas redòndas e pàutas blàncas. Liura d’anàr dins els pìns, adòpta las tràus càldas e sos tres umàns musicians.',

  aboutDiamondsId: 'three-diamonds',
  aboutDiamondsAnchorLabel: '27 Combinasòns de Cabàna',
  aboutDiamondsKicker: 'Arquitectùra Story Crossroads en Diamànt',
  aboutDiamondsHeading: 'Tres Cròtz-Camìns que se Sepàran, seTòrnan Trobàr e se Sovènon de Tot',
  aboutDiamondsPara1:
    'Cada opciòn dins Cedar Run es una istòria complèta e egàla, sens cap de pòrta pièdza. Quànd els camìns se tòrnan dzònher abàns el dilùvi de dzulhèt, la frescòr de setèmbre e la nèu de novèmbre, el tèxte se sovèn exactamènt de l’abrìc e dels mestièrs causìts.',
  aboutDiamondsPara2:
    'Causìr vòstre emplaçamènt de dzùnh (3 vòias), vòstre mestièr d’agòst (3 vòias) e vòstra preparaciòn d’octòbre (3 vòias) fòrma vint-e-sèt combinasòns d’ostàl dins els bòscs.',

  aboutTimelineId: 'episodes-timeline',
  aboutTimelineAnchorLabel: 'Cronologìa dels Episòdis 1 e 2',
  aboutTimelineHeading: 'Episòdis Actuàls (Dzùnh – Novèmbre de 2000)',
  aboutEpisodes: [
    {
      badge: 'Episòdi 1 • Estìu de 2000 (Dzòrns 1–75)',
      title: 'Episòdi 1 : Darrièr la Clèda del Bòsc',
      dateSpan: '20 de Dzùnh – 3 de Setèmbre de 2000',
      summary:
        'Refusàr la plàdza bàssa per prudència, bastìr el primièr abrìc, subrevìure a quarànta òras de dilùvi qu’englòt aquela plàdza jos dòtze pès d’àiga, acuelhìr Pebble après son escàmbi de còdols de quàrtz, e preparàr las provisìons d’agòst.',
      ctaLabel: 'Començàr l’Episòdi 1',
      ctaUrl: `${BOOK_BASE}/e001/c001/p001`
    },
    {
      badge: 'Episòdi 2 • Autòmne e Primièra Nèu (Dzòrns 91–145)',
      title: 'Episòdi 2 : Abàns la Primièra Nèu',
      dateSpan: '19 de Setèmbre – 12 de Novèmbre de 2000',
      summary:
        'Seguìr las avelànas de Pebble fins al vallòn asolelhàt après el primièr dzèl, garnìr una dobla parèt amb agùlhas dauràdas de mèlse, fargàr un bành de vapòr o bòtas impermeàblas, e cantàr davànt uèit pòlces de nèu silenciòsa.',
      ctaLabel: 'Començàr l’Episòdi 2',
      ctaUrl: `${BOOK_BASE}/e002/c001/p001`
    }
  ],

  aboutExploreCardsHeading: 'Continuàr d’Exploràr la Guìda',
  aboutCardCharactersTitle: 'Personàtges e Pebble',
  aboutCardCharactersBody:
    'Descobrìtz els retràches de Luke, Tessa e Sadie Bridger, lor petìta proprietària a còa pelùda Pebble, e l’eretàtge de l’àvi Owen Sawyer.',
  aboutCardCharactersCta: 'Vèire els Personàtges',
  aboutCardLocationsTitle: 'Luòcs de la Vàl de Cedar Run',
  aboutCardLocationsBody:
    'Percorrètz els luòcs de granìt sens volcàns del Bòsc de Colville—de la terràssa de cèdre fins al vallòn d’avelànas de Pebble.',
  aboutCardLocationsCta: 'Exploràr els Luòcs',

  charactersKicker: 'Sus Cedar Run • Retràches dels Personàtges',
  charactersHeading: 'Tres Triplèts Inseparàbles—e una Proprietària a Còa Pelùda',
  charactersLead:
    'Nascùts el 20 de dzùnh de 1982, Luke, Tessa e Sadie Bridger pènsan, bastìsson e càntan d’una sòla vòtz—velhàts dempuèi las tràus càldas per Pebble, la ratòta salvàtja qu’els adoptèc totes tres.',
  charactersBondLabel: 'Ròtle dins la Cabàna :',
  characterDossiers: [
    {
      id: 'luke-bridger',
      badge: 'Narratòr ("Ièu") • Nascùt el 20 de Dzùnh de 1982',
      name: 'Luke Bridger',
      role: 'Fràire Triplèt • Fustièr, Maçòn de Pèira e Vòtz Baritòn',
      summary:
        'Pausàt, atentìu e protectòr sens dzamài cridàr, Luke aprenguèc la fustarià amb cavìlhas e la pèira sèca dins el talhièr de l’àvi Owen Sawyer, fendènt el cèdre ròdze casùt amb el fèrre e el malh de fùsta.',
      bondAndHabits:
        'Tèn la plàça centràla jos lor cobertòra comunàla, pòrta l’armonìa gràva dins las canzòns, e sèrv de percàdor càld en flanèla per Pebble els matìns de dzèl.',
      signatureDetailLabel: 'Portàt Darrièr la Clèda :',
      signatureDetail:
        'Camìsa de flanèla olìva, bòtas de cuèr, e el rotlèu d’utìsses en tèla ciràda de l’àvi Owen.',
      imageUrl: ABOUT_IMAGES.luke,
      imageAlt:
        'Luke e Tessa garnissènt la dobla parèt de cèdre amb agùlhas dauràdas de mèlse mentre Sadie assàdza la pòrta de fùsta e Pebble agàcha dempuèi la tràu.',
      imageCaption: 'Luke e Tessa isolànt la parèt d’octòbre amb agùlhas sècas de mèlse dauràt.'
    },
    {
      id: 'tessa-bridger',
      badge: 'Sorèlda Dzemèlda #1 • Nascùda el 20 de Dzùnh de 1982',
      name: 'Tessa Bridger',
      role: 'Engenhàira dels Sendièrs, Culhèira, Cosinièra e Percusionìsta',
      summary:
        'Viva, coratdzòsa e plèna d’umòr dòlz, Tessa resòlv cada espròva en bastissènt sulcòp amb sas màns—nàssas de sàlze, mortièr d’ardzìla, còcas d’ivèrn al gratacùl e isolaciòn de massèta.',
      bondAndHabits:
        'Cabùssa al fòns del bacin de granìt per culhìr els tres còdols de quàrtz blànc que provòcan el primièr escàmbi de Pebble, e bàt el rìtme sus sa càissa de cèdre.',
      signatureDetailLabel: 'Còm la Reconèisser :',
      signatureDetail:
        'Cabèls castànhs estacàts a mièdz, camìsa crèma jos una vèsta de tèla, e cordòn de cuèr trenàt al punhèt.',
      imageUrl: ABOUT_IMAGES.tessa,
      imageAlt:
        'Luke afìnànt la càissa de percusiòn en cèdre de Tessa mentre Sadie escrìu las paraulas amb la guitàrra de l’àvi Owen.',
      imageCaption: 'Tessa assadzànt el sòn gràu de sa càissa de rìtme en cèdre el dzòrn 35.'
    },
    {
      id: 'sadie-bridger',
      badge: 'Sorèlda Dzemèlda #2 • Nascùda el 20 de Dzùnh de 1982',
      name: 'Sadie Bridger',
      role: 'Estratèga, Sonhàira del Camp, Poèta e Guitarrìsta',
      summary:
        'Dòlza mas fèrma coma el granìt de Kettle Range, Sadie legìs las càrtas tres crèstas en avànça—escartànt la plàdza inondàbla dès el mes de dzùnh, gardànt els 412 dolàrs intactes e coneissènt las plàntas salvàtjas.',
      bondAndHabits:
        'Compòsa las armonìas a tres vòtzes sus la guitàrra Clearwater 1974 de l’àvi Owen, mentre Pebble s’acoconìs sus son espàlda bordèu.',
      signatureDetailLabel: 'Còm la Reconèisser :',
      signatureDetail:
        'Visàtge identìc a Tessa amb lòngs cabèls castànhs liures, tricòt raiàt blàu e blànc jos un gilet bordèu.',
      imageUrl: ABOUT_IMAGES.sadie,
      imageAlt:
        'Tessa, Luke e Sadie cantànt a tres vòtzes vèrs el fuòc del matìn en setèmbre.',
      imageCaption: 'Sadie dzogànt "Gold on the Tamarack" el 3 de setèmbre.'
    },
    {
      id: 'pebble-woodrat',
      badge: 'Ratòta Salvàtja a Còa Pelùda (Neotoma cinerea) • Arribàda el 6 de Dzulhèt de 2000',
      name: 'Pebble',
      role: 'Proprietària de la Cabàna, Mercànda de Tresòrs e Quatrèna Musiciàna',
      summary:
        'Complètamènt salvàtja e dzamài embarràda, Pebble es una dzòve femèla Neotoma cinerea al pelàtge grìs-canèla dòlz coma una chinchìlla, gràndas aurelhas redòndas, vèntre e pàutas blàncas sens cap d’odòr, e còa pelùda coma un esquiròl. Pùdza jos las tràus sècas durànt el dilùvi de dzulhèt e decìda que la cabàna e sos tres umàns tranquìls son sius.',
      bondAndHabits:
        'Solitària dins son nìu d’escòrça de cèdre, escàrta las sorìtz, escàmbia escàmas de pìn e avelànas còntra còdols de quàrtz blànc sus sa pèira, tamborìna de la pàuta darrièra en rìtme amb Tessa, e agàcha la primièra nèu dempuèi el còl càld de flanèla de Luke.',
      signatureDetailLabel: 'Tresòrs Preferìts :',
      signatureDetail:
        'El còdol de quàrtz blànc de Tessa, el borrìlh blànc de massèta per son nìu, e las avelànas cracàdas dins els dèts de Sadie.',
      imageUrl: ABOUT_IMAGES.pebbleFrost,
      imageAlt:
        'Pebble pausàda sul punhèt de flanèla olìva de Luke roseguànt una avelàna vèrs sa pèira d’escàmbi cobèrta de dzèl.',
      imageCaption: 'Pebble sul punhèt de Luke el primièr matìn de dzèl après avèr portàt tres avelànas salvàtjas.'
    },
    {
      id: 'owen-sawyer',
      badge: 'Àvi Maternàl (Defuntàt en 1998) • Memòria Vivatòira',
      name: 'L’Àvi Owen Sawyer',
      role: 'Mèstre Fustièr de Ferry County e Protectòr Silenciòs',
      summary:
        'Desaparegùt dos àns abàns lors dètz-e-uèit àns, l’àvi Owen èra el sòl adùlt que volguèc dzamài separàr els triplèts—lor ensenhànt que sièis màns pacièntas pòdon tot bastìr.',
      bondAndHabits:
        'Sos utìsses fòrman cada pòst de cèdre, sa guitàrra Clearwater de 1974 acompanha cada vèspre, e tres còrdas de recàmbi dins son estùtz venon el dulcimèr d’octòbre de Tessa.',
      signatureDetailLabel: 'Leiçòn Duradìssa :',
      signatureDetail:
        'Dormìr dzamài dins un fòns de gòrdza estrecha quànd el granìt sèc s’alèva trènta-cìnc pès pus nàut.',
      imageUrl: ABOUT_IMAGES.portraitTrio,
      imageAlt:
        'Retràch de Tessa, Luke e Sadie Bridger dins una clarièra del Bòsc Nacionàl de Colville amb la guitàrra de l’àvi Owen.',
      imageCaption: 'La guitàrra de 1974 e els utìsses de l’àvi Owen passèron la clèda amb els el 20 de dzùnh de 2000.'
    }
  ],

  locationsKicker: 'Sus Cedar Run • Geografìa Granìtica Sens Volcàns',
  locationsHeading: 'Luòcs de la Vàl de Cedar Run (1 900 – 5 000 Pès)',
  locationsLead:
    'Amagàda dins las crèstas de granìt ancian de Kettle River Range al nòrd-èst de Washington—a centenàts de mìlhas de tot volcàn—Cedar Run travèrsa una vàl abrigàda de cèdres ròdzes, mèlses dauràts e bacins d’àiga pùra.',
  locationsTerrainLabel: 'Altitùd e Clìma :',
  locationDossiers: [
    {
      id: 'creek-bend-terrace',
      badge: 'Ancòra Comunàla e Opciòn 1 • 1 900 pès',
      name: 'El Rìu Cedar Run e la Terràssa de Granìt a 35 Pès',
      elevationAndTerrain: 'Terràssa de granìt abrigàda a 1 900 pès, trènta-cìnc pès sus el corrent.',
      summary:
        'Luòc del primièr campamènt vèrs un grand cèdre ròdze casùt de uèitanta pès, luènh dels vènts d’ivèrn e al dessùs de las trùitas.',
      storySignificanceLabel: 'Importància dins l’Istòria :',
      storySignificance:
        'Acuèlh de la cabàna en cèdre fendùt, del pòrge per la guitàrra, e del balcòn de ròca d’ònt agàchan el dilùvi en seguretàt.',
      imageUrl: ABOUT_IMAGES.creekBench,
      imageAlt:
        'Cabàna en cèdre ròdze fendùt sus la terràssa nàuta al dessùs de Cedar Run.',
      imageCaption: 'La cabàna de la terràssa a 35 pès bastìda entièramènt amb cèdre mòrt casùt.'
    },
    {
      id: 'flood-scoured-plunge-pool',
      badge: 'Leiçòn de la Gòrdza • 1 865 pès',
      name: 'La Plàdza Englotìda e el Bacin Nòu de Granìt Esmeràlda',
      elevationAndTerrain: 'Fòns estrèit de granìt que recèp l’àiga de cìnc mìlhas carràdas de montànha.',
      summary:
        'El 20 de dzùnh, una plàdza bàssa de sàbla blànca semblàva perfèita, mas els triplèts la refusèron. Sètz dzòrns pus tàrd, quarànta òras de pluèia l’englotiguèron jos dòtze pès d’àiga furiòsa.',
      storySignificanceLabel: 'Çò que el Dilùvi Daissèc :',
      storySignificance:
        'L’àiga escavèc un bacin de granìt blànc prigònd de sièis pès al solèlh e descobriguèc una vèna pùra d’ardzìla blàva per la terralha.',
      imageUrl: ABOUT_IMAGES.floodSandbar,
      imageAlt:
        'Tessa, Luke e Sadie sus la ròca nàuta agachànt el dilùvi cobrìr la plàdza bàssa.',
      imageCaption: '8 de dzulhèt de 2000 : dòtze pès de corrent cobrissènt la plàdza bàssa escartàda en dzùnh.'
    },
    {
      id: 'south-granite-overhang',
      badge: 'Opciòn 2 • 2 150 pès Vèrs el Sud',
      name: 'L’Abrìc de Granìt al Solèlh e el Pràt d’Amèrdzes',
      elevationAndTerrain: 'Balma sèca de granìt prigònda de dòtze pès viràda al sud davànt cìnc àcres de bàias.',
      summary:
        'A mièdza mìlha pus nàut, un tèit naturàl de ròca domìna cìnc àcres d’amèrdzes salvàtges, cèbas e bὺlbes de camàs.',
      storySignificanceLabel: 'Avantàtge d’Autòmne :',
      storySignificance:
        'El solèlh bàs d’octòbre càlfa prigondamènt la pèira viva darrièr lor dobla parèt isolàda.',
      imageUrl: ABOUT_IMAGES.graniteOverhang,
      imageAlt:
        'Abrìc de pèira sèca e d’ardzìla jos el grand surplòmb de granìt davànt el pràt.',
      imageCaption: 'L’abrìc de granìt al sud davànt cìnc àcres de bàias de montànha.'
    },
    {
      id: 'stone-springhouse-saddle',
      badge: 'Opciòn 3 • 2 350 pès Còl dels Mèlses',
      name: 'La Fònt de Pèira Oblidàda dels Àns 1930',
      elevationAndTerrain: 'Còl abrigàt a 2 350 pès amb una fònt intèrna constànta a 42 gràds.',
      summary:
        'Jos seissànta àns de mòssa s’amàgan quàtre muràlhas de pèira dels àns 1930 amb un bacin d’àiga clàra que dzèla dzamài.',
      storySignificanceLabel: ' Bèl Autòmne Dauràt :',
      storySignificance:
        'Enrodàda de bolets dauràts en estìu e de grànds mèlses que vèrsan un tapìs d’agùlhas sècas e dauràdas en octòbre.',
      imageUrl: ABOUT_IMAGES.stoneSpringhouse,
      imageAlt:
        'Fònt de pèira dels àns 1930 restauràda amb tèit de cèdre e panièrs de bolets dauràts.',
      imageCaption: 'La fònt de pèira restauràda amb son àiga clàra a 42 gràds.'
    },
    {
      id: 'pebble-hazelnut-draw',
      badge: 'Descobèrta de l’Episòdi 2 • Vallòn Asolelhàt',
      name: 'El Vallòn d’Avelànas e de Gratacùls de Pebble',
      elevationAndTerrain: 'Plec de granìt abrigàt del vènt del nòrd a tres cènts pàsses darrièr el camp.',
      summary:
        'Descobèrt quànd Pebble pàusa tres avelànas frèscas sus sa pèira d’escàmbi el matìn del primièr dzèl de setèmbre.',
      storySignificanceLabel: 'Resèrva per l’Ivèrn :',
      storySignificance:
        'Provesìs quatòrze lìuras d’avelànas dòlzas e de gratacùls ròdzes adolcìts pel dzèl—amb cada cinquèn nuclèu per Pebble.',
      imageUrl: ABOUT_IMAGES.pebbleTrade,
      imageAlt:
        'Pebble sus una tràu de cèdre tenènt un còdol de quàrtz blànc.',
      imageCaption: 'Las sortìdas noctùrnas de Pebble menèron els triplèts drèit al vallòn d’avelànas.'
    },
    {
      id: 'kettle-crest-and-spur',
      badge: 'Orizònt Nàut • 1 900 – 5 000+ pès',
      name: 'El Camìn Emportàt 470-B e la Crèsta de Kettle Range',
      elevationAndTerrain: 'Cìnc mìlhas de ravin de granìt sens veitùras jos una crèsta de 5 000 pès.',
      summary:
        'L’ancian pònt forestièr emportàt fa desènas d’àns protèdza Cedar Run de tot bruch de ròta jos un cèl estelàt de premièra clartàt.',
      storySignificanceLabel: 'Calendàri Viu :',
      storySignificance:
        'La crèsta de 5 000 pès mòstra el primièr dauràt dels mèlses el 3 de setèmbre e la lìnha blànca de nèu que davàla en octòbre.',
      imageUrl: ABOUT_IMAGES.snowlineRidge,
      imageAlt:
        'Vista dempuèi la cabàna càlda sus la lìnha blànca de nèu a mièdza montànha mentre Pebble dòrm.',
      imageCaption: 'Fìn d’octòbre : agachàr la lìnha de nèu davàlar las crèstas dempuèi una sàla a 70 gràds.'
    }
  ],

  autumnCrossroadsKicker: 'Episòdi 2 • Tresèn Story Crossroads a 3 Vòias • 27 Combinasòns',
  autumnCrossroadsHeading: 'Preparaciòn d’Octòbre : Abàns la Primièra Nèu',
  autumnCrossroadsLead:
    'Après las avelànas de Pebble e la dobla parèt garnìda d’agùlhas dauràdas de mèlse, l’àiga davàla a 38 gràds e els 412 dolàrs demòran intactes. Quin grànd mestièr d’octòbre bastìsson abàns els uèit pòlces de nèu de novèmbre ?',
  autumnDecisionBtn: 'Anàr al Capìtol de Causìda d’Octòbre (Ep. 2, Cap. 2)',
  autumnCraftBenefitLabel: 'Confort d’Ivèrn Ganhàt :',
  autumnCraftReadBtn: 'Legìr Aquèst Mestièr d’Octòbre',
  autumnCrafts: [
    {
      id: 'hot-stone-cedar-bathhouse',
      badge: 'Mestièr d’Octòbre 1 • Pèiras Càldas e Vapòr',
      title: 'L’Abrìc de Vapòr en Cèdre e Pèiras Ardèntas',
      summary:
        'Bastìr una petìta cabàna de bành en cèdre calfàda amb còdols de granìt ardènts e àiga de menta e de cèdre per un nìvol de vapòr a 88 gràds.',
      preservedStores:
        'Bànhs càlds tot l’ivèrn, bugàda sens dèts dzelàts e calòr prigònda quànd defòra dzèla.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft1,
      imageUrl: ABOUT_IMAGES.autumnCraft1,
      imageAlt:
        'Luke portànt un còdol de granìt ardènt vèrs l’abrìc de vapòr en cèdre mentre Pebble agàcha sul tèit.'
    },
    {
      id: 'cedar-bark-winter-gear-and-loft',
      badge: 'Mestièr d’Octòbre 2 • Làna de Cèdre e Bòtas Ciràdas',
      title: 'Fìbra Dòlza de Cèdre, Bòtas a la Resìna e Matelàs de Massèta',
      summary:
        'Bàtre l’escòrça intèrna del cèdre casùt en fìbra dòlza coma làna per vèstas e mocassìns (mentre Pebble càmbia una avelàna còntra borrìlh), impermeabilizàr las bòtas amb resìna de pìn e garnìr un matelàs de massèta.',
      preservedStores:
        'Calòr doblàda jos las camìsas, bòtas estancas a la nèu, mocassìns d’interiòr e matelàs espès.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft2,
      imageUrl: ABOUT_IMAGES.autumnCraft2,
      imageAlt:
        'Tessa batènt l’escòrça de cèdre, Sadie cosènt un mocassìn, Luke cirànt las bòtas e Pebble amb borrìlh blànc.'
    },
    {
      id: 'frost-harvest-and-cedar-dulcimer',
      badge: 'Mestièr d’Octòbre 3 • Còcas de Gratacùl e Dulcimèr',
      title: 'Resèrva de Gratacùls Dòlzes e Dulcimèr en Cèdre a Tres Còrdas',
      summary:
        'Còire vint còcas d’ivèrn amb gratacùls e avelànas amài trùitas fumàdas, mentre Luke talha el còr de cèdre sèc e las còrdas de recàmbi de l’àvi Owen en un dulcimèr de montànha.',
      preservedStores:
        'Provisìons rìcas per l’ivèrn e bordonamènt cristallìn del dulcimèr amb Pebble sus l’espàlda de Sadie.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft3,
      imageUrl: ABOUT_IMAGES.autumnCraft3,
      imageAlt:
        'Tessa dzogànt del dulcimèr en cèdre vèrs Sadie a la guitàrra amb Pebble sus son espàlda e Luke cantànt.'
    }
  ]
};

/**
 * ============================================================================
 * 5. `fr-ca` & 6. `fr` — FRANÇAIS (CANADA & EUROPE)
 * ============================================================================
 */
const FR_CA_ABOUT: CedarRunAboutLocalePack = {
  aboutRoutes: [
    {
      path: '/about',
      navLabel: 'À propos',
      seoTitle: 'À propos de Cedar Run | Roman interactif en forêt',
      seoDescription:
        'Découvrez l’histoire de Cedar Run : trois triplés inséparables, Pebble le néotome à queue touffue et 27 parcours de survie dans l’État de Washington.',
      ogImage: ABOUT_IMAGES.aboutHero
    },
    {
      path: '/about/characters',
      navLabel: 'Personnages',
      seoTitle: 'Personnages et Pebble | Luke, Tessa et Sadie Bridger',
      seoDescription:
        'Rencontrez Luke, Tessa et Sadie Bridger ainsi que Pebble, la jeune néotome sauvage à queue touffue qui a adopté leur cabane et ses trois humains.',
      ogImage: ABOUT_IMAGES.pebbleTrade
    },
    {
      path: '/about/locations',
      navLabel: 'Lieux',
      seoTitle: 'Lieux de la vallée de Cedar Run | Forêt Colville',
      seoDescription:
        'Explorez les crêtes granitiques sans volcans de Cedar Run : terrasse de cèdre, bassin émeraude, surplomb rocheux et source de pierre des années 1930.',
      ogImage: ABOUT_IMAGES.creekBench
    }
  ],

  sidebarAriaLabel: 'Navigation du guide Cedar Run',
  sidebarAboutGroupHeading: 'À propos du récit',
  sidebarGuidesGroupHeading: 'Guides interactifs',
  sidebarOnThisPageHeading: 'Sur cette page',
  sidebarReadGroupHeading: 'Lire dans Book Reader',
  sidebarNavHome: 'Camp en forêt (Accueil)',
  sidebarNavAbout: 'À propos de Cedar Run',
  sidebarNavCharacters: 'Personnages et Pebble',
  sidebarNavLocations: 'Lieux de la vallée',
  sidebarNavTripletsPack: 'Inventaire des sacs',
  sidebarNavShelters: 'Bâtisseur d’abri (4 étapes)',
  sidebarNavCrossroads: '3 Crossroads (27 parcours)',
  sidebarNavSky: 'Pluie, neige et Voie lactée',
  sidebarNavSongbook: 'Chansonnier acoustique 1975',
  sidebarBtnEpisode1: 'Lire l’Épisode 1 (Juin 2000)',
  sidebarBtnEpisode2: 'Lire l’Épisode 2 (Automne et neige)',

  aboutKicker: 'À propos du roman interactif • RaggieSoft Story Crossroads',
  aboutHeading: 'Six mains, un toit et une forêt qui les a accueillis tout entiers',
  aboutLead:
    'Cedar Run est le roman sauvage Story Crossroads original de RaggieSoft—suivant les triplés de dix-huit ans Luke, Tessa et Sadie Bridger depuis la clôture arrière vers la forêt nationale de Colville à travers le déluge d’été, les mélèzes dorés d’automne et la première neige feutrée de novembre.',
  aboutHeroImgUrl: ABOUT_IMAGES.aboutHero,
  aboutHeroImgAlt:
    'Par un matin silencieux de novembre sous vingt centimètres de neige fraîche, Tessa, Luke et Sadie chantent sous leur galerie de cèdre sèche avec la guitare de grand-papa Owen pendant que Pebble passe ses oreilles rondes par le col de flanelle de Luke.',
  aboutHeroCaption:
    'Jour 145 au-delà de la clôture : neige poudreuse silencieuse, tisane chaude d’églantier et Pebble bien au chaud dans le col de flanelle de Luke.',

  aboutPremiseId: 'story-premise',
  aboutPremiseAnchorLabel: 'Le départ par la forêt',
  aboutPremiseKicker: '20 juin 2000 • Dix-huit ans ensemble',
  aboutPremiseHeading: 'Pourquoi Luke, Tessa et Sadie ont choisi les grands pins',
  aboutPremisePara1:
    'Toute leur vie, Luke Bridger et ses sœurs jumelles identiques Tessa et Sadie ont aimé tout faire ensemble à six mains—travaillant l’été dans l’atelier de menuiserie de grand-papa Owen Sawyer et chantant à trois voix autour de sa guitare acoustique de 1974, tandis que leurs parents leur criaient de se séparer.',
  aboutPremisePara2:
    'Mis à la porte le jour de leurs dix-huit ans pour avoir refusé de se quitter, ils franchissent la clôture arrière vers la forêt nationale de Colville avec trois sacs de toile, les outils de grand-papa Owen, sa guitare et 412 dollars intacts—et découvrent qu’une nuit sans cris ressemble au paradis.',

  aboutSanctuaryId: 'untouched-sanctuary',
  aboutSanctuaryAnchorLabel: 'Sanctuaire intact et Pebble',
  aboutSanctuaryKicker: 'Zéro intrusion humaine • Ingéniosité paisible',
  aboutSanctuaryHeading: 'Un refuge sauvage préservé—et une petite propriétaire à queue touffue',
  aboutSanctuaryPara1:
    'Tout au long des Épisodes 1 et 2 (de juin à novembre 2000), Cedar Run demeure un sanctuaire forestier paisible : zéro intrusion humaine, zéro grand prédateur menaçant et les 412 dollars toujours intacts pendant que six mains patientes bâtissent abri, poterie, savon et chaleur d’hiver.',
  aboutSanctuaryPara2:
    'Pendant le déluge de quarante heures en juillet, une voisine s’installe : Pebble, une jeune femelle néotome sauvage à queue touffue (Neotoma cinerea) au pelage doux de chinchilla, aux grandes oreilles rondes et aux pattes blanches. Libre de courir les pins, elle décide que les poutres chaudes et ses trois humains musiciens lui appartiennent.',

  aboutDiamondsId: 'three-diamonds',
  aboutDiamondsAnchorLabel: '27 combinaisons de campement',
  aboutDiamondsKicker: 'Architecture Story Crossroads en diamant',
  aboutDiamondsHeading: 'Trois carrefours qui divergent, se rejoignent et se souviennent de tout',
  aboutDiamondsPara1:
    'Chaque option dans Cedar Run ouvre une histoire complète et équitable, sans piège ni impasse. Lorsque les sentiers se rejoignent avant la crue de juillet, la fraîcheur de septembre et la neige de novembre, chaque chapitre se souvient de votre abri et de vos métiers.',
  aboutDiamondsPara2:
    'Votre refuge de juin (3 choix), votre métier d’août (3 choix) et votre hivernage d’octobre (3 choix) forment vingt-sept combinaisons de foyer en forêt.',

  aboutTimelineId: 'episodes-timeline',
  aboutTimelineAnchorLabel: 'Chronologie des Épisodes 1 et 2',
  aboutTimelineHeading: 'Épisodes disponibles (Juin – Novembre 2000)',
  aboutEpisodes: [
    {
      badge: 'Épisode 1 • Été 2000 (Jours 1–75)',
      title: 'Épisode 1 : Au-delà de la clôture',
      dateSpan: '20 juin – 3 septembre 2000',
      summary:
        'Écarter l’anse basse par prudence, bâtir leur premier abri, survivre à quarante heures de crue qui engloutit cette anse sous douze pieds d’eau, accueillir Pebble après son échange de caillou de quartz blanc et préparer les réserves d’août.',
      ctaLabel: 'Commencer l’Épisode 1',
      ctaUrl: `${BOOK_BASE}/e001/c001/p001`
    },
    {
      badge: 'Épisode 2 • Automne et première neige (Jours 91–145)',
      title: 'Épisode 2 : Avant la première neige',
      dateSpan: '19 septembre – 12 novembre 2000',
      summary:
        'Suivre les noisettes sauvages déposées par Pebble jusqu’au vallon ensoleillé après le premier gel, isoler une double paroi avec des aiguilles dorées de mélèze, bâtir une étuve de cèdre ou un dulcimer à trois cordes et chanter devant huit pouces de neige.',
      ctaLabel: 'Commencer l’Épisode 2',
      ctaUrl: `${BOOK_BASE}/e002/c001/p001`
    }
  ],

  aboutExploreCardsHeading: 'Poursuivre l’exploration du guide',
  aboutCardCharactersTitle: 'Personnages et Pebble',
  aboutCardCharactersBody:
    'Consultez les portraits complets de Luke, Tessa et Sadie Bridger, de leur petite propriétaire sauvage Pebble et de grand-papa Owen Sawyer.',
  aboutCardCharactersCta: 'Découvrir les personnages',
  aboutCardLocationsTitle: 'Lieux de la vallée de Cedar Run',
  aboutCardLocationsBody:
    'Parcourez les reliefs granitiques sans volcans de la forêt de Colville—de la terrasse de cèdre à 35 pieds au vallon de noisettes de Pebble.',
  aboutCardLocationsCta: 'Explorer les lieux',

  charactersKicker: 'À propos de Cedar Run • Dossiers des personnages',
  charactersHeading: 'Trois triplés inséparables—et une propriétaire à queue touffue',
  charactersLead:
    'Nés à quelques minutes d’intervalle le 20 juin 1982, Luke, Tessa et Sadie Bridger pensent, bâtissent et chantent d’un seul élan—supervisés depuis les poutres chaudes par Pebble, la néotome sauvage qui les a adoptés.',
  charactersBondLabel: 'Rôle au sein du foyer :',
  characterDossiers: [
    {
      id: 'luke-bridger',
      badge: 'Narrateur (« Je ») • Né le 20 juin 1982',
      name: 'Luke Bridger',
      role: 'Frère triplé • Charpentier, maçon de pierre sèche et voix baryton',
      summary:
        'Calme, attentif et protecteur sans jamais hausser le ton, Luke a appris la charpente chevillée et la maçonnerie de granit dans l’atelier de grand-papa Owen Sawyer, fendant le cèdre rouge chablis au départoir.',
      bondAndHabits:
        'Occupe le centre sous la couverture commune, soutient l’harmonie grave des chansons et sert de perchoir chauffant en flanelle préféré à Pebble les matins de gel.',
      signatureDetailLabel: 'Emporté au-delà de la clôture :',
      signatureDetail:
        'Chemise de flanelle olive, bottes de cuir lacées et rouleau d’outils en toile cirée de grand-papa Owen.',
      imageUrl: ABOUT_IMAGES.luke,
      imageAlt:
        'Luke et Tessa tassant des aiguilles dorées de mélèze dans la double paroi de cèdre pendant que Sadie vérifie la porte de bois et que Pebble observe depuis la poutre.',
      imageCaption: 'Luke et Tessa isolant la façade d’octobre avec six pouces d’aiguilles sèches de mélèze doré.'
    },
    {
      id: 'tessa-bridger',
      badge: 'Sœur jumelle identique #1 • Née le 20 juin 1982',
      name: 'Tessa Bridger',
      role: 'Mécanicienne des sentiers, cueilleuse, cuisinière et percussionniste',
      summary:
        'Vive, audacieuse et pleine d’humour chaleureux, Tessa apprivoise chaque défi en fabriquant aussitôt quelque chose de concret—nasses de saule, mortier d’argile, galettes d’églantier et doublures isolantes.',
      bondAndHabits:
        'Plonge au fond du bassin creusé par la crue pour remonter les trois cailloux de quartz blanc qui lancent le tout premier troc de Pebble, et marque le rythme sur sa caisse de percussion en cèdre.',
      signatureDetailLabel: 'Comment la reconnaître :',
      signatureDetail:
        'Cheveux châtains attachés à mi-hauteur loin de la fumée, henley crème sous une veste de toile beige et bracelet de cuir tressé au poignet gauche.',
      imageUrl: ABOUT_IMAGES.tessa,
      imageAlt:
        'Luke ajustant la caisse de percussion en cèdre de Tessa pendant que Sadie écrit les paroles près de la guitare de grand-papa Owen.',
      imageCaption: 'Tessa essayant la résonance grave de sa caisse rythmique en cèdre au jour 35.'
    },
    {
      id: 'sadie-bridger',
      badge: 'Sœur jumelle identique #2 • Née le 20 juin 1982',
      name: 'Sadie Bridger',
      role: 'Stratège, secouriste du camp, parolière et guitariste soliste',
      summary:
        'Douce d’apparence mais solide comme le granit de Kettle Range, Sadie lit les courbes topographiques trois crêtes d’avance—écartant l’anse inondable dès juin, veillant sur les 412 dollars intacts et reconnaissant plantes et faune sauvage.',
      bondAndHabits:
        'Entend les harmonies vocales à trois voix comme une architecture sur la guitare Clearwater 1974 de grand-papa Owen, avec Pebble blottie sur son épaule bordeaux.',
      signatureDetailLabel: 'Comment la reconnaître :',
      signatureDetail:
        'Même visage que Tessa avec de longs cheveux châtains détachés, chandail rayé marine et blanc sous un cardigan bordeaux.',
      imageUrl: ABOUT_IMAGES.sadie,
      imageAlt:
        'Tessa, Luke et Sadie chantant en harmonie près du feu matinal en septembre.',
      imageCaption: 'Sadie jouant « Gold on the Tamarack » à l’aube du 3 septembre.'
    },
    {
      id: 'pebble-woodrat',
      badge: 'Néotome sauvage à queue touffue (Neotoma cinerea) • Arrivée le 6 juillet 2000',
      name: 'Pebble',
      role: 'Propriétaire autoproclamée du camp, troqueuse de trésors et 4e membre du groupe',
      summary:
        'Entièrement sauvage et jamais mise en cage, Pebble est une jeune femelle néotome à queue touffue au pelage gris-cannelle doux comme un chinchilla, aux grandes oreilles rondes veloutées, au ventre et aux pattes blanc pur sans odeur et à la queue touffue d’écureuil. Réfugiée sous leurs poutres sèches durant le déluge de juillet, elle décide que l’abri et ses trois humains paisibles lui appartiennent.',
      bondAndHabits:
        'Solitaire dans son nid d’écorce de cèdre effilochée, elle éloigne les souris, échange écailles de cône et noisettes sauvages contre des cailloux de quartz blanc sur sa pierre à troc, tambourine de la patte arrière en rythme avec Tessa et admire la première neige blottie dans le col de flanelle chaud de Luke.',
      signatureDetailLabel: 'Trésors et friandises préférés :',
      signatureDetail:
        'Le caillou de quartz blanc de Tessa, le duvet blanc de quenouille pour garnir son nid et les noisettes fraîches offertes au bout des doigts.',
      imageUrl: ABOUT_IMAGES.pebbleFrost,
      imageAlt:
        'Pebble perchée sur le poignet de flanelle olive de Luke grignotant une noisette près de sa pierre à troc givrée.',
      imageCaption: 'Pebble sur le poignet de Luke au matin du premier gel après avoir livré trois noisettes sauvages.'
    },
    {
      id: 'owen-sawyer',
      badge: 'Grand-père maternel (décédé en 1998) • Héritage vivant',
      name: 'Grand-papa Owen Sawyer',
      role: 'Maître menuisier du comté de Ferry et protecteur bienveillant',
      summary:
        'Disparu deux ans avant leurs dix-huit ans, Owen Sawyer fut le seul adulte de leur enfance à ne jamais vouloir séparer les triplés—leur montrant que six mains patientes unies peuvent bâtir pour durer.',
      bondAndHabits:
        'Sa trousse d’outils façonne chaque bardeau de cèdre, sa guitare Clearwater 1974 accompagne chaque veillée et trois cordes de rechange dans son étui donnent naissance au dulcimer d’octobre de Tessa.',
      signatureDetailLabel: 'Leçon durable :',
      signatureDetail:
        'Ne jamais dormir au fond d’un goulet de crue quand le granit solide s’élève trente-cinq pieds plus haut.',
      imageUrl: ABOUT_IMAGES.portraitTrio,
      imageAlt:
        'Portrait de Tessa, Luke et Sadie Bridger dans une clairière de la forêt de Colville avec la guitare de grand-papa Owen.',
      imageCaption: 'La guitare de 1974 et les outils de grand-papa Owen ont franchi la clôture avec eux le 20 juin 2000.'
    }
  ],

  locationsKicker: 'À propos de Cedar Run • Géographie granitique sans volcans',
  locationsHeading: 'Lieux de la vallée de Cedar Run (1 900 – 5 000 pieds)',
  locationsLead:
    'Nichée dans le massif granitique ancien de Kettle River Range au nord-est de l’État de Washington—à des centaines de kilomètres des volcans des Cascades—Cedar Run serpente dans une vallée abritée à 1 900 pieds peuplée de cèdres rouges, de mélèzes dorés et d’eaux vives.',
  locationsTerrainLabel: 'Altitude et microclimat :',
  locationDossiers: [
    {
      id: 'creek-bend-terrace',
      badge: 'Ancrage commun et Option 1 • 1 900 pi',
      name: 'Le ruisseau Cedar Run et la terrasse rocheuse à 35 pieds',
      elevationAndTerrain: 'Terrasse de granit abritée à 1 900 pi, 35 pieds au-dessus du lit principal.',
      summary:
        'Emplacement de la première tente près d’un cèdre rouge chablis de quatre-vingts pieds, protégé des vents d’hiver au-dessus des bassins à truites fardées.',
      storySignificanceLabel: 'Place dans le récit :',
      storySignificance:
        'Accueille la cabane en cèdre fendu, la galerie couverte pour la guitare et le promontoire sûr d’où ils observent la crue de juillet.',
      imageUrl: ABOUT_IMAGES.creekBench,
      imageAlt:
        'Cabane en bardeaux de cèdre rouge fendu avec galerie couverte sur la haute terrasse au-dessus de Cedar Run.',
      imageCaption: 'La cabane de la terrasse à 35 pieds bâtie entièrement en cèdre chablis fendu à la main.'
    },
    {
      id: 'flood-scoured-plunge-pool',
      badge: 'Leçon du canyon • 1 865 pi',
      name: 'L’anse de sable engloutie et le bassin de granit émeraude',
      elevationAndTerrain: 'Gorge étroite drainant cinq milles carrés de pentes rocheuses.',
      summary:
        'Le 20 juin, une plage basse de sable blanc semblait idéale, mais les triplés l’ont écartée par prudence. Seize jours plus tard, quarante heures de pluie l’ont ensevelie sous douze pieds de torrent roulant des blocs.',
      storySignificanceLabel: 'Ce que la crue a révélé :',
      storySignificance:
        'Le courant a sculpté un bassin de granit poli profond de six pieds baigné de soleil ainsi qu’un banc d’argile glaciaire bleue pure pour la poterie.',
      imageUrl: ABOUT_IMAGES.floodSandbar,
      imageAlt:
        'Tessa, Luke et Sadie sur la corniche de 35 pieds observant le torrent brun recouvrir l’anse basse.',
      imageCaption: '8 juillet 2000 : douze pieds d’eau furieuse recouvrant l’anse basse écartée en juin.'
    },
    {
      id: 'south-granite-overhang',
      badge: 'Option 2 • 2 150 pi Versant sud',
      name: 'Le surplomb de granit plein sud et le pré aux bleuets sauvages',
      elevationAndTerrain: 'Alcôve rocheuse sèche profonde de douze pieds ouverte plein sud sur cinq acres.',
      summary:
        'À un demi-mille plus haut, un plafond naturel de granit surplombe cinq acres d’airelles de montagne, d’amélanches, d’oignons sauvages et de camas.',
      storySignificanceLabel: 'Atout solaire d’automne :',
      storySignificance:
        'Le soleil plus bas de septembre et d’octobre pénètre profondément sous la lèvre rocheuse et réchauffe la paroi de granit derrière leur double mur isolé.',
      imageUrl: ABOUT_IMAGES.graniteOverhang,
      imageAlt:
        'Abri de pierre jointoyé à l’argile sous un vaste surplomb de granit devant un pré ensoleillé.',
      imageCaption: 'Le refuge du surplomb granitique tourné vers cinq acres de baies sauvages.'
    },
    {
      id: 'stone-springhouse-saddle',
      badge: 'Option 3 • 2 350 pi Col des mélèzes',
      name: 'La source de pierre oubliée des années 1930',
      elevationAndTerrain: 'Col abrité à 2 350 pi alimenté par une source intérieure constante à 42 °F (5,5 °C).',
      summary:
        'Sous soixante ans de mousse se dressent quatre murs de pierre sèche des années 1930 entourant une auge taillée où l’eau claire ne gèle jamais.',
      storySignificanceLabel: 'Métamorphose d’automne :',
      storySignificance:
        'Entourée de chanterelles dorées en été et de grands mélèzes occidentaux qui déversent un tapis d’aiguilles d’or sèches en octobre.',
      imageUrl: ABOUT_IMAGES.stoneSpringhouse,
      imageAlt:
        'Source en pierre des années 1930 restaurée avec toit de bardeaux de cèdre et paniers de chanterelles.',
      imageCaption: 'La source de pierre restaurée et son eau vive intérieure constante.'
    },
    {
      id: 'pebble-hazelnut-draw',
      badge: 'Découverte de l’Épisode 2 • Vallon sud abrité',
      name: 'Le vallon aux noisettes et cynorrhodons de Pebble',
      elevationAndTerrain: 'Repli granitique abrité du vent du nord à trois cents verges derrière le camp.',
      summary:
        'Révélé lorsque Pebble dépose trois noisettes à bec fraîches sur sa pierre à troc au matin du premier gel de septembre.',
      storySignificanceLabel: 'Garde-manger d’hiver :',
      storySignificance:
        'Fournit quatorze livres de noisettes sucrées et des paniers de fruits d’églantier adoucis par le gel—dont un noyau sur cinq revient à Pebble.',
      imageUrl: ABOUT_IMAGES.pebbleTrade,
      imageAlt:
        'Pebble perchée sur une poutre de cèdre tenant un caillou de quartz blanc au-dessus des triplés.',
      imageCaption: 'Les rondes nocturnes de Pebble ont guidé les triplés droit vers la noiseraie sauvage.'
    },
    {
      id: 'kettle-crest-and-spur',
      badge: 'Horizon supérieur • 1 900 – 5 000+ pi',
      name: 'Le chemin emporté 470-B et la crête de Kettle Crest',
      elevationAndTerrain: 'Cinq milles de ravin coupé aux véhicules sous une ligne de crête de 5 000 pieds.',
      summary:
        'L’ancien ponceau forestier emporté par les eaux protège la vallée de toute circulation sous un ciel nocturne pur où brille la Voie lactée.',
      storySignificanceLabel: 'Baromètre des saisons :',
      storySignificance:
        'La crête à 5 000 pieds révèle le premier or pâle des mélèzes le 3 septembre puis la ligne blanche de neige descendant vers la vallée fin octobre.',
      imageUrl: ABOUT_IMAGES.snowlineRidge,
      imageAlt:
        'Vue par la porte ouverte de la cabane chauffée sur la ligne de neige à mi-pente pendant que Pebble dort.',
      imageCaption: 'Fin octobre : observer la ligne de neige descendre les crêtes depuis une pièce à 70 °F.'
    }
  ],

  autumnCrossroadsKicker: 'Épisode 2 • Troisième Story Crossroads à 3 voies • 27 combinaisons',
  autumnCrossroadsHeading: 'Hivernage d’octobre : préparer la première neige',
  autumnCrossroadsLead:
    'Après la découverte des noisettes de Pebble et l’isolation de la façade en aiguilles dorées de mélèze, l’eau descend à 38 °F et les 412 dollars restent intacts. Quel grand chantier d’octobre bâtissent-ils avant les huit pouces de neige de novembre ?',
  autumnDecisionBtn: 'Ouvrir le chapitre du choix d’octobre (Ép. 2, Ch. 2)',
  autumnCraftBenefitLabel: 'Confort hivernal acquis :',
  autumnCraftReadBtn: 'Lire ce chapitre d’octobre',
  autumnCrafts: [
    {
      id: 'hot-stone-cedar-bathhouse',
      badge: 'Chantier d’octobre 1 • Galets ardents et vapeur',
      title: 'L’étuve de vapeur en cèdre fendu et galets chauds',
      summary:
        'Bâtir et calfeutrer de mousse un petit pavillon de bain en cèdre de cinq pieds sur cinq, chauffé par des galets de granit rougis au feu et arrosés d’eau à la menthe et au cèdre.',
      preservedStores:
        'Bains chauds tout l’hiver, lessive à l’eau chaude sans doigts gelés et chaleur profonde par temps de gel.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft1,
      imageUrl: ABOUT_IMAGES.autumnCraft1,
      imageAlt:
        'Luke portant un galet de granit ardent avec des pinces de bois vers l’étuve de cèdre sous l’œil de Pebble perchée sur le toit.'
    },
    {
      id: 'cedar-bark-winter-gear-and-loft',
      badge: 'Chantier d’octobre 2 • Laine de cèdre et bottes cirées',
      title: 'Doublures en fibre de cèdre, bottes à la résine et couchette de quenouille',
      summary:
        'Battre l’écorce interne du cèdre chablis en fibre douce comme la laine pour gilets et mocassins (pendant que Pebble troque une noisette contre du duvet), imperméabiliser les bottes à la résine de pin et garnir un matelas de duvet de quenouille.',
      preservedStores:
        'Chaleur doublée sous les vêtements, bottes étanches à la neige, mocassins d’intérieur et matelas isolant de six pouces.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft2,
      imageUrl: ABOUT_IMAGES.autumnCraft2,
      imageAlt:
        'Tessa battant l’écorce de cèdre, Sadie cousant un mocassin, Luke imperméabilisant les bottes et Pebble avec une touffe de duvet blanc.'
    },
    {
      id: 'frost-harvest-and-cedar-dulcimer',
      badge: 'Chantier d’octobre 3 • Récolte givrée et dulcimer',
      title: 'Garde-manger d’églantier givré et dulcimer bourdon en cèdre',
      summary:
        'Mijoter vingt galettes hivernales d’églantier et de noisettes avec des truites d’octobre fumées, tout en sculptant le cœur de cèdre sec et les cordes de rechange de grand-papa Owen en un dulcimer à trois cordes.',
      preservedStores:
        'Réserves hivernales riches en vitamines et bourdons cristallins en ré-la-ré aux côtés de la guitare (avec Pebble sur l’épaule de Sadie).',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft3,
      imageUrl: ABOUT_IMAGES.autumnCraft3,
      imageAlt:
        'Tessa jouant du dulcimer en cèdre à côté de Sadie à la guitare avec Pebble sur son épaule et Luke au chant.'
    }
  ]
};

const FR_FR_ABOUT: CedarRunAboutLocalePack = {
  ...FR_CA_ABOUT,
  aboutHeroCaption:
    'Jour 145 au-delà de la clôture : neige poudreuse silencieuse, tisane chaude d’églantier et Pebble bien au chaud dans le col de flanelle de Luke (grand-père Owen à la guitare).'
};

/**
 * ============================================================================
 * 7. `de` — DEUTSCH
 * ============================================================================
 */
const DE_ABOUT: CedarRunAboutLocalePack = {
  aboutRoutes: [
    {
      path: '/about',
      navLabel: 'Über Cedar Run',
      seoTitle: 'Über Cedar Run | Interaktiver Wildnisroman',
      seoDescription:
        'Entdecken Sie die Geschichte von Cedar Run: drei unzertrennliche Drillinge, Buschschwanzratte Pebble und 27 Hüttenwege im Nordosten Washingtons.',
      ogImage: ABOUT_IMAGES.aboutHero
    },
    {
      path: '/about/characters',
      navLabel: 'Charaktere',
      seoTitle: 'Charaktere & Pebble | Luke, Tessa & Sadie Bridger',
      seoDescription:
        'Lernen Sie Luke, Tessa und Sadie Bridger sowie Pebble kennen—die wilde Buschschwanzratte, die ihre Hütte und ihre drei Menschen adoptiert hat.',
      ogImage: ABOUT_IMAGES.pebbleTrade
    },
    {
      path: '/about/locations',
      navLabel: 'Schauplätze',
      seoTitle: 'Schauplätze im Cedar-Run-Tal | Colville-Wildnis',
      seoDescription:
        'Erkunden Sie die vulkanfreien Granitorte am Cedar Run: die Zedernterrasse, das Felsenbecken, den Granitüberhang und das steinerne Quellhaus.',
      ogImage: ABOUT_IMAGES.creekBench
    }
  ],

  sidebarAriaLabel: 'Navigation des Cedar-Run-Weltenführers',
  sidebarAboutGroupHeading: 'Über die Geschichte',
  sidebarGuidesGroupHeading: 'Interaktive Naturführer',
  sidebarOnThisPageHeading: 'Auf dieser Seite',
  sidebarReadGroupHeading: 'Im Book Reader lesen',
  sidebarNavHome: 'Waldlager (Startseite)',
  sidebarNavAbout: 'Über Cedar Run',
  sidebarNavCharacters: 'Charaktere & Pebble',
  sidebarNavLocations: 'Schauplätze im Tal',
  sidebarNavTripletsPack: 'Rucksäcke & Ausrüstung',
  sidebarNavShelters: 'Hüttenbau in 4 Stufen',
  sidebarNavCrossroads: '3 Crossroads (27 Wege)',
  sidebarNavSky: 'Regen, Schnee & Milchstraße',
  sidebarNavSongbook: 'Akustisches Liederbuch 1975',
  sidebarBtnEpisode1: 'Episode 1 lesen (Juni 2000)',
  sidebarBtnEpisode2: 'Episode 2 lesen (Herbst & Schnee)',

  aboutKicker: 'Über den interaktiven Roman • RaggieSoft Story Crossroads',
  aboutHeading: 'Sechs Hände, ein Dach und ein Wald, der sie ungeteilt aufnahm',
  aboutLead:
    'Cedar Run ist RaggieSofts ursprünglicher Wildnisroman der Reihe Story Crossroads—er begleitet die achtzehnjährigen Drillinge Luke, Tessa und Sadie Bridger vom Zaun hinter dem Elternhaus tief in den Colville National Forest durch Sommerfluten, goldene Herbstlärchen und den ersten stillen Novemberschnee.',
  aboutHeroImgUrl: ABOUT_IMAGES.aboutHero,
  aboutHeroImgAlt:
    'An einem stillen verschneiten Novembermorgen sitzen Tessa, Luke und Sadie auf ihrer trockenen Zedernveranda über dem offenen Bach und singen zu Großvater Owens Gitarre, während Pebble ihre weichen Ohren aus Lukes Flanellkragen streckt.',
  aboutHeroCaption:
    'Tag 145 jenseits des Zauns: zwanzig Zentimeter stiller Pulverschnee, heißer Hagebuttentee und Pebble warm eingekuschelt in Lukes Flanellkragen.',

  aboutPremiseId: 'story-premise',
  aboutPremiseAnchorLabel: 'Der Aufbruch durch den hinteren Zaun',
  aboutPremiseKicker: '20. Juni 2000 • Gemeinsam achtzehn werden',
  aboutPremiseHeading: 'Warum Luke, Tessa und Sadie niemals zur Straße hinabgingen',
  aboutPremisePara1:
    'Ihr ganzes Leben lang arbeiteten Bruder Luke Bridger und seine eineiigen Zwillingsschwestern Tessa und Sadie am liebsten als unzertrennliches Trio—sommers in Großvater Owen Sawyers Tischlerwerkstatt und abends dreistimmig um seine Gitarre von 1974, während ihre Eltern verlangten, sie sollten getrennte Wege gehen.',
  aboutPremisePara2:
    'An ihrem achtzehnten Geburtstag vor die Tür gesetzt, weil sie sich nicht trennen lassen, steigen sie mit drei Rucksäcken, Großvater Owens Werkzeugrolle, seiner Gitarre und 412 unberührten Dollar über den hinteren Grenzzaun in den Colville National Forest—und erleben eine erste Nacht ohne Geschrei wie pures Glück.',

  aboutSanctuaryId: 'untouched-sanctuary',
  aboutSanctuaryAnchorLabel: 'Unberührte Zuflucht & Pebble',
  aboutSanctuaryKicker: 'Keine fremden Menschen • Einfallsreichtum im Wald',
  aboutSanctuaryHeading: 'Eine ungestörte Waldwelt—und eine flauschige vier Unzen leichte Hausherrin',
  aboutSanctuaryPara1:
    'Über beide Episoden hinweg (Juni bis November 2000) bleibt Cedar Run ein friedliches Naturrefugium ohne fremde Menschen und ohne Raubtiergefahr, während alle 412 Dollar unangetastet bleiben und sechs geschickte Hände Unterkunft, Töpferei, Seife und Winterwärme selbst erschaffen.',
  aboutSanctuaryPara2:
    'Während des vierzigstündigen Juli-Unwetters zieht eine Mitbewohnerin ein: Pebble, ein wildes junges Buschschwanzratten-Weibchen (Neotoma cinerea) mit chinchillaweichem Fell, großen runden Samtohren, weißen Pfoten und buschigem Eichhörnchenschwanz. Frei im Wald unterwegs, erklärt sie den warmen Dachbalken und ihre drei stillen, Gitarre spielenden Menschen kurzerhand zu ihrem Eigentum.',

  aboutDiamondsId: 'three-diamonds',
  aboutDiamondsAnchorLabel: '27 Hütten-Kombinationen',
  aboutDiamondsKicker: 'Diamant-Architektur von Story Crossroads',
  aboutDiamondsHeading: 'Drei Wegweiser, die sich verzweigen, wieder vereinen und jede Wahl bewahren',
  aboutDiamondsPara1:
    'Jede Option in Cedar Run erzählt eine vollwertige, gleichberechtigte Geschichte ohne Sackgassen. Wenn sich die Wege vor der Juli-Sturzflut, dem kühlen September und dem Novemberschnee wieder treffen, erinnert sich jedes Kapitel exakt an Ihre gebaute Hütte und Ihre Handwerke.',
  aboutDiamondsPara2:
    'Aus Ihrem Juni-Standort (3 Wege), Ihrem August-Handwerk (3 Wege) und Ihrer Oktober-Wintervorbereitung (3 Wege) entstehen siebenundzwanzig nahtlose Kombinationen.',

  aboutTimelineId: 'episodes-timeline',
  aboutTimelineAnchorLabel: 'Zeitstrahl der Episoden 1 & 2',
  aboutTimelineHeading: 'Aktuelle Episoden (Juni – November 2000)',
  aboutEpisodes: [
    {
      badge: 'Episode 1 • Sommer 2000 (Tage 1–75)',
      title: 'Episode 1: Hinter dem Grenzzaun',
      dateSpan: '20. Juni – 3. September 2000',
      summary:
        'Die tiefe Sandbucht aus kluger Vorsicht meiden, das erste feste Dach bauen, vierzig Stunden Sturzflut überstehen, die jene Sandbucht meterhoch begräbt, Pebble nach ihrem Quarzstein-Tausch willkommen heißen und Augustvorräte anlegen.',
      ctaLabel: 'Episode 1 starten',
      ctaUrl: `${BOOK_BASE}/e001/c001/p001`
    },
    {
      badge: 'Episode 2 • Herbst & Erster Schnee (Tage 91–145)',
      title: 'Episode 2: Vor dem ersten Schnee',
      dateSpan: '19. September – 12. November 2000',
      summary:
        'Pebbles wilden Haselnüssen auf ihrem Tauschstein nach dem ersten Frost in eine sonnige Schlucht folgen, eine doppelte Vorderwand mit goldenen Lärchennadeln dämmen, ein Zedern-Dampfbad oder ein Bordun-Dulcimer bauen und in den ersten Novemberschnee singen.',
      ctaLabel: 'Episode 2 starten',
      ctaUrl: `${BOOK_BASE}/e002/c001/p001`
    }
  ],

  aboutExploreCardsHeading: 'Weiter im Weltenführer stöbern',
  aboutCardCharactersTitle: 'Charaktere & Pebble',
  aboutCardCharactersBody:
    'Lesen Sie ausführliche Porträts zu Luke, Tessa und Sadie Bridger, ihrer buschschwänzigen Hausherrin Pebble und Großvater Owen Sawyers Vermächtnis.',
  aboutCardCharactersCta: 'Charaktere kennenlernen',
  aboutCardLocationsTitle: 'Schauplätze im Cedar-Run-Tal',
  aboutCardLocationsBody:
    'Entdecken Sie die vulkanfreien Granitorte des Colville National Forest—von der 35-Fuß-Zedernterrasse bis zu Pebbles sonnigem Haselnusshang.',
  aboutCardLocationsCta: 'Schauplätze erkunden',

  charactersKicker: 'Über Cedar Run • Charakter- & Begleiterporträts',
  charactersHeading: 'Drei unzertrennliche Drillinge—und eine flauschige Hausherrin',
  charactersLead:
    'Am 20. Juni 1982 wenige Minuten nacheinander geboren, denken, bauen und singen Luke, Tessa und Sadie Bridger im selben Takt—aufmerksam überwacht vom warmen Kaminbalken durch Pebble, die wilde Buschschwanzratte, die alle drei adoptiert hat.',
  charactersBondLabel: 'Rolle in der Hüttenfamilie:',
  characterDossiers: [
    {
      id: 'luke-bridger',
      badge: 'Ich-Erzähler • Geboren am 20. Juni 1982',
      name: 'Luke Bridger',
      role: 'Drillingsbruder • Zimmermann, Steinsetzer & Bariton-Anker',
      summary:
        'Ruhig, aufmerksam und beschützend ohne laute Worte lernte Luke in Großvater Owen Sawyers Werkstatt Holzzapfenverbindungen, Trockensteinmauern und das Spalten gerader Riesenlebensbaum-Schindeln aus Windbruchholz.',
      bondAndHabits:
        'Liegt wärmend in der Mitte unter der gemeinsamen Decke, trägt das tiefe Bariton-Fundament der Lieder und dient Pebble an frostigen Morgen als liebster warmer Flanell-Ausguck.',
      signatureDetailLabel: 'Über den Zaun mitgenommen:',
      signatureDetail:
        'Verwaschenes olivgrünes Flanellhemd, geschnürte Lederarbeitsstiefel und Großvater Owens gewachste Werkzeugrolle.',
      imageUrl: ABOUT_IMAGES.luke,
      imageAlt:
        'Luke und Tessa stopfen trockene goldene Lärchennadeln in die doppelte Zedernwand, während Sadie die Holztür prüft und Pebble vom Balken zuschaut.',
      imageCaption: 'Luke und Tessa dämmen im Oktober die Vorderwand mit trockenen goldenen Lärchennadeln.'
    },
    {
      id: 'tessa-bridger',
      badge: 'Eineiige Zwillingsschwester #1 • Geboren am 20. Juni 1982',
      name: 'Tessa Bridger',
      role: 'Pfadmechanikerin, Sammlerin, Herdköchin & Zedern-Perkussionistin',
      summary:
        'Tatkraft, Mut und trockener Humor zeichnen Tessa aus: Jede Herausforderung beantwortet sie sofort mit geschickten Händen—von Weidenreusen und Lehmfugen bis zu Hagebuttenkuchen und Rohrkolben-Polstern.',
      bondAndHabits:
        'Taucht im freigespülten Granitbecken nach den drei weißen Quarzkieseln, die Pebbles allerersten Tauschhandel auslösen, und spielt den Herzschlag auf ihrer gedübelten Zedern-Rhythmuskiste.',
      signatureDetailLabel: 'Auf einen Blick erkennbar:',
      signatureDetail:
        'Kastanienbraunes Haar halb zurückgebunden, cremefarbenes Henley unter beiger Arbeitsweste und ein geflochtenes braunes Lederband am linken Handgelenk.',
      imageUrl: ABOUT_IMAGES.tessa,
      imageAlt:
        'Luke schnitzt an Tessas Zedern-Rhythmuskiste, während Tessa den Bassklang prüft und Sadie neben Großvater Owens Gitarre Texte schreibt.',
      imageCaption: 'Tessa prüft an Tag 35 den warmen Bassklang ihrer neuen Zedern-Rhythmuskiste.'
    },
    {
      id: 'sadie-bridger',
      badge: 'Eineiige Zwillingsschwester #2 • Geboren am 20. Juni 1982',
      name: 'Sadie Bridger',
      role: 'Strategin, Lager-Sanitäterin, Texterin & Sologitarristin',
      summary:
        'Sanft im Ton und fest wie Kettle-Range-Granit im Kern liest Sadie Höhenlinien drei Bergrücken im Voraus—sie schließt die Flutrinne schon im Juni aus, hütet die unberührten 412 Dollar und kennt Heilpflanzen wie Tierverhalten.',
      bondAndHabits:
        'Entwirft dreistimmige Gesangsharmonien auf Großvater Owens Clearwater-Gitarre von 1974, während Pebble bei Abendproben gemütlich auf ihrer bordeauxroten Schulter sitzt.',
      signatureDetailLabel: 'Auf einen Blick erkennbar:',
      signatureDetail:
        'Gleiches Gesicht wie Tessa mit offen fallendem kastanienbraunem Haar, blau-weiß gestreiftem Shirt unter bordeauxroter Strickjacke.',
      imageUrl: ABOUT_IMAGES.sadie,
      imageAlt:
        'Tessa, Luke und Sadie singen dreistimmig am morgendlichen Lagerfeuer im September.',
      imageCaption: 'Sadie spielt am Morgen des 3. September „Gold on the Tamarack“.'
    },
    {
      id: 'pebble-woodrat',
      badge: 'Wilde Buschschwanzratte (Neotoma cinerea) • Eingezogen am 6. Juli 2000',
      name: 'Pebble',
      role: 'Selbsternannte Hüttenbesitzerin, Schatzhändlerin & viertes Bandmitglied',
      summary:
        'Vollkommen wild geboren und niemals eingesperrt, ist Pebble ein schlankes junges Buschschwanzratten-Weibchen mit chinchillaweichem zimtgrauem Fell, großen runden Samtohren, schneeweißem geruchlosem Bauch samt weißen Pfoten und buschigem Eichhörnchenschwanz. Im Juli-Sturm klettert sie unters trockene Dach und beschließt, dass Hütte und drei ruhige Menschen ihr gehören.',
      bondAndHabits:
        'Als Einzelgängerin hält sie Mäuse fern, tauscht Tannenzapfenschuppen und wilde Haselnüsse gegen weiße Quarzkiesel auf ihrem Tauschstein, trommelt mit der Hinterpfote im Takt zu Tessa und beobachtet den ersten Schnee aus Lukes warmem Flanellkragen.',
      signatureDetailLabel: 'Lieblingsschätze & Leckerbissen:',
      signatureDetail:
        'Tessas glatter weißer Quarzkiesel, flauschige weiße Rohrkolbenwolle für ihr Nest und geknackte Haselnusskerne aus Sadies Fingern.',
      imageUrl: ABOUT_IMAGES.pebbleFrost,
      imageAlt:
        'Pebble sitzt auf Lukes olivgrünem Flanellhandgelenk und knabbert eine Haselnuss neben ihrem bereiften Tauschstein.',
      imageCaption: 'Pebble auf Lukes Handgelenk am ersten Frostmorgen nach ihrer Lieferung dreier wilder Haselnüsse.'
    },
    {
      id: 'owen-sawyer',
      badge: 'Verstorbener Großvater mütterlicherseits († 1998) • Bleibendes Vorbild',
      name: 'Großvater Owen Sawyer',
      role: 'Tischlermeister aus Ferry County & stiller Beschützer',
      summary:
        'Obwohl Owen Sawyer zwei Jahre vor ihrem achtzehnten Geburtstag verstarb, lebt sein ruhiges Handwerk in jedem Holzdübel und jedem Akkord weiter—er war der einzige Erwachsene, der die Drillinge niemals trennen wollte.',
      bondAndHabits:
        'Seine Werkzeugrolle spaltet jede Zedernschindel, seine Gitarre von 1974 begleitet jeden Abend und drei Ersatzsaiten aus seinem Gitarrenkoffer werden im Oktober zu Tessas Berg-Dulcimer.',
      signatureDetailLabel: 'Bleibende Lehre:',
      signatureDetail:
        'Schlafe niemals unten in einer engen Gebirgsflutrinne, wenn fünfunddreißig Fuß höher trockener Granitfels wartet.',
      imageUrl: ABOUT_IMAGES.portraitTrio,
      imageAlt:
        'Porträt der Drillinge Tessa, Luke und Sadie Bridger auf einer Lichtung im Colville National Forest neben Großvater Owens Gitarre.',
      imageCaption: 'Großvater Owens Gitarre von 1974 und seine Werkzeugrolle begleiteten die drei am 20. Juni 2000 über den Zaun.'
    }
  ],

  locationsKicker: 'Über Cedar Run • Vulkanfreie Granitgeografie im Colville National Forest',
  locationsHeading: 'Schauplätze im Cedar-Run-Tal (1.900 – 5.000 Fuß)',
  locationsLead:
    'Tief in den uralten Granitrücken der Kettle River Range im Nordosten Washingtons—hunderte Meilen entfernt von den Vulkanen der Kaskadenkette—schlängelt sich der Cedar Run durch ein geschütztes Tal aus Riesenlebensbäumen, goldenen Herbstlärchen und klaren Schmelzwasserbecken.',
  locationsTerrainLabel: 'Höhenlage & Mikroklima:',
  locationDossiers: [
    {
      id: 'creek-bend-terrace',
      badge: 'Gemeinsamer Anker & Option 1 • 1.900 Fuß',
      name: 'Der Cedar Run & die 35 Fuß hohe Granit-Zedernterrasse',
      elevationAndTerrain: 'Windgeschützte Granitstufe auf 1.900 Fuß, 35 Fuß über dem Hauptbach.',
      summary:
        'Standort des ersten Zeltes neben einer umgestürzten, vierundzwanzig Meter langen Rotzeder—sicher über der Flutrinne und oberhalb smaragdgrüner Forellenbecken.',
      storySignificanceLabel: 'Bedeutung in der Geschichte:',
      storySignificance:
        'Heimat der Zedernhütte, der überdachten Gitarrenveranda und der sicheren Felskante über der Juli-Sturzflut.',
      imageUrl: ABOUT_IMAGES.creekBench,
      imageAlt:
        'Handgespaltene Rotzedernhütte mit überdachter Veranda hoch auf der Felsterrasse über dem Cedar Run.',
      imageCaption: 'Die Hütte auf der 35-Fuß-Felsstufe aus gespaltenem Windbruch-Zedernholz.'
    },
    {
      id: 'flood-scoured-plunge-pool',
      badge: 'Lektion der Schlucht • 1.865 Fuß',
      name: 'Die begrabene Sandbucht & das freigespülte Granitbecken',
      elevationAndTerrain: 'Enger Felscanyon, der fünf Quadratmeilen Hochgebirgsregen bündelt.',
      summary:
        'Am 20. Juni sah eine flache weiße Sandbucht dicht am Wasser malerisch aus, doch die Drillinge lehnten sie vorsorglich ab. Sechzehn Tage später begruben vierzig Stunden Regen genau diese Bucht unter zwölf Fuß reißender Geröllflut.',
      storySignificanceLabel: 'Was die Flut hinterließ:',
      storySignificance:
        'Das Hochwasser spülte ein sechs Fuß tiefes, sonnenwarmes Schwimmbecken aus hellem Granit sowie eine Ader aus reinem blaugrauem Töpferton frei.',
      imageUrl: ABOUT_IMAGES.floodSandbar,
      imageAlt:
        'Tessa, Luke und Sadie blicken vom hohen Felsrand auf zwölf Fuß braune Sturzflut über der gemiedenen Sandbucht.',
      imageCaption: '8. Juli 2000: zwölf Fuß reißende Fluten begraben die im Juni abgelehnte Uferbucht.'
    },
    {
      id: 'south-granite-overhang',
      badge: 'Option 2 • 2.150 Fuß Südhang',
      name: 'Der südliche Granitüberhang & die Heidelbeerwiese',
      elevationAndTerrain: 'Zwölf Fuß tiefe, staubtrockene Felsnische nach Süden über fünf Morgen Bergwiese.',
      summary:
        'Eine halbe Meile hangaufwärts wölbt sich massiver Granit über einen Steinplatz vor fünf Morgen wilder Bergheidelbeeren, Felsenbirnen und Wildzwiebeln.',
      storySignificanceLabel: 'Herbstlicher Sonnenvorteil:',
      storySignificance:
        'Die tiefer stehende Oktober-Sonne scheint weit unter die Felslippe und wärmt die Felsrückwand wie einen Kachelofen.',
      imageUrl: ABOUT_IMAGES.graniteOverhang,
      imageAlt:
        'Mit Lehm verfugte Granitsteinmauer unter einem mächtigen Felsüberhang vor sonniger Beerenwiese.',
      imageCaption: 'Der südliche Granitüberhang oberhalb von fünf Morgen wilder Bergbeeren.'
    },
    {
      id: 'stone-springhouse-saddle',
      badge: 'Option 3 • 2.350 Fuß Lärchensattel',
      name: 'Das vergessene steinerne Quellhaus aus den 1930er Jahren',
      elevationAndTerrain: 'Geschützter Bergsattel auf 2.350 Fuß mit konstanter 42 °F (5,5 °C) Innenquelle.',
      summary:
        'Unter sechzig Jahren Moos verbergen sich vier intakte Feldsteinmauern samt gemeißeltem Steintrog, dessen klares Quellwasser selbst im Winter nie zufriert.',
      storySignificanceLabel: 'Goldener Herbstwandel:',
      storySignificance:
        'Umgeben von Pfifferlingswäldern im Juli und hohen Westlichen Lärchen, die im Oktober honiggoldene Nadelteppiche abwerfen.',
      imageUrl: ABOUT_IMAGES.stoneSpringhouse,
      imageAlt:
        'Restauriertes Feldstein-Quellhaus mit Zedernschindeldach, Veranda und Körben voller goldener Pfifferlinge.',
      imageCaption: 'Das restaurierte Quellhaus der 1930er Jahre mit eisfreiem Steintrog.'
    },
    {
      id: 'pebble-hazelnut-draw',
      badge: 'Entdeckung in Episode 2 • Sonnige Südhang-Mulde',
      name: 'Pebbles Südhang mit Wildhaselnüssen & süßen Frost-Hagebutten',
      elevationAndTerrain: 'Windgeschützte Granitfalte dreihundert Meter hinter dem Lager.',
      summary:
        'Entdeckt, als Pebble am Morgen des ersten Septemberfrosts drei frische Schnabel-Haselnüsse auf ihren Tauschstein legt.',
      storySignificanceLabel: 'Wintervorrat:',
      storySignificance:
        'Liefert vierzehn Pfund süße Haselnüsse und Körbe frostsüßer roter Hagebutten voller Vitamin C—wobei jeder fünfte Nusskern Pebble gehört.',
      imageUrl: ABOUT_IMAGES.pebbleTrade,
      imageAlt:
        'Pebble sitzt mit einem weißen Quarzkiesel auf einem Zedernbalken über den lächelnden Drillingen.',
      imageCaption: 'Pebbles nächtliche Streifzüge führten die drei direkt zum versteckten Haselnusshain.'
    },
    {
      id: 'kettle-crest-and-spur',
      badge: 'Hochkamm & Schutzpuffer • 1.900 – 5.000+ Fuß',
      name: 'Fortgespülte Forstspur 470-B & der vulkanfreie Kettle Crest',
      elevationAndTerrain: 'Fünf Meilen unbefahrbare Granitschlucht unter einem 5.000 Fuß hohen Gebirgskamm.',
      summary:
        'Der vor Jahrzehnten weggerissene Durchlass hält Fahrzeuge und Straßenlärm fern, während über den runden Granitkuppen ein glasklarer Milchstraßenhimmel leuchtet.',
      storySignificanceLabel: 'Kalender der Berge:',
      storySignificance:
        'Am 5.000-Fuß-Kamm zeigt sich am 3. September das erste zarte Lärchengelb und Ende Oktober die langsam talwärts wandernde weiße Schneegrenze.',
      imageUrl: ABOUT_IMAGES.snowlineRidge,
      imageAlt:
        'Blick durch die offene Hüttentür auf die weiße Schneegrenze am Berghang, während Pebble auf Lukes Decke schläft.',
      imageCaption: 'Ende Oktober: aus der 70 °F warmen Stube die sinkende Schneegrenze beobachten.'
    }
  ],

  autumnCrossroadsKicker: 'Episode 2 • Dritter 3-Wege-Story-Crossroads • 27 Kombinationen',
  autumnCrossroadsHeading: 'Winterfest im Oktober: Bereit für den ersten Schnee',
  autumnCrossroadsLead:
    'Nachdem Pebble ihnen Haselnüsse gezeigt hat und die Vorderwand sechs Zoll dick mit goldenen Lärchennadeln gedämmt ist, kühlt der Bach auf 38 °F ab und alle 412 Dollar bleiben unberührt. Welches Oktober-Projekt bauen sie vor dem ersten Novemberschnee?',
  autumnDecisionBtn: 'Zum Oktober-Entscheidungskapitel (Ep. 2, Kap. 2)',
  autumnCraftBenefitLabel: 'Gewonnener Winterkomfort:',
  autumnCraftReadBtn: 'Dieses Oktober-Kapitel lesen',
  autumnCrafts: [
    {
      id: 'hot-stone-cedar-bathhouse',
      badge: 'Oktober-Handwerk 1 • Heiße Steine & Zederndampf',
      title: 'Die Heißstein-Dampfstube aus gespaltenem Zedernholz',
      summary:
        'Ein moosgedichtetes fünf mal fünf Fuß großes Zedern-Waschhaus am Wasser bauen, glühend heiße Granitsteine hineintragen und mit Minz-Zedernwasser übergießen für wohlig warmen Dampf.',
      preservedStores:
        'Warmes Waschen im Winter, schmerzfreies Wäschespülen ohne Eisfinger und tiefe Erwärmung an Frosttagen.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft1,
      imageUrl: ABOUT_IMAGES.autumnCraft1,
      imageAlt:
        'Luke trägt mit einer Holzzange einen heißen Granitstein ins Zedern-Dampfhaus, während Pebble vom Dachfirst zusieht.'
    },
    {
      id: 'cedar-bark-winter-gear-and-loft',
      badge: 'Oktober-Handwerk 2 • Zedernvlies & Pechstiefel',
      title: 'Weiches Zedernbast-Futter, harzgedichtete Stiefel & Rohrkolben-Polster',
      summary:
        'Innere Rotzedernrinde zu wollweichem Westenfutter, Einlegesohlen und Hüttenschuhen klopfen (während Pebble eine Nuss gegen Rohrkolbenflaum tauscht), Stiefel mit Kiefernharz dichten und eine dicke Matratze stopfen.',
      preservedStores:
        'Doppelte Kleidungswärme, schneedichte Lederstiefel, weiche Hüttenschuhe und eine sechs Zoll starke Isoliermatratze.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft2,
      imageUrl: ABOUT_IMAGES.autumnCraft2,
      imageAlt:
        'Tessa klopft Zedernbast weich, Sadie näht Hüttenschuhe, Luke dichtet Stiefel ab und Pebble hält weißen Rohrkolbenflaum.'
    },
    {
      id: 'frost-harvest-and-cedar-dulcimer',
      badge: 'Oktober-Handwerk 3 • Frosternte & Zedern-Dulcimer',
      title: 'Frostsüße Wintervorräte & geschnitztes Drei-Saiten-Dulcimer',
      summary:
        'Zwanzig Hagebutten-Haselnuss-Winterkuchen und geräucherte Oktoberforellen einlagern und aus trockenem Rotzedern-Kernholz samt Großvater Owens Ersatzsaiten ein dreisaitiges Bordun-Dulcimer schnitzen.',
      preservedStores:
        'Vitaminreiche Wintervorräte sowie silberheller D-A-D-Bordunklang neben Großvater Owens Gitarre (mit Pebble auf Sadies Schulter).',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft3,
      imageUrl: ABOUT_IMAGES.autumnCraft3,
      imageAlt:
        'Tessa spielt das handgeschnitzte Zedern-Dulcimer neben Sadie an der Gitarre mit Pebble auf der Schulter und Luke beim Gesang.'
    }
  ]
};

/**
 * ============================================================================
 * 8. `cs` — ČEŠTINA
 * ============================================================================
 */
const CS_ABOUT: CedarRunAboutLocalePack = {
  aboutRoutes: [
    {
      path: '/about',
      navLabel: 'O příběhu',
      seoTitle: 'O příběhu Cedar Run | Interaktivní lesní román',
      seoDescription:
        'Poznejte příběh Cedar Run: nerozlučná trojčata Bridgerova, divokou tarbíkomyš Pebble a 27 kombinací lesního domova na severovýchodě Washingtonu.',
      ogImage: ABOUT_IMAGES.aboutHero
    },
    {
      path: '/about/characters',
      navLabel: 'Postavy',
      seoTitle: 'Postavy a Pebble | Luke, Tessa a Sadie Bridgerovi',
      seoDescription:
        'Seznamte se s Lukem, Tessou a Sadií Bridgerovými i s Pebble—divokou samičkou tarbíkomyši huňatoocasé, která si přivlastnila srub i své tři lidi.',
      ogImage: ABOUT_IMAGES.pebbleTrade
    },
    {
      path: '/about/locations',
      navLabel: 'Místa v údolí',
      seoTitle: 'Místa v údolí Cedar Run | Průvodce lesem Colville',
      seoDescription:
        'Prozkoumejte žulová místa údolí Cedar Run bez sopek: cedrovou terasu, smaragdovou tůň, žulový převis, lískový žleb i kamennou studánku z 30. let.',
      ogImage: ABOUT_IMAGES.creekBench
    }
  ],

  sidebarAriaLabel: 'Navigace průvodce světem Cedar Run',
  sidebarAboutGroupHeading: 'O příběhu',
  sidebarGuidesGroupHeading: 'Interaktivní průvodci',
  sidebarOnThisPageHeading: 'Na této stránce',
  sidebarReadGroupHeading: 'Číst v Book Readeru',
  sidebarNavHome: 'Lesní tábor (Úvod)',
  sidebarNavAbout: 'O příběhu Cedar Run',
  sidebarNavCharacters: 'Postavy a Pebble',
  sidebarNavLocations: 'Místa v údolí',
  sidebarNavTripletsPack: 'Batohy a výbava',
  sidebarNavShelters: 'Stavba přístřešku (4 fáze)',
  sidebarNavCrossroads: '3 Crossroads (27 cest)',
  sidebarNavSky: 'Déšť, sníh a Mléčná dráha',
  sidebarNavSongbook: 'Akustický zpěvník 1975',
  sidebarBtnEpisode1: 'Číst 1. epizodu (Červen 2000)',
  sidebarBtnEpisode2: 'Číst 2. epizodu (Podzim a sníh)',

  aboutKicker: 'O interaktivním románu • RaggieSoft Story Crossroads',
  aboutHeading: 'Šest rukou, jedna střecha a les, který je přijal nerozdělené',
  aboutLead:
    'Cedar Run je původní divočinový román edice Story Crossroads od RaggieSoftu—sleduje osmnáctiletá trojčata Luka, Tessu a Sadii Bridgerovy od zadního plotu do národního lesa Colville přes letní povodeň, zlaté podzimní modříny až po první tichý listopadový sníh.',
  aboutHeroImgUrl: ABOUT_IMAGES.aboutHero,
  aboutHeroImgAlt:
    'Za tichého zasněženého listopadového rána sedí Tessa, Luke a Sadie na suché cedrové verandě nad nezamrzlým potokem a zpívají s kytarou dědečka Owena, zatímco Pebble vykukuje z Lukova flanelového límce.',
  aboutHeroCaption:
    '145. den za plotem: dvacet centimetrů tichého prašanu, horký šípkový čaj a Pebble v teple pod Lukovým flanelovým límcem.',

  aboutPremiseId: 'story-premise',
  aboutPremiseAnchorLabel: 'Odchod zadní brankou do lesa',
  aboutPremiseKicker: '20. června 2000 • Osmnáctiny pospolu',
  aboutPremiseHeading: 'Proč Luke, Tessa a Sadie nikdy nesešli k silnici',
  aboutPremisePara1:
    'Celý život dělali bratr Luke Bridger a jeho jednovaječné sestry Tessa a Sadie všechno nejraději jako jeden tříčlenný tým—v létě v truhlářské dílně dědečka Owena Sawyera a večer v trojhlasech u jeho akustické kytary z roku 1974, zatímco rodiče křičeli, ať se rozejdou vlastní cestou.',
  aboutPremisePara2:
    'Když je v den osmnáctých narozenin vyhodí z domu, protože se odmítnou rozdělit, přelezou zadní plot do národního lesa Colville se třemi batohy, dědečkovým nářadím, kytarou a 412 netknutými dolary—a zjistí, že první noc bez křiku chutná jako ráj.',

  aboutSanctuaryId: 'untouched-sanctuary',
  aboutSanctuaryAnchorLabel: 'Nedotčené útočiště a Pebble',
  aboutSanctuaryKicker: 'Žádní cizí lidé • Lesní důvtip',
  aboutSanctuaryHeading: 'Čistý lesní svět—a jedna huňatá čtyřuncová paní domácí',
  aboutSanctuaryPara1:
    'Po celé první dvě epizody (červen až listopad 2000) zůstává Cedar Run klidným lesním útočištěm: žádní cizí lidé, žádné šelmy a všech 412 dolarů zůstává netknutých v Sadiině pouzdře, zatímco šest šikovných rukou buduje srub, keramiku, mýdlo i zimní teplo.',
  aboutSanctuaryPara2:
    'Během čtyřicetihodinové červencové průtrže mračen se pod suché trámy nastěhuje sousedka: Pebble, divoká mladá samička tarbíkomyši huňatoocasé (Neotoma cinerea) s hebkou činčilí srstí, velkýma sametovýma ušima, bílými tlapkami a veverčím ocasem. Volně běhá do lesa, ale teplý trám i své tři tiché hudební lidi prohlásí za vlastní.',

  aboutDiamondsId: 'three-diamonds',
  aboutDiamondsAnchorLabel: '27 kombinací lesního domova',
  aboutDiamondsKicker: 'Diamantová architektura Story Crossroads',
  aboutDiamondsHeading: 'Tři rozcestníky, které se větví, znovu spojují a pamatují si každou volbu',
  aboutDiamondsPara1:
    'Každá volba v Cedar Run otevírá plnohodnotný, rovnocenný příběh bez slepých uliček. Když se větve před červencovou povodní, zářijovým chladem a listopadovým sněhem znovu spojí, každá kapitola si pamatuje přesně váš přístřešek i řemesla.',
  aboutDiamondsPara2:
    'Volba červnového místa (3 cesty), srpnového řemesla (3 cesty) a říjnového zazimování (3 cesty) vytváří sedmadvacet plynulých kombinací.',

  aboutTimelineId: 'episodes-timeline',
  aboutTimelineAnchorLabel: 'Přehled 1. a 2. epizody',
  aboutTimelineHeading: 'Dostupné epizody (Červen – Listopad 2000)',
  aboutEpisodes: [
    {
      badge: '1. epizoda • Léto 2000 (Dny 1–75)',
      title: '1. epizoda: Za zadním plotem',
      dateSpan: '20. června – 3. září 2000',
      summary:
        'Rozumné odmítnutí nízké písečné zátoky u vody, stavba prvního domova, přečkání čtyřiceti hodin povodně, která onu zátoku pohřbí pod dvanácti stopami dravé vody, přivítání Pebble po výměně křemenného oblázku a srpnové zásoby.',
      ctaLabel: 'Začít 1. epizodu',
      ctaUrl: `${BOOK_BASE}/e001/c001/p001`
    },
    {
      badge: '2. epizoda • Podzim a první sníh (Dny 91–145)',
      title: '2. epizoda: Před prvním sněhem',
      dateSpan: '19. září – 12. listopadu 2000',
      summary:
        'Sledování divokých lískových oříšků z Pebblina výměnného kamene po prvním mrazu, zateplení dvojité stěny zlatým modřínovým jehličím, stavba cedrové parní lázně či třístrunného dulcimeru a zpěv do osmi palců tichého prašanu.',
      ctaLabel: 'Začít 2. epizodu',
      ctaUrl: `${BOOK_BASE}/e002/c001/p001`
    }
  ],

  aboutExploreCardsHeading: 'Pokračovat v průvodci světem',
  aboutCardCharactersTitle: 'Postavy a Pebble',
  aboutCardCharactersBody:
    'Přečtěte si podrobné medailonky Luka, Tessy a Sadie Bridgerových, jejich huňaté paní domácí Pebble i odkaz dědečka Owena Sawyera.',
  aboutCardCharactersCta: 'Poznat postavy',
  aboutCardLocationsTitle: 'Místa v údolí Cedar Run',
  aboutCardLocationsBody:
    'Projděte si žulová místa lesa Colville bez sopek—od cedrové terasy ve výšce 35 stop až po Pebblin slunný lískový žleb.',
  aboutCardLocationsCta: 'Prozkoumat místa',

  charactersKicker: 'O příběhu Cedar Run • Medailonky postav a Pebble',
  charactersHeading: 'Nerozlučná trojčata—a jedna huňatoocasá paní domácí',
  charactersLead:
    'Luke, Tessa a Sadie Bridgerovi, narození pár minut po sobě 20. června 1982, přemýšlejí, stavějí i zpívají v jediném dechu—pod bedlivým dohledem Pebble, divoké tarbíkomyši z teplého komínového trámu.',
  charactersBondLabel: 'Role v lesní rodině:',
  characterDossiers: [
    {
      id: 'luke-bridger',
      badge: 'Vypravěč („Já“) • Narozen 20. června 1982',
      name: 'Luke Bridger',
      role: 'Bratr z trojčat • Tesař, kameník a barytonová opora',
      summary:
        'Klidný, pozorný a ochranitelský bez jediného zvýšeného slova se Luke v dílně dědečka Owena Sawyera naučil čepované spoje, suché kamenné zdivo i štípání šindelů z padlého červeného cedru.',
      bondAndHabits:
        'Drží teplé prostřední místo pod společnou přikrývkou, zpívá spodní barytonový základ a za mrazivých rán slouží Pebble jako nejoblíbenější vyhřívané flanelové bidýlko.',
      signatureDetailLabel: 'Přenesl přes plot:',
      signatureDetail:
        'Olivovou flanelovou košili, šněrovací kožené boty a voskovaný plátěný svitek tesařského nářadí dědečka Owena.',
      imageUrl: ABOUT_IMAGES.luke,
      imageAlt:
        'Luke a Tessa pěchují suché zlaté modřínové jehličí do dvojité cedrové stěny, zatímco Sadie zkouší dřevěné dveře a Pebble přihlíží z trámu.',
      imageCaption: 'Luke a Tessa zateplují v říjnu přední stěnu suchým zlatým jehličím modřínu.'
    },
    {
      id: 'tessa-bridger',
      badge: 'Jednovaječná sestra #1 • Narozena 20. června 1982',
      name: 'Tessa Bridgerová',
      role: 'Mechanička stezek, sběračka, kuchařka u krbu a hráčka na cedrový box',
      summary:
        'Energická, odvážná a pohotová se suchým humorem řeší Tessa každou výzvu okamžitou prací rukou—od vrbových vrší a hliněného spárování až po šípkové koláčky a orobincové zateplení.',
      bondAndHabits:
        'Vyloví ze dna vyhloubené tůně tři bílé křemenné oblázky, které odstartují Pebblin první výměnný obchod, a udává rytmus na čepovaném cedrovém boxu.',
      signatureDetailLabel: 'Jak ji hned poznáte:',
      signatureDetail:
        'Kaštanové vlasy napůl sepnuté z dosahu kouře, krémové triko pod pískovou plátěnou vestou a pletený kožený náramek na levém zápěstí.',
      imageUrl: ABOUT_IMAGES.tessa,
      imageAlt:
        'Luke dokončuje cedrový rytmický box pro Tessu, zatímco Sadie píše texty u kytary dědečka Owena.',
      imageCaption: 'Tessa zkouší hluboký basový tón svého nového cedrového boxu 35. den v lese.'
    },
    {
      id: 'sadie-bridger',
      badge: 'Jednovaječná sestra #2 • Narozena 20. června 1982',
      name: 'Sadie Bridgerová',
      role: 'Stratéžka, zdravotnice tábora, textařka a sólová kytaristka',
      summary:
        'Jemná navenek a pevná jako žula pohoří Kettle Range uvnitř čte Sadie vrstevnice o tři hřebeny napřed—už v červnu zamítne záplavovou zátoku, střeží netknutých 412 dolarů a zná jedlé rostliny i zvyky lesních zvířat.',
      bondAndHabits:
        'Skládá trojhlasé harmonie na dědečkovu kytaru Clearwater z roku 1974, zatímco jí Pebble při říjnovém hraní spokojeně sedí na vínovém rameni.',
      signatureDetailLabel: 'Jak ji hned poznáte:',
      signatureDetail:
        'Stejná tvář jako Tessa s dlouhými volně rozpuštěnými kaštanovými vlasy, pruhované tričko pod vínovým svetrem.',
      imageUrl: ABOUT_IMAGES.sadie,
      imageAlt:
        'Tessa, Luke a Sadie zpívají v trojhlase u ranního ohně za jasného zářijového svítání.',
      imageCaption: 'Sadie vybrnkává „Gold on the Tamarack“ ráno 3. září.'
    },
    {
      id: 'pebble-woodrat',
      badge: 'Divoká tarbíkomyš huňatoocasá (Neotoma cinerea) • Přibyla 6. července 2000',
      name: 'Pebble',
      role: 'Samozvaná paní domácí, obchodnice s poklady a čtvrtá členka kapely',
      summary:
        'Zcela divoká a nikdy nezavřená v kleci je Pebble štíhlá mladá samička tarbíkomyši huňatoocasé se skořicově šedou činčilí srstí, velkýma sametovýma ušima, čistě bílým bříškem bez zápachu, bílými tlapkami a huňatým veverčím ocasem. Za červencové bouře vyšplhá pod suchý krov a rozhodne, že srub i tři tiší lidé patří jí.',
      bondAndHabits:
        'Jako samotářská majitelka hnízda z cedrového lýka drží myši dál, mění šupiny šišek a lískové oříšky za bílé křemenné oblázky na svém kamenném talířku, bubnuje zadní tlapkou do rytmu s Tessou a první sníh sleduje z Lukova teplého flanelového límce.',
      signatureDetailLabel: 'Oblíbené poklady a pamlsky:',
      signatureDetail:
        'Tessin hladký bílý křemenný oblázek, bílé chmýří orobince do pelíšku a vyloupaná jádra lískových oříšků z prstů.',
      imageUrl: ABOUT_IMAGES.pebbleFrost,
      imageAlt:
        'Pebble sedí na Lukově olivovém flanelovém zápěstí a chroupe lískový oříšek vedle ojíněného výměnného kamene.',
      imageCaption: 'Pebble na Lukově zápěstí za prvního mrazivého rána poté, co přinesla tři divoké lískové oříšky.'
    },
    {
      id: 'owen-sawyer',
      badge: 'Zesnulý dědeček z matčiny strany († 1998) • Živý odkaz',
      name: 'Dědeček Owen Sawyer',
      role: 'Mistr tesař z okresu Ferry a tichý ochránce',
      summary:
        'Ačkoli Owen Sawyer zemřel dva roky před jejich osmnáctinami, jeho klidné řemeslo žije v každém kolíku a kytarovém akordu—byl jediným dospělým, který nikdy nechtěl trojčata rozdělit.',
      bondAndHabits:
        'Jeho nářadí štípe každý cedrový šindel, jeho kytara z roku 1974 doprovází každý večer a tři náhradní bronzové struny z kapsy pouzdra rozezní v říjnu Tessin horský dulcimer.',
      signatureDetailLabel: 'Trvalé poučení:',
      signatureDetail:
        'Nikdy nespi dole v úzkém horském korytě, když se o pětatřicet stop výš zvedá suchá žulová skála.',
      imageUrl: ABOUT_IMAGES.portraitTrio,
      imageAlt:
        'Portrét trojčat Tessy, Luka a Sadie Bridgerových na mýtině lesa Colville s kytarou dědečka Owena.',
      imageCaption: 'Kytara z roku 1974 a nářadí dědečka Owena překročily zadní plot spolu s nimi 20. června 2000.'
    }
  ],

  locationsKicker: 'O příběhu Cedar Run • Žulová geografie bez jediného vulkánu',
  locationsHeading: 'Místa v údolí Cedar Run (1 900 – 5 000 stop)',
  locationsLead:
    'Hluboko ve starobylých žulových hřebenech Kettle River Range na severovýchodě Washingtonu—stovky mil od sopek Kaskádového pohoří—se potok Cedar Run vine chráněným údolím červených cedrů, zlatých modřínů a smaragdových tůní.',
  locationsTerrainLabel: 'Nadmořská výška a mikroklima:',
  locationDossiers: [
    {
      id: 'creek-bend-terrace',
      badge: 'Společná kotva a Volba 1 • 1 900 stop',
      name: 'Potok Cedar Run a žulová cedrová terasa ve výšce 35 stop',
      elevationAndTerrain: 'Chráněná žulová plošina v 1 900 stopách, 35 stop nad hlavním korytem.',
      summary:
        'Místo prvního stanu vedle padlého čtyřiadvacetimetrového červeného cedru, vysoko nad záplavovou soutěskou a pstruhovými tůněmi.',
      storySignificanceLabel: 'Význam v příběhu:',
      storySignificance:
        'Domov cedrového srubu, kryté verandy pro kytaru a bezpečného skalního okraje nad červencovou povodní.',
      imageUrl: ABOUT_IMAGES.creekBench,
      imageAlt:
        'Srub z ručně štípaného červeného cedru s krytou verandou vysoko na skalní terase nad Cedar Run.',
      imageCaption: 'Srub na terase 35 stop nad vodou postavený výhradně z padlého cedrového dřeva.'
    },
    {
      id: 'flood-scoured-plunge-pool',
      badge: 'Lekce horského kaňonu • 1 865 stop',
      name: 'Pohřbená písečná zátoka a nově vyhloubená žulová tůň',
      elevationAndTerrain: 'Úzké skalní hrdlo odvádějící vodu z pěti čtverečních mil horských svahů.',
      summary:
        'Dvacátého června vypadala nízká bílá písečná zátoka u vody jako z pohlednice, ale trojčata ji z opatrnosti odmítla. O šestnáct dní později ji čtyřicet hodin deště pohřbilo pod dvanácti stopami balvanového proudu.',
      storySignificanceLabel: 'Co povodeň zanechala:',
      storySignificance:
        'Voda vyhloubila šest stop hlubokou, sluncem prohřátou koupací tůň z bílé žuly a obnažila čistou vrstvu modrošedého hrnčířského jílu.',
      imageUrl: ABOUT_IMAGES.floodSandbar,
      imageAlt:
        'Tessa, Luke a Sadie hledí z vysoké skály na dvanáctistopý dravý proud nad odmítnutou zátokou.',
      imageCaption: '8. července 2000: dvanáct stop dravé vody pohřbívá nízkou zátoku odmítnutou v červnu.'
    },
    {
      id: 'south-granite-overhang',
      badge: 'Volba 2 • 2 150 stop Jižní svah',
      name: 'Jižní žulový převis a borůvková louka',
      elevationAndTerrain: 'Dvanáct stop hluboký suchý skalní výklenek otočený k jihu nad pěti akry luk.',
      summary:
        'Půl míle výš ve svahu se pevný žulový strop klene nad pěti akry horských borůvek, muchovníků, divoké cibule a ladoníku.',
      storySignificanceLabel: 'Podzimní sluneční výhoda:',
      storySignificance:
        'Nízké říjnové slunce svítí hluboko pod skalní římsu a prohřívá žulovou zadní stěnu jako kachlová kamna.',
      imageUrl: ABOUT_IMAGES.graniteOverhang,
      imageAlt:
        'Jílem spárovaná kamenná stěna pod mohutným žulovým převisem nad slunnou loukou.',
      imageCaption: 'Útočiště pod jižním žulovým převisem nad pěti akry divokých bobulí.'
    },
    {
      id: 'stone-springhouse-saddle',
      badge: 'Volba 3 • 2 350 stop Modřínové sedlo',
      name: 'Zapomenutá kamenná studánka z 30. let',
      elevationAndTerrain: 'Chráněné sedlo ve 2 350 stopách se stálým vnitřním pramenem o teplotě 42 °F (5,5 °C).',
      summary:
        'Pod šedesáti lety mechu stojí čtyři neporušené kamenné zdi s vytesaným žlabem, v němž pramenitá voda nezamrzá ani v zimě.',
      storySignificanceLabel: 'Zlatá podzimní proměna:',
      storySignificance:
        'Obklopena nalezišti zlatých lišek v létě a vysokými modříny, které v říjnu sypou kotníkové závěje suchého zlatého jehličí.',
      imageUrl: ABOUT_IMAGES.stoneSpringhouse,
      imageAlt:
        'Obnovená kamenná studánka ze 30. let s cedrovou střechou a košíky zlatých lišek.',
      imageCaption: 'Obnovená kamenná studánka se stálým nezamrzajícím pramenem uvnitř.'
    },
    {
      id: 'pebble-hazelnut-draw',
      badge: 'Objev 2. epizody • Slunný jižní žleb',
      name: 'Pebblin jižní žleb divokých lískových oříšků a šípků',
      elevationAndTerrain: 'Před severním větrem krytá žulová rýha třista kroků za táborem.',
      summary:
        'Odhalen poté, co Pebble za prvního mrazivého zářijového rána položí na svůj výměnný kámen tři čerstvé zobakaté lískové oříšky.',
      storySignificanceLabel: 'Zimní spižírna:',
      storySignificance:
        'Vydá čtrnáct liber sladkých oříšků a koše mrazem zesládlých šípků plných vitaminu C—přičemž každé páté jádro patří Pebble.',
      imageUrl: ABOUT_IMAGES.pebbleTrade,
      imageAlt:
        'Pebble na cedrovém trámu svírá bílý křemenný oblázek nad usměvavými trojčaty.',
      imageCaption: 'Noční výpravy Pebble dovedly trojčata přímo ke skrytému lískovému háji.'
    },
    {
      id: 'kettle-crest-and-spur',
      badge: 'Vysoký obzor • 1 900 – 5 000+ stop',
      name: 'Stržená lesní cesta 470-B a hřeben Kettle Crest',
      elevationAndTerrain: 'Pět mil nesjízdné žulové rokle pod pětitisícovým horským předělem.',
      summary:
        'Dávno stržený propustek chrání údolí před auty i hlukem silnic pod křišťálově tmavou oblohou s Mléčnou dráhou.',
      storySignificanceLabel: 'Živý kalendář hor:',
      storySignificance:
        'Hřeben ve výšce 5 000 stop ukazuje 3. září první světle žluté modříny a koncem října bílou sněžnou čáru sestupující k údolí.',
      imageUrl: ABOUT_IMAGES.snowlineRidge,
      imageAlt:
        'Pohled otevřenými dveřmi vyhřátého srubu na bílou sněžnou čáru v polovině hřebene, zatímco Pebble spí na dece.',
      imageCaption: 'Konec října: sledování sestupující sněžné čáry z pokoje vyhřátého na 70 °F.'
    }
  ],

  autumnCrossroadsKicker: '2. epizoda • Třetí 3cestný Story Crossroads • 27 kombinací',
  autumnCrossroadsHeading: 'Říjnové zazimování: příprava na první sníh',
  autumnCrossroadsLead:
    'Poté, co je Pebble dovede k lískovým oříškům a přední stěnu vycpou šesti palci zlatého modřínového jehličí, zchladne potok na 38 °F a všech 412 dolarů zůstává netknutých. Které říjnové dílo postaví před listopadovým sněhem?',
  autumnDecisionBtn: 'Přejít na říjnovou rozhodovací kapitolu (2. ep., 2. kap.)',
  autumnCraftBenefitLabel: 'Získané zimní pohodlí:',
  autumnCraftReadBtn: 'Číst tuto říjnovou kapitolu',
  autumnCrafts: [
    {
      id: 'hot-stone-cedar-bathhouse',
      badge: 'Říjnové řemeslo 1 • Rozpálená žula a cedrová pára',
      title: 'Cedrová parní lázeň s rozpálenými valouny',
      summary:
        'Postavit a mechem utěsnit útulnou cedrovou umývárnu pět krát pět stop u vody, přenést do ní rozpálené žulové valouny a polít je mátovo-cedrovou vodou pro oblaka teplé páry.',
      preservedStores:
        'Teplé zimní mytí, snadné praní bez zmrzlých prstů a hluboké prohřátí i za mrazu.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft1,
      imageUrl: ABOUT_IMAGES.autumnCraft1,
      imageAlt:
        'Luke nese dřevěnými kleštěmi žhavý žulový valoun do cedrové parní lázně pod dohledem Pebble na střeše.'
    },
    {
      id: 'cedar-bark-winter-gear-and-loft',
      badge: 'Říjnové řemeslo 2 • Cedrové rouno a smolné boty',
      title: 'Zateplení z cedrového lýka, boty napuštěné pryskyřicí a matrace z orobince',
      summary:
        'Naklepat vnitřní kůru padlého cedru na hebké vlněné vložky do vest, stélky a domácí mokasíny (zatímco Pebble mění oříšek za chmýří), napustit boty smolou a vycpat šestipalcovou matraci chmýřím orobince.',
      preservedStores:
        'Dvojnásobné teplo pod košilí, nepromokavé kožené boty, měkké mokasíny do srubu a vysoká izolační matrace.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft2,
      imageUrl: ABOUT_IMAGES.autumnCraft2,
      imageAlt:
        'Tessa klepe cedrové lýko, Sadie šije mokasín, Luke maže boty smolou a Pebble drží chomáč bílého chmýří.'
    },
    {
      id: 'frost-harvest-and-cedar-dulcimer',
      badge: 'Říjnové řemeslo 3 • Mrazivá sklizeň a cedrový dulcimer',
      title: 'Mrazem zesládlá spižírna a vyřezávaný třístrunný dulcimer',
      summary:
        'Uvařit dvacet rubínových šípkovo-oříškových zimních koláčků spolu s uzenými říjnovými pstruhy a z rezonančního cedrového dřeva a náhradních strun dědečka Owena vyřezat třístrunný horský dulcimer.',
      preservedStores:
        'Bohaté zimní zásoby vitaminů a stříbřitý doprovod dulcimeru v ladění D-A-D vedle kytary (s Pebble na Sadiině rameni).',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft3,
      imageUrl: ABOUT_IMAGES.autumnCraft3,
      imageAlt:
        'Tessa hraje na ručně vyřezávaný cedrový dulcimer vedle Sadie s kytarou a Pebble na rameni, zatímco Luke zpívá.'
    }
  ]
};

/**
 * ============================================================================
 * 9. `la` — LATINA (ROMANA — CLASSICAL ROMAN LATIN)
 * ============================================================================
 */
const LA_ABOUT: CedarRunAboutLocalePack = {
  aboutRoutes: [
    {
      path: '/about',
      navLabel: 'De Fabula',
      seoTitle: 'De Cedar Run | Fabula Silvestris Multiplicis Viae',
      seoDescription:
        'Cognosce historiam Cedar Run: tres trigeminos inseparabiles, Pebblam glirem silvestrem cauda villosa et XXVII vias vitae in silvis Vasintoniae.',
      ogImage: ABOUT_IMAGES.aboutHero
    },
    {
      path: '/about/characters',
      navLabel: 'Personae',
      seoTitle: 'Personae et Pebbla | Lucas, Tessa et Sadia Bridger',
      seoDescription:
        'Nosce Lucam, Tessam Sadiamque Bridger necnon Pebblam, glirem silvestrem cauda villosa quae tugurium calidum suosque tres homines sibi vindicavit.',
      ogImage: ABOUT_IMAGES.pebbleTrade
    },
    {
      path: '/about/locations',
      navLabel: 'Loca Vallis',
      seoTitle: 'Loca Vallis Cedar Run | Silva Nationalis Colville',
      seoDescription:
        'Perlustra loca granitica sine montibus igniferis ad Cedar Run: ripam cedrinam, stagnum smaragdinum, rupem prominentem et fontem lapideum.',
      ogImage: ABOUT_IMAGES.creekBench
    }
  ],

  sidebarAriaLabel: 'Index Ducis Silvestris Cedar Run',
  sidebarAboutGroupHeading: 'De Historia',
  sidebarGuidesGroupHeading: 'Indices Silvestres',
  sidebarOnThisPageHeading: 'In Hac Pagina',
  sidebarReadGroupHeading: 'Lege in Book Reader',
  sidebarNavHome: 'Castra Silvestria (Domus)',
  sidebarNavAbout: 'De Cedar Run',
  sidebarNavCharacters: 'Personae et Pebbla',
  sidebarNavLocations: 'Loca Vallis',
  sidebarNavTripletsPack: 'Sarcinae et Ferramenta',
  sidebarNavShelters: 'Aedificatio Tugurii (IV Gradus)',
  sidebarNavCrossroads: 'III Bivia (XXVII Viae)',
  sidebarNavSky: 'Pluvia, Nix et Via Lactea',
  sidebarNavSongbook: 'Liber Carminum MCMLXXV',
  sidebarBtnEpisode1: 'Lege Episodium I (Iun. MM)',
  sidebarBtnEpisode2: 'Lege Episodium II (Autumnus)',

  aboutKicker: 'De Fabula Multiplicis Viae • RaggieSoft Story Crossroads',
  aboutHeading: 'Sex Manus, Unum Tectum et Silva Quae Eos Integros Accepit',
  aboutLead:
    'Cedar Run est fabula silvestris princeps seriei Story Crossroads—narrans de trigeminis duodeviginti annorum Luca, Tessa et Sadia Bridger a saepto postico in Silvam Nationalem Colville per diluvium aestivum, larices aureas autumni et primam nivem tacitam Novembris.',
  aboutHeroImgUrl: ABOUT_IMAGES.aboutHero,
  aboutHeroImgAlt:
    'Mane tacito Novembris sub octo unciis nivis recentis Tessa, Lucas et Sadia in porticu cedrina sicca canunt cum cithara avi Oweni dum Pebbla ex collari laneo Lucae prospicit.',
  aboutHeroCaption:
    'Dies CXLV ultra saeptum: octo unciae nivis tacitae, potio calida cynosbati et Pebbla in collari calido Lucae.',

  aboutPremiseId: 'story-premise',
  aboutPremiseAnchorLabel: 'Discessus Ultra Saeptum',
  aboutPremiseKicker: 'XX Iunii MM • Duodeviginti Anni Simul',
  aboutPremiseHeading: 'Cur Lucas, Tessa et Sadia Numquam ad Viam Publicam Descenderint',
  aboutPremisePara1:
    'Per omnem vitam frater Lucas Bridger et sorores geminae Tessa Sadiaque omnia sex manibus concordibus agere maluerunt—aestates in officina lignaria avi Oweni Sawyer agentes et tribus vocibus ad citharam anni MCMLXXIV canentes, dum parentes clamabant ut divisi discederent.',
  aboutPremisePara2:
    'Die natali octavo decimo domo eiecti quod separari nollent, ultra saeptum ferreum in Silvam Nationalem Colville transeunt cum tribus saccis, ferramentis avi Oweni, cithara et CCCCXII dollariis intactis—ac primam noctem sine clamore quasi Elysium inveniunt.',

  aboutSanctuaryId: 'untouched-sanctuary',
  aboutSanctuaryAnchorLabel: ' perfugium Purum et Pebbla',
  aboutSanctuaryKicker: 'Nulli Extranei • Ars Silvestris',
  aboutSanctuaryHeading: 'Refugium Intactum—atque Parva Domina Quattuor Unciarum',
  aboutSanctuaryPara1:
    'Per Episodia I et II (a Iunio ad Novembrem MM) Cedar Run manet refugium pacatum: nulli homines extranei, nullae ferae truces, omnibusque CCCCXII dollariis in sacculo Sadiae intactis dum sex manus tectum, fictilia, saponem et calorem hiemalem fabricant.',
  aboutSanctuaryPara2:
    'Inter diluvium quadraginta horarum mense Iulio, inquilina perpetua sub tigna sicca ascendit: Pebbla, femina iuvenis fera Neotoma cinerea vellere molli, auribus rotundis, pedibus niveis sine odore et cauda sciurina villosa, quae trabes calidas suosque tres homines canoros sibi vindicat.',

  aboutDiamondsId: 'three-diamonds',
  aboutDiamondsAnchorLabel: 'XXVII Formae Domus',
  aboutDiamondsKicker: 'Structura Adamantina Story Crossroads',
  aboutDiamondsHeading: 'Tria Compita Quae Dividuntur, Redeunt et Omnia Meminerunt',
  aboutDiamondsPara1:
    'Quaeque optio in Cedar Run plenam aequamque historiam aperit sine fraude. Cum semitae ante diluvium Iulii, frigus Septembris et nivem Novembris iterum coniunguntur, paginae exacte meminerunt quod tectum quasque artes elegeris.',
  aboutDiamondsPara2:
    'Sedes Iunii (III viae), ars Augusti (III viae) et opus Octobris (III viae) septem et viginti formas vitae silvestris componunt.',

  aboutTimelineId: 'episodes-timeline',
  aboutTimelineAnchorLabel: 'Ordo Episodiorum I et II',
  aboutTimelineHeading: 'Episodia Edita (Iunius – November MM)',
  aboutEpisodes: [
    {
      badge: 'Episodium I • Aestas MM (Dies I–LXXV)',
      title: 'Episodium I: Ultra Saeptum Posticum',
      dateSpan: 'XX Iunii – III Septembris MM',
      summary:
        'Sinum humilem arenosum prudenter vitare, primum tectum struere, quadraginta horas diluvii superare quod illum sinum sub duodecim pedibus aquae obruit, Pebblam post commutationem calculi candidi accipere et copias Augusti condere.',
      ctaLabel: 'Incipe Episodium I',
      ctaUrl: `${BOOK_BASE}/e001/c001/p001`
    },
    {
      badge: 'Episodium II • Autumnus et Nix Prima (Dies XCI–CXLV)',
      title: 'Episodium II: Ante Nivem Primam',
      dateSpan: 'XIX Septembris – XII Novembris MM',
      summary:
        'Nuces avellanas Pebblae post primam pruinam ad vallem apricam sequi, duplicem parietem acubus aureis laricis farcire, sudatorium cedrinum aut psalterium trium chordarum struere et coram octo unciis nivis tacitae canere.',
      ctaLabel: 'Incipe Episodium II',
      ctaUrl: `${BOOK_BASE}/e002/c001/p001`
    }
  ],

  aboutExploreCardsHeading: 'Perge Peragrare Ducem Silvestrem',
  aboutCardCharactersTitle: 'Personae et Pebbla',
  aboutCardCharactersBody:
    'Lege imagines plenas Lucae, Tessae Sadiaeque Bridger, dominae parvae Pebblae atque hereditatis avi Oweni Sawyer.',
  aboutCardCharactersCta: 'Nosce Personas',
  aboutCardLocationsTitle: 'Loca Vallis Cedar Run',
  aboutCardLocationsBody:
    'Lustra rupes graniticas sine montibus igniferis in Silva Colville—a ripa cedrina XXXV pedum ad convallem avellanarum Pebblae.',
  aboutCardLocationsCta: 'Lustra Loca',

  charactersKicker: 'De Cedar Run • Imagines Personarum',
  charactersHeading: 'Tres Trigemini Inseparabiles—et Una Domina Cauda Villosa',
  charactersLead:
    'Nati die XX Iunii MCMLXXXII, Lucas, Tessa et Sadia Bridger una mente cogitant, aedificant et canunt—observati de trabe camini calida a Pebbla, glire silvestri quae omnes tres adoptavit.',
  charactersBondLabel: 'Munus in Familia Tugurii:',
  characterDossiers: [
    {
      id: 'luke-bridger',
      badge: 'Narrator („Ego“) • Natus XX Iunii MCMLXXXII',
      name: 'Lucas Bridger',
      role: 'Frater Trigeminus • Faber Lignarius, Structor Saxi et Vox Gravis',
      summary:
        'Placidus, attentus et tutor sine ullo clamore, Lucas in officina avi Oweni Sawyer compages ligneas, muros saxeos et fissuram cedri rubrae vento stratae didicit.',
      bondAndHabits:
        'Medium locum sub stragulo communi tenet, vocem gravem in concentu sustinet et mane pruinoso Pebblae sedes calida in manica lanea praebet.',
      signatureDetailLabel: 'Ultra Saeptum Portata:',
      signatureDetail:
        'Tunica lanea olivacea, calcei coriacei et volumen ceratum ferramentorum avi Oweni.',
      imageUrl: ABOUT_IMAGES.luke,
      imageAlt:
        'Lucas et Tessa acus aureas laricis in duplicem parietem cedrinum farciunt dum Sadia ianuam ligneam probat et Pebbla de trabe spectat.',
      imageCaption: 'Lucas et Tessa mense Octobri parietem anteriorem acubus aureis laricis muniunt.'
    },
    {
      id: 'tessa-bridger',
      badge: 'Soror Gemina #1 • Nata XX Iunii MCMLXXXII',
      name: 'Tessa Bridger',
      role: 'Artifex Semitarum, Legula, Coqua Foci et Pulsatrix Arcae Cedrinae',
      summary:
        'Alacris, intrepida et lepida, Tessa omnem difficultatem manibus statim solvit—nassas vimineas, lutum fissurarum, placentas cynosbati et vestes librosas texens.',
      bondAndHabits:
        'In stagnum profundum urinatur ut tres calculos albos efferat unde prima commutatio Pebblae oritur, et modum pulsat in arca cedrina.',
      signatureDetailLabel: 'Signa Aspectus:',
      signatureDetail:
        'Crines castanei semicollecti procul a fumo, tunica lactea sub vestimento carbaseo et armilla coriacea in carpo sinistro.',
      imageUrl: ABOUT_IMAGES.tessa,
      imageAlt:
        'Lucas arcam sonoram cedrinam Tessae polit dum Sadia carmina iuxta citharam avi Oweni scribit.',
      imageCaption: 'Tessa sonum gravem arcae cedrinae novae die XXXV explorat.'
    },
    {
      id: 'sadie-bridger',
      badge: 'Soror Gemina #2 • Nata XX Iunii MCMLXXXII',
      name: 'Sadia Bridger',
      role: 'Consiliaria, Medica Castrorum, Poetria et Citharoeda',
      summary:
        'Mitis vultu sed firma ut granitum Kettle Range, Sadia tabulas montium longe prospicit—sinum diluvii iam Iunio reiciens, CCCCXII dollaria intacta servans herbasque cognoscens.',
      bondAndHabits:
        'Concentus trium vocum in cithara Clearwater anni MCMLXXIV avi Oweni modulatur, Pebbla in umero purpureo quiete sedente.',
      signatureDetailLabel: 'Signa Aspectus:',
      signatureDetail:
        'Vultus geminus Tessae crinibus longis solutis, tunica virgata sub amiculo purpureo.',
      imageUrl: ABOUT_IMAGES.sadie,
      imageAlt:
        'Tessa, Lucas et Sadia tribus vocibus ad ignem matutinum mense Septembri canunt.',
      imageCaption: 'Sadia carmen „Gold on the Tamarack“ mane III Septembris pulsat.'
    },
    {
      id: 'pebble-woodrat',
      badge: 'Glis Silvestris Cauda Villosa (Neotoma cinerea) • Advenit VI Iulii MM',
      name: 'Pebbla',
      role: 'Domina Tugurii Sponte Sua, Permutatrix Thesaurorum et Quarta Musica',
      summary:
        'Omnino fera nec umquam clausa, Pebbla est femina iuvenis Neotoma cinerea vellere cinereo-cinnamomeo molli, auribus magnis rotundis, ventre pedibusque candidis sine ullo odore et cauda villosa sciuri. Inter diluvium Iulii sub tigna sicca ascendit ac tugurium tresque homines quietos sibi vindicat.',
      bondAndHabits:
        'Sola in nido libri cedrini habitans mures arcet, squamas strobilorum nucesque avellanas pro calculis albis in saxo suo permutat, pede posteriore ad numerum Tessae tympanizat et primam nivem ex collari calido Lucae spectat.',
      signatureDetailLabel: 'Thesauri et Cuppedia Grata:',
      signatureDetail:
        'Calculus albus Tessae, lanugo alba typhae ad nidum sternendum et nuclei avellanarum e digitis Sadiae.',
      imageUrl: ABOUT_IMAGES.pebbleFrost,
      imageAlt:
        'Pebbla in carpo laneo Lucae sedens avellanam rodit iuxta saxum permutationis pruinosum.',
      imageCaption: 'Pebbla in manu Lucae primo mane pruinoso postquam tres avellanas silvestres attulit.'
    },
    {
      id: 'owen-sawyer',
      badge: 'Avus Maternus (Obiit MCMXCVIII) • Memoria Viva',
      name: 'Avus Owenus Sawyer',
      role: 'Magister Faber Lignarius Comitatus Ferry et Tutor Quietus',
      summary:
        'Quamquam biennio ante diem natalem eorum octavum decimum obiit, ars placida Oweni Sawyer in omni clavo ligneo et chorda vivit—solus adultus qui trigeminos numquam dividere voluit.',
      bondAndHabits:
        'Ferramenta eius omnem scandulam cedrinam findunt, cithara anni MCMLXXIV omnem vesperum illuminat et tres chordae aeneae reservatae psalterium Octobris Tessae fiunt.',
      signatureDetailLabel: 'Praeceptum Perpetuum:',
      signatureDetail:
        'Numquam in angusto alveo torrentis dormi cum rupes granitica sicca quinque et triginta pedibus altius pateat.',
      imageUrl: ABOUT_IMAGES.portraitTrio,
      imageAlt:
        'Imago Tessae, Lucae et Sadiae Bridger in prato Silvae Colville iuxta citharam avi Oweni.',
      imageCaption: 'Cithara anni MCMLXXIV et ferramenta avi Oweni saeptum cum eis die XX Iunii MM transierunt.'
    }
  ],

  locationsKicker: 'De Cedar Run • Loca Granitica Sine Montibus Igniferis',
  locationsHeading: 'Loca Vallis Cedar Run (M.CM – V.M Pedes)',
  locationsLead:
    'In antiquis iugis graniticis Kettle River Range Vasintoniae septentrionalis-orientalis—procul a montibus igniferis—rivus Cedar Run per vallem tutam cedrorum rubrarum, laricum aurearum et stagnorum nivalium fluit.',
  locationsTerrainLabel: 'Altitudo et Caelum:',
  locationDossiers: [
    {
      id: 'creek-bend-terrace',
      badge: 'Sedes Communis et Optio I • M.CM pedes',
      name: 'Rivus Cedar Run et Ripa Granitica XXXV Pedum',
      elevationAndTerrain: 'Ripa granitica vento tuta M.CM pedum, XXXV pedibus supra alveum.',
      summary:
        'Locus tabernaculi primi iuxta cedrum rubram octoginta pedum vento stratam, tuto supra fauces diluvii et stagna tructarum.',
      storySignificanceLabel: 'Momentum Fabulae:',
      storySignificance:
        'Sedes casae cedrinae, porticus citharae et speculae saxeae unde diluvium Iulii tuto spectant.',
      imageUrl: ABOUT_IMAGES.creekBench,
      imageAlt:
        'Casa ex cedro rubra fissa cum porticu tecta in alta ripa supra Cedar Run.',
      imageCaption: 'Casa in ripa XXXV pedum tota ex cedro caduca manu fissa.'
    },
    {
      id: 'flood-scoured-plunge-pool',
      badge: 'Documentum Faucium • M.DCCCLXV pedes',
      name: 'Sinus Arenosus Obrutus et Novum Stagnum Graniticum',
      elevationAndTerrain: 'Angustae fauces saxeae aquas quinque milium quadratorum colligentes.',
      summary:
        'Die XX Iunii sinus humilis arenae candidae amoenus videbatur, sed trigemini eum prudenter recusaverunt. Post sedecim dies quadraginta horae imbrium eum sub duodecim pedibus torrentis obruerunt.',
      storySignificanceLabel: 'Quod Diluvium Reliquit:',
      storySignificance:
        'Undae stagnum politum sex pedes altum soli apertum atque venam puram argillae caeruleae ad fictilia sculpserunt.',
      imageUrl: ABOUT_IMAGES.floodSandbar,
      imageAlt:
        'Tessa, Lucas et Sadia de alta rupe torrentem duodecim pedum super sinum vitatum spectant.',
      imageCaption: 'VIII Iulii MM: duodecim pedes aquae furentis sinum humilem Iunio reiectum obruunt.'
    },
    {
      id: 'south-granite-overhang',
      badge: 'Optio II • II.CL pedes Clivus Meridionalis',
      name: 'Rupes Granitica Prominens et Pratum Vacciniorum',
      elevationAndTerrain: ' Antrum saxeum siccum duodecim pedum ad meridiem super quinque iugera bacarum.',
      summary:
        'Dimidio miliario superius tectum naturale graniti quinque iugera vacciniorum montanorum, ceparum et bulborum prospicit.',
      storySignificanceLabel: 'Commodum Solis Autumnalis:',
      storySignificance:
        'Sol humilior Octobris alte sub labrum rupis penetrat parietemque saxeum post duplicem murum calefacit.',
      imageUrl: ABOUT_IMAGES.graniteOverhang,
      imageAlt:
        'Paries saxeus argilla iunctus sub magna rupe prominente supra pratum apricum.',
      imageCaption: 'Perfugium rupis prominentis ad meridiem supra quinque iugera bacarum.'
    },
    {
      id: 'stone-springhouse-saddle',
      badge: 'Optio III • II.CCCL pedes Iugum Laricum',
      name: 'Fons Lapideus Annorum MCMXXX Musco Tectus',
      elevationAndTerrain: 'Sella montana tuta cum fonte interiore perpetuo XLII graduum.',
      summary:
        'Sub sexaginta annorum musco latent quattuor muri lapidei cum alveo sculpto ubi aqua limpida ne hieme quidem gelat.',
      storySignificanceLabel: 'Species Aurea Octobris:',
      storySignificance:
        'Cinctus fungis aureis aestate et altis laricibus quae mense Octobri tapetia acuum aurearum siccarum demittunt.',
      imageUrl: ABOUT_IMAGES.stoneSpringhouse,
      imageAlt:
        'Fons lapideus restitutus tecto cedrino et corbibus fungorum aureorum.',
      imageCaption: 'Fons lapideus annorum MCMXXX cum alveo aquae vivae numquam gelantis.'
    },
    {
      id: 'pebble-hazelnut-draw',
      badge: 'Inventum Episodii II • Convallis Meridionalis',
      name: 'Convallis Avellanarum et Cynosbatorum Pebblae',
      elevationAndTerrain: 'Sinus graniticis a vento boreali tutus trecentis passibus post castra.',
      summary:
        'Patefactus cum Pebbla primo mane pruinoso Septembris tres avellanas silvestres recentes in saxo permutationis ponit.',
      storySignificanceLabel: 'Cella Hiemalis:',
      storySignificance:
        'Praebet quattuordecim libras avellanarum dulcium et cynosbata rubra pruina mitigata—quinto quoque nucleo Pebblae dato.',
      imageUrl: ABOUT_IMAGES.pebbleTrade,
      imageAlt:
        'Pebbla in trabe cedrina calculum album tenens supra trigeminos ridentes.',
      imageCaption: 'Excursiones nocturnae Pebblae trigeminos recta ad dumetum avellanarum duxerunt.'
    },
    {
      id: 'kettle-crest-and-spur',
      badge: 'Summum Iugum • M.CM – V.M+ pedes',
      name: 'Semita Rupta 470-B et Iugum Kettle Crest',
      elevationAndTerrain: 'Quinque milia faucium sine vehiculis sub iugo quinque milium pedum.',
      summary:
        ' Vetus canalis aquis abreptus vallem ab omni strepitu rotarum sub caelo purissimo Viae Lacteae tuetur.',
      storySignificanceLabel: 'Fasti Naturae:',
      storySignificance:
        'Iugum V.M pedum die III Septembris primum aurum laricum et fine Octobris lineam candidam nivis descendentem ostendit.',
      imageUrl: ABOUT_IMAGES.snowlineRidge,
      imageAlt:
        'Prospectus per ianuam apertam casae calidae ad lineam nivis in monte dum Pebbla in stragulo dormit.',
      imageCaption: 'Exeunte Octobri: lineam nivis descendentem e conclavi LXX graduum spectantes.'
    }
  ],

  autumnCrossroadsKicker: 'Episodium II • Tertium Bivium Triplex • XXVII Formae Domus',
  autumnCrossroadsHeading: 'Munimen Octobris: Paratio Ante Nivem Primam',
  autumnCrossroadsLead:
    'Inventis per Pebblam avellanis parieteque duplici acubus aureis laricis farto, aqua ad XXXVIII gradus frigescit omnibusque CCCCXII dollariis intactis. Quod opus Octobris ante octo uncias nivis Novembris perficiunt?',
  autumnDecisionBtn: 'Adi Caput Optionis Octobris (Ep. II, Cap. II)',
  autumnCraftBenefitLabel: 'Solacium Hiemis Partum:',
  autumnCraftReadBtn: 'Lege Hoc Caput Octobris',
  autumnCrafts: [
    {
      id: 'hot-stone-cedar-bathhouse',
      badge: 'Opus Octobris I • Saxa Candentia et Vapor',
      title: 'Sudatorium Cedrinum Saxis Candentibus Calefactum',
      summary:
        'Parvam cellam balnearem ex cedro fissa musco fartam iuxta aquam struere, globos graniticos igne candentes inferre aquaque menthae et cedri perfundere ad vaporem calidum.',
      preservedStores:
        'Lavatio calida per hiemem, vestes aqua calida sine digitis rigentibus elutae et calor intimus diebus gelidis.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft1,
      imageUrl: ABOUT_IMAGES.autumnCraft1,
      imageAlt:
        'Lucas forcipe lignea saxum candens in sudatorium cedrinum infert Pebbla de culmine spectante.'
    },
    {
      id: 'cedar-bark-winter-gear-and-loft',
      badge: 'Opus Octobris II • Vellera Cedrina et Calcei Picati',
      title: 'Vestes ex Libro Cedrino, Calcei Resina Muniti et Culcita Typhae',
      summary:
        'Librum interiorem cedri caducae in lanam mollem ad tunicas et soccos tundere (dum Pebbla avellanam pro lanugine permutat), calceos resina pini munire et culcitam sex unciarum lanugine typhae farcire.',
      preservedStores:
        'Calor vestium duplicatus, calcei coriacei nivi impervii, socci domestici molles et culcita alta.',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft2,
      imageUrl: ABOUT_IMAGES.autumnCraft2,
      imageAlt:
        'Tessa librum cedrinum tundit, Sadia soccum suit, Lucas calceos resina linit et Pebbla lanuginem albam tenet.'
    },
    {
      id: 'frost-harvest-and-cedar-dulcimer',
      badge: 'Opus Octobris III • Messis Pruinosa et Psalterium',
      title: 'Cella Cynosbatorum et Psalterium Cedrinum Trium Chordarum',
      summary:
        'Viginti placentas hiemales ex cynosbatis et avellanis cum tructis Octobris fumosis condere atque ex ligno cedrino sonoro chordisque avi Oweni psalterium montanum trium chordarum sculpere.',
      preservedStores:
        'Copiae hiemales salubres et dulcis concentus trium chordarum D-A-D iuxta citharam (Pebbla in umero Sadiae sedente).',
      bookRouteUrl: AUTUMN_CRAFT_URLS.craft3,
      imageUrl: ABOUT_IMAGES.autumnCraft3,
      imageAlt:
        'Tessa psalterium cedrinum pulsat iuxta Sadiam cum cithara et Pebbla in umero dum Lucas canit.'
    }
  ]
};

const ABOUT_PACK_REGISTRY: Record<LocaleCode, CedarRunAboutLocalePack> = {
  'en-us': EN_US_ABOUT,
  'en-gb': EN_GB_ABOUT,
  'en-ca': EN_CA_ABOUT,
  'x-valdauran': X_VALDAURAN_ABOUT,
  'fr-ca': FR_CA_ABOUT,
  fr: FR_FR_ABOUT,
  de: DE_ABOUT,
  cs: CS_ABOUT,
  la: LA_ABOUT
};

/**
 * Returns the strongly typed `/about*`, Interior Sidebar, and Episode 2 Crossroads
 * translation bundle for `locale` (defaulting safely to `en-us`).
 */
export function getCedarRunAboutPack(locale: LocaleCode | string): CedarRunAboutLocalePack {
  const clean = String(locale || 'en-us').toLowerCase() as LocaleCode;
  return ABOUT_PACK_REGISTRY[clean] || EN_US_ABOUT;
}
