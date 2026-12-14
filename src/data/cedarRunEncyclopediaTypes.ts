/**
 * @license MIT
 * ============================================================================
 * src/data/cedarRunEncyclopediaTypes.ts — Schema, English Variants & Valdauràn
 * for the 7 New Interior Worldbuilding & Interactive Pages on Cedar Run
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL MULTILINGUAL ENCYCLOPEDIA GUIDE):
 *   What 7 new interior routes does this schema power across all 9 languages?
 *     1. `/about/timeline`      — Chronological journal from Day 1 (June 20) to
 *                                 Day 145 (November 12 First Snow) with season filter.
 *     2. `/about/field-guide`   — Northeast Washington trees, seasonal wild pantry,
 *                                 and Pebble's real Neotoma cinerea woodrat biology.
 *     3. `/about/crafts`        — Six-handed wilderness workshop (wood-ash mint soap,
 *                                 flood-bank pottery kiln, salt-free alder smoking,
 *                                 pine-pitch boot dubbing, beaten cedar-bark fleece,
 *                                 and the 88-degree hot-stone cedar steam washhouse).
 *     4. `/about/gear`          — Tool-by-tool inventory of everything carried over
 *                                 the barbed-wire fence on June 20, 2000 (including
 *                                 the untouched $412 cash & Grandpa Owen's tool roll).
 *     5. `/crossroads/builder`  — Interactive 27-Homestead Combination Planner
 *                                 (3 June Footholds × 3 August Crafts × 3 October
 *                                 Winterization Projects -> live November snow report).
 *     6. `/songbook/instruments`— Grandpa Owen's 1974 Clearwater guitar, Tessa's
 *                                 pegged cedar rhythm box, the 3-string D-A-D cedar
 *                                 drone dulcimer, three-part harmonies & snow acoustics.
 *     7. `/gallery`             — Season-filtered 25-plate widescreen (16:9) cinema
 *                                 archive with accessible full-screen preview modal.
 * ============================================================================
 */

import { CDN_BASE, BOOK_BASE, type RouteMeta } from './cedarRunData';

export type TimelineSeasonFilter = 'all' | 'summer' | 'autumn';
export type GallerySeasonFilter = 'all' | 'june' | 'july' | 'august' | 'october' | 'snow';

export interface TimelineEntry {
  id: string;
  season: 'summer' | 'autumn';
  dayBadge: string;
  dateLabel: string;
  title: string;
  summary: string;
  pebbleNote?: string;
  chapterUrl: string;
  imageUrl: string;
  imageAlt: string;
}

export interface FieldGuideItem {
  id: string;
  badge: string;
  name: string;
  latinOrLocalName: string;
  summary: string;
  homesteadUseLabel: string;
  homesteadUse: string;
}

export interface CraftWorkshopCard {
  id: string;
  badge: string;
  title: string;
  problemSolved: string;
  materialsAndMethod: string;
  chapterUrl: string;
  imageUrl: string;
  imageAlt: string;
}

export interface GearDossierCard {
  id: string;
  carrierBadge: string;
  title: string;
  summary: string;
  itemsList: string[];
  imageUrl: string;
  imageAlt: string;
}

export interface InstrumentProfileCard {
  id: string;
  badge: string;
  name: string;
  playerAndTuning: string;
  constructionAndTone: string;
  storyRole: string;
  imageUrl: string;
  imageAlt: string;
}

export interface GalleryPlateItem {
  id: string;
  season: Exclude<GallerySeasonFilter, 'all'>;
  badge: string;
  title: string;
  caption: string;
  imageUrl: string;
  imageAlt: string;
  chapterUrl: string;
}

export interface CedarRunEncyclopediaPack {
  // 7 new canonical SEO routes (`seoTitle` <= 60 chars, `seoDescription` <= 155 chars)
  extraRoutes: [
    RouteMeta, // /about/timeline
    RouteMeta, // /about/field-guide
    RouteMeta, // /about/crafts
    RouteMeta, // /about/gear
    RouteMeta, // /crossroads/builder
    RouteMeta, // /songbook/instruments
    RouteMeta  // /gallery
  ];

  // Additional Flush-Left Sidebar Navigation Labels
  sidebarNavTimeline: string;
  sidebarNavFieldGuide: string;
  sidebarNavCrafts: string;
  sidebarNavGear: string;
  sidebarNavBuilder: string;
  sidebarNavInstruments: string;
  sidebarNavGallery: string;

  // 1. `/about/timeline` — Day 1 to Day 145 Chronicle
  timelineKicker: string;
  timelineHeading: string;
  timelineLead: string;
  timelineFilterAria: string;
  timelineFilterAll: string;
  timelineFilterSummer: string;
  timelineFilterAutumn: string;
  timelineReadChapterBtn: string;
  timelinePebbleLabel: string;
  timelineEntries: TimelineEntry[];

  // 2. `/about/field-guide` — Trees, Wild Pantry & Pebble's Biology
  fieldGuideKicker: string;
  fieldGuideHeading: string;
  fieldGuideLead: string;
  fieldGuideTreesId: string;
  fieldGuideTreesHeading: string;
  fieldGuideTreesLead: string;
  fieldGuideTrees: FieldGuideItem[];
  fieldGuidePantryId: string;
  fieldGuidePantryHeading: string;
  fieldGuidePantryLead: string;
  fieldGuidePantry: FieldGuideItem[];
  fieldGuideWoodratId: string;
  fieldGuideWoodratKicker: string;
  fieldGuideWoodratHeading: string;
  fieldGuideWoodratLead: string;
  fieldGuideWoodratFacts: { title: string; detail: string }[];
  fieldGuideWoodratImgAlt: string;
  fieldGuideWoodratCaption: string;

  // 3. `/about/crafts` — Six-Handed Homestead Workshop
  craftsKicker: string;
  craftsHeading: string;
  craftsLead: string;
  craftsProblemLabel: string;
  craftsMethodLabel: string;
  craftsReadBtn: string;
  craftCards: CraftWorkshopCard[];

  // 4. `/about/gear` — What Crossed the Fence ($412 & Three Packs)
  gearKicker: string;
  gearHeading: string;
  gearLead: string;
  gearContentsHeading: string;
  gearCards: GearDossierCard[];

  // 5. `/crossroads/builder` — Interactive 27-Homestead Combination Planner
  builderKicker: string;
  builderHeading: string;
  builderLead: string;
  builderStep1Heading: string;
  builderStep2Heading: string;
  builderStep3Heading: string;
  builderSelectedBadge: string;
  builderChooseBadge: string;
  builderResultKickerPrefix: string;
  builderResultOf27: string;
  builderResultHeading: string;
  builderSnowRoofLabel: string;
  builderWinterLarderLabel: string;
  builderEveningWarmthLabel: string;
  builderPebblePerchLabel: string;
  builderPebblePerchNotes: [string, string, string];
  builderStartEp1Btn: string;
  builderStartEp2Btn: string;

  // 6. `/songbook/instruments` — Instruments, Acoustics & Three-Part Harmony
  instrumentsKicker: string;
  instrumentsHeading: string;
  instrumentsLead: string;
  instrumentsPlayerLabel: string;
  instrumentsStoryLabel: string;
  instrumentCards: InstrumentProfileCard[];
  acousticsSectionId: string;
  acousticsHeading: string;
  acousticsRainTitle: string;
  acousticsRainBody: string;
  acousticsSnowTitle: string;
  acousticsSnowBody: string;

  // 7. `/gallery` — 25-Plate Widescreen Visual Archive
  galleryKicker: string;
  galleryHeading: string;
  galleryLead: string;
  galleryFilterAria: string;
  galleryFilterAll: string;
  galleryFilterJune: string;
  galleryFilterJuly: string;
  galleryFilterAugust: string;
  galleryFilterOctober: string;
  galleryFilterSnow: string;
  galleryZoomBtn: string;
  galleryReadChapterBtn: string;
  galleryCloseModalBtn: string;
  galleryPlates: GalleryPlateItem[];
}

