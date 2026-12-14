/**
 * @license MIT
 * ============================================================================
 * src/data/cedarRunEncyclopediaWorld.ts — French (CA & FR), German, Czech,
 * Classical Roman Latin & Registry for the 7 New Cedar Run Interior Pages
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL MULTILINGUAL ENCYCLOPEDIA REGISTRY):
 *   Completes all 9 RaggieSoft Consumer Network locales for our 7 new interior
 *   routes (`/about/timeline`, `/about/field-guide`, `/about/crafts`,
 *   `/about/gear`, `/crossroads/builder`, `/songbook/instruments`, `/gallery`).
 * ============================================================================
 */

import { BOOK_BASE } from './cedarRunData';
import type { LocaleCode } from './cedarRunI18nTypes';
import {
  PLATES,
  buildGalleryPlates,
  EN_US_ENCYCLOPEDIA,
  EN_GB_ENCYCLOPEDIA,
  EN_CA_ENCYCLOPEDIA,
  X_VALDAURAN_ENCYCLOPEDIA,
  type CedarRunEncyclopediaPack
} from './cedarRunEncyclopediaTypes';

/**
 * ============================================================================
 * 5. `fr-ca` & 6. `fr` — FRANÇAIS (CANADA & EUROPE)
 * ============================================================================
 */
const FR_CA_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  extraRoutes: [
    {
      path: '/about/timeline',
      navLabel: 'Chronologie',
      seoTitle: 'Chronologie de Cedar Run | Du jour 1 à la neige',
      seoDescription:
        'Suivez Luke, Tessa, Sadie et Pebble du 20 juin 2000 à travers la crue de juillet, les mélèzes dorés d’octobre et la première neige de novembre.',
      ogImage: PLATES.sepGoldCrest
    },
    {
      path: '/about/field-guide',
      navLabel: 'Guide nature',
      seoTitle: 'Guide de la forêt Colville | Arbres, baies et Pebble',
      seoDescription:
        'Découvrez les arbres, les baies sauvages, les racines et la biologie réelle du néotome à queue touffue Pebble dans la vallée de Cedar Run.',
      ogImage: PLATES.sepFrostPebble
    },
    {
      path: '/about/crafts',
      navLabel: 'Métiers des bois',
      seoTitle: 'Atelier à six mains | Métiers de survie Cedar Run',
      seoDescription:
        'Voyez comment les triplés fabriquent savon de cendre et menthe, poteries d’argile, truite fumée sans sel, laine de cèdre et étuve de vapeur.',
      ogImage: PLATES.octCedarWool
    },
    {
      path: '/about/gear',
      navLabel: 'Sacs et 412 $',
      seoTitle: 'Au-delà de la clôture | Trois sacs et 412 dollars',
      seoDescription:
        'Inspectez chaque outil de la trousse de grand-papa Owen, la pochette étanche de 412 $ de Sadie, la tente de Tessa et leurs vêtements de juin.',
      ogImage: PLATES.nightOne
    },
    {
      path: '/crossroads/builder',
      navLabel: 'Planificateur 27 voies',
      seoTitle: 'Planificateur des 27 campements | Story Crossroads',
      seoDescription:
        'Combinez votre refuge de juin, votre métier d’août et votre hivernage d’octobre pour prévisualiser votre cabane sous la neige de novembre.',
      ogImage: PLATES.octDoubleWall
    },
    {
      path: '/songbook/instruments',
      navLabel: 'Instruments et neige',
      seoTitle: 'Instruments, accords ouverts et acoustique | Cedar Run',
      seoDescription:
        'Découvrez la guitare Clearwater 1974 de grand-papa Owen, la caisse de cèdre de Tessa, le dulcimer à trois cordes et le silence de la neige.',
      ogImage: PLATES.octDulcimer
    },
    {
      path: '/gallery',
      navLabel: 'Galerie visuelle',
      seoTitle: 'Scènes de Cedar Run | 25 planches panoramiques 16:9',
      seoDescription:
        'Parcourez 25 illustrations panoramiques de Cedar Run—de la première nuit à la crue de juillet, au troc de Pebble et à la première neige.',
      ogImage: PLATES.novFirstSnow
    }
  ],

  sidebarNavTimeline: 'Chronologie (Jours 1–145)',
  sidebarNavFieldGuide: 'Arbres, garde-manger et Pebble',
  sidebarNavCrafts: 'Atelier des métiers des bois',
  sidebarNavGear: 'Trois sacs et les 412 $',
  sidebarNavBuilder: 'Planificateur (27 parcours)',
  sidebarNavInstruments: 'Instruments et acoustique',
  sidebarNavGallery: 'Galerie 16:9 (25 planches)',

  timelineKicker: 'À propos de Cedar Run • Journal chronologique (Juin – Novembre 2000)',
  timelineHeading: 'Cent quarante-cinq jours au-delà de la clôture',
  timelineLead:
    'Revivez chaque tournant des saisons depuis l’après-midi de leurs dix-huit ans jusqu’au matin feutré de novembre où huit pouces de poudreuse couvrent leur galerie de cèdre.',
  timelineFilterAria: 'Filtrer la chronologie par saison',
  timelineFilterAll: 'Toutes les étapes (8)',
  timelineFilterSummer: 'Épisode 1 : Été (Jours 1–75)',
  timelineFilterAutumn: 'Épisode 2 : Automne et neige (Jours 91–145)',
  timelineReadChapterBtn: 'Lire ce chapitre',
  timelinePebbleLabel: 'Moment de Pebble :',
  timelineEntries: [
    {
      id: 'day-01-wire',
      season: 'summer',
      dayBadge: 'Jour 1 • Épisode 1, Chapitre 1',
      dateLabel: 'Mardi 20 juin 2000',
      title: 'Dix-huit ans et cinq milles au-delà de la clôture',
      summary:
        'Mis à la porte pour avoir refusé de se séparer, Luke, Tessa et Sadie marchent cinq milles dans la forêt de Colville, écartent l’anse basse et dressent leur tente trente-cinq pieds plus haut sur le granit.',
      chapterUrl: `${BOOK_BASE}/e001/c001/p001`,
      imageUrl: PLATES.nightOne,
      imageAlt: 'Luke, Tessa et Sadie autour du feu de la première nuit devant leur tente.'
    },
    {
      id: 'day-03-footholds',
      season: 'summer',
      dayBadge: 'Jours 3–14 • Split 1 (3 refuges)',
      dateLabel: '22 juin – 3 juillet 2000',
      title: 'Trois emplacements sûrs et la fin du gruau',
      summary:
        'Lisant cinq milles carrés de pentes sur la carte de Sadie, ils bâtissent leur premier foyer sur la terrasse de cèdre, sous le surplomb de granit ou dans la source de pierre des années 1930.',
      chapterUrl: `${BOOK_BASE}/e001/c002/p001`,
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Les triplés étudiant la carte topographique sur un promontoire de granit.'
    },
    {
      id: 'day-17-deluge',
      season: 'summer',
      dayBadge: 'Jours 17–19 • Rejoin Hub #1',
      dateLabel: '6 – 8 juillet 2000',
      title: 'Quarante heures de déluge et l’anse engloutie',
      summary:
        'Au chaud sous leur toit étanche pendant que leurs vêtements sèchent, ils composent « Rain on Split Cedar »—puis voient douze pieds de torrent engloutir l’anse basse écartée en juin.',
      pebbleNote:
        'Une jeune femelle néotome sauvage à queue touffue grimpe sous leurs poutres sèches et adopte le toit et la guitare.',
      chapterUrl: `${BOOK_BASE}/e001/c005/p001`,
      imageUrl: PLATES.floodBuried,
      imageAlt: 'Les triplés sur la corniche haute observant le torrent recouvrir le fond de la gorge.'
    },
    {
      id: 'day-35-pebble',
      season: 'summer',
      dayBadge: 'Jour 35 • Épisode 1, Chapitre 6',
      dateLabel: 'Lundi 24 juillet 2000',
      title: 'La caisse rythmique en cèdre, le bassin émeraude et le nom de Pebble',
      summary:
        'Luke ajuste la caisse de percussion de Tessa, tous trois nagent dans le bassin poli de six pieds et utilisent leur dernier grain de sel sans toucher aux 412 dollars.',
      pebbleNote:
        'Troque une écaille de cône et de la menthe contre le caillou de quartz blanc de Tessa et tambourine de la patte arrière en rythme.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble sur une poutre de cèdre tenant un caillou de quartz blanc.'
    },
    {
      id: 'day-56-august',
      season: 'summer',
      dayBadge: 'Jour 56 • Split 2 (3 métiers d’août)',
      dateLabel: 'Lundi 14 août 2000',
      title: 'Abondance d’août : fumoir, four à poterie ou savon à la menthe',
      summary:
        'Six mains érigent soit un fumoir d’aulne doux, soit douze jarres d’argile cuites au feu, soit un savon de cendre et menthe avec quatre cordes de bois sec.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke soulevant une jarre d’argile cuite avec des pinces de bois.'
    },
    {
      id: 'day-75-crest',
      season: 'summer',
      dayBadge: 'Jour 75 • Finale de l’Épisode 1',
      dateLabel: 'Dimanche 3 septembre 2000',
      title: 'Trente-neuf degrés à l’aube et premier or sur la crête',
      summary:
        'Les neuf parcours d’été convergent devant la première lueur jaune des mélèzes à 5 000 pieds en chantant « Gold on the Tamarack ».',
      pebbleNote:
        'Dépose un éclat brillant de mica sur sa pierre en échange d’un morceau de baie séchée.',
      chapterUrl: `${BOOK_BASE}/e001/c008/p001`,
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Tessa, Luke et Sadie chantant à trois voix près du feu matinal.'
    },
    {
      id: 'day-91-frost',
      season: 'autumn',
      dayBadge: 'Jours 91–110 • Épisode 2, Chapitres 1–2',
      dateLabel: '19 septembre – 8 octobre 2000',
      title: 'Les noisettes de Pebble et la double paroi en aiguilles de mélèze',
      summary:
        'Après le premier gel à 27 °F, les noisettes de Pebble guident les triplés vers le vallon sud ; le 8 octobre, ils isolent une double paroi de six pouces en aiguilles dorées de mélèze.',
      pebbleNote:
        'Perchée sur le poignet de flanelle de Luke à l’aube, elle déménage son caillou blanc près de la cheminée intérieure.',
      chapterUrl: `${BOOK_BASE}/e002/c001/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke et Tessa tassant des aiguilles dorées de mélèze dans la double paroi de cèdre.'
    },
    {
      id: 'day-145-snow',
      season: 'autumn',
      dayBadge: 'Jours 120–145 • Split 3 et Première neige',
      dateLabel: '18 octobre – 12 novembre 2000',
      title: 'Hivernage d’octobre et huit pouces de neige silencieuse',
      summary:
        'Les vingt-sept parcours s’unissent le 12 novembre devant huit pouces de poudreuse en chantant sur la galerie sèche dans un silence sans écho.',
      pebbleNote:
        'Laisse ses petites empreintes sur la rambarde enneigée avant de se blottir dans le col de flanelle chaud de Luke.',
      chapterUrl: `${BOOK_BASE}/e002/c005/p001`,
      imageUrl: PLATES.novFirstSnow,
      imageAlt: 'Tessa, Luke et Sadie chantant sur la galerie sèche devant la neige avec Pebble dans le col de Luke.'
    }
  ],

  fieldGuideKicker: 'À propos de Cedar Run • Écologie et guide naturaliste de Colville',
  fieldGuideHeading: 'Arbres, garde-manger sauvage et biologie de Pebble',
  fieldGuideLead:
    'Tout ce que Luke, Tessa et Sadie bâtissent et récoltent provient des vallées granitiques sans volcans de la forêt nationale de Colville, prélevé sur du bois mort chablis et des buissons renouvelables.',
  fieldGuideTreesId: 'homestead-trees',
  fieldGuideTreesHeading: 'Les quatre arbres bâtisseurs de Cedar Run',
  fieldGuideTreesLead: 'Sans jamais abattre un arbre vivant, quatre essences locales comblent presque chaque besoin :',
  fieldGuideTrees: [
    {
      id: 'western-red-cedar',
      badge: 'Toit, murs et fibre douce',
      name: 'Thuya géant (Cèdre rouge de l’Ouest)',
      latinOrLocalName: 'Thuja plicata • Géants chablis',
      summary: 'Bois imputrescible au fil droit qui se fend net au départoir de grand-papa Owen.',
      homesteadUseLabel: 'Usage au camp :',
      homesteadUse: 'Bardeaux, planches, caisse rythmique, dulcimer à trois cordes et fibre interne douce pour mocassins.'
    },
    {
      id: 'western-larch',
      badge: 'Isolant gratuit et feu propre',
      name: 'Mélèze occidental (Tamarack)',
      latinOrLocalName: 'Larix occidentalis • Conifère à aiguilles caduques',
      summary: 'Devient jaune miel en octobre et tapisse le sol d’aiguilles sèches.',
      homesteadUseLabel: 'Usage au camp :',
      homesteadUse: 'Remplit la double paroi de six pouces et le matelas tout en offrant un bois de chauffage ardent et sans fumée.'
    },
    {
      id: 'ponderosa-pine',
      badge: 'Résine imperméable',
      name: 'Pin ponderosa',
      latinOrLocalName: 'Pinus ponderosa • Terrasses ensoleillées',
      summary: 'Grands pins cuivrés au parfum de vanille produisant une résine ambrée.',
      homesteadUseLabel: 'Usage au camp :',
      homesteadUse: 'Scelle les jarres d’argile, colle la lutherie et imperméabilise les bottes de cuir.'
    },
    {
      id: 'red-alder',
      badge: 'Fumée douce et cendre à savon',
      name: 'Aulne rouge et saule des ruisseaux',
      latinOrLocalName: 'Alnus rubra & Cornus sericea • Berges',
      summary: 'Feuillus riverains bordant les gravières de Cedar Run.',
      homesteadUseLabel: 'Usage au camp :',
      homesteadUse: 'Fume la truite sans sel, donne la cendre blanche du savon à la menthe et tresse les nasses.'
    }
  ],
  fieldGuidePantryId: 'wild-pantry',
  fieldGuidePantryHeading: 'Le garde-manger sauvage au fil des saisons',
  fieldGuidePantryLead: 'Une fois le gruau et le sel terminés au jour 35, quatre piliers nourrissent l’hiver :',
  fieldGuidePantry: [
    {
      id: 'cutthroat-brook-trout',
      badge: 'Protéines et huile à cuir',
      name: 'Truites fardées et ombles de fontaine',
      latinOrLocalName: 'Bassins granitiques froids',
      summary: 'Capturées passivement dans les nasses de saule tressées par Tessa.',
      homesteadUseLabel: 'Rôle alimentaire :',
      homesteadUse: 'Grillées au foyer, fumées à l’aulne pour l’hiver et huile utilisée pour cirer les bottes.'
    },
    {
      id: 'huckleberry-thimbleberry',
      badge: 'Récolte d’été au soleil',
      name: 'Airelles de montagne, amélanches et ronces odorantes',
      latinOrLocalName: 'Pentes sud ensoleillées',
      summary: 'Cinq acres de baies pourpres et vermeilles mûrissant en plein été.',
      homesteadUseLabel: 'Rôle alimentaire :',
      homesteadUse: 'Séchées au soleil en dix-huit rouleaux de cuir de fruits pour l’hiver.'
    },
    {
      id: 'camas-biscuitroot',
      badge: 'Féculents sauvages',
      name: 'Bulbes de camas bleu, lomatium et oignons sauvages',
      latinOrLocalName: 'Prés rocheux identifiés en fleur',
      summary: 'Récoltés avec soin pour préserver la repousse du printemps suivant.',
      homesteadUseLabel: 'Rôle alimentaire :',
      homesteadUse: 'Rôtis longuement sous la braise ou moulus en farine nourrissante.'
    },
    {
      id: 'hazelnuts-rosehips',
      badge: 'Découverte givrée de Pebble',
      name: 'Noisettes à bec et cynorrhodons adoucis par le gel',
      latinOrLocalName: 'Corylus cornuta & Rosa woodsii',
      summary: 'Révélés par les trois noisettes déposées par Pebble le 19 septembre.',
      homesteadUseLabel: 'Rôle alimentaire :',
      homesteadUse: 'Quatorze livres de noisettes, tisane riche en vitamine C et vingt galettes d’hiver.'
    }
  ],
  fieldGuideWoodratId: 'pebble-biology',
  fieldGuideWoodratKicker: 'Zoologie réelle du comté de Ferry • Neotoma cinerea',
  fieldGuideWoodratHeading: 'Pourquoi une femelle néotome à queue touffue est la colocataire idéale',
  fieldGuideWoodratLead: 'Le néotome des montagnes ressemble à un petit chinchilla-écureuil propre et curieux :',
  fieldGuideWoodratFacts: [
    {
      title: 'Fourrure de chinchilla, oreilles rondes et queue d’écureuil',
      detail: 'Pelage gris-cannelle soyeux, grandes oreilles veloutées, pattes blanches et queue touffue.'
    },
    {
      title: 'Ventre blanc immaculé = femelle sans aucune odeur',
      detail: 'Les mâles adultes ont une glande ventrale musquée ambrée ; les femelles comme Pebble ont un ventre blanc neige totalement inodore.'
    },
    {
      title: 'Gardienne solitaire des poutres',
      detail: 'Chaque néotome défend seul son nid—Pebble éloigne naturellement les souris de l’abri.'
    },
    {
      title: 'Troc d’objets brillants et tambourinage de patte',
      detail: 'Célèbre pour échanger écailles de cône et noisettes contre des cailloux blancs et tambouriner du pied arrière sur le bois sec.'
    },
    {
      title: 'Liberté sauvage et fidélité au foyer',
      detail: 'Jamais enfermée ; zéro reproduction d’automne ou d’hiver, et au printemps la femelle conserve son nid permanent.'
    }
  ],
  fieldGuideWoodratImgAlt: 'Pebble sur le poignet de flanelle de Luke grignotant une noisette.',
  fieldGuideWoodratCaption: 'Sauvage, sans odeur, solitaire et attachée à ses trois humains musiciens.',

  craftsKicker: 'À propos de Cedar Run • Ingénierie forestière à six mains',
  craftsHeading: 'L’atelier des métiers de Cedar Run',
  craftsLead: 'Chaque ouvrage résout un défi concret—la fin du sel, l’humidité d’automne ou le ruisseau à 38 °F.',
  craftsProblemLabel: 'Défi sauvage résolu :',
  craftsMethodLabel: 'Matériaux et méthode à six mains :',
  craftsReadBtn: 'Lire ce métier dans le livre',
  craftCards: [
    {
      id: 'salt-free-alder-smoking',
      badge: 'Métier d’août 1 • Épisode 1, Chapitre 7',
      title: 'Fumoir froid à tranchée de pierre et claies de saule',
      problemSolved: 'Conserver truites et baies pour l’hiver sans un seul grain de sel.',
      materialsAndMethod: 'Une tranchée couverte de pierres dirige la fumée douce d’aulne dans un tipi d’écorce de cèdre durant trente-six heures.',
      chapterUrl: `${BOOK_BASE}/paths/alder-smokehouse-and-weir/e001/c007/p001`,
      imageUrl: PLATES.augCraft1,
      imageAlt: 'Luke réglant le foyer du fumoir en écorce de cèdre près de Tessa et Sadie.'
    },
    {
      id: 'flood-clay-kiln',
      badge: 'Métier d’août 2 • Épisode 1, Chapitre 7',
      title: 'Douze jarres d’argile glaciaire et couvercles d’ardoise',
      problemSolved: 'Protéger bulbes, oignons et noisettes de toute humidité.',
      materialsAndMethod: 'L’argile bleue dégagée par la crue est dégraissée au sable de granit, cuite au feu et scellée à la résine.',
      chapterUrl: `${BOOK_BASE}/paths/creek-clay-kiln-and-root-cellar/e001/c007/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke retirant une jarre d’argile cuite des braises.'
    },
    {
      id: 'wood-ash-mint-soap',
      badge: 'Métier d’août 3 • Épisode 1, Chapitre 7',
      title: 'Savon doux à la cendre d’aulne et menthe sauvage',
      problemSolved: 'Laver leurs uniques vêtements de coton sans polluer le ruisseau.',
      materialsAndMethod: 'La cendre blanche filtrée dans une trémie de cèdre mijote avec graisse, résine de pin et menthe fraîche.',
      chapterUrl: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001`,
      imageUrl: PLATES.augCraft3,
      imageAlt: 'Sadie et Tessa filtrant la cendre blanche devant l’abri à bois de quatre cordes.'
    },
    {
      id: 'hot-stone-steam-alcove',
      badge: 'Métier d’octobre 1 • Épisode 2, Chapitre 3',
      title: 'L’étuve de vapeur à 88 °F en cèdre fendu',
      problemSolved: 'Se laver au chaud et rincer le linge quand l’eau descend à 38 °F.',
      materialsAndMethod: 'Douze galets secs de granit chauffés au feu sont arrosés d’eau chaude à la menthe et au cèdre.',
      chapterUrl: `${BOOK_BASE}/paths/hot-stone-cedar-bathhouse/e002/c003/p001`,
      imageUrl: PLATES.octSteamExt,
      imageAlt: 'Luke portant un galet ardent vers l’étuve de cèdre sous le regard de Pebble.'
    },
    {
      id: 'beaten-cedar-bark-wool',
      badge: 'Métier d’octobre 2 • Épisode 2, Chapitre 3',
      title: 'Laine d’écorce de cèdre, mocassins et couchette de quenouille',
      problemSolved: 'Doubler la chaleur des habits d’été et des bottes sans dépenser un sou des 412 $.',
      materialsAndMethod: 'L’écorce interne du cèdre chablis est battue en fibre douce et matelassée avec le duvet blanc de quenouille.',
      chapterUrl: `${BOOK_BASE}/paths/cedar-bark-winter-gear-and-loft/e002/c003/p001`,
      imageUrl: PLATES.octCedarWool,
      imageAlt: 'Tessa battant l’écorce de cèdre, Sadie cousant un mocassin et Pebble tenant du duvet blanc.'
    },
    {
      id: 'tamarack-double-wall',
      badge: 'Tronc commun d’octobre • Épisode 2, Chapitre 2',
      title: 'Double paroi en aiguilles dorées de mélèze et cheminée intérieure',
      problemSolved: 'Maintenir 70 °F à l’intérieur quand la nuit tombe à 24 °F dehors.',
      materialsAndMethod: 'Six pouces d’aiguilles sèches de mélèze entre deux parois de cèdre derrière une lourde porte à loquet.',
      chapterUrl: `${BOOK_BASE}/e002/c002/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke et Tessa garnissant la double paroi d’aiguilles dorées de mélèze.'
    }
  ],

  gearKicker: 'À propos de Cedar Run • Inventaire du départ (20 juin 2000)',
  gearHeading: 'Au-delà de la clôture barbelée : trois sacs et 412 dollars',
  gearLead:
    'Tout ce qu’ils ont emporté le jour de leurs dix-huit ans tenait sur trois épaules—zéro poêle en fonte, zéro lanterne en verre et 412 dollars toujours intacts sous la neige.',
  gearContentsHeading: 'Contenu exact emporté :',
  gearCards: [
    {
      id: 'owens-tool-roll',
      carrierBadge: 'Porté dans le sac de Luke',
      title: 'Le rouleau d’outils en toile cirée de grand-papa Owen Sawyer',
      summary: 'Des lames d’acier affûtées permettant de fendre le cèdre chablis sans clous ni électricité.',
      itemsList: [
        'Départoir en acier en L (frappé au maillet de bois pour fendre bardeaux et planches de cèdre)',
        'Hachette à manche d’hickory et plane à deux poignées (pour écorcer et affiner les tables d’harmonie)',
        'Lame de scie suédoise enroulée de 24 pouces montée sur un cadre en bois vert dès le jour 2',
        'Deux ciseaux à mortaiser, canif pliant de grand-papa Owen, pierre à aiguiser, alêne et hameçons'
      ],
      imageUrl: PLATES.junRoute1,
      imageAlt: 'Luke fendant des bardeaux de cèdre au départoir de grand-papa Owen.'
    },
    {
      id: 'sadies-waterproof-pouch',
      carrierBadge: 'Gardé dans le sac de Sadie',
      title: 'La pochette étanche et les 412 dollars intacts',
      summary: 'Protège leurs papiers d’adultes majeurs et les cartes topographiques qui ont sauvé leur vie.',
      itemsList: [
        '412 dollars d’économies (100 % intacts au jour 145)',
        'Les trois certificats de naissance et cartes officielles prouvant leurs dix-huit ans',
        'Cartes topographiques plastifiées de Cedar Run et de Kettle Range',
        'Carnet étanche de chansons, trousse de premiers soins et trois foulards de coton'
      ],
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Sadie dépliant sa carte sur le granit avec Luke et Tessa.'
    },
    {
      id: 'tessas-shelter-kit',
      carrierBadge: 'Réparti entre Tessa et Luke',
      title: 'Tente du premier soir, pierre à feu et quatre jours de gruau',
      summary: 'L’équipement de randonnée léger devenu le pont vers l’autonomie complète.',
      itemsList: [
        'Tente dôme bleue et blanche à deux places et bâche épaisse (transformée en enveloppe de matelas en octobre)',
        'Deux sacs de couchage ouverts en grand couvre-lit commun pour trois et deux couvertures de laine',
        'Tige à étincelles, corde tressée, bouilloire émaillée, trois tasses et petite boîte de sel (finie le 24 juillet)',
        'Quatre jours de flocons d’avoine et haricots secs (terminés le 3 juillet)'
      ],
      imageUrl: PLATES.stormQuilt,
      imageAlt: 'Tessa, Luke et Sadie blottis sous leur couverture commune devant le feu.'
    },
    {
      id: 'clearwater-guitar-and-clothes',
      carrierBadge: 'Porté par Sadie et vêtu le 20 juin',
      title: 'La guitare Clearwater 1974 et leurs uniques tenues de coton',
      summary: 'Sans habits de rechange, prendre soin d’une seule tenue chacun rythme chaque journée.',
      itemsList: [
        'Guitare acoustique Clearwater 1974 dans son étui rigide (avec capodastre, diapason et 3 cordes de rechange)',
        'Luke : t-shirt gris, chemise de flanelle olive, jean et bottes de travail en cuir lacées',
        'Tessa : henley crème, veste utilitaire en toile beige, jean, cordon de cuir et bottes',
        'Sadie : chandail rayé marine et blanc, cardigan bordeaux, jean, bracelet tissé et bottes'
      ],
      imageUrl: PLATES.dayTwoPool,
      imageAlt: 'Vêtements jetés au sec et bottes délacées sur un rocher au soleil près de Cedar Run.'
    }
  ],

  builderKicker: 'Outil interactif Story Crossroads • 3 × 3 × 3 = 27 parcours',
  builderHeading: 'Planificateur des 27 combinaisons de campement',
  builderLead:
    'Choisissez votre refuge de juin, votre métier d’août et votre chantier d’octobre pour découvrir votre foyer sous les huit pouces de neige du 12 novembre.',
  builderStep1Heading: '1. Choisir le refuge de juin (Split 1)',
  builderStep2Heading: '2. Choisir le métier d’août (Split 2)',
  builderStep3Heading: '3. Choisir l’hivernage d’octobre (Split 3)',
  builderSelectedBadge: 'Parcours choisi',
  builderChooseBadge: 'Choisir cette option',
  builderResultKickerPrefix: 'Combinaison de campement #',
  builderResultOf27: 'sur 27 parcours équitables',
  builderResultHeading: 'Votre foyer au matin de la première neige (12 novembre)',
  builderSnowRoofLabel: 'Abri et toit sous huit pouces de neige :',
  builderWinterLarderLabel: 'Réserves d’août et bois sec :',
  builderEveningWarmthLabel: 'Confort d’octobre et musique au foyer :',
  builderPebblePerchLabel: 'Où Pebble reste bien au chaud :',
  builderPebblePerchNotes: [
    'Pelotonnée dans sa coupe d’écorce de cèdre près du conduit intérieur en pierre—avant de laisser ses empreintes sur la rambarde enneigée et de plonger dans le col de flanelle de Luke.',
    'Blottie dans une niche chaude du granit derrière la double paroi en aiguilles de mélèze—veillant sur les noisettes et le col chaud de flanelle de Luke.',
    'Installée au-dessus du linteau en pierre des années 1930 près de la source intérieure libre de glace—écoutant la guitare de Sadie depuis le col de Luke.'
  ],
  builderStartEp1Btn: 'Commencer l’Épisode 1 avec ce refuge',
  builderStartEp2Btn: 'Passer à l’Épisode 2 (Avant la première neige)',

  instrumentsKicker: 'Son pastoral de 1975 • Instruments de bois et acoustique naturelle',
  instrumentsHeading: 'Instruments, harmonies à trois voix et acoustique de la neige',
  instrumentsLead:
    'Zéro électricité, zéro logo—seulement le bois sec des montagnes, trois cordes de bronze, trois voix fraternelles, la patte rythmique de Pebble et le silence de Cedar Run.',
  instrumentsPlayerLabel: 'Joué par et accordage :',
  instrumentsStoryLabel: 'Rôle dans l’histoire :',
  instrumentCards: [
    {
      id: 'clearwater-dreadnought',
      badge: 'Fondation • Emportée le 20 juin',
      name: 'La guitare Clearwater 1974 de grand-papa Owen',
      playerAndTuning: 'Sadie et Luke Bridger • Standard, Drop-D et Ré ouvert',
      constructionAndTone: 'Table d’épinette vieillie et caisse d’acajou aux basses profondes et arpèges limpides.',
      storyRole: 'Accordée en ré grave durant le déluge de juillet, elle fait naître « Rain on Split Cedar » et attire Pebble.',
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Sadie jouant de la guitare de grand-papa Owen près du feu matinal.'
    },
    {
      id: 'pegged-cedar-rhythm-box',
      badge: 'Sculptée au jour 35 • 24 juillet 2000',
      name: 'La caisse de percussion en cèdre et épinette de Tessa',
      playerAndTuning: 'Tessa Bridger • Claquement clair au bord et basse ronde à la paume',
      constructionAndTone: 'Parois de cèdre rouge chevillées et plaque avant fine en épinette.',
      storyRole: 'Donne une pulsation chaleureuse au trio et déclenche la réponse tambourinée de Pebble.',
      imageUrl: PLATES.rhythmBox,
      imageAlt: 'Luke affinant la caisse de percussion en cèdre de Tessa.'
    },
    {
      id: 'mountain-drone-dulcimer',
      badge: 'Sculpté le 18 octobre 2000 • Split 3 Option 3',
      name: 'Le dulcimer bourdon à trois cordes en cèdre rouge',
      playerAndTuning: 'Tessa Bridger • Accord ouvert Ré-La-Ré (D-A-D)',
      constructionAndTone: 'Cœur de cèdre sec percé d’ouïes en aiguille de mélèze et monté avec les trois cordes de rechange de grand-papa Owen.',
      storyRole: 'Emplit la pièce chauffée d’un bourdon cristallin pendant que Pebble se perche sur l’épaule de Sadie.',
      imageUrl: PLATES.octDulcimer,
      imageAlt: 'Tessa jouant du dulcimer en cèdre à côté de Sadie et Pebble.'
    },
    {
      id: 'three-part-sibling-harmony',
      badge: 'Dix-huit ans à chanter d’un seul souffle',
      name: 'Harmonie fraternelle à trois voix et tambourinage de Pebble',
      playerAndTuning: 'Sadie (soprano), Tessa (alto) et Luke (baryton)',
      constructionAndTone: 'Trois respirations fondues en une seule voix dans la paix retrouvée.',
      storyRole: 'Ponctuées par les petits coups de patte arrière de Pebble sur la poutre chaude.',
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble perchée sur la poutre de cèdre au-dessus des trois musiciens.'
    }
  ],
  acousticsSectionId: 'valley-acoustics',
  acousticsHeading: 'Comment la météo transforme le son de la vallée',
  acousticsRainTitle: 'Pluie de montagne sur bardeaux de cèdre fendu',
  acousticsRainBody: 'L’averse tambourinant sur le toit de cèdre transforme toute la cabane en caisse de résonance chaleureuse.',
  acousticsSnowTitle: 'Huit pouces de poudreuse sans aucun écho',
  acousticsSnowBody: 'Quand huit pouces de neige couvrent chaque branche le 12 novembre, tout écho rocheux disparaît—laissant leurs voix intimes comme dans un studio feutré.',

  galleryKicker: 'Archives visuelles • 25 planches panoramiques 16:9',
  galleryHeading: 'Scènes de Cedar Run (Juin – Novembre 2000)',
  galleryLead: 'Chaque illustration est cadrée en vrai format panoramique 16:9 dans la forêt sans volcans de Colville, avec habits posés au naturel et Pebble la néotome à queue touffue.',
  galleryFilterAria: 'Filtrer les illustrations par saison',
  galleryFilterAll: 'Les 25 planches',
  galleryFilterJune: 'Départ de juin (6)',
  galleryFilterJuly: 'Crue et Pebble (10)',
  galleryFilterAugust: 'Métiers d’août (4)',
  galleryFilterOctober: 'Octobre doré (4)',
  galleryFilterSnow: 'Première neige (1)',
  galleryZoomBtn: 'Agrandir en 16:9',
  galleryReadChapterBtn: 'Ouvrir le chapitre',
  galleryCloseModalBtn: 'Fermer l’aperçu',
  galleryPlates: buildGalleryPlates([
    ['20 juin • Ép. 1, Ch. 1', 'Première nuit au-delà de la clôture', 'Première soirée sans cris trente-cinq pieds au-dessus de Cedar Run.', 'Luke, Tessa et Sadie autour du feu devant leur tente dôme.'],
    ['21 juin • Ép. 1, Ch. 1', 'Bain d’eau vive et vêtements jetés au sec', 'Jeans, chemises et bottes délacées posés en vrac sur le granit chaud.', 'Vêtements jetés sur un rocher pendant que les triplés rient dans l’eau émeraude.'],
    ['22 juin • Ép. 1, Ch. 2', 'Écarter le goulet inondable', 'Lecture de la carte sur la corniche avant le premier carrefour.', 'Les triplés étudiant la carte sur un promontoire rocheux.'],
    ['Split 1 • Refuge 1', 'Fendre les bardeaux de cèdre rouge', 'Luke fendant le cèdre chablis pendant que Tessa pose une nasse.', 'Luke fendant du cèdre, Tessa au bord de l’eau et Sadie bâtissant l’âtre.'],
    ['Split 1 • Refuge 2', 'Murer le surplomb de granit plein sud', 'Pierres sèches empilées sous douze pieds de plafond rocheux.', 'Les triplés montant un mur de granit sous le surplomb rocheux.'],
    ['Split 1 • Refuge 3', 'Chevrons neufs sur la source des années 1930', 'Pose des chevrons au-dessus des vieux murs moussus et de la source claire.', 'Les triplés posant des chevrons sur la source en pierre.'],
    ['3 juillet • Refuge 1', 'La galerie de cèdre achevée', 'Quatre pieds de galerie couverte trente-cinq pieds au-dessus de la gorge.', 'Cabane de cèdre achevée avec truites sur le feu et guitare.'],
    ['3 juillet • Refuge 2', 'Mortier d’argile et bleuets au soleil', 'Mur scellé d’argile grise pendant que les baies sèchent sur écorce.', 'Luke jointoyant le mur pendant que Tessa sèche des baies.'],
    ['3 juillet • Refuge 3', 'Toit du col et chanterelles dorées', 'Bardeaux de cèdre terminés près des paniers de chanterelles.', 'Source de pierre restaurée avec paniers de chanterelles dorées.'],
    ['6 juillet • Déluge', 'Au sec sous l’auvent de cèdre', 'Quarante heures de pluie battante dehors et harmonie au chaud.', 'Les triplés sous une couverture sur la galerie sèche sous l’averse.'],
    ['6 juillet • Intérieur', 'Jeans fumants et « Rain on Split Cedar »', 'Vêtements trempés séchant sur une perche de cèdre pendant qu’ils chantent sous leur couverture.', 'Habits humides séchant près de l’âtre pendant que les trois chantent sous leur couette.'],
    ['8 juillet • L’anse engloutie', 'Là où se trouvait la plage de sable', 'Douze pieds de torrent brun engloutissant l’anse écartée en juin.', 'Les triplés sur la falaise observant la crue engloutir la gorge.'],
    ['8 juillet • Minuit étoilé', 'La Voie lactée au-dessus des pins lavés', 'Ciel nocturne limpide après la tempête pour « River of Stars ».', 'Les triplés sur la galerie sous l’arche lumineuse de la Voie lactée.'],
    ['24 juillet • Jour 35', 'La caisse rythmique en cèdre de Tessa', 'Luke affine la table d’épinette au couteau à planer.', 'Luke sculptant la caisse de percussion de Tessa devant Sadie.'],
    ['24 juillet • Bassin sculpté', 'Le bassin de granit poli par la crue', 'Habits froissés et bottes posés sur le granit blanc au bord de l’eau.', 'Habits posés en tas sur le granit pendant qu’ils nagent dans le bassin émeraude.'],
    ['24 juillet • Troc de Pebble', 'Une écaille de cône contre le quartz blanc', 'Pebble tient le caillou blanc sur la poutre et tambourine de la patte.', 'Pebble perchée sur la poutre de cèdre tenant un caillou blanc au-dessus des triplés.'],
    ['14 août • Métier 1', 'Fumoir d’aulne doux et claies de saule', 'Truites fumées et rouleaux de fruits séchés sans sel.', 'Luke devant le fumoir d’écorce près de Tessa et Sadie.'],
    ['14 août • Métier 2', 'Cuisson des douze jarres d’argile', 'Pots d’argile glaciaire scellés sous couvercles d’ardoise et résine.', 'Luke retirant une jarre d’argile cuite du foyer.'],
    ['14 août • Métier 3', 'Savon à la menthe et quatre cordes de bois', 'Lessive de cendre blanche devant le grand abri de mélèze sec.', 'Luke fendant du bois près de Sadie et Tessa à la trémie à cendre.'],
    ['14 août • Mousse de menthe', 'Premier essai du savon à la menthe sauvage', 'Couronnes de mousse blanche dans la vasque loin du ruisseau.', 'Les triplés riant avec de la mousse de savon sur les cheveux.'],
    ['19 septembre • Ép. 2, Ch. 1', 'Premier gel à 27 °F et noisettes de Pebble', 'Pebble sur le poignet de Luke près de trois noisettes sauvages.', 'Pebble perchée sur le poignet de flanelle de Luke près de sa pierre à troc.'],
    ['8 octobre • Ép. 2, Ch. 2', 'Aiguilles dorées de mélèze et double paroi', 'Six pouces d’aiguilles sèches tassées derrière les planches de cèdre.', 'Luke et Tessa isolant la double paroi avec des aiguilles dorées.'],
    ['18 octobre • Métier 1', 'Galets ardents pour l’étuve de cèdre', 'Luke porte un galet brûlant vers l’étuve sous le regard de Pebble.', 'Luke portant un galet ardent vers le pavillon de vapeur sous Pebble.'],
    ['18 octobre • Métier 3', 'Dulcimer en cèdre et galettes d’églantier', 'Tessa joue du dulcimer à trois cordes avec Pebble sur l’épaule de Sadie.', 'Tessa au dulcimer, Sadie à la guitare avec Pebble sur l’épaule et Luke au chant.'],
    ['12 novembre • Première neige', 'Huit pouces de poudreuse et Pebble dans le col de Luke', 'Petites traces sur la rambarde et Pebble au chaud sous le menton de Luke.', 'Les triplés chantant sur la galerie sèche devant la neige avec Pebble dans le col de Luke.']
  ])
};