export const PLATES = {
  nightOne: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`,
  dayTwoPool: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_morning_creek_pool_folded_clothes_boulder.jpg`,
  scoutingThree: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_scouting_three_footholds.jpg`,
  milkyWay: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`,
  junRoute1: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route1_creek_bend_splitting_cedar_shakes.jpg`,
  junRoute2: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route2_granite_overhang_stone_wall_huckleberries.jpg`,
  junRoute3: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route3_forgotten_stone_springhouse_rafters.jpg`,
  julRoute1: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route1_completed_cedar_shake_porch_thimbleberries.jpg`,
  julRoute2: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route2_granite_overhang_completed_hearth_drying_berries.jpg`,
  julRoute3: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jul_2000_route3_stone_springhouse_completed_bark_porch_chanterelles.jpg`,
  stormRoute1: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_storm_deluge_route1_cedar_cabin.jpg`,
  stormRoute2: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_storm_deluge_route2_granite_overhang.jpg`,
  stormRoute3: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_storm_deluge_route3_stone_springhouse.jpg`,
  stormQuilt: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_storm_hearth_drying_pegs_quilt_harmony.jpg`,
  floodBuried: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_cedar_run_raging_flood_burying_sandbar.jpg`,
  rhythmBox: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_cedar_run_high_summer_percussion_box_songbook.jpg`,
  scouredPool: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_scoured_granite_amphitheater_pool_tossed_clothes.jpg`,
  pebbleQuartz: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jul_2000_pebble_woodrat_quartz_trade_rafter_beam.jpg`,
  augCraft1: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/aug_2000_craft1_alder_smokehouse_drying_racks.jpg`,
  augCraft2: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/aug_2000_craft2_creek_clay_pottery_kiln_slate_cache.jpg`,
  augCraft3: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/aug_2000_craft3_mint_soap_herbs_four_cord_woodshed.jpg`,
  augSoapPool: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/aug_2000_wild_mint_shampoo_suds_emerald_pool_tossed_clothes.jpg`,
  sepGoldCrest: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/sep_2000_cedar_run_end_of_summer_golden_crest_harmony.jpg`,
  sepFrostPebble: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e002/sep_2000_pebble_hazelnut_trading_saucer_first_frost.jpg`,
  octDoubleWall: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e002/oct_2000_golden_tamarack_needles_double_wall_enclosure.jpg`,
  octSteamExt: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/oct_2000_craft1_hot_stone_cedar_steam_alcove_exterior.jpg`,
  octSteamInt: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/oct_2000_hot_stone_steam_alcove_tossed_clothes_collarbone.jpg`,
  octCedarWool: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/oct_2000_craft2_beaten_cedar_bark_wool_pitch_boots_cattail.jpg`,
  octDulcimer: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/oct_2000_craft3_frost_rosehip_larder_carved_cedar_dulcimer.jpg`,
  octSnowline: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e002/oct_2000_white_snowline_walking_down_ridge_hearth_pebble.jpg`,
  novFirstSnow: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e002/nov_2000_first_snow_porch_harmony_pebble_flannel_collar.jpg`
} as const;

/**
 * Helper building the 25 localized 16:9 widescreen gallery items from concise
 * `[badge, title, caption, alt]` tuples so all 9 language packs share identical
 * widescreen `1200×675` plates and chapter links with zero drift!
 */
export function buildGalleryPlates(
  tuples: readonly [string, string, string, string][]
): GalleryPlateItem[] {
  const specs: readonly {
    id: string;
    season: Exclude<GallerySeasonFilter, 'all'>;
    imageUrl: string;
    chapterUrl: string;
  }[] = [
    { id: 'g01', season: 'june', imageUrl: PLATES.nightOne, chapterUrl: `${BOOK_BASE}/e001/c001/p001` },
    { id: 'g02', season: 'june', imageUrl: PLATES.dayTwoPool, chapterUrl: `${BOOK_BASE}/e001/c001/p002` },
    { id: 'g03', season: 'june', imageUrl: PLATES.scoutingThree, chapterUrl: `${BOOK_BASE}/e001/c002/p001` },
    { id: 'g04', season: 'june', imageUrl: PLATES.junRoute1, chapterUrl: `${BOOK_BASE}/paths/creek-bend-cedar-frame/e001/c003/p001` },
    { id: 'g05', season: 'june', imageUrl: PLATES.junRoute2, chapterUrl: `${BOOK_BASE}/paths/granite-overhang-hearth/e001/c003/p001` },
    { id: 'g06', season: 'june', imageUrl: PLATES.junRoute3, chapterUrl: `${BOOK_BASE}/paths/old-lookout-ridge/e001/c003/p001` },
    { id: 'g07', season: 'july', imageUrl: PLATES.julRoute1, chapterUrl: `${BOOK_BASE}/paths/creek-bend-cedar-frame/e001/c004/p001` },
    { id: 'g08', season: 'july', imageUrl: PLATES.julRoute2, chapterUrl: `${BOOK_BASE}/paths/granite-overhang-hearth/e001/c004/p001` },
    { id: 'g09', season: 'july', imageUrl: PLATES.julRoute3, chapterUrl: `${BOOK_BASE}/paths/old-lookout-ridge/e001/c004/p001` },
    { id: 'g10', season: 'july', imageUrl: PLATES.stormRoute1, chapterUrl: `${BOOK_BASE}/e001/c005/p001` },
    { id: 'g11', season: 'july', imageUrl: PLATES.stormQuilt, chapterUrl: `${BOOK_BASE}/e001/c005/p001` },
    { id: 'g12', season: 'july', imageUrl: PLATES.floodBuried, chapterUrl: `${BOOK_BASE}/e001/c005/p002` },
    { id: 'g13', season: 'july', imageUrl: PLATES.milkyWay, chapterUrl: `${BOOK_BASE}/e001/c005/p002` },
    { id: 'g14', season: 'july', imageUrl: PLATES.rhythmBox, chapterUrl: `${BOOK_BASE}/e001/c006/p001` },
    { id: 'g15', season: 'july', imageUrl: PLATES.scouredPool, chapterUrl: `${BOOK_BASE}/e001/c006/p001` },
    { id: 'g16', season: 'july', imageUrl: PLATES.pebbleQuartz, chapterUrl: `${BOOK_BASE}/e001/c006/p001` },
    { id: 'g17', season: 'august', imageUrl: PLATES.augCraft1, chapterUrl: `${BOOK_BASE}/paths/alder-smokehouse-and-weir/e001/c007/p001` },
    { id: 'g18', season: 'august', imageUrl: PLATES.augCraft2, chapterUrl: `${BOOK_BASE}/paths/creek-clay-kiln-and-root-cellar/e001/c007/p001` },
    { id: 'g19', season: 'august', imageUrl: PLATES.augCraft3, chapterUrl: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001` },
    { id: 'g20', season: 'august', imageUrl: PLATES.augSoapPool, chapterUrl: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001` },
    { id: 'g21', season: 'october', imageUrl: PLATES.sepFrostPebble, chapterUrl: `${BOOK_BASE}/e002/c001/p001` },
    { id: 'g22', season: 'october', imageUrl: PLATES.octDoubleWall, chapterUrl: `${BOOK_BASE}/e002/c002/p001` },
    { id: 'g23', season: 'october', imageUrl: PLATES.octSteamExt, chapterUrl: `${BOOK_BASE}/paths/hot-stone-cedar-bathhouse/e002/c003/p001` },
    { id: 'g24', season: 'october', imageUrl: PLATES.octDulcimer, chapterUrl: `${BOOK_BASE}/paths/frost-harvest-and-cedar-dulcimer/e002/c003/p001` },
    { id: 'g25', season: 'snow', imageUrl: PLATES.novFirstSnow, chapterUrl: `${BOOK_BASE}/e002/c005/p001` }
  ];

  return specs.map((spec, idx) => {
    const [badge, title, caption, imageAlt] = tuples[idx];
    return {
      ...spec,
      badge,
      title,
      caption,
      imageAlt
    };
  });
}

/**
 * ============================================================================
 * 1. `en-us` — ENGLISH (UNITED STATES)
 * ============================================================================
 */
export const EN_US_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  extraRoutes: [
    {
      path: '/about/timeline',
      navLabel: 'Timeline',
      seoTitle: 'Cedar Run Chronicle | Day 1 to First Snow Timeline',
      seoDescription:
        'Follow Luke, Tessa, Sadie, and Pebble from June 20, 2000 past the back wire through July’s canyon flood, golden October larches, and November’s first snow.',
      ogImage: PLATES.sepGoldCrest
    },
    {
      path: '/about/field-guide',
      navLabel: 'Field Guide',
      seoTitle: 'Colville Forest Field Guide | Trees, Pantry & Pebble',
      seoDescription:
        'Explore the real Northeast Washington trees, wild berries, roots, and bushy-tailed woodrat biology behind Cedar Run’s untouched mountain sanctuary.',
      ogImage: PLATES.sepFrostPebble
    },
    {
      path: '/about/crafts',
      navLabel: 'Homestead Crafts',
      seoTitle: 'Six-Handed Homestead Workshop | Cedar Run Crafts',
      seoDescription:
        'See how the Bridger triplets make wood-ash mint soap, flood-bank clay pottery, salt-free smoked trout, cedar-bark fleece, and a hot-stone steam washhouse.',
      ogImage: PLATES.octCedarWool
    },
    {
      path: '/about/gear',
      navLabel: 'Packs & $412',
      seoTitle: 'What Crossed the Fence | Three Packs & Untouched $412',
      seoDescription:
        'Inspect every tool inside Grandpa Owen’s waxed-canvas carpentry roll, Sadie’s waterproof $412 pouch, Tessa’s tent kit, and their single June outfits.',
      ogImage: PLATES.nightOne
    },
    {
      path: '/crossroads/builder',
      navLabel: '27-Route Planner',
      seoTitle: '27-Homestead Combination Planner | Cedar Run Crossroads',
      seoDescription:
        'Mix any June shelter, August preservation craft, and October winterization project to preview your custom November first-snow homestead in Cedar Run.',
      ogImage: PLATES.octDoubleWall
    },
    {
      path: '/songbook/instruments',
      navLabel: 'Instruments & Harmony',
      seoTitle: 'Instruments, Open Tunings & Snow Acoustics | Cedar Run',
      seoDescription:
        'Discover Grandpa Owen’s 1974 Clearwater guitar, Tessa’s pegged cedar rhythm box, the 3-string mountain drone dulcimer, and zero-echo snow acoustics.',
      ogImage: PLATES.octDulcimer
    },
    {
      path: '/gallery',
      navLabel: 'Visual Gallery',
      seoTitle: 'Scenes from Cedar Run | 25 Widescreen Story Plates',
      seoDescription:
        'Browse 25 widescreen illustrations from Cedar Run—from Night One by the creek and July’s flood to Pebble’s quartz trade and November’s first snowfall.',
      ogImage: PLATES.novFirstSnow
    }
  ],

  sidebarNavTimeline: 'Chronicle (Days 1–145)',
  sidebarNavFieldGuide: 'Trees, Pantry & Pebble',
  sidebarNavCrafts: 'Homestead Crafts Workshop',
  sidebarNavGear: 'Three Packs & The $412',
  sidebarNavBuilder: '27-Route Homestead Planner',
  sidebarNavInstruments: 'Instruments & Snow Acoustics',
  sidebarNavGallery: '25-Plate Widescreen Gallery',

  timelineKicker: 'About Cedar Run • Chronological Field Journal (June – November 2000)',
  timelineHeading: 'One Hundred and Forty-Five Days Past the Back Wire',
  timelineLead:
    'Trace every seasonal turning point from the afternoon Luke, Tessa, and Sadie turned eighteen and stepped into Colville National Forest to the hushed November morning eight inches of powder settled across their hand-split porch.',
  timelineFilterAria: 'Filter timeline milestones by season',
  timelineFilterAll: 'All Milestones (8)',
  timelineFilterSummer: 'Episode 1: Summer (Days 1–75)',
  timelineFilterAutumn: 'Episode 2: Autumn & Snow (Days 91–145)',
  timelineReadChapterBtn: 'Read Matching Chapter',
  timelinePebbleLabel: 'Pebble’s Milestone:',
  timelineEntries: [
    {
      id: 'day-01-wire',
      season: 'summer',
      dayBadge: 'Day 1 • Episode 1, Chapter 1',
      dateLabel: 'Tuesday, June 20, 2000',
      title: 'Eighteenth Birthday & Five Miles Past the Wire',
      summary:
        'Thrown out for refusing to split onto three separate lives, Luke, Tessa, and Sadie hike five miles past washed-out Spur 470-B, wisely pass up a low sandy cove two feet above the water, and pitch their tent thirty-five feet up on solid granite bedrock—experiencing their first night of unbroken peace.',
      chapterUrl: `${BOOK_BASE}/e001/c001/p001`,
      imageUrl: PLATES.nightOne,
      imageAlt: 'Luke, Tessa, and Sadie around their Night One keyhole campfire beside their blue-and-white dome tent and Grandpa Owen’s guitar.'
    },
    {
      id: 'day-03-footholds',
      season: 'summer',
      dayBadge: 'Days 3–14 • Split 1 (3 Footholds)',
      dateLabel: 'June 22 – July 3, 2000',
      title: 'Three High-Ground Footholds & Running Out of Pantry Oats',
      summary:
        'Reading five square miles of steep canyon drainage on Sadie’s topo map, they rule out the low sandbar permanently and pour two full chapters of timber framing, clay mortar, and wild foraging into the Creek-Bend Cedar Bench, the South-Facing Granite Overhang, or the Forgotten 1930s Stone Springhouse.',
      chapterUrl: `${BOOK_BASE}/e001/c002/p001`,
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Luke, Tessa, and Sadie studying Sadie’s laminated topographic map on a high granite overlook above Cedar Run Valley.'
    },
    {
      id: 'day-17-deluge',
      season: 'summer',
      dayBadge: 'Days 17–19 • Rejoin Hub #1',
      dateLabel: 'July 6 – July 8, 2000',
      title: 'The Forty-Hour Flooding Deluge & Where the Sandbar Used to Be',
      summary:
        'A stalled Pacific storm dumps torrential rain across the Kettle Range for forty straight hours. Warm inside their leak-free roof while wet jeans steam on hearth pegs, they write "Rain on Split Cedar"—then stand on the high granite rim on July 8 watching twelve feet of boulder-rolling floodwater bury the low sandy cove where all three would have died.',
      pebbleNote:
        'Driven out of flooded talus rocks, a sleek young female bushy-tailed woodrat scrambles up into their warm rafters and decides the dry ceiling and guitar music belong to her.',
      chapterUrl: `${BOOK_BASE}/e001/c005/p001`,
      imageUrl: PLATES.floodBuried,
      imageAlt: 'Tessa, Luke, and Sadie holding hands on the 35-foot granite rim looking down at twelve feet of brown floodwater burying the low canyon cove.'
    },
    {
      id: 'day-35-pebble',
      season: 'summer',
      dayBadge: 'Day 35 • Episode 1, Chapter 6',
      dateLabel: 'Monday, July 24, 2000',
      title: 'The Cedar Rhythm Box, the Scoured Plunge Pool & Naming Pebble',
      summary:
        'Luke shaves a resonant spruce soundboard onto Tessa’s pegged cedar percussion box, all three swim in the newly flood-scoured six-foot white-granite plunge pool, and they shake out their very last pinch of store-bought salt with all $412 still untouched.',
      pebbleNote:
        'Swaps a glossy Douglas-fir cone scale and wild mint sprig for one of Tessa’s three white quartz creek pebbles—then drums her white hind foot back in rhythm with Tessa’s box, earning the name Pebble.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble perched on an overhead cedar crossbeam cradling Tessa’s white quartz pebble above a fir cone and mint sprig left in fair trade.'
    },
    {
      id: 'day-56-august',
      season: 'summer',
      dayBadge: 'Day 56 • Split 2 (3 August Crafts)',
      dateLabel: 'Monday, August 14, 2000',
      title: 'Peak August Abundance: Smokehouse, Pottery Kiln, or Mint Soap & Four Cords',
      summary:
        'Using August’s dry curing heat, all six hands build either a stone-trench cold-smokehouse teepee for trout and berry leather, a pit-fired glacial clay pottery kiln for twelve pitch-sealed crocks, or a cedar wood-ash lye hopper for wild-mint soap alongside a four-cord split-tamarack woodshed.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke lifting a pit-fired earthenware storage crock with green wooden tongs while Sadie packs dried wild onions and Tessa seals a slate cache.'
    },
    {
      id: 'day-75-crest',
      season: 'summer',
      dayBadge: 'Day 75 • Rejoin Hub #2 (Ep. 1 Finale)',
      dateLabel: 'Sunday, September 3, 2000',
      title: 'Thirty-Nine Degrees at Dawn & First Yellow on the High Crest',
      summary:
        'All nine summer combinations reconverge on a crisp 39-degree morning as distant 5,000-foot Kettle Crest tamaracks catch their very first light-yellow tint—inspiring "Gold on the Tamarack" and a shared vow to get ready for first snow together.',
      pebbleNote:
        'Trades a shiny flake of river mica on her threshold saucer for a pinch of dried berry directly from Luke’s fingers.',
      chapterUrl: `${BOOK_BASE}/e001/c008/p001`,
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Tessa, Luke, and Sadie singing three-part morning harmony by their campfire as high distant Kettle Crest ridges catch faint early-September gold.'
    },
    {
      id: 'day-91-frost',
      season: 'autumn',
      dayBadge: 'Days 91–110 • Episode 2, Chapters 1–2',
      dateLabel: 'September 19 – October 8, 2000',
      title: 'Pebble’s Hazelnut Saucer & Six Inches of Honey-Gold Tamarack Insulation',
      summary:
        'After the valley’s first 27-degree frost, Pebble’s morning saucer leads them up a sunny south draw to fourteen pounds of wild beaked hazelnuts and frost-sweetened scarlet rosehips. By October 8, every valley tamarack rains down dry honey-gold needles to stuff their six-inch double-walled front enclosure around an indoor 70-degree river-stone chimney.',
      pebbleNote:
        'Perches on Luke’s olive-flannel wrist at dawn, then moves her favorite white quartz pebble indoors beside the warm stone chimney flue.',
      chapterUrl: `${BOOK_BASE}/e002/c001/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke and Tessa packing dry honey-gold tamarack needles into a six-inch double cedar wall beside a heavy wooden latch door while Pebble watches from the beam.'
    },
    {
      id: 'day-145-snow',
      season: 'autumn',
      dayBadge: 'Days 120–145 • Split 3 & First Snow Finale',
      dateLabel: 'October 18 – November 12, 2000',
      title: 'October Winterization, the Marching Snowline & Eight Inches of Hushed White',
      summary:
        'Completing either the 88-degree hot-stone cedar steam alcove, beaten cedar-bark wool liners and pitch-sealed boots, or rosehip winter cakes and a three-string cedar drone dulcimer, all twenty-seven routes reconverge as the white snowline marches down the ridge—waking on November 12 to eight inches of silent powder and zero-echo harmony on the dry porch.',
      pebbleNote:
        'Stamps one tiny necklace of four-pawed tracks along the snowy porch rail, protests cold toes with two hind-foot thumps, and burrows inside Luke’s warm flannel collar.',
      chapterUrl: `${BOOK_BASE}/e002/c005/p001`,
      imageUrl: PLATES.novFirstSnow,
      imageAlt: 'Tessa, Luke, and Sadie singing on their dry covered cedar porch above eight inches of fresh November snow while Pebble peeks out of Luke’s olive flannel collar.'
    }
  ],

  fieldGuideKicker: 'About Cedar Run • Northeast Washington Ecology & Naturalist Guide',
  fieldGuideHeading: 'Trees, Wild Pantry, and Pebble’s Real Woodrat Biology',
  fieldGuideLead:
    'Everything Luke, Tessa, and Sadie build, eat, burn, and weave comes directly from the non-volcanic granite valleys of Colville National Forest in Ferry County, Washington—harvested solely from deadfall timber and renewable wild thickets.',
  fieldGuideTreesId: 'homestead-trees',
  fieldGuideTreesHeading: 'The Four Homestead Trees of Cedar Run',
  fieldGuideTreesLead:
    'Honoring Grandpa Owen’s rule never to fell a living forest giant when storm-toppled deadfall lies waiting, four native tree species supply nearly every structural need:',
  fieldGuideTrees: [
    {
      id: 'western-red-cedar',
      badge: 'Roof, Walls & Soft Fleece',
      name: 'Western Red Cedar',
      latinOrLocalName: 'Thuja plicata • Deadfall Canyon Giants',
      summary:
        'Straight-grained, naturally rot-proof heartwood that splits cleanly along the grain using Grandpa Owen’s steel shingle froe and a hardwood maul.',
      homesteadUseLabel: 'How the Triplets Use It:',
      homesteadUse:
        'Overlapping roof shakes, double-wall planks, Tessa’s pegged rhythm box, the October 3-string drone dulcimer soundboard, and soft beaten inner-bark wool for moccasins and vest liners.'
    },
    {
      id: 'western-larch',
      badge: 'Free Insulation & Clean Heat',
      name: 'Western Larch (Tamarack)',
      latinOrLocalName: 'Larix occidentalis • Deciduous Mountain Conifer',
      summary:
        'Northeast Washington’s signature needle-bearing conifer that turns glowing honey-gold every October and drops all its soft, bone-dry needles ankle-deep across the valley floor.',
      homesteadUseLabel: 'How the Triplets Use It:',
      homesteadUse:
        'Millions of fallen golden needles pack their six-inch double-walled front enclosure and mattress tick like natural loose-fill insulation, while seasoned deadfall tamarack burns hot and low-smoke.'
    },
    {
      id: 'ponderosa-pine',
      badge: 'Waterproofing & Kindling',
      name: 'Ponderosa Pine',
      latinOrLocalName: 'Pinus ponderosa • Sunlit Granite Terraces',
      summary:
        'Tall copper-barked pines whose sun-warmed trunks smell faintly of vanilla and exude beads of golden amber pitch along wind-cracked bark.',
      homesteadUseLabel: 'How the Triplets Use It:',
      homesteadUse:
        'Boiled amber pine pitch seals earthenware crock lids, glues instrument joints, and blends with trout oil into waterproof leather boot dubbing.'
    },
    {
      id: 'red-alder',
      badge: 'Cold Smoke & Soap Lye',
      name: 'Mountain Red Alder & Red-Osier Willow',
      latinOrLocalName: 'Alnus rubra & Cornus sericea • Creek Margins',
      summary:
        'Fast-growing streamside hardwoods thriving along upper gravel bars above Cedar Run’s cold pools.',
      homesteadUseLabel: 'How the Triplets Use It:',
      homesteadUse:
        'Sweet green alder coals cure smoked trout without store salt; pure white alder hearth-ash leaches mild potassium lye for wild-mint camp soap; flexible willow shoots weave passive trout funnel traps.'
    }
  ],
  fieldGuidePantryId: 'wild-pantry',
  fieldGuidePantryHeading: 'The Seasonal Wild Pantry & Forest Apothecary',
  fieldGuidePantryLead:
    'Once their four days of pantry oats and final July pinch of store salt run out, six seasonal staples carry them cleanly into winter:',
  fieldGuidePantry: [
    {
      id: 'cutthroat-brook-trout',
      badge: 'Year-Round Protein & Boot Oil',
      name: 'Westslope Cutthroat & Brook Trout',
      latinOrLocalName: 'Cold Spring-Fed Granite Pools',
      summary:
        'Caught passively in Tessa’s woven willow funnel traps set in stone riffles—feeding heaviest in August and late October right before winter low water.',
      homesteadUseLabel: 'Pantry Role:',
      homesteadUse:
        'Fresh hearth broiling, five dozen sweet-alder cold-smoked winter strips, and rendered belly oil used to waterproof leather work boots.'
    },
    {
      id: 'huckleberry-thimbleberry',
      badge: 'July – August Sun Harvest',
      name: 'Mountain Huckleberries, Serviceberries & Thimbleberries',
      latinOrLocalName: 'South-Facing Slopes & Sunny Draws',
      summary:
        'Five unbroken acres of dark purple mountain huckleberries and ruby thimbleberries ripening across high-summer sunshine.',
      homesteadUseLabel: 'Pantry Role:',
      homesteadUse:
        'Mashed and sun-cured on cedar-bark trays or split-willow racks into eighteen tight cylinders of tart-sweet winter berry leather.'
    },
    {
      id: 'camas-biscuitroot',
      badge: 'Wild Starches & Savory Roots',
      name: 'Blue Camas, Biscuitroot & Wild White Onions',
      latinOrLocalName: 'Rocky Meadow Pockets (Verified in Bloom)',
      summary:
        'Dug carefully with fire-hardened birch sticks only from verified blue-flowered patches so natural beds regenerate thicker next spring.',
      homesteadUseLabel: 'Pantry Role:',
      homesteadUse:
        'Slow pit-roasting converts camas starch into rich caramel sweetness; biscuitroot pounds into nutty ash-cake meal alongside dried wild onion rings.'
    },
    {
      id: 'hazelnuts-rosehips',
      badge: 'Pebble’s September Frost Discovery',
      name: 'Beaked Wild Hazelnuts & Frost-Sweetened Rosehips',
      latinOrLocalName: 'Corylus cornuta & Rosa woodsii • South Seep Hollow',
      summary:
        'Mapped out when Pebble delivers three fresh husks to her trading saucer on September 19 after the first 27-degree freeze softens chalky rosehips sweet.',
      homesteadUseLabel: 'Pantry Role:',
      homesteadUse:
        'Fourteen pounds of high-fat shelled hazelnuts, steaming winter vitamin-C rosehip tea, and twenty ruby rosehip-nut energy cakes.'
    }
  ],
  fieldGuideWoodratId: 'pebble-biology',
  fieldGuideWoodratKicker: 'Real Ferry County Zoology • Neotoma cinerea',
  fieldGuideWoodratHeading: 'Why a Female Bushy-Tailed Woodrat Makes the Ultimate Cabin Roommate',
  fieldGuideWoodratLead:
    'Despite the word "rat" in her English name, Northeast Washington’s native bushy-tailed woodrat ("mountain packrat") is a clean, chinchilla-furred forest specialist far removed from city rodents:',
  fieldGuideWoodratFacts: [
    {
      title: 'Chinchilla Coat, Velvety Ears & Squirrel Tail',
      detail:
        'Soft cinnamon-gray fur, large rounded chinchilla ears, bright dark eyes, white paws, and a wide, fluffy squirrel-like tail built for curling around her nose in mountain winters.'
    },
    {
      title: 'Spotless White Belly = Easy to Spot She’s Female (Zero Odor!)',
      detail:
        'Adult male woodrats carry an oily mid-belly scent gland that stains their chest amber and smells strongly musky. Females like Pebble have pure, unstained snow-white belly fur and zero musky cabin odor.'
    },
    {
      title: 'Strictly Solitary Den Gatekeeper',
      detail:
        'Outside of raising spring kits, one bushy-tailed woodrat claims one private den and defends it solo—meaning Pebble naturally keeps mice and rival packrats out of the triplets’ rafters.'
    },
    {
      title: 'Fair-Trade Treasure Swaps & Hind-Foot Drumming',
      detail:
        'Famous in Pacific Northwest lookout cabins for dropping pinecone scales, mica flakes, or hazelnuts whenever they pick up a shiny pebble—and drumming rapid back-foot beats on dry wood when excited.'
    },
    {
      title: 'Wild Independence & Spring Stay-at-Home Loyalty',
      detail:
        'Never caged, Pebble roams the pines freely at dawn. Breeding shuts down all autumn and winter; come spring, female woodrats keep their permanent home den for years while chasing visiting wild males right back off the porch.'
    }
  ],
  fieldGuideWoodratImgAlt:
    'Pebble perched on Luke’s olive-flannel wrist nibbling a hazelnut kernel on a frosty September morning beside three hazelnuts on her flat river-stone trading saucer.',
  fieldGuideWoodratCaption:
    'Wild-born, odor-free, solitary, and fiercely fond of her three quiet guitar-playing humans.',

  craftsKicker: 'About Cedar Run • Six-Handed Wilderness Engineering',
  craftsHeading: 'The Cedar Run Homestead Crafts Workshop',
  craftsLead:
    'Every tool and structure in Cedar Run solves a real physical turning point—running out of store salt on Day 35, storing roots away from dampness, or staying clean and warm once Cedar Run’s water drops to thirty-eight degrees.',
  craftsProblemLabel: 'Wilderness Challenge Solved:',
  craftsMethodLabel: 'Forest Materials & Six-Handed Method:',
  craftsReadBtn: 'Read This Craft in the Book',
  craftCards: [
    {
      id: 'salt-free-alder-smoking',
      badge: 'August Craft 1 • Episode 1, Chapter 7',
      title: 'Stone-Trench Cold Smokehouse & Woven Willow Sun Racks',
      problemSolved:
        'Preserving dozens of August cutthroat trout and gallons of mountain berries for winter after shaking out their very last grain of store-bought salt.',
      materialsAndMethod:
        'A ten-foot stone-roofed cooling trench feeds gentle, cool sweet-alder and serviceberry smoke into a six-foot cedar-bark teepee for thirty-six hours, dehydration-curing trout alongside raised willow berry-leather tables.',
      chapterUrl: `${BOOK_BASE}/paths/alder-smokehouse-and-weir/e001/c007/p001`,
      imageUrl: PLATES.augCraft1,
      imageAlt: 'Luke tending the stone firebox trench feeding a cedar-bark smokehouse teepee while Tessa and Sadie turn berry leather on woven willow sun tables.'
    },
    {
      id: 'flood-clay-kiln',
      badge: 'August Craft 2 • Episode 1, Chapter 7',
      title: 'Pit-Fired Glacial Clay Crocks & Pitch-Sealed Slate Lids',
      problemSolved:
        'Keeping roasted camas bulbs, dried wild onions, biscuitroot meal, and shelled hazelnuts 100% immune to autumn dampness.',
      materialsAndMethod:
        'Blue-gray glacial clay scoured clean by July’s flood is tempered four-to-one with crushed white granite sand, coiled into twelve jars, fired glowing orange in a stone pit kiln, and sealed airtight under pine-pitch slate lids.',
      chapterUrl: `${BOOK_BASE}/paths/creek-clay-kiln-and-root-cellar/e001/c007/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke lifting a mottled pit-fired earthenware jar from glowing coals with forked green sticks while Sadie packs dried wild onions.'
    },
    {
      id: 'wood-ash-mint-soap',
      badge: 'August Craft 3 • Episode 1, Chapter 7',
      title: 'Cedar-Hopper Wood-Ash Lye & Wild-Mint Camp Soap',
      problemSolved:
        'Washing pitch, smoke, and sweat out of their single June cotton outfits and hair without store soap—while protecting creek water purity.',
      materialsAndMethod:
        'Snow-white alder hearth ash is leached with rainwater through a tilted V-shaped cedar hopper lined with pine needles, then simmered gently with rendered fat, a drop of golden pine resin, and crushed wild creek mint.',
      chapterUrl: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001`,
      imageUrl: PLATES.augCraft3,
      imageAlt: 'Sadie and Tessa leaching white alder ash through a V-shaped wooden cedar hopper beside cured bars of wild-mint soap and a four-cord woodshed.'
    },
    {
      id: 'hot-stone-steam-alcove',
      badge: 'October Craft 1 • Episode 2, Chapter 3',
      title: 'The 88-Degree Hot-Stone Split-Cedar Steam Washhouse',
      problemSolved:
        'Staying clean, rinsing clothes in hot water, and thawing chilled bones once creek pools plunge to 38 degrees and air drops near freezing.',
      materialsAndMethod:
        'Twelve dry, solid upper-bank granite cobbles bake ninety minutes in an outdoor pit before being carried with green-alder tongs into a moss-chinked 5×5 cedar room and ladled with hot mint-and-cedar water.',
      chapterUrl: `${BOOK_BASE}/paths/hot-stone-cedar-bathhouse/e002/c003/p001`,
      imageUrl: PLATES.octSteamExt,
      imageAlt: 'Luke carrying a glowing hot granite cobble with wooden tongs into the moss-chinked split-cedar steam washhouse while Pebble watches from the roof peak.'
    },
    {
      id: 'beaten-cedar-bark-wool',
      badge: 'October Craft 2 • Episode 2, Chapter 3',
      title: 'Beaten Red-Cedar Fleece Liners, Moccasins & Cattail-Down Tick',
      problemSolved:
        'Turning thin summer cotton shirts, unlined boots, and cold floorboards into sub-freezing winter comfort without spending a cent of their $412.',
      materialsAndMethod:
        'Inner bark stripped from windfall western red cedar is soaked in warm ash water and tapped with a smooth hardwood paddle into crimping wool-soft golden fleece—quilted with white cattail down into vest liners, moccasins, and a six-inch mattress.',
      chapterUrl: `${BOOK_BASE}/paths/cedar-bark-winter-gear-and-loft/e002/c003/p001`,
      imageUrl: PLATES.octCedarWool,
      imageAlt: 'Tessa beating inner cedar bark into soft golden fleece while Sadie stitches a cattail-lined moccasin, Luke waterproofs boots, and Pebble holds cattail fluff.'
    },
    {
      id: 'tamarack-double-wall',
      badge: 'Shared October Trunk • Episode 2, Chapter 2',
      title: 'Six-Inch Golden Tamarack Double Wall & Indoor Stone Chimney',
      problemSolved:
        'Transforming an open-front summer shelter into a draft-free room holding 70 degrees indoors when October nights plunge to 24 degrees.',
      materialsAndMethod:
        'Ankle-deep dry golden needles shed by autumn western larches pack a six-inch cavity between inner and outer split-cedar walls behind a moss-gasketed wooden latch door and clay-sealed river-stone chimney hood.',
      chapterUrl: `${BOOK_BASE}/e002/c002/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke and Tessa packing dry honey-gold tamarack needles into the six-inch double cedar wall cavity while Sadie tests the pegged latch door.'
    }
  ],

  gearKicker: 'About Cedar Run • June 20, 2000 Departure Inventory',
  gearHeading: 'What Crossed the Barbed-Wire Fence: Three Packs & $412',
  gearLead:
    'Everything Luke, Tessa, and Sadie carried out of their parents’ house on their eighteenth birthday had to fit on three backs—leaving zero cast-iron cookware, zero glass lanterns, zero swimwear, and four hundred and twelve saved dollars that stay untouched past first snow.',
  gearContentsHeading: 'Exact Items Carried:',
  gearCards: [
    {
      id: 'owens-tool-roll',
      carrierBadge: 'Carried in Luke’s Canvas Frame Pack',
      title: 'Grandpa Owen Sawyer’s Waxed-Canvas Carpentry Tool Roll',
      summary:
        'Handed down before Owen passed in 1998—every steel edge oiled and honed razor-sharp, letting six patient hands turn fallen deadfall red cedar into weather-tight cabins without power tools or nails.',
      itemsList: [
        'Forged L-shaped steel shingle froe (driven with a hand-carved hardwood mallet to split straight cedar shakes and planks)',
        'Hickory-handled camp hatchet & curved two-handled drawknife (for peeling poles and shaving instrument soundboards)',
        'Coiled twenty-four-inch Swedish bow-saw blade (fitted into a tensioned green-wood forest frame on Day Two)',
        'Two socket mortise chisels, Grandpa Owen’s folding carbon-steel pocketknife, dual-grit whetstone, awl, and trout hooks'
      ],
      imageUrl: PLATES.junRoute1,
      imageAlt: 'Luke splitting straight-grained western red cedar shakes with Grandpa Owen’s steel froe and wooden mallet beside Tessa and Sadie.'
    },
    {
      id: 'sadies-waterproof-pouch',
      carrierBadge: 'Guarded Inside Sadie’s Pack',
      title: 'The Waterproof Map Pouch & Untouched $412 Birthday Cash',
      summary:
        'Zipped dry through July’s forty-hour deluge and November’s first snow—holding their legal adult independence and the contour maps that saved their lives on Day One.',
      itemsList: [
        '$412 in crisp saved chore-and-yardwork bills (still 100% untouched on Day 145)',
        'All three official state birth certificates and Social Security cards proving legal adulthood as of June 20, 2000',
        'Laminated topographical quadrangle maps covering Cedar Run, Spur 470-B, and the Kettle River divide',
        'Waterproof pocket songwriting & supply ledger, two pencils, wilderness first-aid kit, and three clean cotton bandanas'
      ],
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Sadie unfolding her laminated quadrangle map on a granite overlook with Luke and Tessa.'
    },
    {
      id: 'tessas-shelter-kit',
      carrierBadge: 'Carried Across Tessa’s & Luke’s Packs',
      title: 'Night-One Shelter, Fire Steel & Four-Day Pantry Rations',
      summary:
        'Modest camp basics meant for a weekend clear-your-head hike that became the bridge to permanent wilderness self-reliance.',
      itemsList: [
        'Weathered blue-and-white two-person nylon dome tent plus heavy poly-canvas ridge tarp (later sewn into a 6-inch cattail mattress case)',
        'Two rectangular camp sleeping bags unzipped flat into a wide shared mattress and three-person quilted comforter, plus two wool blankets',
        'Ferrocerium fire-starter rod, braided nylon cordage, scarred blue-gray enamel kettle, three tin mugs, and a small tin of store salt (spent July 24)',
        'Four days of dry rolled oats and pinto beans (finished cleanly on July 3 as wild foraging took over)'
      ],
      imageUrl: PLATES.stormQuilt,
      imageAlt: 'Inside their dry firelit timber shelter, wet jeans steam loosely over a cedar pole while Tessa, Luke, and Sadie sit bundled under their shared quilted sleeping-bag comforter.'
    },
    {
      id: 'clearwater-guitar-and-clothes',
      carrierBadge: 'Carried by Sadie & Worn Over the Wire',
      title: 'Grandpa Owen’s 1974 Clearwater Guitar & Their Single June Outfits',
      summary:
        'With zero spare wardrobe or swimwear packed in the rush out the back gate, caring for one cotton outfit apiece shapes their daily rhythm from sunny July creek dips to October’s indoor drying pole.',
      itemsList: [
        '1974 Clearwater steel-string dreadnought acoustic guitar in its duct-taped hardshell case (with brass capo, pitch pipe & 3 spare bronze strings inside)',
        'Luke: heather-gray crew tee, faded olive flannel overshirt, denim jeans, wool socks, and scuffed brown leather lace-up work boots',
        'Tessa: cream long-sleeve cotton henley, tan canvas utility vest, denim jeans, leather wrist cord, and leather lace-up boots',
        'Sadie: navy-and-white striped cotton tee, soft burgundy cardigan, denim jeans, woven burgundy-navy wrist thread, and leather lace-up boots'
      ],
      imageUrl: PLATES.dayTwoPool,
      imageAlt: 'Casually tossed jeans, olive flannel, cream henley, striped tee, and unlaced leather boots resting dry on a sunlit boulder beside Cedar Run.'
    }
  ],

  builderKicker: 'Interactive Story Crossroads Tool • 3 × 3 × 3 = 27 Homestead Routes',
  builderHeading: '27-Homestead Combination Planner',
  builderLead:
    'Mix any June shelter foothold, any August preservation craft, and any October winterization project below to preview how your exact choices shape Luke, Tessa, Sadie, and Pebble’s home when eight inches of November snow arrive.',
  builderStep1Heading: '1. Choose June Shelter Foothold (Split 1)',
  builderStep2Heading: '2. Choose August Preservation Craft (Split 2)',
  builderStep3Heading: '3. Choose October Winterization Project (Split 3)',
  builderSelectedBadge: 'Selected Route',
  builderChooseBadge: 'Select This Option',
  builderResultKickerPrefix: 'Homestead Combination #',
  builderResultOf27: 'of 27 Coequal Story Routes',
  builderResultHeading: 'Your November 12 First-Snow Homestead Snapshot',
  builderSnowRoofLabel: 'Shelter & Eight-Inch Snow Roof:',
  builderWinterLarderLabel: 'August Stores & Fuel Margin:',
  builderEveningWarmthLabel: 'October Winterization & Hearth Music:',
  builderPebblePerchLabel: 'Where Pebble Stays Warm:',
  builderPebblePerchNotes: [
    'Curled inside her shredded red-cedar-bark cup eight inches beside the warm indoor river-stone flue—before hopping out onto the four-foot cedar porch rail to stamp four tiny pawprints in the powder and dive inside Luke’s olive flannel collar.',
    'Tucked into a warm granite pocket right where the double-stuffed tamarack-needle wall meets the sun-warmed cliff ceiling—keeping watch over fourteen pounds of husked hazelnuts and Luke’s warm flannel collar on snowy mornings.',
    'Nested snug above the nineteen-thirties fieldstone chimney lintel where constant 42-degree indoor spring water murmurs unfrozen below—supervising Sadie’s guitar and burrowing into Luke’s warm collar when snow dusts the flagstone porch.'
  ],
  builderStartEp1Btn: 'Start Reading Episode 1 With This Foothold',
  builderStartEp2Btn: 'Jump to Episode 2 (Before First Snow)',

  instrumentsKicker: '1975 Mountain-Folk Sound • Acoustic Instruments & Natural Reverb',
  instrumentsHeading: 'Instruments, Three-Part Voices, and Snow Acoustics',
  instrumentsLead:
    'Inspired by the warm 1975 acoustic singer-songwriter era—zero electricity, zero brand logos, just seasoned mountain wood, phosphor-bronze strings, three sibling voices, one hind-foot-drumming woodrat, and the shifting natural acoustics of Cedar Run Valley.',
  instrumentsPlayerLabel: 'Played By & Tuning:',
  instrumentsStoryLabel: 'Role in the Story:',
  instrumentCards: [
    {
      id: 'clearwater-dreadnought',
      badge: 'Core Foundation • Carried Over the Fence June 20',
      name: 'Grandpa Owen’s 1974 Clearwater Steel-String Guitar',
      playerAndTuning: 'Sadie Bridger (fingerstyle lead) & Luke Bridger • Standard, Drop-D & Open D',
      constructionAndTone:
        'Warm aged Sitka-spruce top and mahogany back whose forty-year-old grain rings with deep, bell-clear bass thumb lines and crystalline upper arpeggios.',
      storyRole:
        'Saved in its duct-taped hardshell case on their eighteenth birthday; dropping the sixth string to a low D during July’s forty-hour deluge unlocks "Rain on Split Cedar" and draws Pebble out onto the rafters.',
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Sadie fingerpicking Grandpa Owen’s plain-headstock 1974 acoustic guitar by the morning campfire while Luke and Tessa sing harmony.'
    },
    {
      id: 'pegged-cedar-rhythm-box',
      badge: 'Carved Day 35 • July 24, 2000',
      name: 'Tessa’s Pegged Spruce-and-Cedar Percussion Box',
      playerAndTuning: 'Tessa Bridger • Crisp Upper Rim-Snap & Deep Center Palm Bass',
      constructionAndTone:
        'Hand-split western red cedar sides pegged with tapered tamarack dowels and boiled pine-pitch glue behind a paper-thin seasoned spruce front plate shaved with Grandpa Owen’s drawknife.',
      storyRole:
        'Gives the trio a true 1975 record-like heartbeat on Day 35—and sparks Pebble’s very first musical conversation when Pebble drums her tiny white hind foot back from the crossbeam.',
      imageUrl: PLATES.rhythmBox,
      imageAlt: 'Luke shaving the spruce soundboard of Tessa’s pegged cedar percussion box while Tessa tests the bass tone and Sadie writes lyrics.'
    },
    {
      id: 'mountain-drone-dulcimer',
      badge: 'Carved October 18, 2000 • Split 3 Option 3',
      name: 'Three-String Red-Cedar Mountain Drone Dulcimer',
      playerAndTuning: 'Tessa Bridger (strumming with cedar quill while heel-tapping box) • Open D-A-D',
      constructionAndTone:
        'Quarter-sawn standing-dead western red cedar heartwood top with tamarack-needle soundholes, bent green-birch ribs, fourteen wire frets, and three spare phosphor-bronze strings from Grandpa Owen’s case pocket.',
      storyRole:
        'Fills their enclosed 70-degree winter room with a shimmering, continuous pastoral chord drone underneath Sadie’s fingerpicking—while Pebble perches blissfully on Sadie’s burgundy shoulder.',
      imageUrl: PLATES.octDulcimer,
      imageAlt: 'Tessa strumming her hand-carved 3-string red-cedar hourglass mountain dulcimer beside Sadie on guitar with Pebble on her shoulder.'
    },
    {
      id: 'three-part-sibling-harmony',
      badge: 'Eighteen Years of Singing as One Unit',
      name: 'Three-Part Sibling Vocal Stack & Pebble’s Foot-Drumming',
      playerAndTuning: 'Sadie (soprano lead), Tessa (earthy alto third) & Luke (warm baritone root)',
      constructionAndTone:
        'After months without a single raised voice around them, three chests breathing in identical phrasing blend so tightly you cannot tell where one voice ends and the next begins.',
      storyRole:
        'Punctuated at the turn of quiet choruses by two contented hind-foot thumps from Pebble overhead—or her whiskers resting right over Luke’s resonating collarbone in November snow.',
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble perched on a rough cedar crossbeam above Tessa on her rhythm box, Luke, and Sadie holding Grandpa Owen’s guitar.'
    }
  ],
  acousticsSectionId: 'valley-acoustics',
  acousticsHeading: 'How Mountain Weather Reshapes Their Sound',
  acousticsRainTitle: 'July & October Rain on Split Red-Cedar Shakes',
  acousticsRainBody:
    'Heavy mountain rain drumming across double-overlapped red-cedar shakes turns the entire cabin roof into a warm wooden resonator—wrapping Drop-D guitar chords in steady, soothing white noise that seals off the outside world.',
  acousticsSnowTitle: 'November’s Eight Inches of Zero-Echo Powder',
  acousticsSnowBody:
    'All summer, bare granite canyon walls bounce a lively slap-back echo behind every chord. When eight inches of dry powder coat every cedar bough on November 12, every reflection vanishes—leaving three voices floating close, intimate, and studio-pure in the hushed air.',

  galleryKicker: 'Visual Story Archive • 25 True 16:9 Widescreen Plates',
  galleryHeading: 'Scenes from Cedar Run (June – November 2000)',
  galleryLead:
    'Every scene plate in Cedar Run is framed in true 16:9 widescreen across non-volcanic Colville National Forest—with lived-in camp realism, casually tossed clothes by the water and hearth, and Pebble’s fluffy bushy-tailed woodrat charm.',
  galleryFilterAria: 'Filter widescreen story illustrations by season',
  galleryFilterAll: 'All 25 Plates',
  galleryFilterJune: 'June Departure (6)',
  galleryFilterJuly: 'July Flood & Pebble (10)',
  galleryFilterAugust: 'August Crafts (4)',
  galleryFilterOctober: 'Golden October (4)',
  galleryFilterSnow: 'First Snow (1)',
  galleryZoomBtn: 'View Full 16:9 Plate',
  galleryReadChapterBtn: 'Open Chapter',
  galleryCloseModalBtn: 'Close Preview',
  galleryPlates: buildGalleryPlates([
    ['June 20 • Ep. 1, Ch. 1', 'Night One Past the Back Wire', 'First unbroken night of peace thirty-five feet above Cedar Run beside their weathered dome tent.', 'Luke, Tessa, and Sadie sitting around their Night One campfire beside their blue-and-white dome tent.'],
    ['June 21 • Ep. 1, Ch. 1', 'Snowmelt Plunge & Tossed Clothes', 'Casually tossed jeans, shirts, and unlaced boots drying on warm sunlit granite while all three laugh in emerald snowmelt.', 'Casually tossed clothes and kicked-off leather boots on a sunny granite boulder while Tessa, Luke, and Sadie laugh collarbone-deep in Cedar Run.'],
    ['June 22 • Ep. 1, Ch. 2', 'Ruling Out the Low Flood Chute', 'Reading five square miles of steep canyon contours on Sadie’s map before scouting three high-ground footholds.', 'Luke, Tessa, and Sadie studying Sadie’s laminated topo map on a high granite overlook.'],
    ['Split 1 • Foothold 1', 'Splitting Red-Cedar Shakes at the Creek Bend', 'Luke splitting windfall cedar shakes with Grandpa Owen’s froe while Tessa sets a willow trout trap.', 'Luke splitting red-cedar shakes, Tessa setting a willow funnel trap, and Sadie laying hearth stones.'],
    ['Split 1 • Foothold 2', 'Walling the South-Facing Granite Overhang', 'Dry-stacking flat Kettle Range granite slabs under a twelve-foot bone-dry cliff ceiling.', 'Luke, Tessa, and Sadie stacking a granite stone wall beneath a sunny rock overhang beside baskets of huckleberries.'],
    ['Split 1 • Foothold 3', 'Raising Rafters on the 1930s Stone Springhouse', 'Hoisting peeled fir rafters over sixty-year-old mossy fieldstone walls beside a 42-degree spring.', 'Luke, Tessa, and Sadie fitting peeled timber rafters and cedar-bark slabs onto a mossy 1930s stone springhouse.'],
    ['July 3 • Foothold 1 Completed', 'The Completed Cedar-Shake Guitar Porch', 'Four-foot covered cedar porch finished thirty-five feet above the gorge as wild thimbleberries ripen.', 'Completed split-cedar cabin and covered porch with Tessa broiling trout, Luke hanging tools, and Sadie playing guitar.'],
    ['July 3 • Foothold 2 Completed', 'Seep-Clay Mortar & Sun-Dried Huckleberries', 'Sealing the granite wall wind-tight with gray clay mortar while purple berries cure on bark trays.', 'Luke mortaring the granite overhang wall with clay while Tessa spreads huckleberries to dry and Sadie plays guitar.'],
    ['July 3 • Foothold 3 Completed', 'Finished Saddle Roof & Golden Chanterelles', 'Overlapping cedar shakes and a dry south porch completed beside baskets of apricot-gold chanterelles.', 'Luke and Tessa tying rigging on the completed stone springhouse porch while Sadie sorts baskets of golden chanterelles.'],
    ['July 6 • 40-Hour Deluge', 'Safe Under Split-Cedar Eaves in the Storm', 'Sheets of Pacific rain pouring off four-foot shakes while all three harmonize warm and dry by the fire.', 'Tessa, Luke, and Sadie under a wool blanket on their covered cedar porch while heavy July rain pours off the eaves.'],
    ['July 6 • Storm Hearth Interior', 'Steaming Wet Jeans & Composing "Rain on Split Cedar"', 'Rain-soaked clothes slouching and steaming over a rough cordage-hung cedar pole while all three bundle under their comforter.', 'Inside the warm firelit cabin, wet jeans and shirts steam over a lashed cedar pole beside kicked-off boots while Tessa, Luke, and Sadie sing under their quilted comforter.'],
    ['July 8 • Buried Cove Hindsight', 'Where the Low Sandy Cove Used to Be', 'Standing safe on the 35-foot granite rim watching twelve feet of roaring floodwater bury the cove they passed up.', 'Tessa, Luke, and Sadie holding hands on the high granite cliff rim looking down at raging brown floodwater burying the narrow gorge floor.'],
    ['July 8 • Midnight Clearing', 'Bortle Class 1 Milky Way Above the Washed Pines', 'Rain-washed midnight sky blazing from horizon to horizon as they write "River of Stars Above the Pines."', 'Tessa, Luke, and Sadie sitting wrapped in blankets on their cabin porch beneath a blazing Milky Way arch.'],
    ['July 24 • Day 35 Craft', 'Shaving Tessa’s Pegged Cedar Rhythm Box', 'Peeling the spruce front plate to unlock a crisp rim-snap and warm palm bass thump.', 'Luke carving Tessa’s cedar percussion box with a drawknife while Tessa tests the top and Sadie writes lyrics.'],
    ['July 24 • Scoured Amphitheater', 'Six-Foot Flood-Scoured Granite Plunge Pool', 'Rumpled clothes and tumbled boots tossed on sun-hot white granite above the newly carved swimming bowl.', 'Rumpled heaps of jeans, shirts, and kicked-off boots on white granite while Tessa, Luke, and Sadie laugh collarbone-deep in the waterfall pool.'],
    ['July 24 • Pebble’s First Trade', 'A Fir-Cone Scale for Tessa’s White Quartz Pebble', 'Wild female bushy-tailed woodrat Pebble claims the crossbeam and drums her white hind foot back at Tessa.', 'Pebble perched on an overhead cedar beam cradling a white quartz pebble above a fir cone and mint sprig on the bench as Tessa, Luke, and Sadie look up smiling.'],
    ['August 14 • Split 2 Craft 1', 'Sweet-Alder Cold Smokehouse & Willow Racks', 'Curing five dozen golden trout strips and eighteen cylinders of berry leather without store salt.', 'Luke tending the stone trench firebox of a cedar-bark smokehouse teepee while Tessa and Sadie turn berry leather on willow tables.'],
    ['August 14 • Split 2 Craft 2', 'Pit-Firing Twelve Flood-Bank Clay Crocks', 'Lifting ringing granite-tempered earthenware jars from glowing coals for pitch-sealed winter storage.', 'Luke lifting a pit-fired clay crock with wooden tongs while Sadie packs dried wild onions and Tessa covers a slate cache.'],
    ['August 14 • Split 2 Craft 3', 'Cedar Ash-Lye Soap Hopper & Four-Cord Shed', 'Leaching white alder ash for wild-mint soap beside four cords of split dry tamarack.', 'Luke splitting tamarack firewood beside a four-cord shed while Sadie and Tessa pour water into a V-shaped wooden ash-lye soap hopper.'],
    ['August 14 • Wild-Mint Suds', 'Testing Sadie’s First Batch of Wild-Mint Soap', 'Snowy crowns of mild mint shampoo lather thirty yards clear of the main creek run.', 'Tessa, Luke, and Sadie laughing collarbone-deep in an emerald granite basin with crowns of white mint-soap suds beside rumpled clothes on the rock.'],
    ['September 19 • Ep. 2, Ch. 1', 'Twenty-Seven Degrees & Pebble’s Hazelnut Saucer', 'First silver valley hoarfrost as Pebble delivers three wild hazelnuts and perches on Luke’s flannel wrist.', 'Pebble perched on Luke’s olive-flannel wrist nibbling a hazelnut beside three ruffled hazelnuts and two red rosehips on a flat stone saucer.'],
    ['October 8 • Ep. 2, Ch. 2', 'Honey-Gold Tamarack Needles & Double Front Wall', 'Stuffing six inches of dry fallen golden larch needles behind split cedar planks and a heavy latch door.', 'Luke and Tessa packing dry golden tamarack needles into a double-walled cedar cabin front while Sadie tests the wooden door and Pebble watches from the beam.'],
    ['October 18 • Split 3 Craft 1', 'Heating Cobbles for the Cedar Steam Washhouse', 'Carrying red-hot dry granite boulders into their moss-chinked 5×5 split-cedar steam alcove.', 'Luke carrying a glowing red-hot granite cobble with wooden tongs toward a moss-chinked split-cedar steam house while Pebble watches from the roof peak.'],
    ['October 18 • Split 3 Craft 3', 'Carved Three-String Cedar Dulcimer & Rosehip Larder', 'Tessa strumming open D-A-D drones on windfall red cedar while Pebble perches on Sadie’s shoulder.', 'Inside their hand-built cabin with woven baskets of rosehips and hazelnuts, Tessa plays a 3-string cedar lap dulcimer beside Sadie on guitar with Pebble on her shoulder and Luke singing.'],
    ['November 12 • Ep. 2 Finale', 'Eight Inches of Hushed White & Pebble in Luke’s Collar', 'Tiny woodrat pawprints along the snowy rail before Pebble tucks warm inside Luke’s flannel collar for zero-echo harmony.', 'Tessa, Luke, and Sadie singing on their dry covered cedar porch above eight inches of fresh snow while Pebble peeks her velvety ears out of Luke’s olive flannel collar.']
  ])
};

export const EN_GB_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  ...EN_US_ENCYCLOPEDIA,
  instrumentsLead:
    'Inspired by the warm 1975 acoustic singer-songwriter era—zero electricity, zero brand logos, just seasoned mountain wood, phosphor-bronze strings, three sibling voices, one hind-foot-drumming woodrat, and the shifting natural acoustics of Cedar Run Valley.'
};

export const EN_CA_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  ...EN_US_ENCYCLOPEDIA
};

/**
 * ============================================================================
 * 4. `x-valdauran` — VALDAURÀN (GRAVE ACCENTS `à, è, ì, ò, ù` EXCLUSIVELY!)
 * ============================================================================
 */
export const X_VALDAURAN_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  extraRoutes: [
    {
      path: '/about/timeline',
      navLabel: 'Cronologìa',
      seoTitle: 'Cronologìa de Cedar Run | Del Dzòrn 1 a la Primièra Nèu',
      seoDescription:
        'Seguètz Luke, Tessa, Sadie e Pebble dempuèi el 20 de dzùnh de 2000 fins al dilùvi de dzulhèt, als mèlses dauràts e a la primièra nèu de novèmbre.',
      ogImage: PLATES.sepGoldCrest
    },
    {
      path: '/about/field-guide',
      navLabel: 'Guìda Naturàla',
      seoTitle: 'Guìda del Bòsc de Colville | Àrbres, Plàntas e Pebble',
      seoDescription:
        'Descobrìtz els àrbres, las bàias salvàtjas, las racìnas e la biologìa vertadièra de la ratòta Pebble dins el santuàri de Cedar Run.',
      ogImage: PLATES.sepFrostPebble
    },
    {
      path: '/about/crafts',
      navLabel: 'Mestièrs del Bòsc',
      seoTitle: 'Talhièr a Sièis Màns | Mestièrs de Cedar Run',
      seoDescription:
        'Vedètz còm els triplèts fàbrican sabòn de cèndre e menta, terralha d’ardzìla, trùita fumàda sens sàl, làna de cèdre e bành de vapòr.',
      ogImage: PLATES.octCedarWool
    },
    {
      path: '/about/gear',
      navLabel: 'Sàcs e 412 $',
      seoTitle: 'Çò que Passèc la Clèda | Tres Sàcs e 412 Dolàrs',
      seoDescription:
        'Examinàtz cada utìs dins el rotlèu de fustarià de l’àvi Owen, la pòcha estanca de 412 dolàrs de Sadie, la tènda de Tessa e lors vèstis de dzùnh.',
      ogImage: PLATES.nightOne
    },
    {
      path: '/crossroads/builder',
      navLabel: 'Planificadòr 27 Vòias',
      seoTitle: 'Planificadòr de las 27 Cabànas | Story Crossroads',
      seoDescription:
        'Combinàtz vòstre abrìc de dzùnh, vòstre mestièr d’agòst e vòstra preparaciòn d’octòbre per vèire vòstra cabàna jos la nèu de novèmbre.',
      ogImage: PLATES.octDoubleWall
    },
    {
      path: '/songbook/instruments',
      navLabel: 'Instrumènts e Nèu',
      seoTitle: 'Instrumènts, Acòrds e Acùstica de Nèu | Cedar Run',
      seoDescription:
        'Descobrìtz la guitàrra Clearwater 1974 de l’àvi Owen, la càissa de rìtme en cèdre de Tessa, el dulcimèr a tres còrdas e el silènci de la nèu.',
      ogImage: PLATES.octDulcimer
    },
    {
      path: '/gallery',
      navLabel: 'Galarià Visuàla',
      seoTitle: 'Escènas de Cedar Run | 25 Imàtges Panoramìcs 16:9',
      seoDescription:
        'Percorrètz 25 illustraciòns panoramìcas de Cedar Run—de la primièra nuèit al dilùvi de dzulhèt, a l’escàmbi de Pebble e a la primièra nèu.',
      ogImage: PLATES.novFirstSnow
    }
  ],

  sidebarNavTimeline: 'Cronologìa (Dzòrns 1–145)',
  sidebarNavFieldGuide: 'Àrbres, Rebòst e Pebble',
  sidebarNavCrafts: 'Talhièr dels Mestièrs',
  sidebarNavGear: 'Tres Sàcs e els 412 $',
  sidebarNavBuilder: 'Planificadòr (27 Cabànas)',
  sidebarNavInstruments: 'Instrumènts e Acùstica',
  sidebarNavGallery: 'Galarià 16:9 (25 Plàcas)',

  timelineKicker: 'Sus Cedar Run • Dzornàl Cronologìc (Dzùnh – Novèmbre de 2000)',
  timelineHeading: 'Cènt Quarànta-Cìnc Dzòrns Darrièr la Clèda',
  timelineLead:
    'Seguètz cada viràda de las sasons dempuèi la vèspra dels dètz-e-uèit àns fins al matìn silenciòs de novèmbre jos uèit pòlces de nèu poudròsa.',
  timelineFilterAria: 'Filtràr la cronologìa per sasòn',
  timelineFilterAll: 'Tòtas las Etàpas (8)',
  timelineFilterSummer: 'Episòdi 1 : Estìu (Dzòrns 1–75)',
  timelineFilterAutumn: 'Episòdi 2 : Autòmne e Nèu (Dzòrns 91–145)',
  timelineReadChapterBtn: 'Legìr el Capìtol',
  timelinePebbleLabel: 'Moment de Pebble :',
  timelineEntries: [
    {
      id: 'day-01-wire',
      season: 'summer',
      dayBadge: 'Dzòrn 1 • Episòdi 1, Capìtol 1',
      dateLabel: 'Dimàrs 20 de Dzùnh de 2000',
      title: 'Dètz-e-uèit Àns e Cìnc Mìlhas Darrièr la Clèda',
      summary:
        'Fòragitàts per avèr refusàt de se separàr, Luke, Tessa e Sadie càminan cìnc mìlhas dins el Bòsc de Colville, escàrtan la plàdza bàssa e plàntan lor tènda trènta-cìnc pès pus nàut sul granìt sèc.',
      chapterUrl: `${BOOK_BASE}/e001/c001/p001`,
      imageUrl: PLATES.nightOne,
      imageAlt: 'Luke, Tessa e Sadie vèrs el fuòc de la primièra nuèit davànt lor tènda.'
    },
    {
      id: 'day-03-footholds',
      season: 'summer',
      dayBadge: 'Dzòrns 3–14 • Split 1 (3 Abrìcs)',
      dateLabel: '22 de Dzùnh – 3 de Dzulhèt de 2000',
      title: 'Tres Abrìcs en Nàut e la Fìn de la Civàda',
      summary:
        'Legissènt cìnc mìlhas carràdas de pendènts sus la càrta de Sadie, bastìsson lor primièr ostàl sus la Terràssa de Cèdre, jos l’Abrìc de Granìt al Sud o dins la Fònt de Pèira dels Àns 1930.',
      chapterUrl: `${BOOK_BASE}/e001/c002/p001`,
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Luke, Tessa e Sadie estudiànt la càrta sus un balcòn de granìt.'
    },
    {
      id: 'day-17-deluge',
      season: 'summer',
      dayBadge: 'Dzòrns 17–19 • Rejoin Hub #1',
      dateLabel: '6 – 8 de Dzulhèt de 2000',
      title: 'Quarànta Òras de Dilùvi e la Plàdza Englotìda',
      summary:
        'Al càld jos lor tèit estanc mentre las vèstis sècan vèrs el fuòc, escrìvon "Rain on Split Cedar"—puèi descobrìsson la plàdza bàssa englotìda jos dòtze pès de corrent furiòs.',
      pebbleNote:
        'Una dzòve ratòta salvàtja a còa pelùda pùdza jos las tràus sècas e decìda qu’aquèst tèit e aquèsta guitàrra son sius.',
      chapterUrl: `${BOOK_BASE}/e001/c005/p001`,
      imageUrl: PLATES.floodBuried,
      imageAlt: 'Els triplèts sul bòrd de granìt agachànt el dilùvi cobrìr el fòns de la gòrdza.'
    },
    {
      id: 'day-35-pebble',
      season: 'summer',
      dayBadge: 'Dzòrn 35 • Episòdi 1, Capìtol 6',
      dateLabel: 'Dilùns 24 de Dzulhèt de 2000',
      title: 'La Càissa de Rìtme, el Bacin Esmeràlda e el Nòm de Pebble',
      summary:
        'Luke fàbrica la càissa de percusiòn en cèdre de Tessa, nàdan dins el bacin nòu de sièis pès e acàban el darrièr gran de sàl sens tocàr als 412 dolàrs.',
      pebbleNote:
        'Escàmbia una escàma de pìn e menta salvàtja còntra el còdol de quàrtz blànc de Tessa e tamborìna de la pàuta en rìtme, ganhànt el nòm de Pebble.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble sus una tràu de cèdre tenènt un còdol de quàrtz blànc.'
    },
    {
      id: 'day-56-august',
      season: 'summer',
      dayBadge: 'Dzòrn 56 • Split 2 (3 Mestièrs d’Agòst)',
      dateLabel: 'Dilùns 14 d’Agòst de 2000',
      title: 'Abondància d’Agòst : Fumadòr, Fòrn de Terralha o Sabòn de Menta',
      summary:
        'Sièis màns bastìsson un fumadòr d’àune dòlz, un fòrn per dòtze pòts d’ardzìla o un sabòn de cèndre e menta amb quàtre còrdas de bòsc sèc.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke tirànt un pòt d’ardzìla cuèit del fuòc amb tenàlhas de fùsta.'
    },
    {
      id: 'day-75-crest',
      season: 'summer',
      dayBadge: 'Dzòrn 75 • Fìn de l’Episòdi 1',
      dateLabel: 'Dimèndze 3 de Setèmbre de 2000',
      title: 'Trènta-Nòu Gràds a l’Àuba e Primièr Dauràt sus la Crèsta',
      summary:
        'Las nòu combinasòns d’estìu se tòrnan dzònher davànt el primièr dauràt leugièr dels mèlses a 5 000 pès en cantànt "Gold on the Tamarack".',
      pebbleNote:
        'Pàusa una escàma lusènta de mìca sus sa pèira còntra un tròç de bàia sèca.',
      chapterUrl: `${BOOK_BASE}/e001/c008/p001`,
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Tessa, Luke e Sadie cantànt a tres vòtzes vèrs el fuòc del matìn.'
    },
    {
      id: 'day-91-frost',
      season: 'autumn',
      dayBadge: 'Dzòrns 91–110 • Episòdi 2, Capìtols 1–2',
      dateLabel: '19 de Setèmbre – 8 d’Octòbre de 2000',
      title: 'Las Avelànas de Pebble e la Dobla Parèt de Mèlse Dauràt',
      summary:
        'Après el primièr dzèl a 27 gràds, las avelànas de Pebble mènan al vallòn del sud; el 8 d’octòbre, garnìsson una dobla parèt de sièis pòlces amb agùlhas dauràdas de mèlse.',
      pebbleNote:
        'Pùdza sul punhèt de flanèla de Luke puèi transpòrta son còdol blànc vèrs la chaminèia intèrna.',
      chapterUrl: `${BOOK_BASE}/e002/c001/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke e Tessa garnissènt la dobla parèt de cèdre amb agùlhas dauràdas de mèlse.'
    },
    {
      id: 'day-145-snow',
      season: 'autumn',
      dayBadge: 'Dzòrns 120–145 • Split 3 e Primièra Nèu',
      dateLabel: '18 d’Octòbre – 12 de Novèmbre de 2000',
      title: 'Preparaciòn d’Octòbre e Uèit Pòlces de Nèu Silenciòsa',
      summary:
        'Las vint-e-sèt combinasòns s’acàban el 12 de novèmbre davànt uèit pòlces de nèu poudròsa en cantànt sens cap de ressòn.',
      pebbleNote:
        'Daissa sas petìtas pesàdas sus la barànda ennevàda abàns de s’amagàr dins el còl càld de flanèla de Luke.',
      chapterUrl: `${BOOK_BASE}/e002/c005/p001`,
      imageUrl: PLATES.novFirstSnow,
      imageAlt: 'Tessa, Luke e Sadie cantànt sul pòrge sèc davànt la nèu amb Pebble dins el còl de Luke.'
    }
  ],

  fieldGuideKicker: 'Sus Cedar Run • Ecologìa e Guìda Naturàla de Colville',
  fieldGuideHeading: 'Àrbres, Rebòst Salvàtge e Biologìa de Pebble',
  fieldGuideLead:
    'Tot çò que Luke, Tessa e Sadie bastìsson e màndzan vèn de las vàls de granìt sens volcàns del Bòsc Nacionàl de Colville, culhìt sus fùsta mòrta casùda e boissòns salvàtges.',
  fieldGuideTreesId: 'homestead-trees',
  fieldGuideTreesHeading: 'Els Quàtre Àrbres de Cedar Run',
  fieldGuideTreesLead:
    'Sens dzamài copàr un àrbre viu, quàtre espècias provesìsson gairebèn tot :',
  fieldGuideTrees: [
    {
      id: 'western-red-cedar',
      badge: 'Tèit, Parèts e Làna Dòlza',
      name: 'Cèdre Ròdze de l’Oèst',
      latinOrLocalName: 'Thuja plicata • Gigànts Casùts',
      summary: 'Fùsta drèita imputrescìbla que se fènd netamènt amb el fèrre de l’àvi Owen.',
      homesteadUseLabel: 'Usàtge al Camp :',
      homesteadUse: 'Teulètas, pòsts, càissa de rìtme, dulcimèr a tres còrdas e fìbra dòlza d’escòrça intèrna per mocassìns.'
    },
    {
      id: 'western-larch',
      badge: 'Isolaciòn Gratuìta e Fuòc Nèt',
      name: 'Mèlse de l’Oèst (Tamarack)',
      latinOrLocalName: 'Larix occidentalis • Conifèr que Pèrd sas Agùlhas',
      summary: 'Vèn dauràt coma el mèl en octòbre e vèrsa un tapìs sèc d’agùlhas.',
      homesteadUseLabel: 'Usàtge al Camp :',
      homesteadUse: 'Garnìs la dobla parèt de sièis pòlces e el matelàs, e crema amb fòrça calòr e pàuc de fùm.'
    },
    {
      id: 'ponderosa-pine',
      badge: 'Resìna Impermeàbla',
      name: 'Pìn Ponderosa',
      latinOrLocalName: 'Pinus ponderosa • Terràssas al Solèlh',
      summary: 'Grànds pìns a l’odòr dòlza de vanìlha que donan una resìna dauràda.',
      homesteadUseLabel: 'Usàtge al Camp :',
      homesteadUse: 'Sagèla els pòts d’ardzìla, còla els instrumènts e impermeabilìza las bòtas de cuèr.'
    },
    {
      id: 'red-alder',
      badge: 'Fùm Dòlz e Cèndre de Sabòn',
      name: 'Àune Ròdze e Sàlze dels Rìus',
      latinOrLocalName: 'Alnus rubra & Cornus sericea • Ribas d’Àiga',
      summary: 'Fùstas de ribièra lòng dels gravèrs de Cedar Run.',
      homesteadUseLabel: 'Usàtge al Camp :',
      homesteadUse: 'Fùma las trùitas sens sàl, dòna el cèndre blànc pel sabòn de menta e trena las nàssas.'
    }
  ],
  fieldGuidePantryId: 'wild-pantry',
  fieldGuidePantryHeading: 'El Rebòst Salvàtge de las Sasons',
  fieldGuidePantryLead:
    'Un còp acabàda la civàda e la sàl el dzòrn 35, aquèstas culhìdas nòirisson tot l’ivèrn :',
  fieldGuidePantry: [
    {
      id: 'cutthroat-brook-trout',
      badge: 'Proteïna e Òli per Bòtas',
      name: 'Trùitas dels Bacins de Granìt',
      latinOrLocalName: 'Àigas Frèscas de Fònt',
      summary: 'Pescàdas dins las nàssas de sàlze de Tessa.',
      homesteadUseLabel: 'Ròtle al Rebòst :',
      homesteadUse: 'Còitas sul fuòc, fumàdas a l’àune per l’ivèrn e òli per ciràr las bòtas.'
    },
    {
      id: 'huckleberry-thimbleberry',
      badge: 'Culhìda d’Estìu',
      name: 'Amèrdzes de Montànha e Frambòisas Salvàtjas',
      latinOrLocalName: 'Pendènts Asolelhàts',
      summary: 'Cìnc àcres de bàias violètas e ròdzas en plèn solèlh.',
      homesteadUseLabel: 'Ròtle al Rebòst :',
      homesteadUse: 'Secàdas en dètz-e-uèit rotlèus de pàsta de frùcha per l’ivèrn.'
    },
    {
      id: 'camas-biscuitroot',
      badge: 'Racìnas Nutritìvas',
      name: 'Bὺlbes de Camàs, Racìna de Galèta e Cèbas Salvàtjas',
      latinOrLocalName: 'Pràts Rociòses',
      summary: 'Cavàts amb prudència per que tornen florìr a la prima.',
      homesteadUseLabel: 'Ròtle al Rebòst :',
      homesteadUse: 'Rostìts dolçamènt jos las pèiras càldas o molgùts en farìna.'
    },
    {
      id: 'hazelnuts-rosehips',
      badge: 'Descobèrta de Pebble en Setèmbre',
      name: 'Avelànas Salvàtjas e Gratacùls Adolcìts pel Dzèl',
      latinOrLocalName: 'Corylus cornuta & Rosa woodsii',
      summary: 'Trobàts gràcias a las tres avelànas pausàdas per Pebble el 19 de setèmbre.',
      homesteadUseLabel: 'Ròtle al Rebòst :',
      homesteadUse: 'Quatòrze lìuras d’avelànas, tisàna rìca en vitamìna C e vint còcas d’ivèrn.'
    }
  ],
  fieldGuideWoodratId: 'pebble-biology',
  fieldGuideWoodratKicker: 'Zoologìa Vertadièra de Ferry County • Neotoma cinerea',
  fieldGuideWoodratHeading: 'Perquè una Ratòta Femèla a Còa Pelùda es la Compànha Ideàla',
  fieldGuideWoodratLead:
    'La ratòta dels bòscs a còa pelùda sembla una petìta chinchìlla esquiròla, pròpria e silenciòsa :',
  fieldGuideWoodratFacts: [
    {
      title: 'Pelàtge de Chinchìlla, Aurelhas Redòndas e Còa d’Esquiròl',
      detail: 'Pelàtge grìs-canèla, gràndas aurelhas velotàdas, pàutas blàncas e còa espessa per s’abrigàr el nàs.'
    },
    {
      title: 'Vèntre Blànc Pùr = Femèla Sens Cap d’Odòr',
      detail: 'Els màscles an una glànda muscàda dzàuna sul pièch; las femèlas coma Pebble an un vèntre blànc coma la nèu e zèro odòr.'
    },
    {
      title: 'Gardiàna Solitària de las Tràus',
      detail: 'Cada Neotoma cinerea defènd son nìu sòla—escàrta doncas las sorìtz de la cabàna.'
    },
    {
      title: 'Escàmbi de Tresòrs e Tamborìn de Pàuta',
      detail: 'Daissa escàmas de pìn o avelànas còntra còdols blàncs e pìca de la pàuta darrièra sus la fùsta en rìtme.'
    },
    {
      title: 'Libertàt Salvàtja e Fidelitàt a son Tèit',
      detail: 'Dzamài engabiàda; zèro reproducciòn d’autòmne o d’ivèrn, e a la prima gàrda son nìu permanènt amb sos tres umàns.'
    }
  ],
  fieldGuideWoodratImgAlt: 'Pebble sul punhèt de flanèla de Luke roseguànt una avelàna.',
  fieldGuideWoodratCaption: 'Nascùda liura, sens odòr, solitària e estacàda a sos tres umàns musicians.',

  craftsKicker: 'Sus Cedar Run • Engènh dels Bòscs a Sièis Màns',
  craftsHeading: 'El Talhièr dels Mestièrs de Cedar Run',
  craftsLead:
    'Cada construcciòn resòlv un besònh concrèt—la fìn de la sàl, l’umiditàt d’autòmne o l’àiga a 38 gràds.',
  craftsProblemLabel: 'Espròva Resolgùda :',
  craftsMethodLabel: 'Materiàls e Metòde a Sièis Màns :',
  craftsReadBtn: 'Legìr Aquèst Mestièr dins el Lìure',
  craftCards: [
    {
      id: 'salt-free-alder-smoking',
      badge: 'Mestièr d’Agòst 1 • Episòdi 1, Capìtol 7',
      title: 'Fumadòr Frèsc a Trancàda de Pèira e Clèdas de Sàlze',
      problemSolved: 'Conservàr desènas de trùitas e bàias per l’ivèrn sens un sòl gran de sàl.',
      materialsAndMethod: 'Una trancàda cobèrta de pèiras mena el fùm dòlz d’àune dins un tipi d’escòrça de cèdre durànt trènta-sièis òras.',
      chapterUrl: `${BOOK_BASE}/paths/alder-smokehouse-and-weir/e001/c007/p001`,
      imageUrl: PLATES.augCraft1,
      imageAlt: 'Luke velhànt el fumadòr en escòrça de cèdre vèrs Tessa e Sadie.'
    },
    {
      id: 'flood-clay-kiln',
      badge: 'Mestièr d’Agòst 2 • Episòdi 1, Capìtol 7',
      title: 'Dòtze Pòts d’Ardzìla Cuèits al Fuòc e Tapadòrs de Làusa',
      problemSolved: 'Gardàr bὺlbes, cèbas e avelànas al sèc tot l’ivèrn.',
      materialsAndMethod: 'Ardzìla blàva mesclàda amb sàbla de granìt, cuèita dins una fòssa de pèiras e sagelàda amb resìna de pìn.',
      chapterUrl: `${BOOK_BASE}/paths/creek-clay-kiln-and-root-cellar/e001/c007/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke tirànt un pòt d’ardzìla cuèit de las bràsas.'
    },
    {
      id: 'wood-ash-mint-soap',
      badge: 'Mestièr d’Agòst 3 • Episòdi 1, Capìtol 7',
      title: 'Sabòn Dòlz de Cèndre d’Àune e Menta Salvàtja',
      problemSolved: 'Lavàr lors sòlas vèstis de cotòn sens sabòn de botìga e sens embrutìr el rìu.',
      materialsAndMethod: 'El cèndre blànc d’àune filtràt dins una tremòdza de cèdre es cuèit amb gràissa, resìna e menta frèsca.',
      chapterUrl: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001`,
      imageUrl: PLATES.augCraft3,
      imageAlt: 'Sadie e Tessa filtrànt el cèndre blànc vèrs l’abrìc de quàtre còrdas de bòsc.'
    },
    {
      id: 'hot-stone-steam-alcove',
      badge: 'Mestièr d’Octòbre 1 • Episòdi 2, Capìtol 3',
      title: 'L’Abrìc de Vapòr a 88 Gràds en Cèdre Fendùt',
      problemSolved: 'Se lavàr al càld e rincàr las vèstis quànd el rìu davàla a 38 gràds.',
      materialsAndMethod: 'Dòtze còdols sècs de granìt calfàts al fuòc son portàts dins una cabanòta de cèdre e asagàts d’àiga de menta e cèdre.',
      chapterUrl: `${BOOK_BASE}/paths/hot-stone-cedar-bathhouse/e002/c003/p001`,
      imageUrl: PLATES.octSteamExt,
      imageAlt: 'Luke portànt un còdol ardènt vèrs l’abrìc de vapòr jos l’uèlh de Pebble.'
    },
    {
      id: 'beaten-cedar-bark-wool',
      badge: 'Mestièr d’Octòbre 2 • Episòdi 2, Capìtol 3',
      title: 'Làna d’Escòrça de Cèdre, Mocassìns e Matelàs de Massèta',
      problemSolved: 'Doblàr la calòr de lors vèstis d’estìu e bòtas sens tocàr als 412 dolàrs.',
      materialsAndMethod: 'L’escòrça intèrna del cèdre casùt es batùda en fìbra dòlza e cosùda amb borrìlh blànc de massèta.',
      chapterUrl: `${BOOK_BASE}/paths/cedar-bark-winter-gear-and-loft/e002/c003/p001`,
      imageUrl: PLATES.octCedarWool,
      imageAlt: 'Tessa batènt l’escòrça de cèdre, Sadie cosènt un mocassìn e Pebble amb borrìlh blànc.'
    },
    {
      id: 'tamarack-double-wall',
      badge: 'Trònc Comùn d’Octòbre • Episòdi 2, Capìtol 2',
      title: 'Dobla Parèt d’Agùlhas Dauràdas de Mèlse e Chaminèia Intèrna',
      problemSolved: 'Gardàr 70 gràds dedìns quànd la nuèit davàla a 24 gràds defòra.',
      materialsAndMethod: 'Sièis pòlces d’agùlhas sècas de mèlse dauràt entre doas parèts de cèdre darrièr una pòrta espessa.',
      chapterUrl: `${BOOK_BASE}/e002/c002/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke e Tessa garnissènt la dobla parèt amb agùlhas dauràdas de mèlse.'
    }
  ],

  gearKicker: 'Sus Cedar Run • Inventàri del 20 de Dzùnh de 2000',
  gearHeading: 'Çò que Passèc la Clèda : Tres Sàcs e 412 Dolàrs',
  gearLead:
    'Tot çò que portèron el dzòrn de lors dètz-e-uèit àns tenià sus tres esquìnas—zèro padèla de fèrre, zèro lantèrna de vèire, e 412 dolàrs totdzòrn intactes jos la nèu.',
  gearContentsHeading: 'Objèctes Portàts :',
  gearCards: [
    {
      id: 'owens-tool-roll',
      carrierBadge: 'Dins el Sàc de Luke',
      title: 'El Rotlèu d’Utìsses en Tèla Ciràda de l’Àvi Owen Sawyer',
      summary: 'Utìsses d’acièr esmolàts que permèton de fendre el cèdre casùt sens clàus ni electricitàt.',
      itemsList: [
        'Fèrre en L per fendre las teulètas de cèdre amb un malh de fùsta',
        'Destràl de camp e cotèl corbàt a doas màns per afìnar las pòsts e instrumènts',
        'Làma de sèga enrotlàda montàda sus un càdre de fùsta vèrda el segònd dzòrn',
        'Dos cisèls de fustarià, cotèl plegadìs de l’àvi Owen, pèira d’esmolàr e amòs'
      ],
      imageUrl: PLATES.junRoute1,
      imageAlt: 'Luke fendènt de teulètas de cèdre amb el fèrre de l’àvi Owen.'
    },
    {
      id: 'sadies-waterproof-pouch',
      carrierBadge: 'Gardàt dins el Sàc de Sadie',
      title: 'La Pòcha Estanca e els 412 Dolàrs Intactes',
      summary: 'Protèdza lors papèrs d’adùlts e las càrtas que lor salvèron la vìda.',
      itemsList: [
        '412 dolàrs d’economìas (100 % intactes al dzòrn 145)',
        'Els tres àctes de naissènsa e càrtas oficialas provànt lors dètz-e-uèit àns',
        'Càrtas topografìcas plastificàdas de Cedar Run e Kettle Range',
        'Quasèrn estanc de canzòns, troça de primièrs suènhs e tres mocadòrs de cotòn'
      ],
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Sadie desplegànt sa càrta sus la ròca amb Luke e Tessa.'
    },
    {
      id: 'tessas-shelter-kit',
      carrierBadge: 'Partedzàt entre Tessa e Luke',
      title: 'Tènda de la Primièra Nuèit, Fèrre de Fuòc e Quàtre Dzòrns de Civàda',
      summary: 'L’equipamènt leugièr que serviguèc de pònt vèrs l’autonomìa complèta.',
      itemsList: [
        'Tènda blàva e blànca per doas persònas e bàcha espessa (vengùda matelàs en octòbre)',
        'Dos sàcs de dormìr doberts en cobertòra comunàla per totes tres e doas flassàdas de làna',
        'Bàrra de fuòc, còrda, bolhidòr esmaltàt, tres tàssas d’estành e petìta bòstia de sàl (acabàda el 24 de dzulhèt)',
        'Quàtre dzòrns de civàda e mongetas sècas (acabàts el 3 de dzulhèt)'
      ],
      imageUrl: PLATES.stormQuilt,
      imageAlt: 'Tessa, Luke e Sadie jos lor cobertòra comunàla vèrs el fuòc mentre las vèstis sècan.'
    },
    {
      id: 'clearwater-guitar-and-clothes',
      carrierBadge: 'Portàt per Sadie e Vestìt el 20 de Dzùnh',
      title: 'La Guitàrra Clearwater 1974 e Lors Sòlas Vèstis de Cotòn',
      summary: 'Sens vèstis de recàmbi, prene suènh d’una sòla tenùda cada ùn rìtma lor vìda.',
      itemsList: [
        'Guitàrra acùstica Clearwater 1974 dins son estùtz (amb capodàstre e 3 còrdas de recàmbi)',
        'Luke : tricòt grìs, camìsa de flanèla olìva, pantalòn blàu e bòtas de cuèr',
        'Tessa : camìsa crèma, vèsta de tèla, pantalòn blàu, cordòn de cuèr e bòtas',
        'Sadie : tricòt raiàt, gilet bordèu, pantalòn blàu, fìl trenàt e bòtas'
      ],
      imageUrl: PLATES.dayTwoPool,
      imageAlt: 'Vèstis gitàdas sens òrdre e bòtas deslaçàdas al solèlh sus una ròca vèrs Cedar Run.'
    }
  ],

  builderKicker: 'Utìs Interactìu Story Crossroads • 3 × 3 × 3 = 27 Cabànas',
  builderHeading: 'Planificadòr de las 27 Combinasòns d’Ostàl',
  builderLead:
    'Causissètz vòstre abrìc de dzùnh, vòstre mestièr d’agòst e vòstra preparaciòn d’octòbre per vèire vòstra cabàna jos els uèit pòlces de nèu el 12 de novèmbre.',
  builderStep1Heading: '1. Causìr l’Abrìc de Dzùnh (Split 1)',
  builderStep2Heading: '2. Causìr el Mestièr d’Agòst (Split 2)',
  builderStep3Heading: '3. Causìr la Preparaciòn d’Octòbre (Split 3)',
  builderSelectedBadge: 'Vòia Causìda',
  builderChooseBadge: 'Causìr Aquèsta Opciòn',
  builderResultKickerPrefix: 'Combinasòn de Cabàna #',
  builderResultOf27: 'sus 27 Vòias Egàlas',
  builderResultHeading: 'Vòstra Cabàna jos la Primièra Nèu del 12 de Novèmbre',
  builderSnowRoofLabel: 'Abrìc e Tèit jos Uèit Pòlces de Nèu :',
  builderWinterLarderLabel: 'Provisìons d’Agòst e Bòsc :',
  builderEveningWarmthLabel: 'Confort d’Octòbre e Mùsica :',
  builderPebblePerchLabel: 'Ònt Pebble Demòra al Càld :',
  builderPebblePerchNotes: [
    'Enrotlàda dins son nìu d’escòrça de cèdre vèrs la chaminèia intèrna—abàns de daissàr sas pesàdas sus la barànda del pòrge e de s’amagàr dins el còl de flanèla de Luke.',
    'Abriguàda dins una pòcha càlda de granìt darrièr la dobla parèt d’agùlhas de mèlse—velhànt sus las avelànas e el còl càld de flanèla de Luke.',
    'Installàda sus la pèira càlda de la fònt dels àns 1930 al dessùs de l’àiga que dzèla dzamài—escotànt la guitàrra de Sadie dempuèi el còl de Luke.'
  ],
  builderStartEp1Btn: 'Començàr l’Episòdi 1 amb Aquèst Abrìc',
  builderStartEp2Btn: 'Anàr a l’Episòdi 2 (Abàns la Primièra Nèu)',

  instrumentsKicker: 'Sòn Pastoràl de 1975 • Instrumènts de Fùsta e Acùstica Naturàla',
  instrumentsHeading: 'Instrumènts, Tres Vòtzes e Acùstica de la Nèu',
  instrumentsLead:
    'Zèro electricitàt, zèro màrca—sòmament la fùsta sèca de montànha, las còrdas de brònze, tres vòtzes fratèrnàldas, el tamborìn de Pebble e el silènci de Cedar Run.',
  instrumentsPlayerLabel: 'Dzogàt Per e Acòrd :',
  instrumentsStoryLabel: 'Ròtle dins l’Istòria :',
  instrumentCards: [
    {
      id: 'clearwater-dreadnought',
      badge: 'Fondaciòn • Portàda el 20 de Dzùnh',
      name: 'La Guitàrra Clearwater 1974 de l’Àvi Owen',
      playerAndTuning: 'Sadie e Luke Bridger • Estàndard, Drop-D e Rè Dobèrt',
      constructionAndTone: 'Tàula d’avèt madùr e fòns de mogàn al sòn clàr e prigònd.',
      storyRole: 'En Drop-D durànt el dilùvi de dzulhèt, fa nàisser "Rain on Split Cedar" e atìra Pebble sus las tràus.',
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Sadie dzogànt de la guitàrra de l’àvi Owen vèrs el fuòc.'
    },
    {
      id: 'pegged-cedar-rhythm-box',
      badge: 'Talhàda el Dzòrn 35 • 24 de Dzulhèt de 2000',
      name: 'La Càissa de Percusiòn en Cèdre e Avèt de Tessa',
      playerAndTuning: 'Tessa Bridger • Bòrd Clàr e Bassa Prigònda al Pàlm',
      constructionAndTone: 'Còstats de cèdre ròdze cavilhàts e fàcia fìna d’avèt.',
      storyRole: 'Dòna un còr rìtmic al trìo e provòca la primièra respònsa tamborinàda de Pebble.',
      imageUrl: PLATES.rhythmBox,
      imageAlt: 'Luke afìnànt la càissa de percusiòn en cèdre de Tessa.'
    },
    {
      id: 'mountain-drone-dulcimer',
      badge: 'Talhàt el 18 d’Octòbre de 2000 • Split 3 Opciòn 3',
      name: 'El Dulcimèr de Montànha a Tres Còrdas en Cèdre Ròdze',
      playerAndTuning: 'Tessa Bridger • Acòrd Dobèrt Rè-La-Rè (D-A-D)',
      constructionAndTone: 'Còr de cèdre sèc amb traucs en fòrma d’agùlha de mèlse e las tres còrdas de recàmbi de l’àvi Owen.',
      storyRole: 'Emplìs la sàla càlda d’un bordonamènt cristallìn mentre Pebble s’acoconìs sus l’espàlda de Sadie.',
      imageUrl: PLATES.octDulcimer,
      imageAlt: 'Tessa dzogànt del dulcimèr en cèdre vèrs Sadie e Pebble.'
    },
    {
      id: 'three-part-sibling-harmony',
      badge: 'Dètz-e-uèit Àns a Cantàr Ensèmble',
      name: 'Armonìa a Tres Vòtzes e el Tamborìn de Pebble',
      playerAndTuning: 'Sadie (sopràn), Tessa (àlto) e Luke (baritòn)',
      constructionAndTone: 'Tres alèns tan unìts dins la pàtz dels bòscs que fòrman una sòla vòtz.',
      storyRole: 'Acompanhàts pels petìts còps de pàuta de Pebble sus la tràu càlda.',
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble sus la tràu de cèdre al dessùs dels tres musicians.'
    }
  ],
  acousticsSectionId: 'valley-acoustics',
  acousticsHeading: 'Còm el Tèmps Càmbia el Sòn de la Vàl',
  acousticsRainTitle: 'La Pluèia sus las Teulètas de Cèdre Fendùt',
  acousticsRainBody:
    'La pluèia que bàt el tèit de cèdre transfòrma tòta la cabàna en càissa acùstica càlda e apasimànta.',
  acousticsSnowTitle: 'Els Uèit Pòlces de Nèu Sens Ressòn',
  acousticsSnowBody:
    'Quànd uèit pòlces de nèu poudròsa cobrìsson cada brànca el 12 de novèmbre, tot ressòn desaparèis—daissànt lors tres vòtzes pùras coma dins un estudiò de velòs.',

  galleryKicker: 'Archìu Visuàl • 25 Plàcas Panoramìcas 16:9',
  galleryHeading: 'Escènas de Cedar Run (Dzùnh – Novèmbre de 2000)',
  galleryLead:
    'Cada imàtge es cadràt en verài 16:9 dins las montànhas sens volcàns del Bòsc de Colville, amb vèstis pausàdas naturalamènt e Pebble la ratòta a còa pelùda.',
  galleryFilterAria: 'Filtràr las illustraciòns per sasòn',
  galleryFilterAll: 'Tòtas las 25 Plàcas',
  galleryFilterJune: 'Partènsa de Dzùnh (6)',
  galleryFilterJuly: 'Dilùvi e Pebble (10)',
  galleryFilterAugust: 'Mestièrs d’Agòst (4)',
  galleryFilterOctober: 'Octòbre Dauràt (4)',
  galleryFilterSnow: 'Primièra Nèu (1)',
  galleryZoomBtn: 'Vèire en Grànd 16:9',
  galleryReadChapterBtn: 'Dobrìr el Capìtol',
  galleryCloseModalBtn: 'Tancàr',
  galleryPlates: buildGalleryPlates([
    ['20 de Dzùnh • Ep. 1, Cap. 1', 'Primièra Nuèit Darrièr la Clèda', 'Primièra nuèit de pàtz trènta-cìnc pès sus Cedar Run.', 'Luke, Tessa e Sadie vèrs el fuòc davànt lor tènda.'],
    ['21 de Dzùnh • Ep. 1, Cap. 1', 'Bành d’Àiga Viva e Vèstis Gitàdas', 'Vèstis e bòtas pausàdas sens òrdre sul granìt càld al solèlh.', 'Vèstis gitàdas sus una ròca mentre els triplèts rìson dins l’àiga esmeràlda.'],
    ['22 de Dzùnh • Ep. 1, Cap. 2', 'Escartàr la Gòrdza Inondàbla', 'Estùdi de la càrta sus la ròca nàuta abàns el primièr Crossroads.', 'Els triplèts estudiànt la càrta sus un balcòn de granìt.'],
    ['Split 1 • Opciòn 1', 'Fèndre las Teulètas de Cèdre', 'Luke fendènt el cèdre casùt mentre Tessa pàusa una nàssa de sàlze.', 'Luke fendènt de cèdre, Tessa vèrs l’àiga e Sadie bastissènt el foguièr.'],
    ['Split 1 • Opciòn 2', 'Muràr l’Abrìc de Granìt al Sud', 'Pèiras sècas empilàdas jos un surplòmb de ròca davànt las bàias.', 'Luke, Tessa e Sadie bastissènt un mùr de granìt jos la ròca.'],
    ['Split 1 • Opciòn 3', 'Tràus Nòvas sus la Fònt dels Àns 1930', ' Posàr las tràus sus las muràlhas mosidàs vèrs la fònt clàra.', 'Els triplèts posànt de tràus sus la fònt de pèira.'],
    ['3 de Dzulhèt • Opciòn 1', 'El Pòrge de Cèdre Acabàt', 'Quàtre pès de pòrge sèc trènta-cìnc pès sus la gòrdza.', 'Cabàna de cèdre acabàda amb pòrge, trùitas e guitàrra.'],
    ['3 de Dzulhèt • Opciòn 2', 'Mortièr d’Ardzìla e Bàias al Solèlh', 'Mùr sagelàt d’ardzìla grìsa mentre las amèrdzes sècan sus escòrça.', 'Luke mortairànt el mùr mentre Tessa sèca de bàias e Sadie dzòga.'],
    ['3 de Dzulhèt • Opciòn 3', 'Tèit del Còl e Bolets Dauràts', 'Tèit de cèdre acabàt vèrs els panièrs de bolets dauràts.', 'Fònt de pèira restauràda amb panièrs de bolets dauràts.'],
    ['6 de Dzulhèt • Dilùvi', 'Al Sèc jos el Pòrge de Cèdre', 'Quarànta òras de pluèia fòrta defòra e armonìa al càld.', 'Els triplèts jos una flassàda sul pòrge sèc mentre plòu fòrt.'],
    ['6 de Dzulhèt • Foguièr', 'Vèstis Fumàntas e "Rain on Split Cedar"', 'Vèstis molhàdas pendolànt sus una bàrra de cèdre mentre càntan jos lor cobertòra.', 'Vèstis sècant vèrs el fuòc mentre els tres càntan jos lor cobertòra.'],
    ['8 de Dzulhèt • La Plàdza Englotìda', 'Ònt Èra la Plàdza de Sàbla', 'Dòtze pès d’àiga furiòsa cobrissènt la plàdza escartàda en dzùnh.', 'Els triplèts sus la ròca nàuta agachànt el corrent cobrìr la gòrdza.'],
    ['8 de Dzulhèt • Vìa Lactèa', 'Cèl Estelàt Après l’Auràtge', 'La Vìa Lactèa lusènta sus els pìns lavàts per la pluèia.', 'Els triplèts sul pòrge jos la grànda Vìa Lactèa.'],
    ['24 de Dzulhèt • Dzòrn 35', 'La Càissa de Rìtme en Cèdre de Tessa', 'Luke afìna la fàcia d’avèt per donàr un sòn prigònd.', 'Luke talhànt la càissa de percusiòn de Tessa davànt Sadie.'],
    ['24 de Dzulhèt • Bacin Nòu', 'El Bacin de Granìt Escavàt pel Dilùvi', 'Vèstis gitàdas sul granìt blànc vèrs el bacin de sièis pès.', 'Vèstis gitàdas sus la ròca mentre rìson dins el bacin esmeràlda.'],
    ['24 de Dzulhèt • Pebble', 'L’Escàmbi del Còdol de Quàrtz Blànc', 'Pebble tèn el còdol blànc sus la tràu e tamborìna de la pàuta.', 'Pebble sus la tràu de cèdre tenènt un còdol blànc al dessùs dels triplèts.'],
    ['14 d’Agòst • Mestièr 1', 'Fumadòr d’Àune e Clèdas de Sàlze', 'Trùitas fumàdas e rotlèus de bàias sens un gran de sàl.', 'Luke vèrs el fumadòr en escòrça de cèdre amb Tessa e Sadie.'],
    ['14 d’Agòst • Mestièr 2', 'Cuèita dels Dòtze Pòts d’Ardzìla', 'Pòts d’ardzìla blàva sagelàts amb làusa e resìna de pìn.', 'Luke tirànt un pòt d’ardzìla cuèit del fuòc.'],
    ['14 d’Agòst • Mestièr 3', 'Sabòn de Menta e Quàtre Còrdas de Bòsc', 'Cèndre blànc filtràt vèrs el grànd abrìc de bòsc sèc.', 'Luke fendènt de bòsc vèrs Sadie e Tessa a la tremòdza de sabòn.'],
    ['14 d’Agòst • Escùma de Menta', 'Primièr Sabòn de Menta Salvàtja', 'Corònas d’escùma blànca dins el bacin luènh del corrent.', 'Els triplèts rìsent amb escùma de sabòn sus els cabèls.'],
    ['19 de Setèmbre • Ep. 2, Cap. 1', 'Primièr Dzèl e Avelànas de Pebble', 'Pebble sul punhèt de Luke vèrs tres avelànas sus sa pèira.', 'Pebble sul punhèt de flanèla de Luke vèrs sa pèira d’escàmbi.'],
    ['8 d’Octòbre • Ep. 2, Cap. 2', 'Agùlhas Dauràdas de Mèlse e Dobla Parèt', 'Sièis pòlces d’agùlhas sècas dins la parèt davànt la pòrta nòva.', 'Luke e Tessa garnissènt la dobla parèt amb agùlhas dauràdas.'],
    ['18 d’Octòbre • Mestièr 1', 'Còdols Ardènts per l’Abrìc de Vapòr', 'Luke pòrta una pèira ardènta dins la cabanòta de bành.', 'Luke portànt un còdol ardènt vèrs l’abrìc de vapòr jos Pebble.'],
    ['18 d’Octòbre • Mestièr 3', 'Dulcimèr en Cèdre e Còcas de Gratacùl', 'Tessa dzòga del dulcimèr a tres còrdas amb Pebble sus Sadie.', 'Tessa al dulcimèr, Sadie a la guitàrra amb Pebble sus l’espàlda e Luke cantànt.'],
    ['12 de Novèmbre • Primièra Nèu', 'Uèit Pòlces de Nèu e Pebble dins el Còl de Luke', 'Pesàdas minuscùlas sus la barànda e Pebble al càld jos el mentòn de Luke.', 'Els triplèts cantànt sul pòrge davànt la nèu amb Pebble dins el còl de Luke.']
  ])
};