const FR_FR_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  ...FR_CA_ENCYCLOPEDIA
};

/**
 * ============================================================================
 * 7. `de` — DEUTSCH
 * ============================================================================
 */
const DE_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  extraRoutes: [
    {
      path: '/about/timeline',
      navLabel: 'Chronik',
      seoTitle: 'Cedar-Run-Chronik | Von Tag 1 bis zum ersten Schnee',
      seoDescription:
        'Begleiten Sie Luke, Tessa, Sadie und Pebble vom 20. Juni 2000 durch die Juli-Sturzflut und goldene Lärchen bis zum ersten Novemberschnee.',
      ogImage: PLATES.sepGoldCrest
    },
    {
      path: '/about/field-guide',
      navLabel: 'Naturführer',
      seoTitle: 'Colville-Naturführer | Bäume, Wildvorrat & Pebble',
      seoDescription:
        'Entdecken Sie die Bäume, Wildbeeren, Wurzeln und die echte Buschschwanzratten-Biologie hinter dem unberührten Refugium am Cedar Run.',
      ogImage: PLATES.sepFrostPebble
    },
    {
      path: '/about/crafts',
      navLabel: 'Waldhandwerk',
      seoTitle: 'Werkstatt für sechs Hände | Cedar-Run-Handwerk',
      seoDescription:
        'Wie die Drillinge Asche-Minz-Seife, Tonkrüge, salzfreien Räucherfisch, weiches Zedernvlies und eine Heißstein-Dampfstube herstellen.',
      ogImage: PLATES.octCedarWool
    },
    {
      path: '/about/gear',
      navLabel: 'Rucksäcke & 412 $',
      seoTitle: 'Über den Zaun getragen | Drei Rucksäcke & 412 Dollar',
      seoDescription:
        'Alle Werkzeuge aus Großvater Owens Wachstuchrolle, Sadies wasserdichte 412-Dollar-Tasche, Tessas Zelt und ihre einzige Sommerkleidung.',
      ogImage: PLATES.nightOne
    },
    {
      path: '/crossroads/builder',
      navLabel: '27-Wege-Planer',
      seoTitle: '27-Hütten-Kombinationsplaner | Story Crossroads',
      seoDescription:
        'Kombinieren Sie Juni-Standort, August-Handwerk und Oktober-Winterbau zu Ihrer persönlichen verschneiten Novemberhütte am Cedar Run.',
      ogImage: PLATES.octDoubleWall
    },
    {
      path: '/songbook/instruments',
      navLabel: 'Instrumente & Klang',
      seoTitle: 'Instrumente, Bordunklang & Schneeakustik | Cedar Run',
      seoDescription:
        'Großvater Owens Clearwater-Gitarre von 1974, Tessas Zedern-Rhythmuskiste, das dreisaitige Berg-Dulcimer und der echofreie Pulverschnee.',
      ogImage: PLATES.octDulcimer
    },
    {
      path: '/gallery',
      navLabel: 'Bildergalerie',
      seoTitle: 'Szenen aus Cedar Run | 25 Breitbild-Tafeln (16:9)',
      seoDescription:
        'Durchstöbern Sie 25 Breitbild-Illustrationen aus Cedar Run—von der ersten Nacht über die Flut und Pebbles Quarztausch bis zum ersten Schnee.',
      ogImage: PLATES.novFirstSnow
    }
  ],

  sidebarNavTimeline: 'Chronik (Tage 1–145)',
  sidebarNavFieldGuide: 'Bäume, Wildvorrat & Pebble',
  sidebarNavCrafts: 'Werkstatt des Waldhandwerks',
  sidebarNavGear: 'Drei Rucksäcke & die 412 $',
  sidebarNavBuilder: '27-Wege-Hüttenplaner',
  sidebarNavInstruments: 'Instrumente & Schneeakustik',
  sidebarNavGallery: '16:9-Galerie (25 Tafeln)',

  timelineKicker: 'Über Cedar Run • Chronologisches Tagebuch (Juni – November 2000)',
  timelineHeading: 'Hundertfünfundvierzig Tage jenseits des Grenzzauns',
  timelineLead:
    'Verfolgen Sie jeden Wendepunkt vom Nachmittag ihres achtzehnten Geburtstags bis zum lautlosen Novembermorgen unter zwanzig Zentimetern Pulverschnee.',
  timelineFilterAria: 'Chronik nach Jahreszeit filtern',
  timelineFilterAll: 'Alle Meilensteine (8)',
  timelineFilterSummer: 'Episode 1: Sommer (Tage 1–75)',
  timelineFilterAutumn: 'Episode 2: Herbst & Schnee (Tage 91–145)',
  timelineReadChapterBtn: 'Passendes Kapitel lesen',
  timelinePebbleLabel: 'Pebbles Moment:',
  timelineEntries: [
    {
      id: 'day-01-wire',
      season: 'summer',
      dayBadge: 'Tag 1 • Episode 1, Kapitel 1',
      dateLabel: 'Dienstag, 20. Juni 2000',
      title: 'Achtzehnter Geburtstag & fünf Meilen hinter dem Zaun',
      summary:
        'Vor die Tür gesetzt, weil sie zusammenbleiben wollen, wandern Luke, Tessa und Sadie fünf Meilen in den Colville National Forest, meiden die tiefe Sandbucht und zelten 35 Fuß höher auf Granitfels.',
      chapterUrl: `${BOOK_BASE}/e001/c001/p001`,
      imageUrl: PLATES.nightOne,
      imageAlt: 'Luke, Tessa und Sadie am Lagerfeuer der ersten Nacht neben ihrem Kuppelzelt.'
    },
    {
      id: 'day-03-footholds',
      season: 'summer',
      dayBadge: 'Tage 3–14 • Split 1 (3 Standorte)',
      dateLabel: '22. Juni – 3. Juli 2000',
      title: 'Drei sichere Standorte & die letzten Haferflocken',
      summary:
        'Anhand von Sadies Karte schließen sie die Flutrinne endgültig aus und errichten ihr erstes festes Zuhause auf der Zedernterrasse, unter dem Granitüberhang oder im Quellhaus von 1930.',
      chapterUrl: `${BOOK_BASE}/e001/c002/p001`,
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Die Drillinge beim Kartenstudium auf einem hohen Granitfelsen.'
    },
    {
      id: 'day-17-deluge',
      season: 'summer',
      dayBadge: 'Tage 17–19 • Rejoin Hub #1',
      dateLabel: '6. – 8. Juli 2000',
      title: 'Vierzig Stunden Sturzflut & die begrabene Sandbucht',
      summary:
        'Warm unter ihrem dichten Dach schreiben sie „Rain on Split Cedar“—und sehen am 8. Juli zwölf Fuß Geröllflut genau jene tiefe Sandbucht begraben, die sie im Juni gemieden hatten.',
      pebbleNote:
        'Ein junges wildes Buschschwanzratten-Weibchen klettert unters trockene Gebälk und erklärt Dach und Gitarrenklang zu ihrem Besitz.',
      chapterUrl: `${BOOK_BASE}/e001/c005/p001`,
      imageUrl: PLATES.floodBuried,
      imageAlt: 'Die Drillinge blicken vom hohen Felsrand auf die tosende braune Flut in der Schlucht.'
    },
    {
      id: 'day-35-pebble',
      season: 'summer',
      dayBadge: 'Tag 35 • Episode 1, Kapitel 6',
      dateLabel: 'Montag, 24. Juli 2000',
      title: 'Die Zedern-Rhythmuskiste, das Felsenbecken & Pebbles Name',
      summary:
        'Luke schnitzt Tessas Rhythmuskiste, alle drei schwimmen im freigespülten Sechs-Fuß-Granitbecken und verbrauchen ihre letzte Prise Salz bei unberührten 412 Dollar.',
      pebbleNote:
        'Tauscht eine Tannenzapfenschuppe und Wildminze gegen Tessas weißen Quarzkiesel und trommelt mit der Hinterpfote im Takt zurück.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble hält auf einem Zedernbalken einen weißen Quarzkiesel in den Pfoten.'
    },
    {
      id: 'day-56-august',
      season: 'summer',
      dayBadge: 'Tag 56 • Split 2 (3 August-Handwerke)',
      dateLabel: 'Montag, 14. August 2000',
      title: 'Hochsommer-Fülle: Räucherhütte, Töpferofen oder Minzseife',
      summary:
        'Sechs Hände bauen entweder ein Erlen-Kalträucherzelt, zwölf gebrannte Tonkrüge oder Asche-Minz-Seife samt vier Raummetern Lärchenholz.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke hebt mit Holzzangen einen gebrannten Tonkrug aus der Glut.'
    },
    {
      id: 'day-75-crest',
      season: 'summer',
      dayBadge: 'Tag 75 • Finale von Episode 1',
      dateLabel: 'Sonntag, 3. September 2000',
      title: 'Neununddreißig Grad im Morgengrauen & erstes Gold am Kamm',
      summary:
        'Alle neun Sommerwege treffen sich wieder, als hoch am 5.000-Fuß-Kamm das erste zarte Lärchengelb aufleuchtet und „Gold on the Tamarack“ entsteht.',
      pebbleNote:
        'Tauscht ein glitzerndes Glimmerblättchen auf ihrem Stein gegen ein Stück Trockenbeere.',
      chapterUrl: `${BOOK_BASE}/e001/c008/p001`,
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Tessa, Luke und Sadie singen dreistimmig am morgendlichen Feuer.'
    },
    {
      id: 'day-91-frost',
      season: 'autumn',
      dayBadge: 'Tage 91–110 • Episode 2, Kapitel 1–2',
      dateLabel: '19. September – 8. Oktober 2000',
      title: 'Pebbles Haselnüsse & sechs Zoll goldene Lärchendämmung',
      summary:
        'Nach dem ersten Frost führen Pebbles Haselnüsse zum sonnigen Südhang; am 8. Oktober dämmen sie eine doppelte Vorderwand mit trockenen goldenen Lärchennadeln.',
      pebbleNote:
        'Sitzt im Morgengrauen auf Lukes Flanellärmel und zieht mit ihrem Quarzstein an den warmen Innenkamin.',
      chapterUrl: `${BOOK_BASE}/e002/c001/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke und Tessa stopfen goldene Lärchennadeln in die doppelte Zedernwand.'
    },
    {
      id: 'day-145-snow',
      season: 'autumn',
      dayBadge: 'Tage 120–145 • Split 3 & Erster Schnee',
      dateLabel: '18. Oktober – 12. November 2000',
      title: 'Oktober-Winterbau & zwanzig Zentimeter lautloser Schnee',
      summary:
        'Alle siebenundzwanzig Kombinationen münden am 12. November auf der trockenen Veranda in echofreien Dreiklang über tief verschneiten Zedern.',
      pebbleNote:
        'Hinterlässt winzige Pfotenspuren auf dem Geländer und schlüpft warm unter Lukes Flanellkragen.',
      chapterUrl: `${BOOK_BASE}/e002/c005/p001`,
      imageUrl: PLATES.novFirstSnow,
      imageAlt: 'Die Drillinge singen auf der verschneiten Veranda mit Pebble in Lukes Kragen.'
    }
  ],

  fieldGuideKicker: 'Über Cedar Run • Natur- & Tierführer für den Colville National Forest',
  fieldGuideHeading: 'Bäume, Wildvorräte und Pebbles echte Biologie',
  fieldGuideLead:
    'Alles am Cedar Run stammt aus den vulkanfreien Granittälern von Ferry County—gewonnen ausschließlich aus Windbruchholz und nachwachsenden Wildsträuchern.',
  fieldGuideTreesId: 'homestead-trees',
  fieldGuideTreesHeading: 'Die vier Hüttenbäume am Cedar Run',
  fieldGuideTreesLead: 'Ohne einen einzigen lebenden Baum zu fällen, decken vier Baumarten fast jeden Bedarf:',
  fieldGuideTrees: [
    {
      id: 'western-red-cedar',
      badge: 'Dach, Wände & weiches Vlies',
      name: 'Riesenlebensbaum (Rotzeder)',
      latinOrLocalName: 'Thuja plicata • Umgestürzte Waldriesen',
      summary: 'Fäulnisbeständiges, geradfaseriges Kernholz, das sich sauber mit Großvater Owens Schindeleisen spalten lässt.',
      homesteadUseLabel: 'Einsatz im Lager:',
      homesteadUse: 'Dachschindeln, Wandbohlen, Rhythmuskiste, Bordun-Dulcimer und wollweich geklopfter Innenbast für Hüttenschuhe.'
    },
    {
      id: 'western-larch',
      badge: 'Freie Dämmung & saubere Glut',
      name: 'Westliche Lärche (Tamarack)',
      latinOrLocalName: 'Larix occidentalis • Sommergrüner Nadelbaum',
      summary: 'Leuchtet im Oktober honiggold und wirft knöcheltiefe, staubtrockene Nadelteppiche ab.',
      homesteadUseLabel: 'Einsatz im Lager:',
      homesteadUse: 'Füllt die sechs Zoll starke Doppelwand sowie das Matratzenpolster und brennt heiß und raucharm.'
    },
    {
      id: 'ponderosa-pine',
      badge: 'Harzdichtung',
      name: 'Gelb-Kiefer (Ponderosa)',
      latinOrLocalName: 'Pinus ponderosa • Sonnige Felsterrassen',
      summary: 'Kupferfarbene Kiefern mit feinem Vanilleduft und goldgelbem Baumharz.',
      homesteadUseLabel: 'Einsatz im Lager:',
      homesteadUse: 'Versiegelt Tonkrüge, verleimt Instrumente und macht Lederstiefel schneedicht.'
    },
    {
      id: 'red-alder',
      badge: 'Räucherglut & Seifenlauge',
      name: 'Rot-Erle & Roter Hartriegel',
      latinOrLocalName: 'Alnus rubra & Cornus sericea • Bachufer',
      summary: 'Ufergehölze entlang der Kiesbänke des Cedar Run.',
      homesteadUseLabel: 'Einsatz im Lager:',
      homesteadUse: 'Räuchert Forellen ohne Salz, liefert weiße Asche für Minzseife und biegsame Ruten für Reusen.'
    }
  ],
  fieldGuidePantryId: 'wild-pantry',
  fieldGuidePantryHeading: 'Die wilde Speisekammer der Jahreszeiten',
  fieldGuidePantryLead: 'Nach den letzten Haferflocken und dem letzten Salzkorn tragen vier Säulen durch den Winter:',
  fieldGuidePantry: [
    {
      id: 'cutthroat-brook-trout',
      badge: 'Eiweiß & Lederöl',
      name: 'Cutthroat-Forellen & Bachsaiblinge',
      latinOrLocalName: 'Kalte Granitbecken',
      summary: 'Schonend in Tessas geflochtenen Weidenreusen gefangen.',
      homesteadUseLabel: 'Vorrat:',
      homesteadUse: 'Frisch über der Glut, fünf Dutzend Räucherstreifen und Öl zur Stiefelpflege.'
    },
    {
      id: 'huckleberry-thimbleberry',
      badge: 'Sommerernte',
      name: 'Bergheidelbeeren, Felsenbirnen & Zimthimbeeren',
      latinOrLocalName: 'Sonnige Südhänge',
      summary: 'Fünf Morgen dunkler Bergbeeren in voller Hochsommersonne.',
      homesteadUseLabel: 'Vorrat:',
      homesteadUse: 'Auf Rindentafeln zu achtzehn Rollen haltbarem Fruchtleder getrocknet.'
    },
    {
      id: 'camas-biscuitroot',
      badge: 'Wilde Knollen',
      name: 'Blaue Prärielilie (Camas), Keks-Wurzel & Wildzwiebeln',
      latinOrLocalName: 'Steinige Wiesenmulden',
      summary: 'Achtsam gegraben, damit die Bestände im Frühling wiederkehren.',
      homesteadUseLabel: 'Vorrat:',
      homesteadUse: 'In Erdgruben süß geröstet oder zu nahrhaftem Mehl zerstoßen.'
    },
    {
      id: 'hazelnuts-rosehips',
      badge: 'Pebbles Septemberfund',
      name: 'Schnabel-Haselnüsse & frostsüße Wildhagebutten',
      latinOrLocalName: 'Corylus cornuta & Rosa woodsii',
      summary: 'Gefunden dank Pebbles drei Haselnüssen am ersten Frostmorgen.',
      homesteadUseLabel: 'Vorrat:',
      homesteadUse: 'Vierzehn Pfund Nüsse, Vitamin-C-reicher Tee und zwanzig Winterkuchen.'
    }
  ],
  fieldGuideWoodratId: 'pebble-biology',
  fieldGuideWoodratKicker: 'Echte Zoologie aus Ferry County • Neotoma cinerea',
  fieldGuideWoodratHeading: 'Warum ein Buschschwanzratten-Weibchen die perfekte Mitbewohnerin ist',
  fieldGuideWoodratLead: 'Die heimische Buschschwanzratte gleicht einer sauberen Mischung aus Chinchilla und Eichhörnchen:',
  fieldGuideWoodratFacts: [
    {
      title: 'Chinchillafell, Samtohren & Eichhörnchenschwanz',
      detail: 'Weiches zimtgraues Fell, große runde Ohren, weiße Pfoten und ein buschiger Schwanz gegen Winterkälte.'
    },
    {
      title: 'Schneeweißer Bauch = geruchloses Weibchen',
      detail: 'Männchen besitzen eine moschusartige gelbe Brustdrüse; Weibchen wie Pebble haben reinweißes Bauchfell völlig ohne Geruch.'
    },
    {
      title: 'Einzelgängerische Hüterin der Dachbalken',
      detail: 'Da jede Buschschwanzratte ihr Nest allein verteidigt, hält Pebble Mäuse zuverlässig aus der Hütte fern.'
    },
    {
      title: 'Tauschhandel & Hinterpfoten-Trommeln',
      detail: 'Berühmt dafür, Zapfenschuppen und Nüsse gegen glänzende Kiesel zu tauschen und auf trockenem Holz im Takt zu trommeln.'
    },
    {
      title: 'Wilde Freiheit & dauerhafte Heimattreue',
      detail: 'Nie eingesperrt; im Herbst und Winter ruht die Paarung, und im Frühling behält das Weibchen dauerhaft ihr Stammnest.'
    }
  ],
  fieldGuideWoodratImgAlt: 'Pebble sitzt auf Lukes Flanellhandgelenk und knabbert eine Haselnuss.',
  fieldGuideWoodratCaption: 'Wild geboren, geruchlos, einzelgängerisch und vernarrt in ihre drei musizierenden Menschen.',

  craftsKicker: 'Über Cedar Run • Wildnistechnik für sechs Hände',
  craftsHeading: 'Die Handwerkswerkstatt am Cedar Run',
  craftsLead: 'Jedes Bauwerk löst ein echtes Problem—das letzte Salzkorn, Herbstnässe oder 38 °F kaltes Bachwasser.',
  craftsProblemLabel: 'Gelöstes Problem:',
  craftsMethodLabel: 'Waldmaterial & Methode:',
  craftsReadBtn: 'Kapitel im Buch öffnen',
  craftCards: [
    {
      id: 'salt-free-alder-smoking',
      badge: 'August-Handwerk 1 • Episode 1, Kapitel 7',
      title: 'Steingraben-Kalträucherzelt & Weidendarren',
      problemSolved: 'Forellen und Beeren ganz ohne gekauftes Salz für den Winter haltbar machen.',
      materialsAndMethod: 'Ein zehn Fuß langer Steinkanal leitet kühlen Erlenrauch sechsunddreißig Stunden lang in ein Zedernrinden-Tipi.',
      chapterUrl: `${BOOK_BASE}/paths/alder-smokehouse-and-weir/e001/c007/p001`,
      imageUrl: PLATES.augCraft1,
      imageAlt: 'Luke am Steinkanal des Räucherzelts neben Tessa und Sadie.'
    },
    {
      id: 'flood-clay-kiln',
      badge: 'August-Handwerk 2 • Episode 1, Kapitel 7',
      title: 'Zwölf gebrannte Gletscherton-Krüge mit Harzdeckeln',
      problemSolved: 'Geröstete Knollen, Wildzwiebeln und Nüsse absolut trocken lagern.',
      materialsAndMethod: 'Blaugrauer Uferton wird mit Granitsand gemagert, in einer Steingrube gebrannt und mit Kiefernharz versiegelt.',
      chapterUrl: `${BOOK_BASE}/paths/creek-clay-kiln-and-root-cellar/e001/c007/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke hebt einen gebrannten Tonkrug aus der Feuergrube.'
    },
    {
      id: 'wood-ash-mint-soap',
      badge: 'August-Handwerk 3 • Episode 1, Kapitel 7',
      title: 'Milde Erlenasche- & Wildminz-Lagerseife',
      problemSolved: 'Die einzige Baumwollkleidung sauber waschen, ohne den Bach zu belasten.',
      materialsAndMethod: 'Weiße Erlenasche wird im Zederntrichter mit Regenwasser ausgelaugt und mit Fett, Harz und Bachminze verseift.',
      chapterUrl: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001`,
      imageUrl: PLATES.augCraft3,
      imageAlt: 'Sadie und Tessa am Aschetrichter vor dem Vier-Klafter-Holzschuppen.'
    },
    {
      id: 'hot-stone-steam-alcove',
      badge: 'Oktober-Handwerk 1 • Episode 2, Kapitel 3',
      title: 'Die 88 °F warme Heißstein-Zederndampfstube',
      problemSolved: 'Warm baden und Kleidung spülen, sobald der Bach auf 38 °F abkühlt.',
      materialsAndMethod: 'Zwölf trockene Granitkugeln glühen im Außenfeuer und werden im moosgedichteten Zedernhäuschen mit Minz-Zedernwasser übergossen.',
      chapterUrl: `${BOOK_BASE}/paths/hot-stone-cedar-bathhouse/e002/c003/p001`,
      imageUrl: PLATES.octSteamExt,
      imageAlt: 'Luke trägt einen heißen Granitstein ins Zedern-Dampfhaus unter Pebbles Blick.'
    },
    {
      id: 'beaten-cedar-bark-wool',
      badge: 'Oktober-Handwerk 2 • Episode 2, Kapitel 3',
      title: 'Zedernbast-Futter, Hüttenschuhe & Rohrkolben-Matratze',
      problemSolved: 'Dünne Sommerhemden und Stiefel winterwarm machen, ohne die 412 Dollar anzurühren.',
      materialsAndMethod: 'Innerer Rotzedernbast wird weich geklopft und mit weißem Rohrkolbenflaum zu Westenfutter, Schuhen und Polstern vernäht.',
      chapterUrl: `${BOOK_BASE}/paths/cedar-bark-winter-gear-and-loft/e002/c003/p001`,
      imageUrl: PLATES.octCedarWool,
      imageAlt: 'Tessa klopft Zedernbast, Sadie näht Schuhe und Pebble hält Rohrkolbenflaum.'
    },
    {
      id: 'tamarack-double-wall',
      badge: 'Gemeinsamer Oktoberbau • Episode 2, Kapitel 2',
      title: 'Sechs Zoll goldene Lärchennadel-Doppelwand & Innenkamin',
      problemSolved: 'Drinnen 70 °F halten, während draußen 24 °F Nachtfrost herrschen.',
      materialsAndMethod: 'Trockene goldene Lärchennadeln füllen den Hohlraum zweier Zedernwände hinter einer moosgedichteten Riegeltür.',
      chapterUrl: `${BOOK_BASE}/e002/c002/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke und Tessa füllen goldene Lärchennadeln in die Doppelwand.'
    }
  ],

  gearKicker: 'Über Cedar Run • Aufbruchsinventar vom 20. Juni 2000',
  gearHeading: 'Was über den Zaun ging: Drei Rucksäcke & 412 Dollar',
  gearLead:
    'Alles passte an ihrem achtzehnten Geburtstag auf drei Rücken—keine Gusseisenpfannen, keine Glaslaternen und 412 gesparte Dollar, die bis in den Schnee unberührt bleiben.',
  gearContentsHeading: 'Mitgenommene Ausrüstung:',
  gearCards: [
    {
      id: 'owens-tool-roll',
      carrierBadge: 'In Lukes Rahmenrucksack',
      title: 'Großvater Owen Sawyers gewachste Zimmermanns-Werkzeugrolle',
      summary: 'Scharf gepflegter Werkzeugstahl, um Windbruch-Zedern ganz ohne Nägel oder Strom zu fügen.',
      itemsList: [
        'Geschmiedetes L-förmiges Schindeleisen (mit Holzschlägel zum Spalten gerader Zedernschindeln)',
        'Hickory-Lagerbeil und zweihändiges Ziehmesser (zum Entrinden und Schnitzen dünner Klangdecken)',
        'Aufgerolltes 24-Zoll-Bogensägeblatt (an Tag 2 in einen Grünholzrahmen gespannt)',
        'Zwei Lochbeitel, Großvater Owens Taschenmesser, Abziehstein, Ahle und Forellenhaken'
      ],
      imageUrl: PLATES.junRoute1,
      imageAlt: 'Luke spaltet Zedernschindeln mit Großvater Owens Schindeleisen.'
    },
    {
      id: 'sadies-waterproof-pouch',
      carrierBadge: 'Gehütet in Sadies Rucksack',
      title: 'Die wasserdichte Kartentasche & unberührte 412 Dollar',
      summary: 'Bewahrt ihre Volljährigkeitspapiere und die Höhenkarten, die ihnen an Tag 1 das Leben retteten.',
      itemsList: [
        '412 Dollar Erspartes aus Garten- und Hofarbeit (an Tag 145 noch zu 100 % unberührt)',
        'Alle drei Geburtsurkunden und Ausweise zum Nachweis der Volljährigkeit seit dem 20. Juni 2000',
        'Laminierte topografische Karten des Cedar-Run-Tals und des Kettle-Kamms',
        'Wasserfestes Lieder- und Vorratsheft, Bleistifte, Erste-Hilfe-Set und drei Baumwolltücher'
      ],
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Sadie breitet ihre laminierte Karte auf dem Felsen vor Luke und Tessa aus.'
    },
    {
      id: 'tessas-shelter-kit',
      carrierBadge: 'Aufgeteilt auf Tessa & Luke',
      title: 'Zelt der ersten Nacht, Feuerstahl & vier Tage Hafervorrat',
      summary: 'Schlichte Wochenendausrüstung als Brücke in die dauerhafte Selbstversorgung.',
      itemsList: [
        'Blau-weißes Zwei-Personen-Kuppelzelt samt kräftiger Firstplane (im Oktober zur Matratzenhülle vernäht)',
        'Zwei flach aufgezippte Schlafsäcke als gemeinsame Unterlage und Decke sowie zwei Wolldecken',
        'Feuerstahl, Nylonleine, Emaillekessel, drei Blechbecher und eine kleine Dose Salz (leer am 24. Juli)',
        'Haferflocken und Bohnen für vier Tage (aufgebraucht am 3. Juli)'
      ],
      imageUrl: PLATES.stormQuilt,
      imageAlt: 'Tessa, Luke und Sadie eingekuschelt unter ihrer gemeinsamen Schlafsackdecke am Kamin.'
    },
    {
      id: 'clearwater-guitar-and-clothes',
      carrierBadge: 'Von Sadie getragen & am Leib',
      title: 'Großvater Owens Clearwater-Gitarre von 1974 & ihre einzige Kleidung',
      summary: 'Ohne Wechselgarderobe prägt die Pflege eines einzigen Baumwoll-Outfits ihren Alltag.',
      itemsList: [
        'Clearwater-Westerngitarre von 1974 im Hartschalenkoffer (mit Kapodaster, Stimmpfeife & 3 Ersatzsaiten)',
        'Luke: graues Shirt, olivgrünes Flanellhemd, Jeans und geschnürte Lederarbeitsstiefel',
        'Tessa: cremefarbenes Henley, beige Arbeitsweste, Jeans, Lederarmband und Stiefel',
        'Sadie: blau-weiß gestreiftes Shirt, bordeauxrote Strickjacke, Jeans, gewebtes Band und Stiefel'
      ],
      imageUrl: PLATES.dayTwoPool,
      imageAlt: 'Achtlos abgelegte Kleidung und Stiefel trocknen auf einem sonnigen Felsen am Cedar Run.'
    }
  ],

  builderKicker: 'Interaktives Story-Crossroads-Werkzeug • 3 × 3 × 3 = 27 Wege',
  builderHeading: '27-Hütten-Kombinationsplaner',
  builderLead:
    'Wählen Sie Ihren Juni-Standort, Ihr August-Handwerk und Ihr Oktober-Winterprojekt, um Ihr Zuhause unter zwanzig Zentimetern Novemberschnee zu sehen.',
  builderStep1Heading: '1. Juni-Standort wählen (Split 1)',
  builderStep2Heading: '2. August-Handwerk wählen (Split 2)',
  builderStep3Heading: '3. Oktober-Winterprojekt wählen (Split 3)',
  builderSelectedBadge: 'Gewählter Weg',
  builderChooseBadge: 'Diese Option wählen',
  builderResultKickerPrefix: 'Hütten-Kombination #',
  builderResultOf27: 'von 27 gleichwertigen Wegen',
  builderResultHeading: 'Ihr Zuhause am Morgen des ersten Schnees (12. November)',
  builderSnowRoofLabel: 'Unterkunft & Dach unter acht Zoll Schnee:',
  builderWinterLarderLabel: 'Augustvorräte & Brennholz:',
  builderEveningWarmthLabel: 'Oktoberwärme & Musik am Herd:',
  builderPebblePerchLabel: 'Wo Pebble im Warmen sitzt:',
  builderPebblePerchNotes: [
    'Eingerollt in ihrem Zedernbastnest dicht neben dem warmen Steinkamin—ehe sie vier winzige Pfotenspuren auf das verschneite Verandageländer setzt und in Lukes Flanellkragen schlüpft.',
    'Geborgen in einer warmen Granitnische hinter der lärchennadelgedämmten Doppelwand—mit Blick auf vierzehn Pfund Haselnüsse und Lukes warmen Kragen.',
    'Kuschelig über dem Steinsturz von 1930 nahe der eisfreien Innenquelle—lauscht Sadies Gitarre aus Lukes Flanellkragen.'
  ],
  builderStartEp1Btn: 'Episode 1 mit diesem Standort starten',
  builderStartEp2Btn: 'Zu Episode 2 springen (Vor dem ersten Schnee)',

  instrumentsKicker: 'Akustischer Klang von 1975 • Berginstrumente & Naturhall',
  instrumentsHeading: 'Instrumente, dreistimmiger Gesang & Schneeakustik',
  instrumentsLead:
    'Kein Strom, kein Markenlogo—nur trockenes Bergholz, Bronzesaiten, drei Geschwisterstimmen, Pebbles trommelnde Hinterpfote und die Stille des Tals.',
  instrumentsPlayerLabel: 'Gespielt von & Stimmung:',
  instrumentsStoryLabel: 'Rolle in der Geschichte:',
  instrumentCards: [
    {
      id: 'clearwater-dreadnought',
      badge: 'Herzstück • Am 20. Juni mitgenommen',
      name: 'Großvater Owens Clearwater-Stahlsaitengitarre (1974)',
      playerAndTuning: 'Sadie & Luke Bridger • Standard, Drop-D & Offenes D',
      constructionAndTone: 'Gereifte Fichtendecke und Mahagonikorpus mit warmem Daumenbass und klaren Obertönen.',
      storyRole: 'In tiefer D-Stimmung entsteht im Juli-Regen „Rain on Split Cedar“ und lockt Pebble auf den Balken.',
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Sadie spielt Großvater Owens Gitarre am morgendlichen Lagerfeuer.'
    },
    {
      id: 'pegged-cedar-rhythm-box',
      badge: 'Gebaut an Tag 35 • 24. Juli 2000',
      name: 'Tessas gedübelte Fichten-Zedern-Rhythmuskiste',
      playerAndTuning: 'Tessa Bridger • Heller Kantenschlag & tiefer Handballenbass',
      constructionAndTone: 'Rotzedernwände mit Lärchenholzdübeln und hauchdünner Fichtenfront.',
      storyRole: 'Schenkt dem Trio einen erdigen Puls und entlockt Pebble ihr erstes Rhythmus-Echo.',
      imageUrl: PLATES.rhythmBox,
      imageAlt: 'Luke schnitzt an Tessas Zedern-Rhythmuskiste.'
    },
    {
      id: 'mountain-drone-dulcimer',
      badge: 'Geschnitzt am 18. Oktober 2000 • Split 3 Option 3',
      name: 'Dreisaitiges Rotzedern-Bordun-Dulcimer',
      playerAndTuning: 'Tessa Bridger • Offene Stimmung D-A-D',
      constructionAndTone: 'Rotzedern-Kernholz mit Lärchennadel-Schalllöchern und Großvater Owens drei Ersatzsaiten.',
      storyRole: 'Füllt die 70 °F warme Winterstube mit silbrigem Bordunklang, während Pebble auf Sadies Schulter ruht.',
      imageUrl: PLATES.octDulcimer,
      imageAlt: 'Tessa spielt das Zedern-Dulcimer neben Sadie und Pebble.'
    },
    {
      id: 'three-part-sibling-harmony',
      badge: 'Achtzehn Jahre ein gemeinsamer Atem',
      name: 'Dreistimmiger Geschwistergesang & Pebbles Pfotentakt',
      playerAndTuning: 'Sadie (Sopran), Tessa (Alt) & Luke (Bariton)',
      constructionAndTone: 'Drei Stimmen verschmelzen ohne jede Hektik zu einem einzigen warmen Klangkörper.',
      storyRole: 'Begleitet von zwei zufriedenen Hinterpfotenschlägen Pebbles auf dem warmen Balken.',
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble sitzt auf dem Zedernbalken über den drei Geschwistern.'
    }
  ],
  acousticsSectionId: 'valley-acoustics',
  acousticsHeading: 'Wie Regen und Schnee den Klang verwandeln',
  acousticsRainTitle: 'Bergregen auf gespaltenen Zedernschindeln',
  acousticsRainBody: 'Starker Regen verwandelt das Schindeldach in einen warmen Resonanzkörper voller beruhigendem Rauschen.',
  acousticsSnowTitle: 'Acht Zoll Pulverschnee ohne jedes Echo',
  acousticsSnowBody: 'Wenn am 12. November frischer Schnee jeden Zweig bedeckt, verschwindet jeder Felshall—ihre Stimmen klingen nah wie im Tonstudio.',

  galleryKicker: 'Bildarchiv • 25 echte 16:9-Breitbildtafeln',
  galleryHeading: 'Szenen aus Cedar Run (Juni – November 2000)',
  galleryLead: 'Alle 25 Tafeln im unbeschnittenen 16:9-Breitbildformat aus dem vulkanfreien Colville National Forest—mit lebendigem Lageralltag und Buschschwanzratte Pebble.',
  galleryFilterAria: 'Illustrationen nach Jahreszeit filtern',
  galleryFilterAll: 'Alle 25 Tafeln',
  galleryFilterJune: 'Juni-Aufbruch (6)',
  galleryFilterJuly: 'Juli-Flut & Pebble (10)',
  galleryFilterAugust: 'August-Handwerk (4)',
  galleryFilterOctober: 'Goldener Oktober (4)',
  galleryFilterSnow: 'Erster Schnee (1)',
  galleryZoomBtn: 'Großansicht (16:9)',
  galleryReadChapterBtn: 'Zum Kapitel',
  galleryCloseModalBtn: 'Schließen',
  galleryPlates: buildGalleryPlates([
    ['20. Juni • Ep. 1, Kap. 1', 'Erste Nacht hinter dem Zaun', 'Frieden fünfunddreißig Fuß über dem Cedar Run.', 'Luke, Tessa und Sadie am Feuer der ersten Nacht vor ihrem Zelt.'],
    ['21. Juni • Ep. 1, Kap. 1', 'Schmelzwasserbad & abgelegte Kleidung', 'Ungefaltete Jeans, Hemden und Stiefel trocknen auf warmem Granit.', 'Hingeworfene Kleidung auf dem Felsen, während die drei im grünen Becken lachen.'],
    ['22. Juni • Ep. 1, Kap. 2', 'Die Flutrinne ausschließen', 'Kartenstudium hoch über der Schlucht vor dem ersten Crossroads.', 'Die Drillinge prüfen die Karte auf einem Felsvorsprung.'],
    ['Split 1 • Standort 1', 'Rotzedernschindeln spalten', 'Luke spaltet Windbruchzeder, während Tessa eine Weidenreuse legt.', 'Luke beim Schindelspalten, Tessa am Wasser und Sadie am Herdstein.'],
    ['Split 1 • Standort 2', 'Mauerbau unter dem Granitüberhang', 'Trockensteinmauer unter zwölf Fuß Felsdecke am Beerensüdhang.', 'Die Drillinge schichten Granitsteine unter dem Felsüberhang.'],
    ['Split 1 • Standort 3', 'Sparren auf dem Quellhaus von 1930', 'Neue Dachsparren über bemoosten Feldsteinmauern und klarer Quelle.', 'Die Drillinge heben Sparren auf das alte steinerne Quellhaus.'],
    ['3. Juli • Standort 1', 'Die fertige Zedernveranda', 'Vier Fuß trockene Gitarrenveranda hoch über den Forellenbecken.', 'Fertige Zedernhütte mit Forellen am Feuer und Gitarre.'],
    ['3. Juli • Standort 2', 'Lehmfugen & sonnengetrocknete Beeren', 'Winddichte Lehmmauer und Heidelbeeren auf Rindentafeln.', 'Luke verfugt die Mauer, Tessa trocknet Beeren und Sadie spielt.'],
    ['3. Juli • Standort 3', 'Satteldach & goldene Pfifferlinge', 'Zedernschindeldach neben Körben voller Pfifferlinge.', 'Fertiges Quellhaus mit Körben goldener Pfifferlinge.'],
    ['6. Juli • 40-Stunden-Regen', 'Trocken unter dem Zederndach', 'Wolkenbruch draußen und dreistimmiger Gesang am Feuer.', 'Die Drillinge unter einer Decke auf der trockenen Veranda im Regen.'],
    ['6. Juli • Kaminwärme', 'Dampfende Jeans & „Rain on Split Cedar“', 'Nasse Kleidung hängt locker über einer Zedernstange am Kamin.', 'Feuchte Kleidung dampft am Kamin, während die drei unter ihrer Decke singen.'],
    ['8. Juli • Begrabene Bucht', 'Wo die tiefe Sandbucht lag', 'Zwölf Fuß Geröllflut begraben die im Juni gemiedene Uferbucht.', 'Die Drillinge blicken vom Felsrand auf die reißende Flut unten.'],
    ['8. Juli • Sternennacht', 'Milchstraße über reingewaschenen Kiefern', 'Klarer Nachthimmel nach dem Sturm für „River of Stars“.', 'Die Drillinge auf der Veranda unter dem hellen Band der Milchstraße.'],
    ['24. Juli • Tag 35', 'Tessas gedübelte Zedern-Rhythmuskiste', 'Luke hobelt die dünne Fichtendecke mit dem Ziehmesser.', 'Luke schnitzt Tessas Rhythmuskiste neben Sadie.'],
    ['24. Juli • Felsenbecken', 'Das freigespülte Sechs-Fuß-Granitbecken', 'Lockere Kleiderhaufen auf hellem Granit über dem Wasserfallbecken.', 'Abgelegte Kleidung auf weißem Granit vor den schwimmenden Drillingen.'],
    ['24. Juli • Pebbles Tausch', 'Zapfenschuppe gegen weißen Quarzkiesel', 'Pebble hält Tessas Kiesel auf dem Balken und trommelt zurück.', 'Pebble mit weißem Quarzkiesel auf dem Zedernbalken über den Drillingen.'],
    ['14. August • Handwerk 1', 'Erlen-Räucherzelt & Weidendarren', 'Geräucherte Forellen und Fruchtleder ganz ohne Salz.', 'Luke am Räucherzelt neben Tessa und Sadie an den Darren.'],
    ['14. August • Handwerk 2', 'Zwölf gebrannte Tonkrüge', 'Wasserdichte Vorratskrüge mit Kiefernharz-Schieferdeckeln.', 'Luke hebt einen gebrannten Tonkrug aus der Glut.'],
    ['14. August • Handwerk 3', 'Minzseife & Vier-Klafter-Holzschuppen', 'Weiße Asche im Zederntrichter vor trockenem Lärchenholz.', 'Luke spaltet Holz neben Sadie und Tessa am Seifentrichter.'],
    ['14. August • Minzschaum', 'Erste Wäsche mit eigener Wildminzseife', 'Weiße Schaumkronen im Felsbecken fern vom Hauptbach.', 'Die Drillinge lachen mit weißem Seifenschaum im Haar.'],
    ['19. September • Ep. 2, Kap. 1', 'Erster Frost & Pebbles Haselnussteller', 'Pebble auf Lukes Handgelenk neben drei wilden Haselnüssen.', 'Pebble sitzt auf Lukes Flanellärmel neben ihrem Tauschstein.'],
    ['8. Oktober • Ep. 2, Kap. 2', 'Goldene Lärchennadeln & Doppelwand', 'Sechs Zoll trockene Nadeln hinter Zedernbohlen und Riegeltür.', 'Luke und Tessa stopfen goldene Lärchennadeln in die Doppelwand.'],
    ['18. Oktober • Handwerk 1', 'Heiße Steine für die Zederndampfstube', 'Luke trägt glühenden Granit ins Waschhaus unter Pebbles Blick.', 'Luke trägt einen heißen Stein zur Dampfstube, Pebble sitzt am First.'],
    ['18. Oktober • Handwerk 3', 'Zedern-Dulcimer & Hagebuttenvorrat', 'Tessa spielt das dreisaitige Dulcimer mit Pebble auf Sadies Schulter.', 'Tessa am Dulcimer, Sadie an der Gitarre mit Pebble auf der Schulter.'],
    ['12. November • Erster Schnee', 'Acht Zoll Pulverschnee & Pebble in Lukes Kragen', 'Kleine Spuren am Geländer und Pebble warm unter Lukes Kinn.', 'Die Drillinge singen auf der verschneiten Veranda mit Pebble in Lukes Kragen.']
  ])
};

/**
 * ============================================================================
 * 8. `cs` — ČEŠTINA
 * ============================================================================
 */
const CS_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  extraRoutes: [
    {
      path: '/about/timeline',
      navLabel: 'Kronika',
      seoTitle: 'Kronika Cedar Run | Od 1. dne po první sníh',
      seoDescription:
        'Sledujte Luka, Tessu, Sadii a Pebble od 20. června 2000 přes červencovou povodeň a zlaté modříny až po první listopadový sníh.',
      ogImage: PLATES.sepGoldCrest
    },
    {
      path: '/about/field-guide',
      navLabel: 'Přírodní průvodce',
      seoTitle: 'Průvodce lesem Colville | Stromy, spíž a Pebble',
      seoDescription:
        'Poznejte stromy, lesní plody, kořeny i skutečnou biologii tarbíkomyši huňatoocasé Pebble v nedotčeném údolí Cedar Run.',
      ogImage: PLATES.sepFrostPebble
    },
    {
      path: '/about/crafts',
      navLabel: 'Lesní řemesla',
      seoTitle: 'Dílna šesti rukou | Lesní řemesla Cedar Run',
      seoDescription:
        'Jak trojčata vyrábějí mátové mýdlo z popela, hliněné nádoby, uzené pstruhy bez soli, cedrové rouno i horkou parní lázeň.',
      ogImage: PLATES.octCedarWool
    },
    {
      path: '/about/gear',
      navLabel: 'Batohy a 412 $',
      seoTitle: 'Co prošlo přes plot | Tři batohy a netknutých 412 $',
      seoDescription:
        'Prohlédněte si nářadí dědečka Owena, Sadiino vodotěsné pouzdro se 412 dolary, Tessin stan i jediné červnové oblečení trojčat.',
      ogImage: PLATES.nightOne
    },
    {
      path: '/crossroads/builder',
      navLabel: 'Plánovač 27 cest',
      seoTitle: 'Plánovač 27 kombinací domova | Story Crossroads',
      seoDescription:
        'Zkombinujte červnový přístřešek, srpnové řemeslo a říjnové zazimování a prohlédněte si svůj listopadový domov pod sněhem.',
      ogImage: PLATES.octDoubleWall
    },
    {
      path: '/songbook/instruments',
      navLabel: 'Nástroje a akustika',
      seoTitle: 'Nástroje, trojhlasy a akustika sněhu | Cedar Run',
      seoDescription:
        'Kytara Clearwater 1974 dědečka Owena, Tessin cedrový rytmický box, třístrunný horský dulcimer a zpěv do prašanu bez ozvěny.',
      ogImage: PLATES.octDulcimer
    },
    {
      path: '/gallery',
      navLabel: 'Galerie obrazů',
      seoTitle: 'Obrazy ze Cedar Run | 25 širokoúhlých scén (16:9)',
      seoDescription:
        'Prohlédněte si 25 širokoúhlých ilustrací ze Cedar Run—od první noci přes povodeň a Pebblin obchod až po první listopadový sníh.',
      ogImage: PLATES.novFirstSnow
    }
  ],

  sidebarNavTimeline: 'Kronika (Dny 1–145)',
  sidebarNavFieldGuide: 'Stromy, spíž a Pebble',
  sidebarNavCrafts: 'Dílna lesních řemesel',
  sidebarNavGear: 'Tři batohy a 412 $',
  sidebarNavBuilder: 'Plánovač (27 kombinací)',
  sidebarNavInstruments: 'Nástroje a akustika sněhu',
  sidebarNavGallery: 'Galerie 16:9 (25 obrazů)',

  timelineKicker: 'O příběhu Cedar Run • Chronologický deník (Červen – Listopad 2000)',
  timelineHeading: 'Sto čtyřicet pět dní za zadním plotem',
  timelineLead:
    'Projděte si každý přelom ročních dob od odpoledne osmnáctých narozenin až po tiché listopadové ráno pod dvaceti centimetry čerstvého prašanu.',
  timelineFilterAria: 'Filtrovat kroniku podle roční doby',
  timelineFilterAll: 'Všechny milníky (8)',
  timelineFilterSummer: '1. epizoda: Léto (Dny 1–75)',
  timelineFilterAutumn: '2. epizoda: Podzim a sníh (Dny 91–145)',
  timelineReadChapterBtn: 'Číst kapitolu',
  timelinePebbleLabel: 'Pebblin milník:',
  timelineEntries: [
    {
      id: 'day-01-wire',
      season: 'summer',
      dayBadge: 'Den 1 • 1. epizoda, 1. kapitola',
      dateLabel: 'Úterý 20. června 2000',
      title: 'Osmnácté narozeniny a pět mil za plotem',
      summary:
        'Vyhozeni z domu za to, že se odmítli rozdělit, jdou Luke, Tessa a Sadie pět mil do lesa Colville, moudře odmítnou nízkou zátoku a postaví stan 35 stop vysoko na žule.',
      chapterUrl: `${BOOK_BASE}/e001/c001/p001`,
      imageUrl: PLATES.nightOne,
      imageAlt: 'Luke, Tessa a Sadie u ohně první noci vedle svého stanu.'
    },
    {
      id: 'day-03-footholds',
      season: 'summer',
      dayBadge: 'Dny 3–14 • Split 1 (3 místa)',
      dateLabel: '22. června – 3. července 2000',
      title: 'Tři bezpečná místa a konec ovesných vloček',
      summary:
        'Podle Sadiiny mapy vyloučí záplavové hrdlo a budují první domov na cedrové terase, pod žulovým převisem nebo v kamenné studánce z 30. let.',
      chapterUrl: `${BOOK_BASE}/e001/c002/p001`,
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Trojčata nad mapou na vysoké žulové vyhlídce.'
    },
    {
      id: 'day-17-deluge',
      season: 'summer',
      dayBadge: 'Dny 17–19 • Rejoin Hub #1',
      dateLabel: '6. – 8. července 2000',
      title: 'Čtyřicet hodin průtrže mračen a pohřbená zátoka',
      summary:
        'V teple pod nepromokavou střechou skládají „Rain on Split Cedar“—a 8. července vidí dvanáct stop dravé vody nad nízkou zátokou odmítnutou v červnu.',
      pebbleNote:
        'Mladá divoká samička tarbíkomyši huňatoocasé vyšplhá pod suché trámy a přivlastní si střechu i kytaru.',
      chapterUrl: `${BOOK_BASE}/e001/c005/p001`,
      imageUrl: PLATES.floodBuried,
      imageAlt: 'Trojčata hledí z vysoké skály na dravou povodeň v soutěsce.'
    },
    {
      id: 'day-35-pebble',
      season: 'summer',
      dayBadge: 'Den 35 • 1. epizoda, 6. kapitola',
      dateLabel: 'Pondělí 24. července 2000',
      title: 'Cedrový rytmický box, smaragdová tůň a jméno Pebble',
      summary:
        'Luke vyrobí Tesse cedrový box, všichni plavou v nově vyhloubené šestistopé tůni a spotřebují poslední špetku soli při netknutých 412 dolarech.',
      pebbleNote:
        'Vymění šupinu šišky a mátu za Tessin bílý křemenný oblázek a zabubnuje zadní tlapkou do rytmu.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble na cedrovém trámu svírá bílý křemenný oblázek.'
    },
    {
      id: 'day-56-august',
      season: 'summer',
      dayBadge: 'Den 56 • Split 2 (3 srpnová řemesla)',
      dateLabel: 'Pondělí 14. srpna 2000',
      title: 'Srpnová hojnost: udírna, hrnčířská pec nebo mátové mýdlo',
      summary:
        'Šest rukou staví buď olšovou udírnu, dvanáct vypálených hliněných nádob, nebo mátové mýdlo z popela a dřevník na čtyři sáhy modřínu.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke vytahuje dřevěnými kleštěmi vypálenou nádobu z ohniště.'
    },
    {
      id: 'day-75-crest',
      season: 'summer',
      dayBadge: 'Den 75 • Závěr 1. epizody',
      dateLabel: 'Neděle 3. září 2000',
      title: 'Třicet devět stupňů za úsvitu a první zlato na hřebeni',
      summary:
        'Všech devět letních cest se spojuje, když modříny v 5 000 stopách chytají první žlutý nádech a vzniká „Gold on the Tamarack“.',
      pebbleNote:
        'Vymění lesklý plátek slídy na svém kameni za kousek sušené bobule.',
      chapterUrl: `${BOOK_BASE}/e001/c008/p001`,
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Tessa, Luke a Sadie zpívají v trojhlase u ranního ohně.'
    },
    {
      id: 'day-91-frost',
      season: 'autumn',
      dayBadge: 'Dny 91–110 • 2. epizoda, 1.–2. kapitola',
      dateLabel: '19. září – 8. října 2000',
      title: 'Pebbliny oříšky a šest palců zlatého modřínového zateplení',
      summary:
        'Po prvním mrazu je Pebbliny oříšky dovedou do jižního žlebu; 8. října vycpou dvojitou přední stěnu suchým zlatým jehličím modřínu.',
      pebbleNote:
        'Ráno sedí na Lukově flanelovém zápěstí a stěhuje svůj bílý oblázek k teplému vnitřnímu komínu.',
      chapterUrl: `${BOOK_BASE}/e002/c001/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke a Tessa pěchují zlaté jehličí do dvojité cedrové stěny.'
    },
    {
      id: 'day-145-snow',
      season: 'autumn',
      dayBadge: 'Dny 120–145 • Split 3 a První sníh',
      dateLabel: '18. října – 12. listopadu 2000',
      title: 'Říjnové zazimování a osm palců tichého sněhu',
      summary:
        'Všech sedmadvacet cest vrcholí 12. listopadu na suché verandě trojhlasým zpěvem bez ozvěny nad zasněženými cedry.',
      pebbleNote:
        'Obejde zasněžené zábradlí a schová se do tepla pod Lukův flanelový límec.',
      chapterUrl: `${BOOK_BASE}/e002/c005/p001`,
      imageUrl: PLATES.novFirstSnow,
      imageAlt: 'Trojčata zpívají na verandě nad sněhem a Pebble vykukuje z Lukova límce.'
    }
  ],

  fieldGuideKicker: 'O příběhu Cedar Run • Přírodopisný průvodce lesem Colville',
  fieldGuideHeading: 'Stromy, divoká spižírna a skutečná biologie Pebble',
  fieldGuideLead:
    'Vše v Cedar Run pochází z žulových údolí okresu Ferry bez sopek—výhradně z padlého dřeva a obnovitelných lesních porostů.',
  fieldGuideTreesId: 'homestead-trees',
  fieldGuideTreesHeading: 'Čtyři stromy domova u Cedar Run',
  fieldGuideTreesLead: 'Aniž by pokáceli jediný živý strom, čtyři druhy pokryjí téměř každou potřebu:',
  fieldGuideTrees: [
    {
      id: 'western-red-cedar',
      badge: 'Střecha, stěny a hebké rouno',
      name: 'Zerav obrovský (Červený cedr)',
      latinOrLocalName: 'Thuja plicata • Padlí obři',
      summary: 'Nehnivějící rovné dřevo, které se čistě štípe dědečkovým pořízem a železem.',
      homesteadUseLabel: 'Využití v táboře:',
      homesteadUse: 'Šindele, prkna, rytmický box, třístrunný dulcimer i naklepané vnitřní lýko do mokasínů.'
    },
    {
      id: 'western-larch',
      badge: 'Izolace zdarma a čistý žár',
      name: 'Modřín západní (Tamarack)',
      latinOrLocalName: 'Larix occidentalis • Opadavý jehličnan',
      summary: 'V říjnu zezlátne jako med a shazuje kotníkové koberce suchého jehličí.',
      homesteadUseLabel: 'Využití v táboře:',
      homesteadUse: 'Vyplňuje šestipalcovou dvojitou stěnu i matraci a hoří s vysokým teplem bez kouře.'
    },
    {
      id: 'ponderosa-pine',
      badge: 'Smolná impregnace',
      name: 'Borovice těžká (Ponderosa)',
      latinOrLocalName: 'Pinus ponderosa • Slunné terasy',
      summary: 'Měděné borovice vonící po vanilce se zlatavou pryskyřicí.',
      homesteadUseLabel: 'Využití v táboře:',
      homesteadUse: 'Pečetí hliněné nádoby, lepí nástroje a impregnuje kožené boty.'
    },
    {
      id: 'red-alder',
      badge: 'Studený kouř a louh na mýdlo',
      name: 'Olše červená a svída výběžkatá',
      latinOrLocalName: 'Alnus rubra & Cornus sericea • Břehy potoka',
      summary: 'Pobřežní dřeviny podél štěrkových lavic Cedar Run.',
      homesteadUseLabel: 'Využití v táboře:',
      homesteadUse: 'Udí pstruhy bez soli, dává bílý popel na mátové mýdlo a proutí na vrše.'
    }
  ],
  fieldGuidePantryId: 'wild-pantry',
  fieldGuidePantryHeading: 'Divoká spižírna ročních dob',
  fieldGuidePantryLead: 'Po dojedení vloček a poslední špetky soli nesou zimu čtyři opory:',
  fieldGuidePantry: [
    {
      id: 'cutthroat-brook-trout',
      badge: 'Bílkoviny a olej na kůži',
      name: 'Pstruzi a siveni z žulových tůní',
      latinOrLocalName: 'Studené pramenité vody',
      summary: 'Loveni šetrně do Tessiných proutěných vrší.',
      homesteadUseLabel: 'Role ve spíži:',
      homesteadUse: 'Čerstvě pečení, pět tuctů uzených proužků a tuk na impregnaci bot.'
    },
    {
      id: 'huckleberry-thimbleberry',
      badge: 'Letní sklizeň',
      name: 'Horské borůvky, muchovníky a ostružiníky',
      latinOrLocalName: 'Slunné jižní stráně',
      summary: 'Pět akrů tmavých bobulí dozrávajících na letním slunci.',
      homesteadUseLabel: 'Role ve spíži:',
      homesteadUse: 'Usušeny na kůře do osmnácti svitků trvanlivé ovocné kůže.'
    },
    {
      id: 'camas-biscuitroot',
      badge: 'Divoké hlízy',
      name: 'Modrý ladoník (Camas), kořen lomatia a divoká cibule',
      latinOrLocalName: 'Kamenité louky ověřené v květu',
      summary: 'Sklízeny s ohledem na jarní obnovu porostu.',
      homesteadUseLabel: 'Role ve spíži:',
      homesteadUse: 'Pomalu pečené v horké zemi dosladka nebo drcené na mouku.'
    },
    {
      id: 'hazelnuts-rosehips',
      badge: 'Pebblin zářijový objev',
      name: 'Divoké lískové oříšky a mrazem zesládlé šípky',
      latinOrLocalName: 'Corylus cornuta & Rosa woodsii',
      summary: 'Objeveny díky třem oříškům na Pebblině kameni 19. září.',
      homesteadUseLabel: 'Role ve spíži:',
      homesteadUse: 'Čtrnáct liber oříšků, šípkový čaj plný vitaminu C a dvacet zimních koláčků.'
    }
  ],
  fieldGuideWoodratId: 'pebble-biology',
  fieldGuideWoodratKicker: 'Skutečná zoologie okresu Ferry • Neotoma cinerea',
  fieldGuideWoodratHeading: 'Proč je samička tarbíkomyši huňatoocasé dokonalá spolubydlící',
  fieldGuideWoodratLead: 'Horská tarbíkomyš připomíná čistotného křížence činčily a veverky:',
  fieldGuideWoodratFacts: [
    {
      title: 'Činčilí kožíšek, sametové uši a veverčí ocas',
      detail: 'Hebká skořicově šedá srst, velké kulaté uši, bílé tlapky a huňatý ocas do horských zim.'
    },
    {
      title: 'Sněhobílé bříško = samička zcela bez zápachu',
      detail: 'Samci mají pižmovou žlutou hrudní žlázu; samičky jako Pebble mají čistě bílé bříško bez jakéhokoli pachu.'
    },
    {
      title: 'Samotářská strážkyně trámů',
      detail: 'Každá tarbíkomyš hájí své hnízdo sama—Pebble tak přirozeně nepustí do srubu myši.'
    },
    {
      title: 'Výměnný obchod a bubnování tlapkou',
      detail: 'Proslulá výměnou šišek a oříšků za lesklé kamínky a rychlým bubnováním zadní tlapkou do suchého dřeva.'
    },
    {
      title: 'Divoká svoboda a věrnost domovu',
      detail: 'Nikdy v kleci; na podzim a v zimě se nerozmnožuje a na jaře si samička trvale drží své domovské hnízdo.'
    }
  ],
  fieldGuideWoodratImgAlt: 'Pebble sedí na Lukově flanelovém zápěstí a chroupe lískový oříšek.',
  fieldGuideWoodratCaption: 'Narozená ve volnosti, bez zápachu, samotářská a oddaná svým třem hudebním lidem.',

  craftsKicker: 'O příběhu Cedar Run • Lesní inženýrství šesti rukou',
  craftsHeading: 'Řemeslná dílna Cedar Run',
  craftsLead: 'Každý výrobek řeší skutečný zlom—poslední zrnko soli, podzimní vlhko či potok o teplotě 38 °F.',
  craftsProblemLabel: 'Vyřešená výzva:',
  craftsMethodLabel: 'Lesní materiál a postup:',
  craftsReadBtn: 'Otevřít kapitolu v knize',
  craftCards: [
    {
      id: 'salt-free-alder-smoking',
      badge: 'Srpnové řemeslo 1 • 1. epizoda, 7. kapitola',
      title: 'Studená udírna s kamenným kanálem a vrbové rošty',
      problemSolved: 'Uchovat pstruhy a bobule na zimu bez jediného zrnka soli.',
      materialsAndMethod: 'Desetistopý kamenný kanál vede chladný kouř z olše třicet šest hodin do týpí z cedrové kůry.',
      chapterUrl: `${BOOK_BASE}/paths/alder-smokehouse-and-weir/e001/c007/p001`,
      imageUrl: PLATES.augCraft1,
      imageAlt: 'Luke u kamenného topeniště udírny vedle Tessy a Sadie.'
    },
    {
      id: 'flood-clay-kiln',
      badge: 'Srpnové řemeslo 2 • 1. epizoda, 7. kapitola',
      title: 'Dvanáct vypálených nádob z ledovcového jílu',
      problemSolved: 'Ochránit pečené cibulky a oříšky před podzimní vlhkostí.',
      materialsAndMethod: 'Modrošedý jíl ostřený žulovým pískem se vypálí v kamenné jámě a zapečetí smolou pod břidlicí.',
      chapterUrl: `${BOOK_BASE}/paths/creek-clay-kiln-and-root-cellar/e001/c007/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Luke vytahuje vypálenou nádobu ze žhavého popela.'
    },
    {
      id: 'wood-ash-mint-soap',
      badge: 'Srpnové řemeslo 3 • 1. epizoda, 7. kapitola',
      title: 'Jemné táborové mýdlo z olšového popela a máty',
      problemSolved: 'Prát jediné bavlněné oblečení bez znečištění potoka.',
      materialsAndMethod: 'Bílý popel prokapaný cedrovou násypkou se svaří s tukem, kapkou pryskyřice a divokou mátou.',
      chapterUrl: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001`,
      imageUrl: PLATES.augCraft3,
      imageAlt: 'Sadie a Tessa u cedrové násypky před dřevníkem na čtyři sáhy.'
    },
    {
      id: 'hot-stone-steam-alcove',
      badge: 'Říjnové řemeslo 1 • 2. epizoda, 3. kapitola',
      title: 'Cedrová parní lázeň vyhřátá na 88 °F',
      problemSolved: 'Mytí v teple a máchání prádla, když voda v potoce klesne na 38 °F.',
      materialsAndMethod: 'Dvanáct suchých žulových valounů rozpálených v ohni se v mechem utěsněné komoře polévá mátovo-cedrovou vodou.',
      chapterUrl: `${BOOK_BASE}/paths/hot-stone-cedar-bathhouse/e002/c003/p001`,
      imageUrl: PLATES.octSteamExt,
      imageAlt: 'Luke nese žhavý valoun do parní lázně pod dohledem Pebble.'
    },
    {
      id: 'beaten-cedar-bark-wool',
      badge: 'Říjnové řemeslo 2 • 2. epizoda, 3. kapitola',
      title: 'Vložky z cedrového rouna, mokasíny a matrace z orobince',
      problemSolved: 'Zdvojnásobit teplo letních košil a bot bez utracení jediného dolaru ze 412 $.',
      materialsAndMethod: 'Vnitřní kůra padlého cedru se naklepe na měkkou vlnu a prošije s bílým chmýřím orobince.',
      chapterUrl: `${BOOK_BASE}/paths/cedar-bark-winter-gear-and-loft/e002/c003/p001`,
      imageUrl: PLATES.octCedarWool,
      imageAlt: 'Tessa klepe cedrové lýko, Sadie šije mokasín a Pebble drží chmýří.'
    },
    {
      id: 'tamarack-double-wall',
      badge: 'Společný říjnový základ • 2. epizoda, 2. kapitola',
      title: 'Šestipalcová dvojitá stěna ze zlatého jehličí a komín',
      problemSolved: 'Udržet uvnitř 70 °F, i když venku mrzne na 24 °F.',
      materialsAndMethod: 'Suché zlaté modřínové jehličí vyplňuje dutinu mezi dvěma cedrovými stěnami za těžkými dveřmi na závoru.',
      chapterUrl: `${BOOK_BASE}/e002/c002/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Luke a Tessa pěchují zlaté modřínové jehličí do dvojité stěny.'
    }
  ],

  gearKicker: 'O příběhu Cedar Run • Inventář odchodu z 20. června 2000',
  gearHeading: 'Co přešlo přes ostnatý drát: tři batohy a 412 dolarů',
  gearLead:
    'Vše v den osmnáctých narozenin unesla troje záda—žádné litinové pánve, žádné skleněné lucerny a 412 dolarů netknutých až do prvního sněhu.',
  gearContentsHeading: 'Přesný seznam výbavy:',
  gearCards: [
    {
      id: 'owens-tool-roll',
      carrierBadge: 'V Lukově rámovém batohu',
      title: 'Voskovaný svitek tesařského nářadí dědečka Owena Sawyera',
      summary: 'Broušená ocel umožňující zpracovat padlý červený cedr bez hřebíků a elektřiny.',
      itemsList: [
        'Kované šindelové železo ve tvaru L (s dřevěnou palicí ke štípání rovných šindelů)',
        'Táborová sekyrka a obouruční poříz (na loupání kmenů a ztenčování ozvučných desek)',
        'Stočený 24palcový list obloukové pily (druhý den napnutý do rámu ze zeleného dřeva)',
        'Dvě dláta, zavírací nůž dědečka Owena, brousek, šídlo a háčky na pstruhy'
      ],
      imageUrl: PLATES.junRoute1,
      imageAlt: 'Luke štípe cedrové šindele nářadím dědečka Owena.'
    },
    {
      id: 'sadies-waterproof-pouch',
      carrierBadge: 'Střeženo v Sadiině batohu',
      title: 'Vodotěsné mapové pouzdro a netknutých 412 dolarů',
      summary: 'Chrání doklady plnoletosti a vrstevnicové mapy, které jim zachránily život.',
      itemsList: [
        '412 dolarů naspořených brigádami (145. den stále 100% netknutých)',
        'Všechny tři rodné listy a doklady potvrzující plnoletost od 20. června 2000',
        'Zalaminované topografické mapy údolí Cedar Run a hřebene Kettle Range',
        'Voděodolný zápisník písní, tužky, lékárnička a tři čisté bavlněné šátky'
      ],
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Sadie rozkládá mapu na žulové skále s Lukem a Tessou.'
    },
    {
      id: 'tessas-shelter-kit',
      carrierBadge: 'Rozděleno mezi Tessu a Luka',
      title: 'Stan první noci, křesadlo a zásoby na čtyři dny',
      summary: 'Skromná víkendová výbava, která se stala mostem k trvalé soběstačnosti.',
      itemsList: [
        'Modrobílý kopulový stan pro dva a pevná plachta (v říjnu sešitá do obalu matrace)',
        'Dva rozepnuté spacáky spojené ve společnou podložku a přikrývku plus dvě vlněné deky',
        'Křesadlo, šňůra, smaltovaná konvice, tři plecháčky a krabička soli (spotřebována 24. července)',
        'Ovesné vločky a fazole na čtyři dny (dojedeny 3. července)'
      ],
      imageUrl: PLATES.stormQuilt,
      imageAlt: 'Tessa, Luke a Sadie zachumlaní pod společnou přikrývkou u krbu.'
    },
    {
      id: 'clearwater-guitar-and-clothes',
      carrierBadge: 'Nesla Sadie a měli na sobě',
      title: 'Kytara Clearwater 1974 dědečka Owena a jediné oblečení',
      summary: 'Bez náhradního šatníku určuje péče o jediné bavlněné oblečení rytmus jejich dnů.',
      itemsList: [
        'Kytara Clearwater 1974 v pevném pouzdře (s kapodastrem, ladičkou a 3 náhradními strunami)',
        'Luke: šedé triko, olivová flanelová košile, džíny a kožené šněrovací boty',
        'Tessa: krémové triko henley, písková vesta, džíny, kožený náramek a boty',
        'Sadie: pruhované tričko, vínový svetr, džíny, tkaný náramek a boty'
      ],
      imageUrl: PLATES.dayTwoPool,
      imageAlt: 'Ledabyle odhozené oblečení a boty schnoucí na slunném balvanu u Cedar Run.'
    }
  ],

  builderKicker: 'Interaktivní nástroj Story Crossroads • 3 × 3 × 3 = 27 cest',
  builderHeading: 'Plánovač 27 kombinací lesního domova',
  builderLead:
    'Zvolte červnový přístřešek, srpnové řemeslo a říjnové zazimování a podívejte se, jak vypadá váš domov pod osmi palci listopadového sněhu.',
  builderStep1Heading: '1. Zvolte červnový přístřešek (Split 1)',
  builderStep2Heading: '2. Zvolte srpnové řemeslo (Split 2)',
  builderStep3Heading: '3. Zvolte říjnové zazimování (Split 3)',
  builderSelectedBadge: 'Zvolená cesta',
  builderChooseBadge: 'Vybrat tuto možnost',
  builderResultKickerPrefix: 'Kombinace domova #',
  builderResultOf27: 'z 27 rovnocenných cest',
  builderResultHeading: 'Váš domov ráno při prvním sněhu (12. listopadu)',
  builderSnowRoofLabel: 'Přístřešek a střecha pod osmi palci sněhu:',
  builderWinterLarderLabel: 'Srpnové zásoby a dřevo:',
  builderEveningWarmthLabel: 'Říjnové teplo a hudba u krbu:',
  builderPebblePerchLabel: 'Kde se hřeje Pebble:',
  builderPebblePerchNotes: [
    'Stočená v pelíšku z cedrového lýka u teplého kamenného komína—než otiskne čtyři tlapky do sněhu na zábradlí a vklouzne pod Lukův flanelový límec.',
    'Schoulená v teplé žulové kapse za stěnou vycpanou modřínovým jehličím—hlídá lískové oříšky i Lukův teplý límec.',
    'Usazená nad kamenným překladem ze 30. let u nezamrzajícího vnitřního pramene—poslouchá Sadiinu kytaru z Lukova límce.'
  ],
  builderStartEp1Btn: 'Začít 1. epizodu s tímto místem',
  builderStartEp2Btn: 'Přejít na 2. epizodu (Před prvním sněhem)',

  instrumentsKicker: 'Akustický zvuk roku 1975 • Horské dřevo a přírodní dozvuk',
  instrumentsHeading: 'Nástroje, trojhlasý zpěv a akustika sněhu',
  instrumentsLead:
    'Žádná elektřina, žádná loga—jen vyzrálé horské dřevo, bronzové struny, tři sourozenecké hlasy, Pebblina bubnující tlapka a ticho údolí.',
  instrumentsPlayerLabel: 'Hraje a ladění:',
  instrumentsStoryLabel: 'Role v příběhu:',
  instrumentCards: [
    {
      id: 'clearwater-dreadnought',
      badge: 'Základ • Přenesena 20. června',
      name: 'Kytara Clearwater 1974 dědečka Owena',
      playerAndTuning: 'Sadie a Luke Bridgerovi • Standard, Drop-D a otevřené D',
      constructionAndTone: 'Vyzrálý smrk a mahagon s hlubokým basem a zvonivými výškami.',
      storyRole: 'Podladěná do D za červencového lijáku zrodí „Rain on Split Cedar“ a přiláká Pebble.',
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Sadie hraje na kytaru dědečka Owena u ranního ohně.'
    },
    {
      id: 'pegged-cedar-rhythm-box',
      badge: 'Vyřezán 35. den • 24. července 2000',
      name: 'Tessin čepovaný smrkovo-cedrový rytmický box',
      playerAndTuning: 'Tessa Bridgerová • Ostrý okraj a hluboký bas dlaní',
      constructionAndTone: 'Stěny z červeného cedru spojené modřínovými kolíky a tenká smrková deska.',
      storyRole: 'Dodá triu tep nahrávky z roku 1975 a vyvolá první Pebblinu bubnovanou odpověď.',
      imageUrl: PLATES.rhythmBox,
      imageAlt: 'Luke ztenčuje ozvučnou desku Tessina cedrového boxu.'
    },
    {
      id: 'mountain-drone-dulcimer',
      badge: 'Vyřezán 18. října 2000 • Split 3 Volba 3',
      name: 'Třístrunný horský dulcimer z červeného cedru',
      playerAndTuning: 'Tessa Bridgerová • Otevřené ladění D-A-D',
      constructionAndTone: 'Jádrové dřevo padlého cedru s otvory ve tvaru jehličí a třemi náhradními strunami dědečka Owena.',
      storyRole: 'Naplní vyhřátou světnici stříbřitým souzvukem, zatímco Pebble sedí Sadii na rameni.',
      imageUrl: PLATES.octDulcimer,
      imageAlt: 'Tessa hraje na cedrový dulcimer vedle Sadie a Pebble.'
    },
    {
      id: 'three-part-sibling-harmony',
      badge: 'Osmnáct let společného dechu',
      name: 'Trojhlasý sourozenecký zpěv a Pebblino bubnování',
      playerAndTuning: 'Sadie (soprán), Tessa (alt) a Luke (baryton)',
      constructionAndTone: 'Tři hlasy splývající v klidu lesa v jediný hřejivý tón.',
      storyRole: 'Doprovázeny spokojeným zadupáním Pebble na teplém trámu.',
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebble na cedrovém trámu nad třemi sourozenci.'
    }
  ],
  acousticsSectionId: 'valley-acoustics',
  acousticsHeading: 'Jak déšť a sníh mění zvuk údolí',
  acousticsRainTitle: 'Horský déšť na štípaných cedrových šindelích',
  acousticsRainBody: 'Liják bubnující do cedrové střechy promění celý srub v hřejivou ozvučnou skříň.',
  acousticsSnowTitle: 'Osm palců prašanu bez jediné ozvěny',
  acousticsSnowBody: 'Když 12. listopadu pokryje prašan každou větev, skalní ozvěna zmizí—hlasy znějí blízko jako v sametovém studiu.',

  galleryKicker: 'Obrazový archiv • 25 širokoúhlých scén 16:9',
  galleryHeading: 'Scény ze Cedar Run (Červen – Listopad 2000)',
  galleryLead: 'Všech 25 ilustrací v neořezaném širokoúhlém formátu 16:9 z lesa Colville bez sopek—s přirozeným táborovým životem a tarbíkomyší Pebble.',
  galleryFilterAria: 'Filtrovat ilustrace podle období',
  galleryFilterAll: 'Všech 25 obrazů',
  galleryFilterJune: 'Červnový odchod (6)',
  galleryFilterJuly: 'Povodeň a Pebble (10)',
  galleryFilterAugust: 'Srpnová řemesla (4)',
  galleryFilterOctober: 'Zlatý říjen (4)',
  galleryFilterSnow: 'První sníh (1)',
  galleryZoomBtn: 'Zvětšit v 16:9',
  galleryReadChapterBtn: 'Otevřít kapitolu',
  galleryCloseModalBtn: 'Zavřít náhled',
  galleryPlates: buildGalleryPlates([
    ['20. června • 1. ep., 1. kap.', 'První noc za zadním plotem', 'První noc klidu pětatřicet stop nad Cedar Run.', 'Luke, Tessa a Sadie u ohně první noci před stanem.'],
    ['21. června • 1. ep., 1. kap.', 'Koupel v tůni a odhozené šaty', 'Zmačkané džíny, košile a boty schnou na teplé žule.', 'Ledabyle odhozené šaty na skále před smějícími se trojčaty ve vodě.'],
    ['22. června • 1. ep., 2. kap.', 'Vyloučení záplavové soutěsky', 'Čtení mapy vysoko na skále před prvním rozcestím.', 'Trojčata nad mapou na žulové vyhlídce.'],
    ['Split 1 • Místo 1', 'Štípání cedrových šindelů', 'Luke štípe padlý cedr, Tessa klade vrbovou vrši.', 'Luke štípe cedr, Tessa u vody a Sadie skládá kameny krbu.'],
    ['Split 1 • Místo 2', 'Zídka pod jižním žulovým převisem', 'Suché zdivo pod dvanáctistopým skalním stropem.', 'Trojčata stavějí žulovou zídku pod převisem.'],
    ['Split 1 • Místo 3', 'Krovy na studánce ze 30. let', 'Nové krovy nad mechem porostlým zdivem a čistým pramenem.', 'Trojčata osazují krovy na kamennou studánku.'],
    ['3. července • Místo 1', 'Hotová cedrová veranda', 'Čtyři stopy suché verandy vysoko nad pstruhovou tůní.', 'Dokončený cedrový srub s pstruhy na ohni a kytarou.'],
    ['3. července • Místo 2', 'Hliněná malta a sušené borůvky', 'Zídka utěsněná jílem a borůvky schnoucí na kůře.', 'Luke spáruje zídku, Tessa suší bobule a Sadie hraje.'],
    ['3. července • Místo 3', 'Střecha v sedle a zlaté lišky', 'Cedrové šindele vedle košíků zlatých lišek.', 'Obnovená studánka s košíky zlatých lišek.'],
    ['6. července • Průtrž mračen', 'V suchu pod cedrovým přístřeškem', 'Čtyřicet hodin deště venku a trojhlas u ohně.', 'Trojčata pod dekou na suché verandě v lijáku.'],
    ['6. července • U krbu', 'Pářící se džíny a „Rain on Split Cedar“', 'Mokré šaty visí volně přes cedrovou tyč u krbu.', 'Mokré džíny schnou u krbu, zatímco tři zpívají pod přikrývkou.'],
    ['8. července • Pohřbená zátoka', 'Kde bývala nízká písečná pláž', 'Dvanáct stop dravého proudu nad odmítnutou zátokou.', 'Trojčata hledí ze skály na rozvodněnou soutěsku.'],
    ['8. července • Půlnoční hvězdy', 'Mléčná dráha nad umytými borovicemi', 'Průzračné nebe po bouři pro „River of Stars“.', 'Trojčata na verandě pod zářícím obloukem Mléčné dráhy.'],
    ['24. července • 35. den', 'Tessin čepovaný cedrový box', 'Luke ztenčuje smrkovou desku pořízem.', 'Luke vyřezává Tessin rytmický box vedle Sadie.'],
    ['24. července • Žulová tůň', 'Šestistopá tůň vyhloubená povodní', 'Odhozené šaty a boty na bílé žule nad vodopádem.', 'Zmačkané šaty na bílé žule před plavajícími trojčaty.'],
    ['24. července • Obchod s Pebble', 'Šupina šišky za bílý křemenný oblázek', 'Pebble svírá oblázek na trámu a bubnuje tlapkou.', 'Pebble s bílým oblázkem na cedrovém trámu nad trojčaty.'],
    ['14. srpna • Řemeslo 1', 'Olšová udírna a vrbové rošty', 'Uzení pstruzi a ovocná kůže zcela bez soli.', 'Luke u udírny vedle Tessy a Sadie u sušáků.'],
    ['14. srpna • Řemeslo 2', 'Výpal dvanácti hliněných nádob', 'Nádoby z ledovcového jílu zapečetěné smolou.', 'Luke vytahuje vypálenou nádobu z ohniště.'],
    ['14. srpna • Řemeslo 3', 'Mátové mýdlo a čtyři sáhy dřeva', 'Louhování bílého popela před plným dřevníkem.', 'Luke štípe dřevo vedle Sadie a Tessy u násypky na popel.'],
    ['14. srpna • Mátová pěna', 'První zkouška divokého mátového mýdla', 'Sněhobílá pěna v žulové tůňce dál od potoka.', 'Trojčata se smějí s mýdlovou pěnou ve vlasech.'],
    ['19. září • 2. ep., 1. kap.', 'První mráz a Pebbliny oříšky', 'Pebble na Lukově zápěstí u tří divokých oříšků.', 'Pebble na Lukově flanelovém rukávu u výměnného kamene.'],
    ['8. října • 2. ep., 2. kap.', 'Zlaté jehličí modřínu a dvojitá stěna', 'Šest palců suchého jehličí za cedrovými prkny a závorou.', 'Luke a Tessa vycpávají dvojitou stěnu zlatým jehličím.'],
    ['18. října • Řemeslo 1', 'Žhavé valouny pro parní lázeň', 'Luke nese rozpálený kámen do lázně pod dohledem Pebble.', 'Luke nese žhavý valoun k cedrové lázni s Pebble na střeše.'],
    ['18. října • Řemeslo 3', 'Cedrový dulcimer a šípková spíž', 'Tessa hraje na třístrunný dulcimer s Pebble na Sadii.', 'Tessa s dulcimerem, Sadie s kytarou a Pebble na rameni.'],
    ['12. listopadu • První sníh', 'Osm palců prašanu a Pebble v Lukově límci', 'Stopy na zábradlí a Pebble v teple pod Lukovou bradou.', 'Trojčata zpívají na zasněžené verandě s Pebble v Lukově límci.']
  ])
};

/**
 * ============================================================================
 * 9. `la` — LATINA (ROMANA — CLASSICAL ROMAN LATIN)
 * ============================================================================
 */
const LA_ENCYCLOPEDIA: CedarRunEncyclopediaPack = {
  extraRoutes: [
    {
      path: '/about/timeline',
      navLabel: 'Annales',
      seoTitle: 'Annales Cedar Run | A Die Primo ad Nivem Primam',
      seoDescription:
        'Sequere Lucam, Tessam, Sadiam et Pebblam a die XX Iunii MM per diluvium Iulii et larices aureas usque ad primam nivem Novembris.',
      ogImage: PLATES.sepGoldCrest
    },
    {
      path: '/about/field-guide',
      navLabel: 'Natura Silvae',
      seoTitle: 'Index Naturae Colville | Arbores, Cella et Pebbla',
      seoDescription:
        'Cognosce arbores, bacas, radices atque veram naturam gliris cauda villosa Pebblae in valle intacta Cedar Run.',
      ogImage: PLATES.sepFrostPebble
    },
    {
      path: '/about/crafts',
      navLabel: 'Artes Tugurii',
      seoTitle: 'Officina Sex Manuum | Artes Silvestres Cedar Run',
      seoDescription:
        'Vide quomodo trigemini saponem menthae, vasa fictilia, tructas sine sale fumosas, vellera cedrina et sudatorium saxeum fabricent.',
      ogImage: PLATES.octCedarWool
    },
    {
      path: '/about/gear',
      navLabel: 'Sarcinae et $412',
      seoTitle: 'Ultra Saeptum Lata | Tres Sacci et CCCCXII Dollaria',
      seoDescription:
        'Inspice singula ferramenta avi Oweni, sacculum Sadiae cum CCCCXII dollariis intactis, tabernaculum Tessae vestesque Iunii.',
      ogImage: PLATES.nightOne
    },
    {
      path: '/crossroads/builder',
      navLabel: 'Architectus XXVII Viarum',
      seoTitle: 'Architectus XXVII Formarum Domus | Story Crossroads',
      seoDescription:
        'Coniunge sedem Iunii, artem Augusti et opus Octobris ut domum tuam sub octo unciis nivis Novembris prospicias.',
      ogImage: PLATES.octDoubleWall
    },
    {
      path: '/songbook/instruments',
      navLabel: 'Organa et Sonus',
      seoTitle: 'Organa Musica, Concentus et Vox Nivis | Cedar Run',
      seoDescription:
        'Nosce citharam Clearwater MCMLXXIV avi Oweni, arcam cedrinam Tessae, psalterium trium chordarum et silentium nivis sine echo.',
      ogImage: PLATES.octDulcimer
    },
    {
      path: '/gallery',
      navLabel: 'Pinacotheca',
      seoTitle: 'Tabulae Cedar Run | XXV Imagines Latissimae (16:9)',
      seoDescription:
        'Lustra XXV tabulas panoramicae formae ex Cedar Run—a nocte prima per diluvium et calculum Pebblae ad primam nivem Novembris.',
      ogImage: PLATES.novFirstSnow
    }
  ],

  sidebarNavTimeline: 'Annales (Dies I–CXLV)',
  sidebarNavFieldGuide: 'Arbores, Cella et Pebbla',
  sidebarNavCrafts: 'Officina Artium Silvestrium',
  sidebarNavGear: 'Tres Sacci et CCCCXII $',
  sidebarNavBuilder: 'Architectus (XXVII Formae)',
  sidebarNavInstruments: 'Organa et Vox Nivis',
  sidebarNavGallery: 'Pinacotheca 16:9 (XXV)',

  timelineKicker: 'De Cedar Run • Diarium Temporum (Iunius – November MM)',
  timelineHeading: 'Centum Quadraginta Quinque Dies Ultra Saeptum',
  timelineLead:
    'Persequere omnem mutationem temporum a die natali octavo decimo usque ad mane tacitum Novembris sub octo unciis nivis.',
  timelineFilterAria: 'Discerne annales per tempus anni',
  timelineFilterAll: 'Omnia Momenta (VIII)',
  timelineFilterSummer: 'Episodium I: Aestas (Dies I–LXXV)',
  timelineFilterAutumn: 'Episodium II: Autumnus et Nix (Dies XCI–CXLV)',
  timelineReadChapterBtn: 'Lege Caput',
  timelinePebbleLabel: 'Momentum Pebblae:',
  timelineEntries: [
    {
      id: 'day-01-wire',
      season: 'summer',
      dayBadge: 'Dies I • Episodium I, Caput I',
      dateLabel: 'XX Iunii MM',
      title: 'Dies Natalis XVIII et Quinque Milia Ultra Saeptum',
      summary:
        'Domo eiecti quod dividi nollent, Lucas, Tessa et Sadia quinque milia in Silvam Colville incedunt, sinum humilem vitant et tabernaculum XXXV pedibus altius in granito ponunt.',
      chapterUrl: `${BOOK_BASE}/e001/c001/p001`,
      imageUrl: PLATES.nightOne,
      imageAlt: 'Lucas, Tessa et Sadia ad ignem noctis primae ante tabernaculum.'
    },
    {
      id: 'day-03-footholds',
      season: 'summer',
      dayBadge: 'Dies III–XIV • Split 1 (III Sedes)',
      dateLabel: 'XXII Iunii – III Iulii MM',
      title: 'Tres Sedes Altae et Finis Avenae',
      summary:
        'Tabula Sadiae inspecta alveum torrentis vitant primamque domum in Ripa Cedrina, sub Rupe Prominente aut in Fonte Lapideo anni MCMXXX aedificant.',
      chapterUrl: `${BOOK_BASE}/e001/c002/p001`,
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Trigemini tabulam montium in alta rupe inspicientes.'
    },
    {
      id: 'day-17-deluge',
      season: 'summer',
      dayBadge: 'Dies XVII–XIX • Rejoin Hub #1',
      dateLabel: 'VI – VIII Iulii MM',
      title: 'Quadraginta Horae Diluvii et Sinus Obrutus',
      summary:
        'Tuti sub tecto sicco carmen „Rain on Split Cedar“ componunt—deinde duodecim pedes torrentis sinum humilem obruentes vident.',
      pebbleNote:
        'Iuvenis femina fera Neotoma cinerea sub tigna sicca ascendit tectumque et citharam sibi vindicat.',
      chapterUrl: `${BOOK_BASE}/e001/c005/p001`,
      imageUrl: PLATES.floodBuried,
      imageAlt: 'Trigemini de rupe alta diluvium fauces implens spectantes.'
    },
    {
      id: 'day-35-pebble',
      season: 'summer',
      dayBadge: 'Dies XXXV • Episodium I, Caput VI',
      dateLabel: 'XXIV Iulii MM',
      title: 'Arca Cedrina, Stagnum Politum et Nomen Pebblae',
      summary:
        'Lucas arcam sonoram Tessae polit, in stagno sex pedum natant et ultimum granum salis consumunt CCCCXII dollariis intactis.',
      pebbleNote:
        'Squamam strobili menthamque pro calculo albo Tessae permutat pedeque posteriore ad numerum tympanizat.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebbla in trabe cedrina calculum album tenens.'
    },
    {
      id: 'day-56-august',
      season: 'summer',
      dayBadge: 'Dies LVI • Split 2 (III Artes Augusti)',
      dateLabel: 'XIV Augusti MM',
      title: 'Copia Augusti: Fumarium, Fornax Fictilis aut Sapo Menthae',
      summary:
        'Sex manus aut fumarium alneum, aut duodecim vasa fictilia, aut saponem cineris cum quattuor struebus ligni parant.',
      chapterUrl: `${BOOK_BASE}/e001/c006/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Lucas vas fictile coctum forcipe lignea ex igne tollens.'
    },
    {
      id: 'day-75-crest',
      season: 'summer',
      dayBadge: 'Dies LXXV • Finis Episodii I',
      dateLabel: 'III Septembris MM',
      title: 'Undequadraginta Gradus Mane et Primum Aurum in Iugo',
      summary:
        'Novem viae aestivae conveniunt cum larices in V.M pedibus flavescunt et carmen „Gold on the Tamarack“ canitur.',
      pebbleNote:
        'Micam fulgentem in saxo suo pro frusto bacae siccae ponit.',
      chapterUrl: `${BOOK_BASE}/e001/c008/p001`,
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Tessa, Lucas et Sadia ad ignem matutinum canentes.'
    },
    {
      id: 'day-91-frost',
      season: 'autumn',
      dayBadge: 'Dies XCI–CX • Episodium II, Capita I–II',
      dateLabel: 'XIX Septembris – VIII Octobris MM',
      title: 'Avellanae Pebblae et Duplex Paries Acuum Aurearum',
      summary:
        'Post primam pruinam avellanae Pebblae ad convallem apricam ducunt; die VIII Octobris duplicem parietem acubus aureis laricis farciunt.',
      pebbleNote:
        'Mane in carpo Lucae sedet calculumque album iuxta caminum interiorem transfert.',
      chapterUrl: `${BOOK_BASE}/e002/c001/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Lucas et Tessa acus aureas laricis in duplicem parietem farcientes.'
    },
    {
      id: 'day-145-snow',
      season: 'autumn',
      dayBadge: 'Dies CXX–CXLV • Split 3 et Nix Prima',
      dateLabel: 'XVIII Octobris – XII Novembris MM',
      title: 'Munimen Octobris et Octo Unciae Nivis Tacitae',
      summary:
        'Omnes XXVII viae die XII Novembris in porticu sicca concentu sine echo coram silva candida coniunguntur.',
      pebbleNote:
        'Vestigia parva in nive relinquit atque sub collare laneum calidum Lucae se condit.',
      chapterUrl: `${BOOK_BASE}/e002/c005/p001`,
      imageUrl: PLATES.novFirstSnow,
      imageAlt: 'Trigemini in porticu sicca coram nive canentes cum Pebbla in collari Lucae.'
    }
  ],

  fieldGuideKicker: 'De Cedar Run • Historia Naturalis Silvae Colville',
  fieldGuideHeading: 'Arbores, Cella Silvestris et Vera Natura Pebblae',
  fieldGuideLead:
    'Omnia ex vallibus graniticis sine montibus igniferis comitatus Ferry proveniunt—ex arboribus vento stratis fruticibusque perennibus lecta.',
  fieldGuideTreesId: 'homestead-trees',
  fieldGuideTreesHeading: 'Quattuor Arbores Domesticae ad Cedar Run',
  fieldGuideTreesLead: 'Nulla arbore viva caesa, quattuor genera omnia fere suppeditant:',
  fieldGuideTrees: [
    {
      id: 'western-red-cedar',
      badge: 'Tectum, Parietes et Vellus',
      name: 'Cedrus Rubra Occidentalis',
      latinOrLocalName: 'Thuja plicata • Trunci Caduchi',
      summary: 'Lignum recti fili putredini resistens quod ferro avi Oweni facile finditur.',
      homesteadUseLabel: 'Usus in Castris:',
      homesteadUse: 'Scandulae, tabulae, arca sonora, psalterium et liber interior mollis ad soccos.'
    },
    {
      id: 'western-larch',
      badge: 'Munimen et Ignis Purus',
      name: 'Larix Occidentalis (Tamarack)',
      latinOrLocalName: 'Larix occidentalis • Conifera Decidua',
      summary: 'Mense Octobri aurea fit acusque siccas alte demittit.',
      homesteadUseLabel: 'Usus in Castris:',
      homesteadUse: 'Duplicem parietem culcitamque farcit et magno calore sine fumo ardet.'
    },
    {
      id: 'ponderosa-pine',
      badge: 'Resina Impervia',
      name: 'Pinus Ponderosa',
      latinOrLocalName: 'Pinus ponderosa • Ripae Apricae',
      summary: 'Altae pinus cortice cupreo resinaque fulva.',
      homesteadUseLabel: 'Usus in Castris:',
      homesteadUse: 'Opercula fictilia signat, organa glutinat calceosque munit.'
    },
    {
      id: 'red-alder',
      badge: 'Fumus Dulcis et Cinis Saponis',
      name: 'Alnus Rubra et Cornus Riparia',
      latinOrLocalName: 'Alnus rubra & Cornus sericea • Margines Rivi',
      summary: 'Arbores ripariae iuxta glareas rivi.',
      homesteadUseLabel: 'Usus in Castris:',
      homesteadUse: 'Tructas sine sale fumat, cinerem candidum saponis dat nassasque texit.'
    }
  ],
  fieldGuidePantryId: 'wild-pantry',
  fieldGuidePantryHeading: 'Cella Silvestris per Tempora Anni',
  fieldGuidePantryLead: 'Consumptis avena et sale, quattuor copiae hiemem sustinent:',
  fieldGuidePantry: [
    {
      id: 'cutthroat-brook-trout',
      badge: 'Cibus et Oleum Corii',
      name: 'Tructae Stagnorum Graniticorum',
      latinOrLocalName: 'Aquae Fontis Frigidae',
      summary: 'Nassis vimineis Tessae leniter captae.',
      homesteadUseLabel: 'Munus Cellae:',
      homesteadUse: 'Assae, sexaginta laminae fumosae et oleum ad calceos ungendos.'
    },
    {
      id: 'huckleberry-thimbleberry',
      badge: 'Messis Aestiva',
      name: 'Vaccinia Montana et Rubi Odorati',
      latinOrLocalName: 'Clivi Meridionales Aprici',
      summary: 'Quinque iugera bacarum purpurearum sub sole aestivo.',
      homesteadUseLabel: 'Munus Cellae:',
      homesteadUse: 'In duodeviginti volumina fructuum siccatorum ad hiemem curata.'
    },
    {
      id: 'camas-biscuitroot',
      badge: 'Radices Alibiles',
      name: 'Camassia Caerulea, Lomatium et Cepae Silvestres',
      latinOrLocalName: 'Prata Saxosa',
      summary: 'Caute effossae ut vere novo renascantur.',
      homesteadUseLabel: 'Munus Cellae:',
      homesteadUse: 'Sub saxis calidis dulciter tostae aut in farinam tritae.'
    },
    {
      id: 'hazelnuts-rosehips',
      badge: 'Inventum Pebblae',
      name: 'Avellanae Cornutae et Cynosbata Pruina Dulcia',
      latinOrLocalName: 'Corylus cornuta & Rosa woodsii',
      summary: 'Per tres avellanas Pebblae die XIX Septembris repertae.',
      homesteadUseLabel: 'Munus Cellae:',
      homesteadUse: 'Quattuordecim librae avellanarum, potio salubris et viginti placentae hiemales.'
    }
  ],
  fieldGuideWoodratId: 'pebble-biology',
  fieldGuideWoodratKicker: 'Zoologia Vera Comitatus Ferry • Neotoma cinerea',
  fieldGuideWoodratHeading: 'Cur Femina Glis Cauda Villosa Optima Contubernalis Sit',
  fieldGuideWoodratLead: 'Glis montana vellere molli sciuroque cauda munda ac curiosa est:',
  fieldGuideWoodratFacts: [
    {
      title: 'Vellus Molle, Aures Rotundae et Cauda Sciuri',
      detail: 'Pilus cinereo-cinnamomeus, aures velutinae, pedes candidi et cauda densa contra gelu.'
    },
    {
      title: 'Venter Niveus = Femina Sine Ullo Odore',
      detail: 'Mares glandulam pectoralem odoratam habent; feminae ut Pebbla ventrem candidum prorsus inodorum gerunt.'
    },
    {
      title: 'Custos Solitaria Tignorum',
      detail: 'Cum quaeque suum nidum sola defendat, Pebbla mures a tugurio arcet.'
    },
    {
      title: 'Permutatio Thesaurorum et Tympanum Pedis',
      detail: 'Squamas nucesque pro calculis albis permutat pedeque posteriore in ligno sicco tympanizat.'
    },
    {
      title: 'Libertas Fera et Fides Domus',
      detail: 'Numquam clausa; autumno hiemeque sola quiescit, vere autem nidum suum perpetuo retinet.'
    }
  ],
  fieldGuideWoodratImgAlt: 'Pebbla in carpo laneo Lucae avellanam rodens.',
  fieldGuideWoodratCaption: 'Libera nata, inodora, solitaria tribusque hominibus canoris dedita.',

  craftsKicker: 'De Cedar Run • Ars Silvestris Sex Manuum',
  craftsHeading: 'Officina Artium ad Cedar Run',
  craftsLead: 'Omne opus veram necessitatem solvit—defectum salis, umorem autumni aut aquam XXXVIII graduum.',
  craftsProblemLabel: 'Difficultas Superata:',
  craftsMethodLabel: 'Materia et Ratio Sex Manuum:',
  craftsReadBtn: 'Lege Hoc Caput in Libro',
  craftCards: [
    {
      id: 'salt-free-alder-smoking',
      badge: 'Ars Augusti I • Episodium I, Caput VII',
      title: 'Fumarium Frigidum Fossa Saxea et Crates Vimineae',
      problemSolved: 'Tructas bacasque sine ullo grano salis in hiemem servare.',
      materialsAndMethod: 'Fossa saxea decem pedum fumum alneum lenem in conum corticis cedrini XXXVI horas ducit.',
      chapterUrl: `${BOOK_BASE}/paths/alder-smokehouse-and-weir/e001/c007/p001`,
      imageUrl: PLATES.augCraft1,
      imageAlt: 'Lucas ad fumarium corticis cedrini iuxta Tessam et Sadiam.'
    },
    {
      id: 'flood-clay-kiln',
      badge: 'Ars Augusti II • Episodium I, Caput VII',
      title: 'Duodecim Vasa Fictilia Operculis Ardesiae Picatis',
      problemSolved: 'Bulbos tostos nucesque ab omni umore tutari.',
      materialsAndMethod: 'Argilla caerulea arena granitica temperata in fossa saxea coquitur resinaque pini signatur.',
      chapterUrl: `${BOOK_BASE}/paths/creek-clay-kiln-and-root-cellar/e001/c007/p001`,
      imageUrl: PLATES.augCraft2,
      imageAlt: 'Lucas vas fictile ex prunis tollens.'
    },
    {
      id: 'wood-ash-mint-soap',
      badge: 'Ars Augusti III • Episodium I, Caput VII',
      title: 'Sapo Lene ex Cinere Alneo et Mentha Silvestri',
      problemSolved: 'Vestes xylinas unicas sine sorde rivi lavare.',
      materialsAndMethod: 'Cinis candidus per infundibulum cedrinum colatus cum adipe, resina et mentha coquitur.',
      chapterUrl: `${BOOK_BASE}/paths/ash-lye-soap-and-cordwood-shed/e001/c007/p001`,
      imageUrl: PLATES.augCraft3,
      imageAlt: 'Sadia et Tessa ad infundibulum cineris ante cellam lignariam.'
    },
    {
      id: 'hot-stone-steam-alcove',
      badge: 'Ars Octobris I • Episodium II, Caput III',
      title: 'Sudatorium Cedrinum LXXXVIII Graduum',
      problemSolved: 'Calide lavari vestesque eluere cum rivus ad XXXVIII gradus cadit.',
      materialsAndMethod: 'Duodecim globi granitici candentes in cella cedrina musco farta aqua menthae et cedri perfunduntur.',
      chapterUrl: `${BOOK_BASE}/paths/hot-stone-cedar-bathhouse/e002/c003/p001`,
      imageUrl: PLATES.octSteamExt,
      imageAlt: 'Lucas saxum candens in sudatorium infert Pebbla de culmine spectante.'
    },
    {
      id: 'beaten-cedar-bark-wool',
      badge: 'Ars Octobris II • Episodium II, Caput III',
      title: 'Vellus Libri Cedrini, Socci et Culcita Typhae',
      problemSolved: 'Calorem vestium aestivarum duplicare CCCCXII dollariis intactis.',
      materialsAndMethod: 'Liber interior cedri caducae mollis tunditur atque cum lanugine alba typhae consuitur.',
      chapterUrl: `${BOOK_BASE}/paths/cedar-bark-winter-gear-and-loft/e002/c003/p001`,
      imageUrl: PLATES.octCedarWool,
      imageAlt: 'Tessa librum cedrinum tundit, Sadia soccum suit et Pebbla lanuginem tenet.'
    },
    {
      id: 'tamarack-double-wall',
      badge: 'Opus Commune Octobris • Episodium II, Caput II',
      title: 'Duplex Paries Acuum Aurearum Laricis et Caminus',
      problemSolved: 'Intus LXX gradus servare cum foris ad XXIV gradus gelat.',
      materialsAndMethod: 'Sex unciae acuum siccarum laricis inter duos parietes cedrinos post ianuam spissam conduntur.',
      chapterUrl: `${BOOK_BASE}/e002/c002/p001`,
      imageUrl: PLATES.octDoubleWall,
      imageAlt: 'Lucas et Tessa acus aureas in duplicem parietem farcientes.'
    }
  ],

  gearKicker: 'De Cedar Run • Index Discessus (XX Iunii MM)',
  gearHeading: 'Quae Ultra Saeptum Transierunt: Tres Sacci et CCCCXII Dollaria',
  gearLead:
    'Omnia die natali octavo decimo tribus tergis portata sunt—nullae sartagines ferreae, nullae lanternae vitreae et CCCCXII dollaria usque ad nivem intacta.',
  gearContentsHeading: 'Res Portatae:',
  gearCards: [
    {
      id: 'owens-tool-roll',
      carrierBadge: 'In Sacco Lucae',
      title: 'Volumen Ceratum Ferramentorum Avi Oweni Sawyer',
      summary: 'Chalybs acutus quo cedrus caduca sine clavis aut vi electrica fingitur.',
      itemsList: [
        'Ferrum scandulare in formam L cum malleo ligneo ad cedrum findendam',
        'Securis castrensis et culter bimanus curvus ad tabulas sonoras poliendas',
        'Lamina serrae XXIV unciarum die secundo in compagem ligni viridis tensa',
        'Duo scalpri, culter plicatilis avi Oweni, cos, subula et hami tructarum'
      ],
      imageUrl: PLATES.junRoute1,
      imageAlt: 'Lucas scandulas cedrinas ferro avi Oweni findens.'
    },
    {
      id: 'sadies-waterproof-pouch',
      carrierBadge: 'In Sacco Sadiae Custoditum',
      title: 'Sacculus Impervius et CCCCXII Dollaria Intacta',
      summary: 'Tabulas aetatis adultae chartasque montium servat.',
      itemsList: [
        'CCCCXII dollaria ex laboribus collecta (die CXLV adhuc omnino intacta)',
        'Tria diplomata natalia ius adultorum ab XX Iunii MM testantia',
        'Tabulae topographicae munitae vallis Cedar Run et iugi Kettle Range',
        'Libellus carminum impervius, graphia, medicamenta et tria sudaria xylina'
      ],
      imageUrl: PLATES.scoutingThree,
      imageAlt: 'Sadia tabulam in saxo explicans cum Luca et Tessa.'
    },
    {
      id: 'tessas-shelter-kit',
      carrierBadge: 'Inter Tessam et Lucam Divisum',
      title: 'Tabernaculum Noctis Primae, Ignitabulum et Avena Quattuor Dierum',
      summary: 'Parva supellex quae pons ad vitam liberam facta est.',
      itemsList: [
        'Tabernaculum caeruleo-album duorum locorum et velum crassum (Octobri in culcitam sutum)',
        'Duo sacci cubitorii in stragulum commune trium hominum expansi duaeque lodices laneae',
        'Virga ignifera, funis, lebes, tria pocula stannea et pyxis parva salis (XXIV Iulii exhausta)',
        'Avena et faseoli quattuor dierum (III Iulii finiti)'
      ],
      imageUrl: PLATES.stormQuilt,
      imageAlt: 'Tessa, Lucas et Sadia sub stragulo communi ad focum.'
    },
    {
      id: 'clearwater-guitar-and-clothes',
      carrierBadge: 'A Sadia Lata et Vestita',
      title: 'Cithara Clearwater MCMLXXIV et Vestes Unicae Iunii',
      summary: 'Sine vestibus mutatoriis cura unius habitus cotidianum ordinem regit.',
      itemsList: [
        'Cithara Clearwater anni MCMLXXIV in theca dura (cum tribus chordis aeneis reservatis)',
        'Lucas: tunica cinerea, amiculum laneum olivaceum, bracae et calcei coriacei',
        'Tessa: tunica lactea, vestis carbasea, bracae, armilla coriacea et calcei',
        'Sadia: tunica virgata, amiculum purpureum, bracae, filum textum et calcei'
      ],
      imageUrl: PLATES.dayTwoPool,
      imageAlt: 'Vestes temere iactae et calcei soluti in saxo aprico ad Cedar Run.'
    }
  ],

  builderKicker: 'Instrumentum Story Crossroads • III × III × III = XXVII Viae',
  builderHeading: 'Architectus XXVII Formarum Domus',
  builderLead:
    'Elige sedem Iunii, artem Augusti et opus Octobris ut domum tuam sub octo unciis nivis die XII Novembris videas.',
  builderStep1Heading: 'I. Elige Sedem Iunii (Split 1)',
  builderStep2Heading: 'II. Elige Artem Augusti (Split 2)',
  builderStep3Heading: 'III. Elige Munimen Octobris (Split 3)',
  builderSelectedBadge: 'Via Electa',
  builderChooseBadge: 'Elige Hanc Optionem',
  builderResultKickerPrefix: 'Forma Domus #',
  builderResultOf27: 'ex XXVII Viis Aequis',
  builderResultHeading: 'Domus Tua Mane Primae Nivis (XII Novembris)',
  builderSnowRoofLabel: 'Tugurium et Tectum sub Octo Unciis Nivis:',
  builderWinterLarderLabel: 'Copiae Augusti et Lignum:',
  builderEveningWarmthLabel: 'Calor Octobris et Musica Foci:',
  builderPebblePerchLabel: 'Ubi Pebbla Calida Manet:',
  builderPebblePerchNotes: [
    'In nido libri cedrini iuxta caminum saxeum interiorem—antequam vestigia parva in nive porticus imprimat et sub collare laneum Lucae se condat.',
    'In sinu granitico calido post duplicem parietem acuum laricis—custodiens avellanas et collare calidum Lucae.',
    'Supra limen lapideum anni MCMXXX prope fontem interiorem numquam gelantem—audiens citharam Sadiae ex collari Lucae.'
  ],
  builderStartEp1Btn: 'Incipe Episodium I Hac Sede',
  builderStartEp2Btn: 'Adi Episodium II (Ante Nivem Primam)',

  instrumentsKicker: 'Sonus Pastoralis MCMLXXV • Lignum Montanum et Echo Naturae',
  instrumentsHeading: 'Organa Musica, Tres Voces et Silentium Nivis',
  instrumentsLead:
    'Nulla vis electrica, nullum insigne—tantum lignum montanum, chordae aeneae, tres voces fraternae, pes Pebblae et pax vallis.',
  instrumentsPlayerLabel: 'Pulsatur A et Concentus:',
  instrumentsStoryLabel: 'Momentum in Fabula:',
  instrumentCards: [
    {
      id: 'clearwater-dreadnought',
      badge: 'Fundamentum • Lata XX Iunii',
      name: 'Cithara Clearwater MCMLXXIV Avi Oweni',
      playerAndTuning: 'Sadia et Lucas Bridger • Modus Communis et Re Gravis',
      constructionAndTone: 'Tabula abiegna vetus et dorsum mahogani sono profundo ac limpido.',
      storyRole: 'In diluvio Iulii carmen „Rain on Split Cedar“ gignit Pebblamque ad tigna vocat.',
      imageUrl: PLATES.sepGoldCrest,
      imageAlt: 'Sadia citharam avi Oweni ad ignem matutinum pulsans.'
    },
    {
      id: 'pegged-cedar-rhythm-box',
      badge: 'Sculpta Die XXXV • XXIV Iulii MM',
      name: 'Arca Sonora Cedrina et Abiegna Tessae',
      playerAndTuning: 'Tessa Bridger • Ictus Acutus Margine et Gravis Palma',
      constructionAndTone: 'Latera cedri rubrae clavis laricinis iuncta cum fronte tenui abiegna.',
      storyRole: 'Cor rhythmicum dat primumque responsum pedis Pebblae excitat.',
      imageUrl: PLATES.rhythmBox,
      imageAlt: 'Lucas frontem arcae cedrinae Tessae poliens.'
    },
    {
      id: 'mountain-drone-dulcimer',
      badge: 'Sculptum XVIII Octobris MM • Split 3 Optio 3',
      name: 'Psalterium Montanum Trium Chordarum ex Cedro Rubra',
      playerAndTuning: 'Tessa Bridger • Concentus Apertus D-A-D',
      constructionAndTone: 'Cor cedri siccae cum foraminibus formae acus laricis tribusque chordis avi Oweni.',
      storyRole: 'Conclave calidum dulci bombo implet Pebbla in umero Sadiae quiescente.',
      imageUrl: PLATES.octDulcimer,
      imageAlt: 'Tessa psalterium cedrinum iuxta Sadiam et Pebblam pulsans.'
    },
    {
      id: 'three-part-sibling-harmony',
      badge: 'Duodeviginti Anni Unius Spiritus',
      name: 'Concentus Trium Vocum et Tympanum Pebblae',
      playerAndTuning: 'Sadia (vox acuta), Tessa (media) et Lucas (gravis)',
      constructionAndTone: 'Tres spiritus in pace silvae quasi una vox coalescentes.',
      storyRole: 'Duobus ictibus placidis pedis Pebblae in trabe calida signatus.',
      imageUrl: PLATES.pebbleQuartz,
      imageAlt: 'Pebbla in trabe cedrina supra tres fratres.'
    }
  ],
  acousticsSectionId: 'valley-acoustics',
  acousticsHeading: 'Quomodo Imber et Nix Sonum Vallis Mutent',
  acousticsRainTitle: 'Imber Montanus in Scandulis Cedrinis',
  acousticsRainBody: 'Pluvia densa tectum cedrinum in magnam arcam sonoram tranquillam convertit.',
  acousticsSnowTitle: 'Octo Unciae Nivis Sine Ulla Echo',
  acousticsSnowBody: 'Cum nix mollis die XII Novembris omnem ramum tegit, omnis repercussio saxi evanescit—voces intimae ac purae manent.',

  galleryKicker: 'Pinacotheca • XXV Tabulae Latissimae 16:9',
  galleryHeading: 'Scaenae ex Cedar Run (Iunius – November MM)',
  galleryLead: 'Omnes XXV tabulae vera forma panoramica 16:9 in Silva Colville sine montibus igniferis—cum vestibus naturaliter positis et Pebbla.',
  galleryFilterAria: 'Discerne imagines per tempus anni',
  galleryFilterAll: 'Omnes XXV Tabulae',
  galleryFilterJune: 'Iunius (VI)',
  galleryFilterJuly: 'Diluvium et Pebbla (X)',
  galleryFilterAugust: 'Artes Augusti (IV)',
  galleryFilterOctober: 'October Aureus (IV)',
  galleryFilterSnow: 'Nix Prima (I)',
  galleryZoomBtn: 'Amplifica 16:9',
  galleryReadChapterBtn: 'Aperi Caput',
  galleryCloseModalBtn: 'Claude',
  galleryPlates: buildGalleryPlates([
    ['XX Iunii • Ep. I, Cap. I', 'Nox Prima Ultra Saeptum', 'Pax prima XXXV pedibus supra Cedar Run.', 'Lucas, Tessa et Sadia ad ignem noctis primae.'],
    ['XXI Iunii • Ep. I, Cap. I', 'Lavatio Nivalis et Vestes Iactae', 'Vestes et calcei soluti in granito aprico siccantur.', 'Vestes in saxo positae dum trigemini in stagno rident.'],
    ['XXII Iunii • Ep. I, Cap. II', 'Vitatio Faucium Torrentis', 'Inspectio tabulae in alta rupe ante primum bivium.', 'Trigemini tabulam in promunturio inspicientes.'],
    ['Split 1 • Sedes I', 'Fissura Scandularum Cedri', 'Lucas cedrum findit dum Tessa nassam ponit.', 'Lucas scandulas findens, Tessa ad aquam et Sadia ad focum.'],
    ['Split 1 • Sedes II', 'Murus sub Rupe Granitica', 'Saxa sicca sub tecto rupis duodecim pedum.', 'Trigemini murum graniticum sub rupe struentes.'],
    ['Split 1 • Sedes III', 'Tigna Nova in Fonte MCMXXX', 'Tigna abiegna super muros muscosos et fontem.', 'Trigemini tigna fonti lapideo imponentes.'],
    ['III Iulii • Sedes I', 'Porticus Cedrina Perfecta', 'Porticus quattuor pedum XXXV pedibus supra fauces.', 'Casa cedrina perfecta cum tructis et cithara.'],
    ['III Iulii • Sedes II', 'Lutum Argillae et Bacae Siccatae', 'Paries argilla clausus et vaccinia in cortice.', 'Lucas parietem muniens dum Tessa bacas siccat.'],
    ['III Iulii • Sedes III', 'Tectum Sellae et Fungi Aurei', 'Scandulae cedrinae iuxta corbes fungorum aureorum.', 'Fons lapideus perfectus cum fungis aureis.'],
    ['VI Iulii • Diluvium', 'Tuti sub Porticu Cedrina', 'Quadraginta horae imbrium foris et concentus intus.', 'Trigemini sub lodice in porticu sicca inter imbrem.'],
    ['VI Iulii • Focus', 'Vestes Fumantes et „Rain on Split Cedar“', 'Vestes madidae super perticam cedrinam siccantur.', 'Vestes ad focum siccantes dum tres sub stragulo canunt.'],
    ['VIII Iulii • Sinus Obrutus', 'Ubi Sinus Arenosus Fuerat', 'Duodecim pedes torrentis super sinum vitatum.', 'Trigemini de rupe torrentem spectantes.'],
    ['VIII Iulii • Via Lactea', 'Caelum Stellatum Post Imbrem', 'Via Lactea fulgens super pinus lotas.', 'Trigemini in porticu sub arcu Viae Lacteae.'],
    ['XXIV Iulii • Dies XXXV', 'Arca Sonora Cedrina Tessae', 'Lucas frontem abiegnam cultro polit.', 'Lucas arcam Tessae iuxta Sadiam sculpens.'],
    ['XXIV Iulii • Stagnum Novum', 'Stagnum Graniticum Sex Pedum', 'Vestes temere positae in granito candido.', 'Vestes in saxo candido ante trigeminos natantes.'],
    ['XXIV Iulii • Pebbla', 'Squama Strobili pro Calculo Albo', 'Pebbla calculum in trabe tenet pedeque tympanizat.', 'Pebbla cum calculo albo in trabe supra trigeminos.'],
    ['XIV Augusti • Ars I', 'Fumarium Alneum et Crates', 'Tructae fumosae et fructus sine sale.', 'Lucas ad fumarium iuxta Tessam et Sadiam.'],
    ['XIV Augusti • Ars II', 'Coctura Duodecim Vasorum', 'Vasa fictilia operculis ardesiae picatis.', 'Lucas vas fictile ex igne tollens.'],
    ['XIV Augusti • Ars III', 'Sapo Menthae et Quattuor Strues', 'Colatio cineris ante cellam lignariam.', 'Lucas lignum findens iuxta Sadiam et Tessam.'],
    ['XIV Augusti • Spuma Menthae', 'Primum Experimentum Saponis Menthae', 'Spuma candida in pelvi saxea procul a rivo.', 'Trigemini cum spuma saponis in crinibus ridentes.'],
    ['XIX Septembris • Ep. II, Cap. I', 'Pruina Prima et Avellanae Pebblae', 'Pebbla in carpo Lucae iuxta tres avellanas.', 'Pebbla in manica Lucae iuxta saxum permutationis.'],
    ['VIII Octobris • Ep. II, Cap. II', 'Acus Aureae Laricis et Duplex Paries', 'Sex unciae acuum siccarum post tabulas cedrinas.', 'Lucas et Tessa duplicem parietem acubus farcientes.'],
    ['XVIII Octobris • Ars I', 'Saxa Candentia Sudatorii', 'Lucas globum candentem sub oculis Pebblae infert.', 'Lucas saxum candens ad sudatorium ferens.'],
    ['XVIII Octobris • Ars III', 'Psalterium Cedrinum et Cynosbata', 'Tessa psalterium pulsat Pebbla in umero Sadiae.', 'Tessa cum psalterio, Sadia cum cithara et Pebbla.'],
    ['XII Novembris • Nix Prima', 'Octo Unciae Nivis et Pebbla in Collari Lucae', 'Vestigia parva et Pebbla calida sub mento Lucae.', 'Trigemini in porticu nivea canentes cum Pebbla in collari Lucae.']
  ])
};

const ENCYCLOPEDIA_REGISTRY: Record<LocaleCode, CedarRunEncyclopediaPack> = {
  'en-us': EN_US_ENCYCLOPEDIA,
  'en-gb': EN_GB_ENCYCLOPEDIA,
  'en-ca': EN_CA_ENCYCLOPEDIA,
  'x-valdauran': X_VALDAURAN_ENCYCLOPEDIA,
  'fr-ca': FR_CA_ENCYCLOPEDIA,
  fr: FR_FR_ENCYCLOPEDIA,
  de: DE_ENCYCLOPEDIA,
  cs: CS_ENCYCLOPEDIA,
  la: LA_ENCYCLOPEDIA
};

/**
 * Returns the strongly typed 9-language encyclopedia, planner, instruments,
 * and 25-plate gallery bundle for `locale` (defaulting safely to `en-us`).
 */
export function getCedarRunEncyclopediaPack(locale: LocaleCode | string): CedarRunEncyclopediaPack {
  const clean = String(locale || 'en-us').toLowerCase() as LocaleCode;
  return ENCYCLOPEDIA_REGISTRY[clean] || EN_US_ENCYCLOPEDIA;
}
