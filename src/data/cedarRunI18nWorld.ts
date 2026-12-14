/**
 * @license MIT
 * ============================================================================
 * src/data/cedarRunI18nWorld.ts — French (CA/EU), German, Czech & Roman Latin Packs
 * Property: https://cedarrun.raggiesoft.com (raggiesoft-cedar-run)
 * ============================================================================
 * PLAIN-ENGLISH OVERVIEW (100-LEVEL MULTILINGUAL REGISTRY GUIDE):
 *   What is this file?
 *     This companion module completes the 9-language translation table for
 *     `cedarrun.raggiesoft.com` by defining:
 *       5. `fr-ca` — Français (Canada)
 *       6. `fr`    — Français (Europe)
 *       7. `de`    — Deutsch
 *       8. `cs`    — Čeština
 *       9. `la`    — Latina (Romana — Classical Roman Latin)
 *     and exporting `CEDAR_RUN_LOCALES` + `getCedarRunLocalePack(code)`.
 *
 *   Why Keep Song Lyrics in Original Authored English With a Companion Banner?
 *     Under the RaggieSoft Multilingual Domain Charter (§12C.2), 100% of site
 *     navigation, headings, descriptions, character cards, shelter stages,
 *     Crossroads guides, and legal notices are localized into all 9 languages,
 *     while Sadie Bridger's authored English campfire song lyrics remain intact
 *     inside `<blockquote>` with a warm localized note (`songOriginalProseNotice`)
 *     so rhyme and three-part meter are never distorted!
 * ============================================================================
 */

import { CDN_BASE } from './cedarRunData';
import {
  EN_US_PACK,
  EN_GB_PACK,
  EN_CA_PACK,
  X_VALDAURAN_PACK,
  isSupportedLocaleCode,
  type LocaleCode,
  type CedarRunLocalePack
} from './cedarRunI18nTypes';

/**
 * ============================================================================
 * 5. `fr-ca` — FRANÇAIS (CANADA)
 * ============================================================================
 */
export const FR_CA_PACK: CedarRunLocalePack = {
  ...EN_US_PACK,
  code: 'fr-ca',
  htmlLang: 'fr-CA',
  ogLocale: 'fr_CA',
  nativeName: 'Français (CA)',

  skipLink: 'Passer au guide principal de la forêt',
  brandHomeAria: 'Guide sauvage Cedar Run — Accueil',
  brandTitle: 'Cedar Run',
  brandSub: 'Forêt de Colville • Story Crossroads',
  brandEmblemAlt: 'Emblème à trois voies RaggieSoft Story Crossroads',
  menuOpenLabel: 'Ouvrir le menu',
  menuCloseLabel: 'Fermer le menu',
  sectionsNavAria: 'Sections de Cedar Run',
  skyGroupAria: 'Éclairage du ciel forestier',
  skyAuto: 'Auto',
  skyDaylight: '☀️ Plein jour',
  skyNight: '🌌 Ciel étoilé',

  routes: [
    {
      path: '/',
      navLabel: 'Camp en forêt',
      seoTitle: 'Cedar Run | Guide sauvage et Story Crossroads',
      seoDescription:
        'Explorez la forêt nationale de Colville avec les triplés Luke, Tessa et Sadie Bridger : abris en cèdre, chansons et Story Crossroads.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    },
    {
      path: '/triplets',
      navLabel: 'Les triplés',
      seoTitle: 'Luke, Tessa et Sadie Bridger | Guide Cedar Run',
      seoDescription:
        'Découvrez Luke et ses sœurs jumelles Tessa et Sadie Bridger, les outils de grand-papa Owen et sa guitare acoustique de 1974.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`
    },
    {
      path: '/shelters',
      navLabel: 'Abri et récolte',
      seoTitle: 'Bâtir un abri et récolter | Guide Cedar Run',
      seoDescription:
        'Voyez comment Luke, Tessa et Sadie transforment une tente en nylon en refuge de cèdre rouge et de pierre sur le roc élevé.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route1_creek_bend_splitting_cedar_shakes.jpg`
    },
    {
      path: '/crossroads',
      navLabel: 'Story Crossroads',
      seoTitle: 'Neuf refuges d’été | Story Crossroads Cedar Run',
      seoDescription:
        'Découvrez les deux carrefours à trois voies de Cedar Run : trois abris hauts avant le déluge de juillet et trois métiers d’août.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_scouting_three_footholds.jpg`
    },
    {
      path: '/sky-and-seasons',
      navLabel: 'Pluie et étoiles',
      seoTitle: 'Pluie sur le cèdre et Voie lactée | Cedar Run',
      seoDescription:
        'Découvrez la vallée abritée de Cedar Run : pluie sur les bardeaux de cèdre, Voie lactée éclatante et neige poudreuse d’hiver.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`
    },
    {
      path: '/songbook',
      navLabel: 'Chansonnier 1975',
      seoTitle: 'Chansons de Cedar Run | Folk à trois voix',
      seoDescription:
        'Lisez les notes et paroles du chansonnier acoustique d’inspiration 1975 des triplés Bridger : guitare, percussion en bois et harmonies.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    }
  ],
  notFoundSeoTitle: 'Sentier introuvable (404) | Cedar Run',
  notFoundSeoDescription:
    'Ce sentier forestier est introuvable. Retournez au camp de Cedar Run ou lisez l’Épisode 1 dans Book Reader.',
  notFoundKicker: 'Balise introuvable • 404',
  notFoundHeading: 'Ce sentier a été emporté il y a des années',
  notFoundLead:
    'Impossible de trouver cette page le long du ruisseau Cedar Run. Revenez à la clairière du camp ou plongez dans l’Épisode 1 du roman interactif.',
  notFoundBtnHome: 'Retour au camp en forêt',
  notFoundBtnBook: 'Lire Cedar Run dans Book Reader',
  notFoundBtnMusic: 'Ouvrir The Listening Room',

  shelterTablistAria: 'Étapes de construction de l’abri',
  shelterMaterialsHeading: 'Matériaux récoltés et façonnés à la main',
  shelterRainLabel: 'Pluie et confort nocturne :',
  shelterStagePrefix: 'Étape',

  footholdTerrainLabel: 'Terrain :',
  footholdShelterLabel: 'Plan d’abri :',
  footholdFoodLabel: 'Récolte et eau :',
  footholdRainLabel: 'Sous la pluie :',
  footholdReadBtn: 'Suivre cette voie dans Book Reader →',

  augustCraftPreservedLabel: 'Réserves et métier d’août :',
  augustCraftReadBtn: 'Explorer ce métier d’août →',

  songbookTablistAria: 'Chansonnier acoustique 1975 de Cedar Run',
  songTrackPrefix: 'Piste',
  songFeelLabel: 'Ambiance musicale :',
  songArrangementLabel: 'Arrangement :',
  songReadChapterBtn: 'Lire le chapitre associé →',
  songListeningRoomBtn: 'Visiter The Listening Room →',
  songLyricHeading: 'Carnet de chansons au coin du feu',
  songOriginalProseNotice:
    'Note d’édition : Les paroles chantées par Sadie, Tessa et Luke sont conservées dans leur texte anglais original.',

  homeHeroKicker: '🌲 RaggieSoft Story Crossroads • Forêt nationale de Colville, été 2000',
  homeHeroTitle: 'Cinq milles après la clôture, personne ne crie—et personne ne les sépare.',
  homeHeroLead:
    'Toute leur vie, les triplés de dix-huit ans Luke, Tessa et Sadie Bridger ont aimé tout faire ensemble—et toute leur vie, leurs parents leur ont crié de prendre des chemins séparés. Mis à la porte le jour de leurs dix-huit ans pour avoir refusé de se quitter, ils franchissent la clôture arrière vers un million d’acres de forêt sans volcans dans le nord-est de l’État de Washington avec trois sacs de toile, une tente, les outils de grand-papa Owen et sa guitare acoustique de 1974.',
  homeHeroCtaRead: 'Commencer l’Épisode 1 →',
  homeHeroCtaCrossroads: 'Explorer les deux carrefours',
  homeHeroCtaMusic: 'Visiter The Listening Room',
  homeHeroCaption:
    'Un roman interactif où deux carrefours Story Crossroads à trois voies créent neuf refuges d’été distincts.',

  homeTripletsKicker: 'Six mains, une règle inséparable',
  homeTripletsHeading: 'Rencontrez Luke, Tessa et Sadie Bridger',
  homeTripletsLead:
    'Luke et ses sœurs jumelles identiques Tessa et Sadie transforment une première nuit de silence paisible en une vie bâtie à la main au cœur des bois.',
  homeTripletVoiceLabel: 'Voix musicale :',
  homeTripletPackLink: 'Sac à dos et spécialités →',

  homeCrossroadsKicker: 'Premier Story Crossroads • Roc élevé hors du couloir de crue',
  homeCrossroadsHeading: 'Trois refuges sur le roc élevé dans la vallée de Cedar Run',
  homeCrossroadsLead:
    'Après avoir sagement écarté l’anse sablonneuse au bord de l’eau avant le déluge de quarante heures en juillet, Luke, Tessa et Sadie choisissent parmi trois emplacements élevés qui reconvergent tout en gardant en mémoire l’abri exact que vous avez bâti.',

  homeShelterKicker: 'Progression du refuge bâti à la main',
  homeShelterHeading: 'D’une tente deux places au cèdre rouge et à la pierre',
  homeShelterLead:
    'Parcourez les quatre étapes pour voir comment le cèdre rouge tombé, le granit de Kettle Range et l’argile deviennent un abri sec à l’épreuve des crues.',

  homeSkyKicker: 'Déluge de quarante heures, neige douce et voûte étoilée',
  homeSkyHeading: 'La pluie sur les bardeaux de cèdre—et la Voie lactée au-dessus des pins',
  homeSkyPara1:
    'Nichée dans une vallée abritée à 1 900 pieds d’altitude au sud de la frontière britanno-colombienne—loin des volcans des Cascades—Cedar Run traverse les grandes pluies d’été sur le roc élevé et accueille une neige poudreuse légère en hiver.',
  homeSkyPara2:
    'Après dix-huit ans dans une maison bruyante, les triplés adorent la pluie : écouter quarante heures d’averse tambouriner sur un toit bien sec, puis admirer à minuit la Voie lactée brillant à quatre-vingts milles de tout lampadaire.',
  homeSkyCta: 'Explorer les saisons et le ciel nocturne →',
  homeSkyCaption:
    'À quatre-vingts milles de toute ville, les nuits claires après la pluie dévoilent une rivière d’étoiles au-dessus de Cedar Run.',

  homeSongbookKicker: 'Chaleur acoustique des années 1975',
  homeSongbookHeading: 'Le chansonnier du feu de camp de Cedar Run',
  homeSongbookLead:
    'Inspiré par l’époque chaleureuse de 1975 : guitare acoustique aux doigts, caisse de percussion en cèdre et harmonies fraternelles à trois voix sur la guitare Clearwater 1974 de grand-papa Owen.',

  tripletsPageKicker: 'Guide des personnages et des sacs • Nés le 20 juin 1982',
  tripletsPageHeading: 'Luke, Tessa et Sadie Bridger',
  tripletsPageLead:
    'Luke et ses sœurs jumelles Tessa et Sadie sont partis avec seulement trois sacs de toile—et dix-huit ans d’habitude de travailler ensemble à six mains.',
  tripletsHeroAlt:
    'Jeans jetés à la hâte, chemise en flanelle olive froissée, henley crème, chandail rayé et bottes de cuir délacées posés au sec sur un rocher de granit au soleil près de Cedar Run tandis que Luke, Tessa et Sadie rient jusqu’aux clavicules dans l’eau émeraude.',
  tripletsHeroCaption:
    'Premier matin à Cedar Run : garder leurs seuls vêtements de coton bien au sec sur le granit chaud pendant que l’eau vive efface dix-huit ans de tension.',
  tripletSpotLabel: 'Comment le ou la reconnaître :',
  tripletPackLabel: 'Emporté derrière la clôture :',
  tripletSkillsHeading: 'Spécialités en forêt',
  tripletHarmonyLabel: 'Voix d’harmonie :',
  triplets: [
    {
      ...EN_US_PACK.triplets[0],
      role: 'Frère triplé • Narrateur (« je ») et charpentier',
      birthNote: 'Né le 20 juin 1982 (18 ans à l’été 2000)',
      visualSignature:
        'Cheveux châtain clair pâlis par le soleil de juillet, yeux noisette, t-shirt gris chiné sous une chemise de flanelle olive, jeans et bottes de travail.',
      wildernessSkills: [
        'Fendre des planches et des bardeaux de cèdre rouge avec le départoir en acier et le maillet en mélèze',
        'Monter des murs de granit en pierre sèche et lire les gorges de crue en montagne',
        'Sculpter la caisse de percussion en cèdre, des cuillères et des poutres faîtières en sapin'
      ],
      musicalVoice: 'Baryton-ténor chaleureux et guitare rythmique en accord ouvert.',
      carriedInPack:
        'La trousse en toile cirée de grand-papa Owen Sawyer (départoir, hachette, plane à deux poignées, lame de scie à archet, ciseaux à bois, pierre à aiguiser, corde et hameçons).',
      bio: 'Calme, observateur et protecteur envers ses sœurs, Luke a appris la charpenterie et la maçonnerie sèche dans l’atelier de grand-papa Owen. Quand leurs parents ont exigé qu’ils se séparent à dix-huit ans, Luke a soulevé le fil barbelé vers la forêt.'
    },
    {
      ...EN_US_PACK.triplets[1],
      role: 'Sœur jumelle #1 • Mécanicienne des bois, cueilleuse et gardienne de l’âtre',
      birthNote: 'Née le 20 juin 1982 (18 ans à l’été 2000)',
      visualSignature:
        'Longs cheveux châtains attachés à mi-tête par un cordon de cuir, yeux gris-noisette, chandail henley crème sous une veste en toile beige et bracelet de cuir tressé.',
      wildernessSkills: [
        'Tresser des nasses en saule rouge pour les truites fardées',
        'Récolter bleuets sauvages, framboises, farine de quenouille, bulbes de camas et chanterelles dorées',
        'Veiller sur le fumoir à l’aulne doux et jouer de sa caisse de percussion en cèdre chevillé'
      ],
      musicalVoice: 'Alto-mezzo claire et pulsation percussive sur caisse de bois.',
      carriedInPack:
        'La tente dôme bleue et blanche, la tige à étincelles au ferrocerium, la corde de nylon tressée et la moitié de l’avoine et des haricots secs.',
      bio: 'Directe, intrépide et heureuse dès qu’elle résout un problème concret de ses mains, Tessa transforme l’inquiétude en action immédiate. Donnez-lui des tiges de saule, des pierres de rivière ou une pente de bleuets sauvages, et le camp devient un foyer avant le coucher du soleil.'
    },
    {
      ...EN_US_PACK.triplets[2],
      role: 'Sœur jumelle #2 • Navigatrice, soins et auteure-compositrice',
      birthNote: 'Née le 20 juin 1982 (18 ans à l’été 2000)',
      visualSignature:
        'Visage identique à Tessa avec ses cheveux châtains détachés sur les épaules, chandail rayé marine et blanc sous un cardigan bordeaux et bracelet tressé.',
      wildernessSkills: [
        'Lire les bassins versants, le drainage d’air froid et les sources sur les cartes topographiques',
        'Filtrer la cendre blanche d’aulne pour fabriquer du savon à la menthe sauvage et sécher des pâtes de fruits',
        'Tisanes forestières, gestion des réserves et conservation à l’eau vive'
      ],
      musicalVoice:
        'Soprano-mezzo cristalline de style 1975, guitare acoustique aux doigts et arrangeuse des harmonies à trois voix.',
      carriedInPack:
        'La guitare Clearwater 1974 de grand-papa Owen dans son étui noir, les cartes plastifiées, la bouilloire émaillée et la pochette étanche avec leurs 412 $ intacts.',
      bio: 'Réfléchie et déterminée sous un sourire paisible, Sadie anticipe le relief et les saisons trois coups à l’avance. Chaque soir près des braises, ses accords acoustiques font de trois jeunes de dix-huit ans un véritable groupe.'
    }
  ],

  sheltersPageKicker: 'Ingénierie sauvage et garde-manger forestier',
  sheltersPageHeading: 'Comment leur abri grandit au fil de l’été',
  sheltersPageLead:
    'Sans abattre un seul arbre vivant ni visiter le moindre magasin, les triplés bâtissent sur le roc élevé à partir de cèdre rouge tombé, de sapin pelé, de granit, d’argile glaciaire et de récoltes sauvages.',
  shelterStages: [
    {
      ...EN_US_PACK.shelterStages[0],
      label: 'Étape 1 : Tente sur le roc',
      timeline: 'Jours 1–2 • Fin juin 2000',
      headline: 'Trente-cinq pieds au-dessus de la gorge : tente dôme, feu et paix absolue',
      summary:
        'Écartant l’anse de sable basse près de l’eau pour ne jamais dormir dans un entonnoir de crue, Luke, Tessa et Sadie montent leur tente trente-cinq pieds plus haut sur le roc granitique et unissent leurs deux sacs de couchage.',
      materialsUsed: [
        'Tente dôme bleue et blanche sur la terrasse rocheuse à 35 pieds',
        'Branches basses sèches de pin ponderosa et écorce interne de cèdre',
        'Foyer de pierre creusé jusqu’au sable minéral'
      ],
      rainAndWarmthNote:
        'Protégés sous cent pieds de pins loin des crues, avec trois étoiles nettes par l’aération du toit et aucun cri dans la nuit.'
    },
    {
      ...EN_US_PACK.shelterStages[1],
      label: 'Étape 2 : Plancher surélevé',
      timeline: 'Semaine 1 • Fin juin 2000',
      headline: 'S’élever du sol frais grâce au cèdre chablis et au sapin pelé',
      summary:
        'Sans couper un seul arbre vivant, les triplés fendent des planches droites de cèdre rouge avec le départoir de grand-papa Owen et un maillet en mélèze—surélevant leur lit de dix-huit pouces.',
      materialsUsed: [
        'Cèdre rouge de l’Ouest tombé de quatre-vingts pieds',
        'Longerons en sapin de Douglas pelé et fourches faîtières',
        'Ligatures en racines d’épinette et écorce de cèdre'
      ],
      rainAndWarmthNote:
        'Quand l’averse d’été dévale la montagne, l’eau glisse sous le plancher surélevé tandis que l’âtre en pierre renvoie la chaleur.'
    },
    {
      ...EN_US_PACK.shelterStages[2],
      label: 'Étape 3 : Galerie et déluge',
      timeline: 'Semaines 2–4 • Juillet 2000',
      headline: 'Murs étanches, quarante heures de déluge et galerie à guitare',
      summary:
        'Achevé juste au moment où s’épuise le dernier flocon d’avoine, le toit en bardeaux de cèdre, le mortier d’argile et l’avant-toit de quatre pieds gardent les triplés bien au sec pendant que quarante heures de déluge engloutissent l’anse basse.',
      materialsUsed: [
        'Dalles de granit scellées au mortier d’argile et de mousse',
        'Double rangée de bardeaux de cèdre fendu et triple écorce',
        'Chevilles de séchage près de l’âtre et galerie couverte de quatre pieds'
      ],
      rainAndWarmthNote:
        'Même sous quarante heures de pluie torrentielle, pas une goutte n’entre—inspirant la chanson « Rain on Split Cedar ».'
    },
    {
      ...EN_US_PACK.shelterStages[3],
      label: 'Étape 4 : Réserves d’août',
      timeline: 'Août–Septembre 2000',
      headline: 'Truite fumée, jarres d’argile, quatre cordes de mélèze et premier or',
      summary:
        'Au sommet de l’abondance d’août, les triplés ajoutent truite fumée à l’aulne, jarres en argile glaciaire cuites au feu ou savon à la menthe sauvage et remise de quatre cordes avant que septembre ne dore les hauts mélèzes.',
      materialsUsed: [
        'Fumoir en écorce de cèdre et claies de saule au soleil',
        'Jarres en terre cuite scellées à la résine de pin sous couvercles d’ardoise',
        'Quatre cordes de mélèze fendu et trémie à cendre pour le savon'
      ],
      rainAndWarmthNote:
        'Soixante-quinze jours après la clôture—avec leurs 412 $ toujours intacts—la Voie lactée embrase le ciel dégagé.'
    }
  ],

  crossroadsPageKicker: 'RaggieSoft Story Crossroads • Deux losanges à 3 voies = Neuf refuges',
  crossroadsPageHeading: 'Neuf combinaisons de refuges d’été dans Cedar Run',
  crossroadsPageLead:
    'Dans les romans interactifs RaggieSoft Story Crossroads, les branches divergent puis reconvergent naturellement en gardant chaque choix en mémoire. Votre abri de juin et votre métier d’août forment neuf refuges sauvages distincts :',
  crossroadsDecisionBtn: 'Lire le choix du Chapitre 2 dans Book Reader →',
  footholds: [
    {
      ...EN_US_PACK.footholds[0],
      badge: 'Carrefour 1 • Option 1',
      title: 'La terrasse de cèdre au coude du ruisseau',
      locationSummary: 'Trente-cinq pieds sur le roc granitique au-dessus de trois bassins émeraude',
      shelterStrategy:
        'Écartant l’anse sablonneuse inondable, les triplés s’appuient sur un cèdre rouge tombé de quatre-vingts pieds pour fendre planches et bardeaux au départoir.',
      forageAndWater:
        'Nasses en saule rouge pour les truites fardées, fraises et framboises sauvages, galettes de quenouille et jeunes orties.',
      rainExperience:
        'Même sous quarante heures de déluge, la pluie ruisselle sur les bardeaux de cèdre trente-cinq pieds au-dessus du torrent.'
    },
    {
      ...EN_US_PACK.footholds[1],
      badge: 'Carrefour 1 • Option 2',
      title: 'L’abri sous le surplomb de granit plein sud',
      locationSummary: 'Un demi-mille plus haut au-dessus de cinq acres de prairie ensoleillée',
      shelterStrategy:
        'Fermer une alcôve rocheuse sèche de douze pieds de profondeur avec des dalles de granit, des perches de pin et du mortier d’argile sous une cheminée naturelle.',
      forageAndWater:
        'Bleuets de montagne séchés sur le granit chaud, bulbes de camas rôtis, oignons sauvages et source fraîche à soixante pas.',
      rainExperience:
        'Un rideau d’argent tombe devant le rebord rocheux tandis que dix mille tonnes de granit restituent la chaleur du soleil toute la nuit.'
    },
    {
      ...EN_US_PACK.footholds[2],
      badge: 'Carrefour 1 • Option 3',
      title: 'La source en pierre oubliée des années 1930',
      locationSummary: 'Col abrité de sapins et de mélèzes à la tête de la source',
      shelterStrategy:
        'Hisser une poutre faîtière en sapin de seize pieds, des chevrons de mélèze, une triple écorce de cèdre et une galerie sud sur quatre murs de pierre de 1930.',
      forageAndWater:
        'Chanterelles dorées séchées sous les chevrons, framboises sauvages, racines rôties et bassin intérieur d’eau vive à 42 °F.',
      rainExperience:
        'La pluie de montagne murmure sur l’écorce épaisse pendant que la source cristalline chante le long du mur nord.'
    }
  ],
  augustCrossroadsKicker: 'Second Story Crossroads • Abondance d’août (Chapitre 6 → Chapitre 8)',
  augustCrossroadsHeading: 'Quel grand métier d’août bâtissent leurs six mains ?',
  augustCrossroadsLead:
    'Après avoir traversé le déluge de juillet et versé leur dernière pincée de sel, les trois abris reconvergent avant de bifurquer vers trois projets d’ingénierie sauvage en août :',
  augustDecisionBtn: 'Lire le carrefour d’août (Chapitre 6) →',
  augustCrafts: [
    {
      ...EN_US_PACK.augustCrafts[0],
      badge: 'Carrefour 2 • Métier 1',
      title: 'Le fumoir à l’aulne doux et les claies de saule',
      summary:
        'Creuser une tranchée couverte de pierres sur dix pieds alimentant un tipi en écorce de cèdre à côté de tables de séchage en saule pelé.',
      preservedStores:
        'Cinq douzaines de filets de truite fumés dorés et dix-huit rouleaux d’écorce remplis de cuir de bleuets—conservés sans un grain de sel acheté.'
    },
    {
      ...EN_US_PACK.augustCrafts[1],
      badge: 'Carrefour 2 • Métier 2',
      title: 'Le four à poterie d’argile glaciaire et la cache d’ardoise',
      summary:
        'Extraire l’argile bleue-grise mise à nu par la crue de juillet, la dégraisser au sable de granit et cuire au feu de vraies jarres en terre cuite.',
      preservedStores:
        'Douze jarres étanches scellées à la résine de pin sous couvercles d’ardoise dans une cache fraîche garnie de mousse, de camas rôtis et d’oignons séchés.'
    },
    {
      ...EN_US_PACK.augustCrafts[2],
      badge: 'Carrefour 2 • Métier 3',
      title: 'Savon à la menthe sauvage, tisanes et remise de quatre cordes',
      summary:
        'Lessiver six semaines de cendre blanche d’aulne dans une trémie en cèdre pour fabriquer un savon doux à la menthe et à la résine près d’un bûcher couvert.',
      preservedStores:
        'Pains de savon parfumé à la menthe sauvage, bouquets d’églantier et de menthe sous les chevrons et quatre cordes de mélèze sec sous avant-toit.'
    }
  ],

  skyPageKicker: 'Forêt nationale de Colville • Zéro volcan',
  skyPageHeading: 'Déluges d’été, neige poudreuse intérieure et Voie lactée',
  skyPageLead:
    'La chaîne de Kettle River est faite de granit ancien, de pins, de cèdres et de mélèzes dorés d’automne dans l’ombre pluvieuse des Cascades—sous l’un des ciels nocturnes les plus purs d’Amérique du Nord.',
  skyPageCaption:
    'Cliquez sur « 🌌 Ciel étoilé » en haut à droite pour afficher tout le site dans la palette nocturne de Cedar Run.',
  skyCard1Kicker: 'Sanctuaire en hauteur',
  skyCard1Title: 'Pourquoi ils aiment la pluie',
  skyCard1Body:
    'En sécurité trente-cinq pieds au-dessus de la gorge étroite, Luke, Tessa et Sadie accueillent chaque averse. Quarante heures de bruit blanc régulier sur leur toit sec effacent tout souvenir d’une maison bruyante.',
  skyCard2Kicker: 'Neige sèche de l’intérieur',
  skyCard2Title: 'Vallée abritée et poudreuse légère',
  skyCard2Body:
    'À 150 milles à l’est des Cascades, la vallée à 1 900 pieds évite la neige lourde côtière : après l’or des mélèzes d’octobre tombent des neiges poudreuses silencieuses qui isolent les toits tandis que le ruisseau continue de couler clair.',
  skyCard3Kicker: 'Regarder là-haut ensemble',
  skyCard3Title: 'Ciels purs de la Voie lactée',
  skyCard3Body:
    'À plus de quatre-vingts milles de tout dôme lumineux urbain, un ciel lavé par l’orage révèle des dizaines de milliers d’étoiles et l’arche argentée de la Voie lactée d’une crête à l’autre.',

  songbookPageKicker: 'Engine Room Records • Esprit folk pastoral de 1975',
  songbookPageHeading: 'Chansons de Cedar Run',
  songbookPageLead:
    'Chaque soir près des braises, Sadie prend la guitare Clearwater 1974 de grand-papa Owen, Tessa marque le rythme sur sa caisse en cèdre et les trois triplés unissent leurs voix.',
  songs: [
    {
      ...EN_US_PACK.songs[0],
      chapterTieIn: 'Épisode 1, Chapitre 1 • Eau de fonte et cèdre rouge',
      tempoAndFeel: 'Ballade folk pastorale 1975 • Bande analogique chaleureuse',
      instruments: 'Guitares acoustiques 6 et 12 cordes, piano droit, basse sans frettes, harmonies à trois voix',
      storyContext:
        'Écrite après leur toute première nuit silencieuse derrière la clôture et leur baignade matinale dans le bassin de granit.'
    },
    {
      ...EN_US_PACK.songs[1],
      chapterTieIn: 'Épisode 1, Chapitre 5 • Quand le ciel s’est ouvert sur Kettle Range',
      tempoAndFeel: 'Guitare acoustique douce en ré grave et harmonie de pluie',
      instruments: 'Guitare dreadnought en ré grave, percussion douce sur bois, voix jumelles et baryton',
      storyContext:
        'Composée sous leur couverture commune pendant que leurs jeans sèchent près de l’âtre et que quarante heures de déluge tambourinent sur leur toit.'
    },
    {
      ...EN_US_PACK.songs[2],
      chapterTieIn: 'Voie 1 • La terrasse de cèdre au coude du ruisseau',
      tempoAndFeel: 'Groove conteur acoustique ensoleillé des années 1970',
      instruments: 'Deux guitares à cordes d’acier, caisse de percussion en cèdre, contrebasse chaleureuse',
      storyContext:
        'Rythmée par le claquement net du départoir fendant le cèdre rouge trente-cinq pieds au-dessus de la gorge et les truites dorées de Tessa.'
    },
    {
      ...EN_US_PACK.songs[3],
      chapterTieIn: 'Voie 2 • L’abri sous le surplomb de granit plein sud',
      tempoAndFeel: 'Ballade acoustique de prairie et piano droit 1975',
      instruments: 'Arpèges de guitare acoustique, accords de piano droit, refrain à trois voix',
      storyContext:
        'Inspirée par cinq acres de bleuets sauvages au soleil et par la falaise de granit rayonnant sa chaleur jusqu’après minuit.'
    },
    {
      ...EN_US_PACK.songs[4],
      chapterTieIn: 'Voie 3 • La source en pierre oubliée',
      tempoAndFeel: 'Valse acoustique de haute crête et harmonica 1975',
      instruments: 'Guitare en 3/4 aux doigts, harmonica doux, harmonies fraternelles aériennes',
      storyContext:
        'Chantée sous les chevrons neufs en mélèze au sommet des murs de pierre de 1930 tandis que l’eau vive murmure à l’intérieur.'
    },
    {
      ...EN_US_PACK.songs[5],
      chapterTieIn: 'Épisode 1, Chapitre 5 • Là où se trouvait le banc de sable (Minuit)',
      tempoAndFeel: 'Nocturne ample 1975 • Piano en cascade et 12 cordes',
      instruments: 'Piano acoustique, harmoniques 12 cordes, harmonies vocales soutenues dans la nuit calme',
      storyContext:
        'Après quarante heures de pluie ayant purifié l’air des montagnes, Luke, Tessa et Sadie contemplent la Voie lactée sous leurs couvertures de laine.'
    }
  ],

  footerHeading: 'Cedar Run • Un univers RaggieSoft Story Crossroads',
  footerCreditText:
    'Écrit, produit et publié par Michael P. Ragsdale à travers RaggieSoft Story Crossroads, Ocean View Archives et Engine Room Records.',
  footerPillBook: '📚 Lire dans Book Reader',
  footerPillMusic: '🎧 Écouter dans The Listening Room',
  footerPillLore: '🧭 Archives universelles de Lore',
  footerPillBackstage: '🎬 RaggieSoft Backstage',
  footerLicenseLabel: 'Licences ouvertes :',
  footerLicenseBodyBeforeMit: 'Le code source est publié sous ',
  footerLicenseBodyBetween: '. Les chapitres, personnages, illustrations et paroles sont sous ',
  footerLicenseBodyCommercialPrefix: ' (demandes commerciales via ',
  footerLicenseBodyAfter: ').',
  footerGovernanceLabel: 'Gouvernance RaggieSoft :',
  footerPrivacy: 'Confidentialité',
  footerTerms: 'Conditions d’utilisation',
  footerAiGovernance: 'IA et processus créatif | Gouvernance RaggieSoft',
  footerDisclaimerAria: 'Avis de fiction',
  footerDisclaimerLabel: 'Avis relatif aux personnes et entités fictives :',
  footerDisclaimerBody:
    'Cedar Run est une œuvre de fiction. Tous les personnages (dont Luke, Tessa et Sadie Bridger, Owen Sawyer ainsi que Richard et Evelyn Bridger), groupes, universités (CPI, VDU), entreprises (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire, Clearwater), réseaux de transport et événements du réseau RaggieSoft sont fictifs. Les noms géographiques publics tels que Colville National Forest et Kettle River Range servent uniquement de cadre à des lieux fictifs comme Cedar Run Creek. RaggieSoft, RaggieSoft Media, Engine Room Records, Ocean View Archives et RaggieSoft Story Crossroads sont des noms de marque personnels non constitués en société de Michael P. Ragsdale.'
};

/**
 * ============================================================================
 * 6. `fr` — FRANÇAIS (EUROPE)
 * ============================================================================
 */
export const FR_EU_PACK: CedarRunLocalePack = {
  ...FR_CA_PACK,
  code: 'fr',
  htmlLang: 'fr-FR',
  ogLocale: 'fr_FR',
  nativeName: 'Français',
  homeSkyPara1:
    'Nichée dans une vallée abritée à 1 900 pieds d’altitude dans la forêt nationale de Colville—loin des volcans de la chaîne des Cascades—Cedar Run traverse les grandes pluies d’été sur le roc élevé et accueille une neige poudreuse légère en hiver.',
  triplets: FR_CA_PACK.triplets.map((t) =>
    t.id === 'tessa'
      ? {
          ...t,
          visualSignature:
            'Longs cheveux châtains attachés à mi-tête par un cordon de cuir, yeux gris-noisette, pull henley crème sous un gilet en toile beige et bracelet de cuir tressé.',
          wildernessSkills: [
            'Tresser des nasses en saule rouge pour les truites fardées',
            'Récolter myrtilles de montagne, framboises sauvages, farine de massette, bulbes de camas et chanterelles dorées',
            'Veiller sur le fumoir à l’aulne doux et jouer de sa caisse de percussion en cèdre chevillé'
          ]
        }
      : t.id === 'sadie'
        ? {
            ...t,
            visualSignature:
              'Visage identique à Tessa avec ses cheveux châtains détachés sur les épaules, t-shirt rayé marine et blanc sous un gilet bordeaux et bracelet tressé.'
          }
        : t
  )
};

/**
 * ============================================================================
 * 7. `de` — DEUTSCH
 * ============================================================================
 */
export const DE_PACK: CedarRunLocalePack = {
  ...EN_US_PACK,
  code: 'de',
  htmlLang: 'de-DE',
  ogLocale: 'de_DE',
  nativeName: 'Deutsch',

  skipLink: 'Direkt zum Waldführer springen',
  brandHomeAria: 'Cedar Run Wildnisführer — Startseite',
  brandTitle: 'Cedar Run',
  brandSub: 'Colville-Wildnis • Story Crossroads',
  brandEmblemAlt: 'Drei-Wege-Emblem von RaggieSoft Story Crossroads',
  menuOpenLabel: 'Menü öffnen',
  menuCloseLabel: 'Menü schließen',
  sectionsNavAria: 'Bereiche von Cedar Run',
  skyGroupAria: 'Himmelsbeleuchtung im Wald',
  skyAuto: 'Auto',
  skyDaylight: '☀️ Tageslicht',
  skyNight: '🌌 Sternenhimmel',

  routes: [
    {
      path: '/',
      navLabel: 'Waldlager',
      seoTitle: 'Cedar Run | Wildnis-Weltenführer & Story Crossroads',
      seoDescription:
        'Begleiten Sie die achtzehnjährigen Drillinge Luke, Tessa und Sadie Bridger in den Colville National Forest: Zedernhütten, Lieder und Story Crossroads.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    },
    {
      path: '/triplets',
      navLabel: 'Die Drillinge',
      seoTitle: 'Luke, Tessa & Sadie Bridger | Cedar Run Handbuch',
      seoDescription:
        'Lernen Sie Bruder Luke und die eineiigen Zwillingsschwestern Tessa und Sadie Bridger sowie Großvater Owens Werkzeuge und Gitarre von 1974 kennen.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`
    },
    {
      path: '/shelters',
      navLabel: 'Bau & Vorräte',
      seoTitle: 'Schutzbau & Wildvorräte | Cedar Run Führer',
      seoDescription:
        'Verfolgen Sie, wie Luke, Tessa und Sadie aus einem kleinen Zelt ein sicheres Zuhause aus Riesen-Lebensbaum und Flussstein auf hohem Fels bauen.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route1_creek_bend_splitting_cedar_shakes.jpg`
    },
    {
      path: '/crossroads',
      navLabel: 'Story Crossroads',
      seoTitle: 'Neun Sommer-Heimstätten | Cedar Run Crossroads',
      seoDescription:
        'Entdecken Sie beide Drei-Wege-Entscheidungen in Cedar Run: drei hochgelegene Lager vor der Juliflut und drei Handwerksprojekte im August.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_scouting_three_footholds.jpg`
    },
    {
      path: '/sky-and-seasons',
      navLabel: 'Regen & Sterne',
      seoTitle: 'Regen auf Zedernholz & Milchstraße | Cedar Run',
      seoDescription:
        'Erleben Sie das geschützte Tal von Cedar Run: Bergregen auf Zedernschindeln, funkelnde Milchstraßennächte und leiser Pulverschnee.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`
    },
    {
      path: '/songbook',
      navLabel: 'Liederbuch 1975',
      seoTitle: 'Lieder aus Cedar Run | Dreistimmiger Berg-Folk',
      seoDescription:
        'Lesen Sie Liedtexte und Hintergrundnotizen zum akustischen 1975er-Liederbuch der Bridger-Drillinge mit Gitarre und Holzperkussion.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    }
  ],
  notFoundSeoTitle: 'Pfad nicht gefunden (404) | Cedar Run',
  notFoundSeoDescription:
    'Dieser Waldpfad wurde nicht gefunden. Kehren Sie zum Lager von Cedar Run zurück oder lesen Sie Episode 1 im Book Reader.',
  notFoundKicker: 'Wegmarke nicht gefunden • 404',
  notFoundHeading: 'Dieser Waldpfad wurde vor Jahren fortgespült',
  notFoundLead:
    'Wir konnten diese Seite am Cedar Run Creek nicht finden. Kehren Sie zur Lagerlichtung zurück oder starten Sie direkt in Episode 1.',
  notFoundBtnHome: 'Zurück zum Waldlager',
  notFoundBtnBook: 'Cedar Run im Book Reader lesen',
  notFoundBtnMusic: 'The Listening Room öffnen',

  shelterTablistAria: 'Bauphasen der Wildnishütte',
  shelterMaterialsHeading: 'Gesammelte & handbearbeitete Materialien',
  shelterRainLabel: 'Regen- & Nachtkomfort:',
  shelterStagePrefix: 'Stufe',

  footholdTerrainLabel: 'Gelände:',
  footholdShelterLabel: 'Bauplan:',
  footholdFoodLabel: 'Wildnahrung & Wasser:',
  footholdRainLabel: 'Bei Regen:',
  footholdReadBtn: 'Diesem Pfad im Book Reader folgen →',

  augustCraftPreservedLabel: 'August-Vorräte & Handwerk:',
  augustCraftReadBtn: 'Dieses August-Handwerk lesen →',

  songbookTablistAria: 'Akustisches Liederbuch 1975 von Cedar Run',
  songTrackPrefix: 'Lied',
  songFeelLabel: 'Musikalischer Klang:',
  songArrangementLabel: 'Arrangement:',
  songReadChapterBtn: 'Passendes Kapitel lesen →',
  songListeningRoomBtn: 'The Listening Room besuchen →',
  songLyricHeading: 'Liederheft am Lagerfeuer',
  songOriginalProseNotice:
    'Hinweis zur Ausgabe: Die von Sadie, Tessa und Luke gesungenen Liedtexte bleiben im englischen Originalwortlaut erhalten.',

  homeHeroKicker: '🌲 RaggieSoft Story Crossroads • Colville National Forest, Sommer 2000',
  homeHeroTitle: 'Fünf Meilen hinter dem Zaun schreit niemand—und niemand trennt sie.',
  homeHeroLead:
    'Ihr ganzes Leben lang machten die achtzehnjährigen Drillinge Luke, Tessa und Sadie Bridger am liebsten alles gemeinsam—und ihr ganzes Leben lang schrien ihre Eltern sie an, getrennte Wege zu gehen. An ihrem achtzehnten Geburtstag vor die Tür gesetzt, weil sie sich nicht trennen lassen, steigen sie durch den hinteren Stacheldrahtzaun in eine Million vulkanfreie Morgen Bergwald im Nordosten Washingtons—mit drei Rucksäcken, einem Zelt, Großvater Owens Werkzeugrolle und seiner Akustikgitarre von 1974.',
  homeHeroCtaRead: 'Episode 1 lesen →',
  homeHeroCtaCrossroads: 'Beide 3-Wege-Kreuzungen entdecken',
  homeHeroCtaMusic: 'The Listening Room besuchen',
  homeHeroCaption:
    'Ein interaktiver Verzweigungsroman, in dem zwei Drei-Wege-Kreuzungen neun verschiedene Sommer-Heimstätten formen.',

  homeTripletsKicker: 'Sechs Hände, ein unzertrennliches Versprechen',
  homeTripletsHeading: 'Lernen Sie Luke, Tessa und Sadie Bridger kennen',
  homeTripletsLead:
    'Bruder Luke und seine eineiigen Zwillingsschwestern Tessa und Sadie verwandeln eine erste friedliche Nacht ohne Geschrei in ein handgebautes Leben tief im Wald.',
  homeTripletVoiceLabel: 'Gesangsstimme:',
  homeTripletPackLink: 'Rucksack & Fähigkeiten →',

  homeCrossroadsKicker: 'Erste Story Crossroads • Sicherer Fels über der Flutschlucht',
  homeCrossroadsHeading: 'Drei hochgelegene Standorte im Cedar-Run-Tal',
  homeCrossroadsLead:
    'Nachdem sie die tiefe Sandbucht direkt am Wasser vor dem vierzigstündigen Juli-Starkregen klug ausgeschlossen haben, wählen Luke, Tessa und Sadie zwischen drei sicheren Standorten, die später wieder zusammenführen und Ihr gewähltes Zuhause bewahren.',

  homeShelterKicker: 'Handgebauter Ausbau in vier Stufen',
  homeShelterHeading: 'Vom Zwei-Personen-Zelt zu Zedernholz und Granit',
  homeShelterLead:
    'Verfolgen Sie alle vier Stufen, wie umgestürztes Riesen-Lebensbaumholz, Granit und Bachlehm zu einem trockenen, hochwassersicheren Zufluchtsort werden.',

  homeSkyKicker: 'Vierzig Stunden Starkregen, leiser Schnee & Sternenzelt',
  homeSkyHeading: 'Regenrauschen auf Zedernschindeln—und die Milchstraße über den Kiefern',
  homeSkyPara1:
    'Geschützt auf einer 1.900 Fuß hohen Talstufe des Colville National Forest—hunderte Meilen entfernt von den Vulkanen der Kaskadenkette—übersteht Cedar Run gewaltige Sommerregen auf festem Fels und empfängt im Winter leisen, trockenen Pulverschnee.',
  homeSkyPara2:
    'Nach achtzehn Jahren in einem lauten Haus lieben die Drillinge den Regen: vierzig Stunden gleichmäßiges Trommeln auf ihrem dichten Dach—gefolgt von einer klaren Mitternacht achtzig Meilen fern jeder Stadt, in der die Milchstraße hell über nassem Stein funkelt.',
  homeSkyCta: 'Wetter & Sternenhimmel erkunden →',
  homeSkyCaption:
    'Achtzig Meilen fern jeder Straßenlaterne zeigen klare Nächte nach dem Regen das volle Sternenband über Cedar Run.',

  homeSongbookKicker: 'Akustische Wärme im Stil von 1975',
  homeSongbookHeading: 'Das Lagerfeuer-Liederbuch von Cedar Run',
  homeSongbookLead:
    'Inspiriert vom warmen akustischen Klang des Jahres 1975 mit gezupfter Gitarre, handgebauter Holztrommel und dreistimmigem Geschwistergesang auf Großvater Owens Clearwater-Gitarre von 1974.',

  tripletsPageKicker: 'Charakter- & Ausrüstungsführer • Geboren am 20. Juni 1982',
  tripletsPageHeading: 'Luke, Tessa und Sadie Bridger',
  tripletsPageLead:
    'Luke und seine eineiigen Zwillingsschwestern Tessa und Sadie nahmen nur mit, was in drei Leinenrucksäcke passte—sowie achtzehn Jahre Übung darin, mit sechs Händen nahtlos zusammenzuarbeiten.',
  tripletsHeroAlt:
    'Achtlos hingeworfene Jeans, zerknittertes olivgrünes Flanellhemd, cremefarbenes Henley, gestreiftes Shirt und abgestreifte Lederstiefel liegen trocken auf einem sonnigen Granitfelsen am Cedar Run, während Luke, Tessa und Sadie bis zu den Schlüsselbeinen im smaragdgrünen Schmelzwasser lachen.',
  tripletsHeroCaption:
    'Der erste Morgen am Cedar Run: Die einzige Baumwollkleidung bleibt trocken auf warmem Granit, während das kalte Schmelzwasser achtzehn Jahre Anspannung abwäscht.',
  tripletSpotLabel: 'Auf einen Blick erkennbar:',
  tripletPackLabel: 'Hinter den Zaun mitgenommen:',
  tripletSkillsHeading: 'Wildnis-Spezialgebiete',
  tripletHarmonyLabel: 'Harmoniestimme:',
  triplets: [
    {
      ...EN_US_PACK.triplets[0],
      role: 'Drillingsbruder • Ich-Erzähler & Zimmermann',
      birthNote: 'Geboren am 20. Juni 1982 (18 Jahre im Sommer 2000)',
      visualSignature:
        'Zerzaustes sandbraunes Haar, haselnussbraune Augen, meliertes graues Shirt unter einem olivgrünen Flanellhemd, Jeans und robuste Lederstiefel.',
      wildernessSkills: [
        'Gerade Zedernplanken und Dachschindeln mit Schindelmesser und Lärchenholzschlägel spalten',
        'Trockenmauern aus Granit setzen und Hochwasserschluchten im Gebirge einschätzen',
        'Gezapfte Zedern-Rhythmuskiste, Holzlöffel und gekerbte Douglasien-Firstbalken schnitzen'
      ],
      musicalVoice: 'Warmer Bariton-Tenor und ruhige Rhythmusgitarre in offener Stimmung.',
      carriedInPack:
        'Großvater Owen Sawyers gewachste Werkzeugrolle (Schindelmesser, Beil, Ziehmesser, Bügelsägeblatt, Stechbeitel, Wetzstein, Schnur und Forellenhaken).',
      bio: 'Ruhig, aufmerksam und beschützend gegenüber seinen Schwestern lernte Luke traditionellen Holzbau und Trockenmauern in Großvater Owens Werkstatt. Als ihre Eltern mit achtzehn die Trennung verlangten, hielt Luke den Stacheldraht in den Wald offen.'
    },
    {
      ...EN_US_PACK.triplets[1],
      role: 'Eineiige Zwillingsschwester #1 • Pfadmechanikerin, Sammlerin & Hüterin des Feuers',
      birthNote: 'Geboren am 20. Juni 1982 (18 Jahre im Sommer 2000)',
      visualSignature:
        'Langes kastanienbraunes Haar mit Lederband halb zurückgebunden, grau-braune Augen, cremefarbenes Henley-Shirt unter beiger Arbeitsweste und geflochtenes Lederarmband.',
      wildernessSkills: [
        'Reusen aus roten Hartriegel- und Weidenruten für Cutthroat-Forellen flechten',
        'Bergheidelbeeren, Zimthimbeeren, Rohrkolbenmehl, Camas-Zwiebeln und goldene Pfifferlinge sammeln',
        'Kalträuchergräben mit Erlenholz pflegen und ihre handgezapfte Zedern-Perkussionskiste spielen'
      ],
      musicalVoice: 'Klarer, erdiger Alt-Mezzo und rhythmischer Puls auf der Holzkiste.',
      carriedInPack:
        'Das blau-weiße Kuppelzelt, Zündstahl, geflochtene Nylonschnur sowie die Hälfte der trockenen Haferflocken und Bohnen.',
      bio: 'Direkt, furchtlos und am glücklichsten, wenn sie ein Problem sofort mit den eigenen Händen lösen kann. Gibt man ihr Weidenruten, Flusssteine oder einen Hang voller Heidelbeeren, wird das Lager noch vor Sonnenuntergang zum Zuhause.'
    },
    {
      ...EN_US_PACK.triplets[2],
      role: 'Eineiige Zwillingsschwester #2 • Navigatorin, Sanitäterin & Songwriterin',
      birthNote: 'Geboren am 20. Juni 1982 (18 Jahre im Sommer 2000)',
      visualSignature:
        'Exakt gleiches Gesicht wie Tessa mit offen über die Schultern fallendem kastanienbraunem Haar, dunkelblau-weiß gestreiftem Shirt unter bordeauxroter Strickjacke und gewebtem Armband.',
      wildernessSkills: [
        'Einzugsgebiete, Kaltluftabfluss und Quellen auf topografischen Forstkarten lesen',
        'Weiße Erlenasche zu milder Wildminz-Seife filtern und Beerenleder in der Sonne trocknen',
        'Waldkräutertees, Vorratsplanung und Kühlung im frischen Quellwasser'
      ],
      musicalVoice:
        'Kristallklarer Sopran-Mezzo im Stil von 1975, Fingerstyle-Akustikgitarre und dreistimmige Arrangements.',
      carriedInPack:
        'Großvater Owens Clearwater-Gitarre von 1974 im schwarzen Koffer, laminierte Karten, Emaillekessel und wasserdichte Dokumententasche mit allen unberührten 412 Dollar.',
      bio: 'Nachdenklich und willensstark hinter einem sanften Lächeln erkennt Sadie Gelände- und Wetterumschwünge drei Züge im Voraus. Jeden Abend am Feuer macht ihr Gitarrenspiel aus den drei Geschwistern eine Band.'
    }
  ],

  sheltersPageKicker: 'Wildnis-Baukunst & Vorratskammer des Waldes',
  sheltersPageHeading: 'Wie ihre Unterkunft Woche für Woche wächst',
  sheltersPageLead:
    'Ohne einen einzigen lebenden Baum zu fällen oder einen Laden zu betreten, bauen die Drillinge auf sicherem Fels mit Totholz-Zedern, geschälten Douglasien, Granit, Gletscherlehm und Wildfrüchten.',
  shelterStages: [
    {
      ...EN_US_PACK.shelterStages[0],
      label: 'Stufe 1: Zelt auf dem Fels',
      timeline: 'Tag 1–2 • Ende Juni 2000',
      headline: 'Fünfunddreißig Fuß über der Schlucht: Kuppelzelt, Steinfeuer & tiefer Frieden',
      summary:
        'Weil sie die tiefe Sandbucht am Wasser wegen möglicher Sturzfluten meiden, schlagen Luke, Tessa und Sadie ihr Zelt fünfunddreißig Fuß höher auf festem Granitfels auf.',
      materialsUsed: [
        'Blau-weißes Kuppelzelt auf der 35 Fuß hohen Granitterrasse',
        'Trockene untere Gelbkiefernäste & feiner Zedernbast als Zunder',
        'Schlüsselloch-Feuerstelle aus Stein bis auf reinen Mineralsand'
      ],
      rainAndWarmthNote:
        'Sicher über jeder Flutwelle unter hundert Fuß hohen Kiefern—mit drei klaren Sternen im Dachnetz und null Geschrei.'
    },
    {
      ...EN_US_PACK.shelterStages[1],
      label: 'Stufe 2: Erhöhter Holzrahmen',
      timeline: 'Woche 1 • Ende Juni 2000',
      headline: 'Achtzehn Zoll über dem kühlen Boden mit Windbruch-Zeder & Douglasie',
      summary:
        'Ohne lebende Bäume zu fällen, spalten die Drillinge schnurgerade rote Kernholzplanken mit Großvater Owens Schindelmesser und heben ihr Schlaflager trocken vom Waldboden ab.',
      materialsUsed: [
        '24 Meter langer umgestürzter Riesen-Lebensbaum',
        'Geschälte Douglasien-Bodenbalken & gegabelte Firststützen',
        'Bindungen aus Fichtenwurzeln und Zedernrinde'
      ],
      rainAndWarmthNote:
        'Bei Sommerregen fließt das Wasser frei unter den Dielen hindurch, während der U-förmige Steinherd die Wärme reflektiert.'
    },
    {
      ...EN_US_PACK.shelterStages[2],
      label: 'Stufe 3: Veranda & Starkregen',
      timeline: 'Woche 2–4 • Juli 2000',
      headline: 'Dichte Wände, vierzig Stunden Flutregen & die überdachte Gitarrenveranda',
      summary:
        'Gerade fertig, als die letzte Handvoll Haferflocken aufgebraucht ist, halten überlappende Zedernschindeln, Lehmfugen und ein vier Fuß weites Vordach alle drei trocken, während die tiefe Bucht unten in den Fluten versinkt.',
      materialsUsed: [
        'Zweilagig gesetzte Granitplatten, abgedichtet mit Quelllehm und Moos',
        'Doppelt gedeckte Zedernschindeln & dreilagige Rindendächer',
        'Trockenhaken am Steinherd und vier Fuß tiefe Veranda'
      ],
      rainAndWarmthNote:
        'Selbst während vierzig Stunden Wolkenbruch dringt kein Tropfen ein—die Geburtsstunde von „Rain on Split Cedar“.'
    },
    {
      ...EN_US_PACK.shelterStages[3],
      label: 'Stufe 4: August-Vorräte',
      timeline: 'August–September 2000',
      headline: 'Räucherforelle, gebrannte Tonkrüge, vier Klafter Lärche & erstes Gold',
      summary:
        'In der Fülle des Augusts entstehen kalter Erlenrauch und Beerenleder, gebrannte Vorratskrüge aus Gletscherlehm oder Wildminz-Seife samt vollem Holzschuppen, bevor am hohen Kamm die ersten Lärchen golden schimmern.',
      materialsUsed: [
        'Zedernrinden-Räucherzelt & erhöhte Weidendarren in der Sonne',
        'Mit Granitsand gemagerte Tonkrüge unter Kiefernharz-Schieferdeckeln',
        'Vier Klafter gespaltenes Lärchenholz & Zedern-Aschenlaugentrichter'
      ],
      rainAndWarmthNote:
        'Fünfundsiebzig Tage hinter dem Zaun—mit allen 412 Dollar unberührt—leuchtet nachts die Milchstraße von Kamm zu Kamm.'
    }
  ],

  crossroadsPageKicker: 'RaggieSoft Story Crossroads • Zwei 3-Wege-Rauten = Neun Heimstätten',
  crossroadsPageHeading: 'Neun Sommer-Heimstätten in Cedar Run',
  crossroadsPageLead:
    'In interaktiven Story-Crossroads-Romanen verzweigen sich Handlungsstränge und führen später nahtlos wieder zusammen, ohne Ihre früheren Entscheidungen zu vergessen. Aus Lagerwahl im Juni und Handwerk im August entstehen neun Kombinationen:',
  crossroadsDecisionBtn: 'Entscheidung in Kapitel 2 im Book Reader lesen →',
  footholds: [
    {
      ...EN_US_PACK.footholds[0],
      badge: 'Kreuzung 1 • Option 1',
      title: 'Die Zedernterrasse über der Bachbiegung',
      locationSummary: 'Fünfunddreißig Fuß hoch auf festem Granitfels über drei Smaragdgumpen',
      shelterStrategy:
        'Hoch über der überflutungsgefährdeten Sandbucht nutzen die Drillinge einen achtzig Fuß langen Windbruch-Zedernstamm als Rückwand und spalten Planken und Dachschindeln.',
      forageAndWater:
        'Geflochtene Weidenreusen für Forellen, Walderdbeeren, Zimthimbeeren, Rohrkolbenfladen und junge Brennnesseln.',
      rainExperience:
        'Selbst bei vierzig Stunden Starkregen strömt das Wasser sauber über die Zedernschindeln hoch über der tosenden Schlucht.'
    },
    {
      ...EN_US_PACK.footholds[1],
      badge: 'Kreuzung 1 • Option 2',
      title: 'Der sonnige Süd-Granitüberhang',
      locationSummary: 'Eine halbe Meile hangaufwärts über fünf Morgen sonniger Bergwiese',
      shelterStrategy:
        'Eine staubtrockene, zwölf Fuß tiefe Felsnische mit Granitplatten, Kiefernstangen und Lehmmörtel unter einem natürlichen Felsschornstein einfassen.',
      forageAndWater:
        'Auf heißem Granit getrocknete Bergheidelbeeren, geröstete Camas-Zwiebeln, Wildlauch und eine gefasste kalte Quelle sechzig Schritte östlich.',
      rainExperience:
        'Ein silberner Wasservorhang fällt vor der Felskante in die Wiese, während zehntausend Tonnen sonnenwarmer Granit nachts Wärme abstrahlen.'
    },
    {
      ...EN_US_PACK.footholds[2],
      badge: 'Kreuzung 1 • Option 3',
      title: 'Das vergessene steinerne Quellhaus von 1930',
      locationSummary: 'Windgeschützter Douglasien- und Lärchensattel am oberen Quellkopf',
      shelterStrategy:
        'Einen sechzehn Fuß langen Douglasien-Firstbalken, Lärchensparren, dreilagige Zedernrinde und eine Südveranda auf vier intakte Feldsteinmauern von 1930 setzen.',
      forageAndWater:
        'Unter den Sparren getrocknete goldene Pfifferlinge, Waldhimbeeren, geröstete Wurzeln und ein 5,5 °C kühler steinerner Quelltrog im Inneren.',
      rainExperience:
        'Bergregen flüstert auf dicker Zedernrinde, während die kristallklare Quelle leise an der Nordwand entlangplätschert.'
    }
  ],
  augustCrossroadsKicker: 'Zweite Story Crossroads • August-Fülle (Kapitel 6 → Kapitel 8)',
  augustCrossroadsHeading: 'Welches August-Handwerk bauen sechs Hände?',
  augustCrossroadsLead:
    'Nach dem Juli-Hochwasser und der letzten Prise Vorratssalz führen alle drei Lager wieder zusammen, bevor im August drei reine Wildnis-Handwerksprojekte zur Wahl stehen:',
  augustDecisionBtn: 'August-Kreuzung in Kapitel 6 lesen →',
  augustCrafts: [
    {
      ...EN_US_PACK.augustCrafts[0],
      badge: 'Kreuzung 2 • Handwerk 1',
      title: 'Das Süßerlen-Räucherzelt & Weidendarren',
      summary:
        'Einen zehn Fuß langen, steingedeckten Kühlgraben zu einem Räuchertipi aus Zedernrinde neben erhöhten Weidentischen anlegen.',
      preservedStores:
        'Fünf Dutzend goldbraun geräucherte Forellenstreifen und achtzehn Rindenrollen voll Heidelbeer-Fruchtleder—ganz ohne gekauftes Salz haltbar.'
    },
    {
      ...EN_US_PACK.augustCrafts[1],
      badge: 'Kreuzung 2 • Handwerk 2',
      title: 'Der Gletscherlehm-Brennofen & Schieferkeller',
      summary:
        'Den vom Juli-Hochwasser freigelegten blaugrauen Gletscherlehm mit Granitsand magern und in der Steingrube echte Keramikkrüge brennen.',
      preservedStores:
        'Zwölf klingende Tonkrüge mit Kiefernharz-Schieferdeckeln in einer kühlen Moos- und Schiefergrube voller gerösteter Camas und Wildzwiebeln.'
    },
    {
      ...EN_US_PACK.augustCrafts[2],
      badge: 'Kreuzung 2 • Handwerk 3',
      title: 'Wildminz-Aschenseife, Kräuterdach & Vier-Klafter-Schuppen',
      summary:
        'Sechs Wochen weiße Erlenasche durch einen Zederntrichter filtern, um milde Wildminz- und Kiefernharzseife neben einem großen Holzschuppen zu sieden.',
      preservedStores:
        'Gereifte Wildminz-Seifenstücke, Hagebutten- und Pfefferminzbündel unter den Sparren sowie vier volle Klafter trockenes Lärchenholz.'
    }
  ],

  skyPageKicker: 'Colville National Forest • Keine Vulkane',
  skyPageHeading: 'Sommerfluten, trockener Pulverschnee & die Milchstraße über den Wipfeln',
  skyPageLead:
    'Die Kettle River Range besteht aus uraltem Granit, Kiefern, Zedern und goldenen Herbstlärchen im Regenschatten der Kaskaden—unter einem der dunkelsten Sternenhimmel Nordamerikas.',
  skyPageCaption:
    'Klicken Sie oben rechts auf „🌌 Sternenhimmel“, um die gesamte Seite in den nächtlichen Waldfarben von Cedar Run zu erleben.',
  skyCard1Kicker: 'Zuflucht auf hohem Fels',
  skyCard1Title: 'Warum sie den Regen lieben',
  skyCard1Body:
    'Sicher fünfunddreißig Fuß über der engen Flutschlucht heißen Luke, Tessa und Sadie jeden Regen willkommen. Vierzig Stunden gleichmäßiges Rauschen auf ihrem dichten Dach löschen jede Erinnerung an ein lautes Elternhaus.',
  skyCard2Kicker: 'Pulverschnee im Regenschatten',
  skyCard2Title: 'Geschütztes Tal & trockener Schnee',
  skyCard2Body:
    '150 Meilen östlich der Kaskaden bleibt die 1.900 Fuß hohe Talstufe von schwerem Küstenschneematsch verschont: Auf goldene Oktoberlärchen folgt leichter Pulverschnee, der Dächer isoliert, während Quellwasser klar weiterfließt.',
  skyCard3Kicker: 'Gemeinsam hinaufblicken',
  skyCard3Title: 'Unberührte Milchstraßennächte',
  skyCard3Body:
    'Über achtzig Meilen von jeder Stadt entfernt enthüllt der vom Regen reingewaschene Nachthimmel zehntausende Sterne und das silberne Band der Milchstraße von Bergkamm zu Bergkamm.',

  songbookPageKicker: 'Engine Room Records • Warmer Folk-Rock-Geist von 1975',
  songbookPageHeading: 'Lieder aus Cedar Run',
  songbookPageLead:
    'Jeden Abend an der Glut nimmt Sadie Großvater Owens Clearwater-Gitarre von 1974, Tessa spielt ihre gezapfte Zedern-Rhythmuskiste und alle drei singen dreistimmig.',
  songs: [
    {
      ...EN_US_PACK.songs[0],
      chapterTieIn: 'Episode 1, Kapitel 1 • Schmelzwasser und Riesen-Lebensbaum',
      tempoAndFeel: 'Pastorale Berg-Folk-Ballade 1975 • Warmes Analogband',
      instruments: 'Gezupfte 6- & 12-saitige Akustikgitarren, Klavier, bundloser Bass, dreistimmige Harmonien',
      storyContext:
        'Geschrieben nach ihrer allerersten stillen Nacht hinter dem Stacheldrahtzaun und dem morgendlichen Sprung ins klare Granitbecken.'
    },
    {
      ...EN_US_PACK.songs[1],
      chapterTieIn: 'Episode 1, Kapitel 5 • Als sich der Himmel über der Kettle Range öffnete',
      tempoAndFeel: 'Sanftes Drop-D-Fingerpicking 1975 & Regenharmonie',
      instruments: 'Fichten-Dreadnought in Drop-D, sanfte Holzperkussion, Zwillingsstimmen & Bariton',
      storyContext:
        'Komponiert unter ihrer gemeinsamen Steppdecke, während nasse Jeans am Steinherd trocknen und vierzig Stunden Starkregen auf das Dach trommeln.'
    },
    {
      ...EN_US_PACK.songs[2],
      chapterTieIn: 'Pfad 1 • Die Zedernterrasse über der Bachbiegung',
      tempoAndFeel: 'Sonniger akustischer Erzählgroove der 1970er',
      instruments: 'Zwei Stahlsaitengitarren, gezapfte Zedern-Perkussionskiste, warmer Kontrabass',
      storyContext:
        'Im Takt von Großvater Owens Schindelmesser im geraden Zedernholz hoch über der Schlucht und Tessas frisch gefangenen Forellen.'
    },
    {
      ...EN_US_PACK.songs[3],
      chapterTieIn: 'Pfad 2 • Der sonnige Süd-Granitüberhang',
      tempoAndFeel: 'Warme Wiesenballade mit Akustikgitarre & Klavier (1975)',
      instruments: 'Gitarren-Arpeggien, warme Klavierakkorde, dreistimmiger Refrain',
      storyContext:
        'Inspiriert von violett gefärbten Fingern in fünf Morgen Bergheidelbeeren und der gespeicherten Sonnenwärme der Granitwand.'
    },
    {
      ...EN_US_PACK.songs[4],
      chapterTieIn: 'Pfad 3 • Das vergessene steinerne Quellhaus',
      tempoAndFeel: 'Nachdenklicher Hochkamm-Walzer mit Gitarre & Mundharmonika',
      instruments: 'Gezupfte Gitarre im 3/4-Takt, sanfte Mundharmonika, schwebender Geschwistergesang',
      storyContext:
        'Gesungen unter frischen Lärchensparren auf den bemoosten Feldsteinmauern von 1930 neben der murmelnden Innenquelle.'
    },
    {
      ...EN_US_PACK.songs[5],
      chapterTieIn: 'Episode 1, Kapitel 5 • Wo einst die Sandbank lag (Mitternacht)',
      tempoAndFeel: 'Weites 1975er-Nocturne • Klavierkaskaden & 12-Saiter-Glanz',
      instruments: 'Akustisches Klavier, 12-saitige Flageoletts, getragene Gesangsharmonien in stiller Waldnacht',
      storyContext:
        'Nachdem vierzig Stunden Flutregen die Bergluft reingewaschen haben, blicken Luke, Tessa und Sadie in Wolldecken gehüllt zur Milchstraße hinauf.'
    }
  ],

  footerHeading: 'Cedar Run • Eine Welt von RaggieSoft Story Crossroads',
  footerCreditText:
    'Geschrieben, produziert und veröffentlicht von Michael P. Ragsdale über RaggieSoft Story Crossroads, Ocean View Archives und Engine Room Records.',
  footerPillBook: '📚 Im Book Reader lesen',
  footerPillMusic: '🎧 In The Listening Room hören',
  footerPillLore: '🧭 Universelles Lore-Archiv',
  footerPillBackstage: '🎬 RaggieSoft Backstage',
  footerLicenseLabel: 'Offene Lizenzen:',
  footerLicenseBodyBeforeMit: 'Der Quellcode steht unter der ',
  footerLicenseBodyBetween: '. Kapitel, Figuren, Illustrationen und Liedtexte stehen unter ',
  footerLicenseBodyCommercialPrefix: ' (kommerzielle Anfragen über ',
  footerLicenseBodyAfter: ').',
  footerGovernanceLabel: 'RaggieSoft-Richtlinien:',
  footerPrivacy: 'Datenschutz',
  footerTerms: 'Nutzungsbedingungen',
  footerAiGovernance: 'KI & Kreativprozess | RaggieSoft Governance',
  footerDisclaimerAria: 'Hinweis auf fiktive Personen und Einrichtungen',
  footerDisclaimerLabel: 'Hinweis zu fiktiven Personen & Einrichtungen:',
  footerDisclaimerBody:
    'Cedar Run ist ein Werk der Fiktion. Alle dargestellten Figuren (einschließlich Luke, Tessa und Sadie Bridger, Owen Sawyer sowie Richard und Evelyn Bridger), Bands, Universitäten (CPI, VDU), Unternehmen (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire, Clearwater), Verkehrsbetriebe und Ereignisse sind frei erfunden. Reale geografische Bezeichnungen wie Colville National Forest und Kettle River Range dienen ausschließlich als Schauplatz für fiktive Orte wie Cedar Run Creek. RaggieSoft, RaggieSoft Media, Engine Room Records, Ocean View Archives und RaggieSoft Story Crossroads sind nicht eingetragene persönliche Markennamen von Michael P. Ragsdale.'
};

/**
 * ============================================================================
 * 8. `cs` — ČEŠTINA
 * ============================================================================
 */
export const CS_PACK: CedarRunLocalePack = {
  ...EN_US_PACK,
  code: 'cs',
  htmlLang: 'cs-CZ',
  ogLocale: 'cs_CZ',
  nativeName: 'Čeština',

  skipLink: 'Přeskočit na hlavní průvodce lesem',
  brandHomeAria: 'Průvodce divočinou Cedar Run — Domů',
  brandTitle: 'Cedar Run',
  brandSub: 'Divočina Colville • Story Crossroads',
  brandEmblemAlt: 'Trojcestný znak RaggieSoft Story Crossroads',
  menuOpenLabel: 'Otevřít nabídku',
  menuCloseLabel: 'Zavřít nabídku',
  sectionsNavAria: 'Sekce Cedar Run',
  skyGroupAria: 'Osvětlení lesní oblohy',
  skyAuto: 'Auto',
  skyDaylight: '☀️ Denní světlo',
  skyNight: '🌌 Noční obloha',

  routes: [
    {
      path: '/',
      navLabel: 'Lesní tábor',
      seoTitle: 'Cedar Run | Průvodce divočinou a Story Crossroads',
      seoDescription:
        'Vydejte se do lesa Colville s osmnáctiletými trojčaty Lukem, Tessou a Sadie Bridgerovými: cedrové přístřešky, písně a Story Crossroads.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    },
    {
      path: '/triplets',
      navLabel: 'Trojčata',
      seoTitle: 'Luke, Tessa a Sadie Bridgerovi | Průvodce Cedar Run',
      seoDescription:
        'Poznejte bratra Luka a jednovaječná dvojčata Tessu a Sadie Bridgerovy, dědečkovo nářadí i akustickou kytaru z roku 1974.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`
    },
    {
      path: '/shelters',
      navLabel: 'Přístřešek a sběr',
      seoTitle: 'Stavba přístřešku a sběr | Průvodce Cedar Run',
      seoDescription:
        'Sledujte, jak Luke, Tessa a Sadie promění malý stan v pevný domov z červeného cedru a říčního kamene vysoko na žulové skále.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route1_creek_bend_splitting_cedar_shakes.jpg`
    },
    {
      path: '/crossroads',
      navLabel: 'Story Crossroads',
      seoTitle: 'Devět letních domovů | Story Crossroads Cedar Run',
      seoDescription:
        'Prozkoumejte obě trojcestné křižovatky v Cedar Run: tři vyvýšená místa před červencovou povodní a tři srpnová lesní řemesla.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_scouting_three_footholds.jpg`
    },
    {
      path: '/sky-and-seasons',
      navLabel: 'Déšť a hvězdy',
      seoTitle: 'Déšť na cedru a Mléčná dráha | Údolí Cedar Run',
      seoDescription:
        'Zažijte chráněné údolí Cedar Run: horský déšť na cedrových šindelích, jasnou Mléčnou dráhu a tichý zimní prašan.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`
    },
    {
      path: '/songbook',
      navLabel: 'Zpěvník 1975',
      seoTitle: 'Písně z Cedar Run | Trojhlasý horský folk',
      seoDescription:
        'Přečtěte si texty a příběhy akustického zpěvníku trojčat Bridgerových ve stylu roku 1975 s kytarou a cedrovým rytmickým boxem.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    }
  ],
  notFoundSeoTitle: 'Stezka nenalezena (404) | Cedar Run',
  notFoundSeoDescription:
    'Tato lesní stezka nebyla nalezena. Vraťte se do tábora Cedar Run nebo začněte číst 1. epizodu v Book Readeru.',
  notFoundKicker: 'Stezka nenalezena • 404',
  notFoundHeading: 'Tuto stezku odnesla voda před lety',
  notFoundLead:
    'Tuto stránku jsme podél potoka Cedar Run nenašli. Vraťte se na táborovou mýtinu nebo přejděte rovnou k 1. epizodě interaktivního románu.',
  notFoundBtnHome: 'Zpět do lesního tábora',
  notFoundBtnBook: 'Číst Cedar Run v Book Readeru',
  notFoundBtnMusic: 'Otevřít The Listening Room',

  shelterTablistAria: 'Fáze stavby lesního přístřešku',
  shelterMaterialsHeading: 'Nasbírané a ručně opracované materiály',
  shelterRainLabel: 'Pohodlí v dešti a v noci:',
  shelterStagePrefix: 'Fáze',

  footholdTerrainLabel: 'Terén:',
  footholdShelterLabel: 'Plán stavby:',
  footholdFoodLabel: 'Potrava a voda:',
  footholdRainLabel: 'Když prší:',
  footholdReadBtn: 'Sledovat tuto cestu v Book Readeru →',

  augustCraftPreservedLabel: 'Srpnové zásoby a řemeslo:',
  augustCraftReadBtn: 'Prozkoumat toto srpnové řemeslo →',

  songbookTablistAria: 'Akustický zpěvník Cedar Run z roku 1975',
  songTrackPrefix: 'Skladba',
  songFeelLabel: 'Hudební nálada:',
  songArrangementLabel: 'Aranžmá:',
  songReadChapterBtn: 'Číst příslušnou kapitolu →',
  songListeningRoomBtn: 'Navštívit The Listening Room →',
  songLyricHeading: 'Zápisník písní u ohně',
  songOriginalProseNotice:
    'Poznámka k vydání: Texty písní, které zpívají Sadie, Tessa a Luke, jsou ponechány v původním anglickém znění.',

  homeHeroKicker: '🌲 RaggieSoft Story Crossroads • Národní les Colville, léto 2000',
  homeHeroTitle: 'Pět mil za plotem nikdo nekřičí—a nikdo je nerozdělí.',
  homeHeroLead:
    'Celý život dělala osmnáctiletá trojčata Luke, Tessa a Sadie Bridgerovi všechno nejraději spolu—a celý život na ně rodiče křičeli, aby šli každý svou cestou. Když je v den osmnáctých narozenin vyhodí z domu, protože se odmítnou rozdělit, projdou zadním ostnatým plotem do milionu akrů lesů bez sopek na severovýchodě Washingtonu se třemi batohy, stanem, nářadím dědečka Owena a jeho kytarou z roku 1974.',
  homeHeroCtaRead: 'Začít číst 1. epizodu →',
  homeHeroCtaCrossroads: 'Prozkoumat obě křižovatky',
  homeHeroCtaMusic: 'Navštívit The Listening Room',
  homeHeroCaption:
    'Interaktivní větvený román, v němž dvě trojcestné křižovatky Story Crossroads vytvářejí devět různých letních domovů.',

  homeTripletsKicker: 'Šest rukou, jedno nerozdělitelné pouto',
  homeTripletsHeading: 'Seznamte se s Lukem, Tessou a Sadie Bridgerovými',
  homeTripletsLead:
    'Bratr Luke a jeho jednovaječné sestry Tessa a Sadie promění první blaženou noc bez křiku v ručně vybudovaný domov hluboko v lesích.',
  homeTripletVoiceLabel: 'Hudební hlas:',
  homeTripletPackLink: 'Batoh a dovednosti →',

  homeCrossroadsKicker: 'První Story Crossroads • Vysoká skála nad povodňovou soutěskou',
  homeCrossroadsHeading: 'Tři vyvýšená útočiště v údolí Cedar Run',
  homeCrossroadsLead:
    'Poté co prozíravě odmítnou nízkou písečnou zátoku u vody ještě před čtyřicetihodinovou červencovou průtrží mračen, volí trojčata mezi třemi vysokými místy, která se později plynule spojí a pamatují si váš postavený domov.',

  homeShelterKicker: 'Čtyři etapy ručně stavěného domova',
  homeShelterHeading: 'Od nylonového stanu pro dva k cedru a žule',
  homeShelterLead:
    'Projděte si všechny čtyři fáze a podívejte se, jak se padlý červený cedr, žula a říční jíl mění v suché útočiště.',

  homeSkyKicker: 'Čtyřicet hodin deště, tichý sníh a hvězdná klenba',
  homeSkyHeading: 'Šumění deště na cedrových šindelích—a Mléčná dráha nad borovicemi',
  homeSkyPara1:
    'V chráněném údolí ve výšce 1 900 stop v národním lese Colville—stovky mil od sopek Kaskádového pohoří—přečká Cedar Run prudké letní lijáky na pevné skále a v zimě vítá lehký prašan.',
  homeSkyPara2:
    'Po osmnácti letech v hlučném domě trojčata milují déšť: čtyřicet hodin bubnování kapek na suchou střechu i půlnoční vyjasnění osmdesát mil od měst, kdy Mléčná dráha ozařuje mokrý kámen.',
  homeSkyCta: 'Prozkoumat počasí a noční oblohu →',
  homeSkyCaption:
    'Osmdesát mil od nejbližší pouliční lampy odhalují jasné noci po dešti celou řeku hvězd nad Cedar Run.',

  homeSongbookKicker: 'Akustické teplo ve stylu roku 1975',
  homeSongbookHeading: 'Táborový zpěvník Cedar Run',
  homeSongbookLead:
    'Inspirováno hřejivou érou roku 1975: vybrnkávaná akustická kytara, ručně čepovaný cedrový rytmický box a trojhlasé sourozenecké harmonie na kytaru Clearwater z roku 1974.',

  tripletsPageKicker: 'Průvodce postavami a výbavou • Narozeni 20. června 1982',
  tripletsPageHeading: 'Luke, Tessa a Sadie Bridgerovi',
  tripletsPageLead:
    'Luke a jeho jednovaječné sestry Tessa a Sadie odešli jen s tím, co se vešlo do tří plátěných batohů—a s osmnácti lety souhry šesti rukou.',
  tripletsHeroAlt:
    'Ledabyle odhozené džíny, zmačkaná olivová flanelová košile, krémové triko, pruhované tričko a zuté kožené boty leží v suchu na slunné žulové skále u Cedar Run, zatímco se Luke, Tessa a Sadie smějí po klíční kosti ve smaragdové tůni.',
  tripletsHeroCaption:
    'První ráno u Cedar Run: jediné bavlněné oblečení zůstává suché na teplé žule, zatímco ledová voda smývá osmnáct let napětí.',
  tripletSpotLabel: 'Jak je poznáte na první pohled:',
  tripletPackLabel: 'Odneseno za plot:',
  tripletSkillsHeading: 'Lesní dovednosti',
  tripletHarmonyLabel: 'Hlas v harmonii:',
  triplets: [
    {
      ...EN_US_PACK.triplets[0],
      role: 'Bratr z trojčat • Vypravěč („já“) a tesař',
      birthNote: 'Narozen 20. června 1982 (18 let v létě 2000)',
      visualSignature:
        'Rozcuchané pískově hnědé vlasy zesvětlené sluncem, oříškové oči, šedé tričko pod olivovou flanelovou košilí, džíny a pevné kožené boty.',
      wildernessSkills: [
        'Štípání rovných cedrových fošen a střešních šindelů ocelovým štípačem a modřínovou palicí',
        'Suché zdění žulových topenišť a čtení horských povodňových soutěsek',
        'Vyřezávání čepovaného cedrového rytmického boxu, lžic a hřebenových trámů z douglasky'
      ],
      musicalVoice: 'Hřejivý baryton-tenor a klidná rytmická kytara v otevřeném ladění.',
      carriedInPack:
        'Voskovaný plátěný svitek nářadí dědečka Owena Sawyera (štípač šindelů, sekerka, poříz, list rámové pily, dláta, brousek, šňůra a háčky na pstruhy).',
      bio: 'Klidný, pozorný a ochranitelský vůči svým sestrám se Luke naučil tesařině a kamenictví v dílně dědečka Owena. Když rodiče v osmnácti přikázali rozchod, podržel sestrám otevřený ostnatý drát do lesa.'
    },
    {
      ...EN_US_PACK.triplets[1],
      role: 'Jednovaječné dvojče #1 • Lesní mechanička, sběračka a strážkyně ohně',
      birthNote: 'Narozena 20. června 1982 (18 let v létě 2000)',
      visualSignature:
        'Dlouhé kaštanové vlasy napůl sepnuté koženým řemínkem, šedooříškové oči, krémové tričko s knoflíčky pod pískovou pracovní vestou a pletený kožený náramek.',
      wildernessSkills: [
        'Pletení vrbových vrší na pstruhy z červeného svídy a vrby',
        'Sběr horských borůvek, malin, orobincové mouky, cibulek kamasu a zlatých lišek',
        'Obsluha studeného olšového udírnového kanálu a hra na cedrový perkusní box'
      ],
      musicalVoice: 'Čistý, zemitý alt-mezzosoprán a rytmický tep na dřevěném boxu.',
      carriedInPack:
        'Modrobílý kopulový stan, křesadlo, pletená nylonová šňůra a polovina suchých ovesných vloček a fazolí.',
      bio: 'Přímá, nebojácná a nejšťastnější, když může problém vyřešit vlastníma rukama. Dejte jí náruč vrbového proutí, říční kameny nebo stráň borůvek a tábor se před soumrakem promění v domov.'
    },
    {
      ...EN_US_PACK.triplets[2],
      role: 'Jednovaječné dvojče #2 • Navigátorka, zdravotnice a autorka písní',
      birthNote: 'Narozena 20. června 1982 (18 let v létě 2000)',
      visualSignature:
        'Zcela shodná tvář s Tessou a volně rozpuštěné kaštanové vlasy, námořnicky pruhované tričko pod vínovým svetrem a tkaný náramek.',
      wildernessSkills: [
        'Čtení povodňových trychtýřů, proudění chladného vzduchu a pramenů na vrstevnicových mapách',
        'Louhování bílého olšového popela na jemné mátové mýdlo a sušení ovocných placek na slunci',
        'Lesní bylinkové čaje, propočty zásob a chlazení potravin v pramenité vodě'
      ],
      musicalVoice: 'Křišťálový soprán-mezzosoprán ve stylu roku 1975, prstová akustická kytara a aranžmá trojhlasů.',
      carriedInPack:
        'Dědečkova kytara Clearwater z roku 1974 v černém pouzdře, zalaminované mapy, smaltovaný kotlík a nepromokavé pouzdro s nedotčenými 412 dolary.',
      bio: 'Přemýšlivá a pevná pod klidným úsměvem vidí Sadie terén i změny počasí o tři tahy napřed. Každý večer u uhlíků mění její kytarové akordy tři osmnáctileté sourozence v kapelu.'
    }
  ],

  sheltersPageKicker: 'Lesní stavitelství a divoká spíž',
  sheltersPageHeading: 'Jak jejich přístřešek roste týden po týdnu',
  sheltersPageLead:
    'Aniž by pokáceli jediný živý strom nebo navštívili obchod, stavějí trojčata na vysoké skále z padlého cedru, loupané douglasky, žuly, ledovcového jílu a darů hor.',
  shelterStages: [
    {
      ...EN_US_PACK.shelterStages[0],
      label: 'Fáze 1: Stan na skále',
      timeline: 'Dny 1–2 • Konec června 2000',
      headline: 'Pětatřicet stop nad soutěskou: stan, kamenné ohniště a naprostý klid',
      summary:
        'Protože odmítnou nízkou písečnou zátoku u vody kvůli hrozbě přívalové vody, postaví Luke, Tessa a Sadie stan o pětatřicet stop výš na pevné žulové terase.',
      materialsUsed: [
        'Modrobílý stan na 35 stop vysoké žulové římse',
        'Suché spodní větve borovice těžké a jemné cedrové lýko',
        'Kamenné ohniště zahloubené až na čistý minerální písek'
      ],
      rainAndWarmthNote:
        'V bezpečí vysoko nad korytem pod sto stop vysokými borovicemi—se třemi hvězdami ve větracím okénku a bez jediného výkřiku.'
    },
    {
      ...EN_US_PACK.shelterStages[1],
      label: 'Fáze 2: Vyvýšený rám',
      timeline: '1. týden • Konec června 2000',
      headline: 'Osmnáct palců nad chladnou zemí díky vývratovému cedru a douglasce',
      summary:
        'Bez kácení živých stromů štípou rovná prkna z červeného cedru dědečkovým štípačem a modřínovou palicí a zvedají lůžko nad vlhkou půdu.',
      materialsUsed: [
        'Padlý kmen zeravu obrovského dlouhý osmdesát stop',
        'Oloupané nosníky z douglasky a rozsochaté podpěry hřebene',
        'Vázání ze smrkových kořenů a cedrové kůry'
      ],
      rainAndWarmthNote:
        'Při letním dešti odtéká voda volně pod podlahou, zatímco kamenné ohniště odráží teplo dovnitř.'
    },
    {
      ...EN_US_PACK.shelterStages[2],
      label: 'Fáze 3: Veranda a průtrž',
      timeline: '2.–4. týden • Červenec 2000',
      headline: 'Utěsněné stěny, čtyřicet hodin povodně a krytá kytarová veranda',
      summary:
        'Dokončeno právě ve chvíli, kdy dojde poslední hrst vloček: cedrové šindele, jílová malta a čtyřstopá stříška udrží všechny tři v suchu během čtyřicetihodinové průtrže, která pohřbí nízkou zátoku dole.',
      materialsUsed: [
        'Nasucho kladené žulové desky utěsněné jílem a mechem',
        'Dvojitě kryté štípané cedrové šindele a trojitá kůra',
        'Dřevěné kolíky na sušení u ohně a čtyřstopá krytá veranda'
      ],
      rainAndWarmthNote:
        'Ani během čtyřiceti hodin lijáku neunikne dovnitř jediná kapka—tak vzniká píseň „Rain on Split Cedar“.'
    },
    {
      ...EN_US_PACK.shelterStages[3],
      label: 'Fáze 4: Srpnová spíž',
      timeline: 'Srpen–Září 2000',
      headline: 'Uzení pstruzi, pálené nádoby, čtyři sáhy modřínu a první zlato',
      summary:
        'V srpnové hojnosti přibývá studená udírna s ovocnými plackami, vypálené jílové nádoby nebo mátové mýdlo z popela a dřevník plný modřínu, než září poprvé pozlatí vysoký hřeben.',
      materialsUsed: [
        'Udírnové týpí z cedrové kůry a vyvýšené vrbové sušáky',
        'Kamenným pískem ostřené hliněné nádoby s břidlicovými víčky a smolou',
        'Čtyři sáhy štípaného modřínu a cedrová násypka na louhování popela'
      ],
      rainAndWarmthNote:
        'Pětasedmdesát dní za plotem—se všemi 412 dolary nedotčenými—září po dešti od hřebene k hřebeni Mléčná dráha.'
    }
  ],

  crossroadsPageKicker: 'RaggieSoft Story Crossroads • Dva trojcestné kosočtverce = Devět domovů',
  crossroadsPageHeading: 'Devět letních kombinací domova v Cedar Run',
  crossroadsPageLead:
    'V interaktivních románech RaggieSoft Story Crossroads se větve rozcházejí a znovu plynule spojují, přičemž si pamatují každou vaši volbu. Červnový přístřešek a srpnové řemeslo vytvářejí devět jedinečných lesních domovů:',
  crossroadsDecisionBtn: 'Číst rozhodnutí ve 2. kapitole v Book Readeru →',
  footholds: [
    {
      ...EN_US_PACK.footholds[0],
      badge: 'Křižovatka 1 • Volba 1',
      title: 'Cedrová terasa nad ohybem potoka',
      locationSummary: 'Pětatřicet stop vysoko na pevné žule nad třemi smaragdovými tůněmi',
      shelterStrategy:
        'Bezpečně vysoko nad záplavovou písečnou zátokou využijí trojčata osmdesátistopý padlý červený cedr jako zadní stěnu a naštípou prkna i šindele.',
      forageAndWater:
        'Pletené vrbové vrše na pstruhy, lesní jahody, maliny, placky z orobince a mladé kopřivy.',
      rainExperience:
        'I při čtyřicetihodinovém lijáku stéká voda čistě po cedrových šindelích vysoko nad burácející soutěskou.'
    },
    {
      ...EN_US_PACK.footholds[1],
      badge: 'Křižovatka 1 • Volba 2',
      title: 'Jižní žulový převis nad loukou',
      locationSummary: 'Půl míle do svahu nad pěti akry slunné horské louky',
      shelterStrategy:
        'Uzavřít suchý, dvanáct stop hluboký skalní výklenek žulovými deskami, borovými tyčemi a jílovou maltou pod přirozeným skalním komínem.',
      forageAndWater:
        'Horské borůvky sušené na horké žule, pečené cibulky kamasu, divoká cibule a studený pramen šedesát kroků východně.',
      rainExperience:
        'Stříbrná clona deště padá před hranou skály do louky, zatímco deset tisíc tun vyhřáté žuly sálá teplo celou noc.'
    },
    {
      ...EN_US_PACK.footholds[2],
      badge: 'Křižovatka 1 • Volba 3',
      title: 'Zapomenutý kamenný prameník z 30. let',
      locationSummary: 'Závětrné sedlo douglasek a modřínů u horního pramene',
      shelterStrategy:
        'Osadit šestnáctistopý hřebenový trám z douglasky, modřínové krokve, trojitou cedrovou kůru a jižní verandu na čtyři zachovalé kamenné zdi z 30. let.',
      forageAndWater:
        'Zlaté lišky sušené pod krokvemi, lesní maliny, pečené kořeny a vnitřní kamenný žlab s pramenem o teplotě 5,5 °C.',
      rainExperience:
        'Horský déšť šumí na silné cedrové kůře, zatímco křišťálový pramen tiše zurčí podél severní stěny.'
    }
  ],
  augustCrossroadsKicker: 'Druhá Story Crossroads • Srpnová hojnost (6. kapitola → 8. kapitola)',
  augustCrossroadsHeading: 'Které srpnové řemeslo vybuduje šest rukou?',
  augustCrossroadsLead:
    'Po červencové povodni a poslední špetce soli se všechny tři cesty spojí a v srpnu nabídnou tři čistě lesní stavitelské projekty:',
  augustDecisionBtn: 'Číst srpnovou křižovatku v 6. kapitole →',
  augustCrafts: [
    {
      ...EN_US_PACK.augustCrafts[0],
      badge: 'Křižovatka 2 • Řemeslo 1',
      title: 'Sladká olšová udírna a vrbové sušáky',
      summary:
        'Vykopat desetistopý kamenem krytý chladicí kanál do udírnového týpí z cedrové kůry vedle vyvýšených vrbových stolů na slunci.',
      preservedStores:
        'Pět tuctů zlatohnědých uzených pstružích filetů a osmnáct ruliček borůvkové ovocné kůže—uchovaných bez zrnka kupované soli.'
    },
    {
      ...EN_US_PACK.augustCrafts[1],
      badge: 'Křižovatka 2 • Řemeslo 2',
      title: 'Hrnčířská pec z ledovcového jílu a břidlicová skrýš',
      summary:
        'Natěžit modrošedý ledovcový jíl odkrytý červencovou povodní, ostřit jej žulovým pískem a vypálit v kamenné jámě pevné keramické nádoby.',
      preservedStores:
        'Dvanáct zvonivých hliněných nádob utěsněných borovou smolou a břidlicí v chladné mechové skrýši plné pečeného kamasu a sušené cibule.'
    },
    {
      ...EN_US_PACK.augustCrafts[2],
      badge: 'Křižovatka 2 • Řemeslo 3',
      title: 'Mátové mýdlo z popela, bylinky a dřevník na čtyři sáhy',
      summary:
        'Přefiltrovat šest týdnů bílého olšového popela přes cedrovou násypku na jemné mýdlo s divokou mátou a pryskyřicí vedle velkého krytého dřevníku.',
      preservedStores:
        'Vyzrálé kostky mátového mýdla, svazky šípků a máty pod krokvemi a čtyři plné sáhy suchého štípaného modřínu.'
    }
  ],

  skyPageKicker: 'Národní les Colville • Žádné sopky',
  skyPageHeading: 'Letní průtrže, tichý vnitrozemský sníh a Mléčná dráha nad hlavou',
  skyPageLead:
    'Pohoří Kettle River tvoří prastará žula, borovice, cedry a zlaté podzimní modříny ve srážkovém stínu Kaskád—pod jednou z nejtemnějších nočních obloh v Severní Americe.',
  skyPageCaption:
    'Kliknutím na „🌌 Noční obloha“ vpravo nahoře přepnete celý web do hvězdné lesní palety Cedar Run.',
  skyCard1Kicker: 'Útočiště na vysoké skále',
  skyCard1Title: 'Proč milují déšť',
  skyCard1Body:
    'V bezpečí pětatřicet stop nad úzkou soutěskou vítají Luke, Tessa a Sadie každou bouři. Čtyřicet hodin rovnoměrného šumění na nepromokavé střeše přehluší každou vzpomínku na hlučný dům.',
  skyCard2Kicker: 'Prašan ve srážkovém stínu',
  skyCard2Title: 'Chráněné údolí a lehký sníh',
  skyCard2Body:
    'Sto padesát mil východně od Kaskád se údolí ve výšce 1 900 stop vyhýbá těžké pobřežní břečce: po zlatých říjnových modřínech přichází tichý prašan, který izoluje střechy, zatímco pramenitá voda teče dál.',
  skyCard3Kicker: 'Společný pohled vzhůru',
  skyCard3Title: 'Průzračná Mléčná dráha',
  skyCard3Body:
    'Více než osmdesát mil od městského smogu odhalí obloha umytá deštěm desetitisíce hvězd a stříbrný pás Mléčné dráhy od hřebene k hřebeni.',

  songbookPageKicker: 'Engine Room Records • Hřejivý duch folku roku 1975',
  songbookPageHeading: 'Písně z Cedar Run',
  songbookPageLead:
    'Každý večer u uhlíků bere Sadie dědečkovu kytaru Clearwater z roku 1974, Tessa udává rytmus na cedrovém boxu a všechna tři trojčata zpívají v trojhlase.',
  songs: [
    {
      ...EN_US_PACK.songs[0],
      chapterTieIn: '1. epizoda, 1. kapitola • Voda z tajícího sněhu a červený cedr',
      tempoAndFeel: 'Pastorální horská folková balada 1975 • Hřejivý analogový pás',
      instruments: 'Vybrnkávaná 6- a 12strunná akustická kytara, pianino, bezpražcová basa, trojhlasé harmonie',
      storyContext:
        'Napsáno po první tiché noci za ostnatým plotem a ranní koupeli v ledové žulové tůni.'
    },
    {
      ...EN_US_PACK.songs[1],
      chapterTieIn: '1. epizoda, 5. kapitola • Když se nad Kettle Range otevřelo nebe',
      tempoAndFeel: 'Klidné prstové hraní v ladění Drop-D a dešťová harmonie',
      instruments: 'Smrkový dreadnought v ladění Drop-D, jemná dřevěná perkuse, hlasy dvojčat a baryton',
      storyContext:
        'Složeno pod společnou přikrývkou, zatímco mokré džíny schnou u krbu a čtyřicet hodin lijáku bubnuje na střechu.'
    },
    {
      ...EN_US_PACK.songs[2],
      chapterTieIn: 'Cesta 1 • Cedrová terasa nad ohybem potoka',
      tempoAndFeel: 'Slunný akustický vypravěčský rytmus 70. let',
      instruments: 'Dvě kovové akustické kytary, čepovaný cedrový rytmický box, kontrabas',
      storyContext:
        'V rytmu čistého prasknutí dědečkova štípače v rovném cedrovém dřevě vysoko nad soutěskou a Tessiných pstruhů.'
    },
    {
      ...EN_US_PACK.songs[3],
      chapterTieIn: 'Cesta 2 • Jižní žulový převis nad loukou',
      tempoAndFeel: 'Hřejivá luční balada s kytarou a pianinem (1975)',
      instruments: 'Kytarová arpeggia, měkké akordy pianina, trojhlasý refrén',
      storyContext:
        'Inspirováno prsty obarvenými od pěti akrů horských borůvek a teplem sálajícím ze žulové skály dlouho po půlnoci.'
    },
    {
      ...EN_US_PACK.songs[4],
      chapterTieIn: 'Cesta 3 • Zapomenutý kamenný prameník',
      tempoAndFeel: 'Rozjímavý hřebenový valčík s kytarou a foukací harmonikou',
      instruments: 'Prstová kytara v 3/4 taktu, jemná harmonika, vznosný sourozenecký zpěv',
      storyContext:
        'Zpíváno pod novými modřínovými krokvemi nad mechem porostlými kamennými zdmi z 30. let vedle zurčícího pramene.'
    },
    {
      ...EN_US_PACK.songs[5],
      chapterTieIn: '1. epizoda, 5. kapitola • Kde bývala písečná mělčina (Půlnoc)',
      tempoAndFeel: 'Široké nokturno 1975 • Klavírní kaskády a třpyt 12 strun',
      instruments: 'Akustický klavír, flažolety 12strunné kytary, dlouhé vokální harmonie v tiché noci',
      storyContext:
        'Poté co čtyřicet hodin deště pročistí horský vzduch, sedí Luke, Tessa a Sadie zabalení ve vlněné dece pod Mléčnou dráhou.'
    }
  ],

  footerHeading: 'Cedar Run • Svět RaggieSoft Story Crossroads',
  footerCreditText:
    'Napsal, vyprodukoval a vydal Michael P. Ragsdale v rámci RaggieSoft Story Crossroads, Ocean View Archives a Engine Room Records.',
  footerPillBook: '📚 Číst v Book Readeru',
  footerPillMusic: '🎧 Poslouchat v The Listening Room',
  footerPillLore: '🧭 Univerzální archiv Lore',
  footerPillBackstage: '🎬 RaggieSoft Backstage',
  footerLicenseLabel: 'Otevřené licence:',
  footerLicenseBodyBeforeMit: 'Zdrojový kód je licencován pod ',
  footerLicenseBodyBetween: '. Kapitoly, postavy, ilustrace a texty písní podléhají licenci ',
  footerLicenseBodyCommercialPrefix: ' (komerční dotazy přes ',
  footerLicenseBodyAfter: ').',
  footerGovernanceLabel: 'Zásady RaggieSoft:',
  footerPrivacy: 'Soukromí',
  footerTerms: 'Podmínky užití',
  footerAiGovernance: 'AI a tvůrčí proces | RaggieSoft Governance',
  footerDisclaimerAria: 'Prohlášení o fiktivních postavách a subjektech',
  footerDisclaimerLabel: 'Prohlášení o fiktivních osobách a subjektech:',
  footerDisclaimerBody:
    'Cedar Run je dílem umělecké fikce. Všechny postavy (včetně Luka, Tessy a Sadie Bridgerových, Owena Sawyera a Richarda a Evelyn Bridgerových), kapely, univerzity (CPI, VDU), společnosti (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire, Clearwater), dopravní podniky a události v síti RaggieSoft jsou fiktivní. Skutečné zeměpisné názvy jako Colville National Forest a Kettle River Range slouží výhradně jako kulisa pro fiktivní místa, například Cedar Run Creek. RaggieSoft, RaggieSoft Media, Engine Room Records, Ocean View Archives a RaggieSoft Story Crossroads jsou nezapsané osobní obchodní značky Michaela P. Ragsdalea.'
};

/**
 * ============================================================================
 * 9. `la` — LATINA (ROMANA — CLASSICAL ROMAN LATIN)
 * ============================================================================
 */
export const LA_PACK: CedarRunLocalePack = {
  ...EN_US_PACK,
  code: 'la',
  htmlLang: 'la',
  ogLocale: 'en_US',
  nativeName: 'Latina (Romana)',

  skipLink: 'Transire ad ducem silvestrem',
  brandHomeAria: 'Cedar Run Dux Silvestris — Domus',
  brandTitle: 'Cedar Run',
  brandSub: 'Silva Colvillensis • Story Crossroads',
  brandEmblemAlt: 'Insigne trivium RaggieSoft Story Crossroads',
  menuOpenLabel: 'Aperire indicem',
  menuCloseLabel: 'Claudere indicem',
  sectionsNavAria: 'Partes Cedar Run',
  skyGroupAria: 'Modus lucis caeli silvestris',
  skyAuto: 'Sponte',
  skyDaylight: '☀️ Lux Diurna',
  skyNight: '🌌 Caelum Stellatum',

  routes: [
    {
      path: '/',
      navLabel: 'Castra Silvestria',
      seoTitle: 'Cedar Run | Dux Silvestris & Story Crossroads',
      seoDescription:
        'Ingredere Silvam Colvillensem cum tergeminis octodecim annorum Luca, Tessa et Sadia: tecta cedrina, carmina et Story Crossroads.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    },
    {
      path: '/triplets',
      navLabel: 'Tergemini',
      seoTitle: 'Lucas, Tessa & Sadia Bridger | Dux Cedar Run',
      seoDescription:
        'Cognosce fratrem Lucam et sorores geminas Tessam Sadiamque, una cum instrumentis et cithara avi Oweni anni MCMLXXIV.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_night_one_campfire_tent.jpg`
    },
    {
      path: '/shelters',
      navLabel: 'Tectum & Pabulum',
      seoTitle: 'Tectum Aedificare & Cibum Legere | Cedar Run',
      seoDescription:
        'Vide quomodo Lucas, Tessa et Sadia tabernaculum parvum in domum ex cedro rubra et saxo fluminis super rupem altam convertant.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/paths/jun_2000_route1_creek_bend_splitting_cedar_shakes.jpg`
    },
    {
      path: '/crossroads',
      navLabel: 'Story Crossroads',
      seoTitle: 'Novem Sedes Aestivae | Cedar Run Crossroads',
      seoDescription:
        'Explora duo trivia Story Crossroads in Cedar Run: tria tecta alta ante diluvium Iulium et tres artes mensis Augusti.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_scouting_three_footholds.jpg`
    },
    {
      path: '/sky-and-seasons',
      navLabel: 'Imber & Astra',
      seoTitle: 'Imber in Cedro & Via Lactea | Vallis Cedar Run',
      seoDescription:
        'Experire vallem tutam Cedar Run: imbrem montanum super scandulas cedrinas, Viam Lacteam lucidam et nivem lenem.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/scenes/cedar-run/e001/jun_2000_cedar_run_milky_way_starry_sky.jpg`
    },
    {
      path: '/songbook',
      navLabel: 'Liber Carminum',
      seoTitle: 'Carmina ex Cedar Run | Concentus Trium Vocum',
      seoDescription:
        'Lege verba et notas carminum tergeminorum Bridger more anni MCMLXXV cum cithara lignea et concentu trium vocum.',
      ogImage: `${CDN_BASE}/raggiesoft-books/images/covers/og/cedar-run.jpg`
    }
  ],
  notFoundSeoTitle: 'Semita Non Inventa (404) | Cedar Run',
  notFoundSeoDescription:
    'Haec semita silvestris non inventa est. Redi ad castra Cedar Run aut lege Episodium I in Book Reader.',
  notFoundKicker: 'Signum Semitae Non Inventum • 404',
  notFoundHeading: 'Haec Semita Olim Aquis Ablata Est',
  notFoundLead:
    'Paginam illam iuxta rivum Cedar Run invenire non potuimus. Redi ad castra principalia aut incipe Episodium I fabulae.',
  notFoundBtnHome: 'Redire ad Castra Silvestria',
  notFoundBtnBook: 'Legere Cedar Run in Book Reader',
  notFoundBtnMusic: 'Aperire The Listening Room',

  shelterTablistAria: 'Gradus aedificationis tecti silvestris',
  shelterMaterialsHeading: 'Materiae Lectae et Manu Elaboratae',
  shelterRainLabel: 'Solacium Imbris et Noctis:',
  shelterStagePrefix: 'Gradus',

  footholdTerrainLabel: 'Locus:',
  footholdShelterLabel: 'Ratio Tecti:',
  footholdFoodLabel: 'Victus Silvestris et Aqua:',
  footholdRainLabel: 'Cum Pluit:',
  footholdReadBtn: 'Hanc Viam Sequi in Book Reader →',

  augustCraftPreservedLabel: 'Copiae et Ars Augusti:',
  augustCraftReadBtn: 'Hanc Artem Augusti Explorare →',

  songbookTablistAria: 'Liber carminum Cedar Run anni MCMLXXV',
  songTrackPrefix: 'Carmen',
  songFeelLabel: 'Indoles Musica:',
  songArrangementLabel: 'Compositio:',
  songReadChapterBtn: 'Caput Coniunctum Legere →',
  songListeningRoomBtn: 'Adire The Listening Room →',
  songLyricHeading: 'Codicillus Carminum ad Focum',
  songOriginalProseNotice:
    'Adnotatio editionis: Verba carminum a Sadia, Tessa et Luca decantata in sermone Anglico archetypo servantur.',

  homeHeroKicker: '🌲 RaggieSoft Story Crossroads • Silva Nationalis Colvillensis, Aestas MM',
  homeHeroTitle: 'Quinque Milia Passuum Ultra Saepem Nemo Clamat—Nec Quisquam Eos Dividit.',
  homeHeroLead:
    'Per totam vitam tergemini octodecim annorum Lucas, Tessa et Sadia Bridger omnia una agere amaverunt—et per totam vitam parentes clamaverunt ut in diversas vias discederent. Die natali octavo decimo domo eiecti quod separari nollent, ultra saepem ferream in silvam montanam sine montibus igniferis ingrediuntur cum tribus saccis, tabernaculo, ferramentis avi Oweni et cithara eius anni MCMLXXIV.',
  homeHeroCtaRead: 'Incipere Episodium I →',
  homeHeroCtaCrossroads: 'Utrumque Trivium Explorare',
  homeHeroCtaMusic: 'Adire The Listening Room',
  homeHeroCaption:
    'Fabula ramosa ubi duo trivia Story Crossroads novem sedes aestivas distinctas efficiunt.',

  homeTripletsKicker: 'Sex Manus, Unum Foedus Indivisum',
  homeTripletsHeading: 'Cognosce Lucam, Tessam et Sadiam Bridger',
  homeTripletsLead:
    'Frater Lucas et sorores geminae Tessa Sadiaque unam noctem quietam sine clamore in vitam manu exstructam in alta silva vertunt.',
  homeTripletVoiceLabel: 'Vox Musica:',
  homeTripletPackLink: 'Sarcina et Artes →',

  homeCrossroadsKicker: 'Trivium Primum • Rupes Alta Supra Fauces Diluvii',
  homeCrossroadsHeading: 'Tres Sedes Altae in Valle Cedar Run',
  homeCrossroadsLead:
    'Postquam sinum arenosum humilem iuxta aquam prudenter vitaverunt ante diluvium quadraginta horarum mensis Iulii, tergemini inter tres sedes altas eligunt quae postea redeunt in unum memoriam domus tuae servantes.',

  homeShelterKicker: 'Progressus Domus Manu Aedificatae',
  homeShelterHeading: 'A Tabernaculo Parvo ad Cedrum et Graniten',
  homeShelterLead:
    'Percurre quattuor gradus ut videas quomodo cedrus rubra prolapsa, granites et argilla in perfugium siccum ac tutum vertantur.',

  homeSkyKicker: 'Diluvium Aestivum, Nix Lenis et Fornix Stellarum',
  homeSkyHeading: 'Murmur Imbris in Scandulis Cedrinis—et Via Lactea Supra Pinus',
  homeSkyPara1:
    'In valle ab ventis defensa ad mille nongentos pedes in Silva Colvillensi—procul a montibus igniferis—Cedar Run magnos imbres aestivos in rupe alta sustinet et hieme nivem levem ac tacitam accipit.',
  homeSkyPara2:
    'Post octodecim annos in domo clamosa, tergemini imbrem amant: quadraginta horas pluviae super tectum siccum audiunt, deinde media nocte Viam Lacteam octoginta milia passuum ab urbibus fulgentem mirantur.',
  homeSkyCta: 'Tempestates et Caelum Nocturnum Explorare →',
  homeSkyCaption:
    'Octoginta milia passuum ab omni lychno urbano, noctes serenae post imbrem flumen stellarum supra Cedar Run ostendunt.',

  homeSongbookKicker: 'Calor Musicus Anni MCMLXXV',
  homeSongbookHeading: 'Liber Carminum ad Focum Cedar Run',
  homeSongbookLead:
    'Ex more pastorali anni MCMLXXV cum cithara digitis pulsa, arca lignea sonora et concentu fraterno trium vocum in cithara Clearwater avi Oweni.',

  tripletsPageKicker: 'Index Personarum et Sarcinarum • Nati XX Iunii MCMLXXXII',
  tripletsPageHeading: 'Lucas, Tessa et Sadia Bridger',
  tripletsPageLead:
    'Frater Lucas et sorores geminae Tessa Sadiaque nihil nisi tres saccos carbaseos secum tulerunt—atque octodecim annorum usum sex manibus concorditer operandi.',
  tripletsHeroAlt:
    'Vestes xylinae temere iactae et calcei coriacei soluti in saxo granitico aprico sicci iacent ad Cedar Run dum Lucas, Tessa et Sadia tenus claviculis in stagno smaragdino rident.',
  tripletsHeroCaption:
    'Mane primum ad Cedar Run: vestes xylinas unicas in saxo aprico siccas servantes dum aqua nivalis vetus certamen domus abluit.',
  tripletSpotLabel: 'Signa Aspectus:',
  tripletPackLabel: 'Ultra Saepem Portata:',
  tripletSkillsHeading: 'Artes Silvestres',
  tripletHarmonyLabel: 'Pars Concentus:',
  triplets: [
    {
      ...EN_US_PACK.triplets[0],
      name: 'Lucas Bridger',
      role: 'Frater Tergeminus • Narrator ("Ego") et Faber Tignarius',
      birthNote: 'Natus XX Iunii MCMLXXXII (XVIII annorum aestate MM)',
      visualSignature:
        'Crines subflavi sole aestivo clariores, oculi avellanei, tunica cinerea sub amiculo olivaceo, bracae et caligae coriaceae.',
      wildernessSkills: [
        'Tabulas rectas et scandulas ex cedro rubra ferro fissorio et malleo larigno findere',
        'Muros ex granite sicco struere atque fauces torrentium montanorum aestimare',
        'Arcam ligneam rhythmicam, cochlearia et tigna abiegna sculpere'
      ],
      musicalVoice: 'Vox media gravis calida et cithara rhythmica.',
      carriedInPack:
        'Involucrum ceratum ferramentorum avi Oweni Sawyer (ferrum fissorium, securicula, culter bimanus, lamina serrae, caela, cos, funis et hami).',
      bio: 'Constans, circumspectus et sororum custos, Lucas artem tignariam et structuram saxi sicci in officina avi Oweni didicit. Cum parentes separationem postularent, saepem in silvam aperuit.'
    },
    {
      ...EN_US_PACK.triplets[1],
      name: 'Tessa Bridger',
      role: 'Soror Gemina #1 • Artifex Semitae, Lectrix Ciborum et Custos Foci',
      birthNote: 'Nata XX Iunii MCMLXXXII (XVIII annorum aestate MM)',
      visualSignature:
        'Crines castanei loro coriaceo revincti, oculi caesii-avellanei, tunica lactea sub veste operaria fulva et armilla coriacea.',
      wildernessSkills: [
        'Nassas ex viminibus rubris ad tructas capiendas texere',
        'Vaccinia montana, rubos, farinam typhae, bulbos camasi et fungos aureos colligere',
        'Fossam fumi frigidi ex alno curare et arcam cedrinam rhythmicam pulsare'
      ],
      musicalVoice: 'Vox alta-media clara et pulsus ligneus.',
      carriedInPack:
        'Tabernaculum caeruleum et album, virga igniaria, funis plexus atque dimidia pars avenae et fabarum.',
      bio: 'Prompta, intrepida et laetissima cum rem manibus suis expedit, Tessa curam statim in opus convertit. Da ei vimina, lapides fluminis aut collem vacciniorum, et castra ante occasum solis domus fiunt.'
    },
    {
      ...EN_US_PACK.triplets[2],
      name: 'Sadia Bridger',
      role: 'Soror Gemina #2 • Dux Itineris, Medica Castrorum et Poeta Carminum',
      birthNote: 'Nata XX Iunii MCMLXXXII (XVIII annorum aestate MM)',
      visualSignature:
        'Vultus Tessae simillimus crinibus castaneis super umeros effusis, tunica virgata caerulea et alba sub amiculo purpureo.',
      wildernessSkills: [
        'Confluentes aquarum, auram frigidam et fontes in tabulis montanis legere',
        'Cinerem album alni colare ad saponem menthae silvestris faciendum et fructus sole siccare',
        'Decocta herbarum silvestrium, ratio cibariorum et custodia in aqua gelida'
      ],
      musicalVoice: 'Vox acuta nitida more anni MCMLXXV, cithara digitis pulsa et compositio trium vocum.',
      carriedInPack:
        'Cithara Clearwater avi Oweni anni MCMLXXIV in theca nigra, tabulae montanae, aenum et sacculus aquis impervius cum quadringentis duodecim dollariis integris.',
      bio: 'Prudens et firma sub leni risu, Sadia naturam loci et commutationes caeli longe prospicit. Vespere ad prunas chordae eius tres adulescentes in chorum coniungunt.'
    }
  ],

  sheltersPageKicker: 'Architectura Silvestris et Cella Montana',
  sheltersPageHeading: 'Quomodo Tectum Eorum per Aestatem Crescat',
  sheltersPageLead:
    'Nulla arbore viva caesa nulloque taberna adita, tergemini super rupem altam ex cedro prolapsa, pseudotsuga decorticata, granite, argilla glaciali et frugibus montanis aedificant.',
  shelterStages: [
    {
      ...EN_US_PACK.shelterStages[0],
      label: 'Gradus I: Tabernaculum Altum',
      timeline: 'Dies I–II • Exeunte Iunio MM',
      headline: 'Triginta Quinque Pedes Supra Fauces: Tabernaculum, Focus et Pax Plena',
      summary:
        'Sinu arenoso humili vitato ne umquam in alveo torrentis dormiant, Lucas, Tessa et Sadia tabernaculum triginta quinque pedibus altius in rupe firma ponunt.',
      materialsUsed: [
        'Tabernaculum caeruleum et album in rupe granitica XXXV pedum',
        'Rami sicci pini ponderosae et liber interior cedri',
        'Focus lapideus usque ad arenam puram effossus'
      ],
      rainAndWarmthNote:
        'Tuti supra omnem eluvionem sub pinis altis, tribus stellis per reticulum tecti visis et nullo clamore.'
    },
    {
      ...EN_US_PACK.shelterStages[1],
      label: 'Gradus II: Tabulatum Sublimatum',
      timeline: 'Hebdomas I • Exeunte Iunio MM',
      headline: 'Supra Humum Frigidam ex Cedro Prolapsa et Abiete',
      summary:
        'Nulla arbore viva succisa, tabulas rectas ex corde cedri rubrae ferro avi Oweni findunt, lectum octodecim unciis a solo tollentes.',
      materialsUsed: [
        'Truncus cedri rubrae octoginta pedum vento deiectus',
        'Tigna pseudotsugae decorticata et furcae culminis',
        'Vincula ex radicibus piceae et cortice cedri'
      ],
      rainAndWarmthNote:
        'Cum imber aestivus cadit, aqua sub tabulato tuto fluit dum focus lapideus calorem introrsum reddit.'
    },
    {
      ...EN_US_PACK.shelterStages[2],
      label: 'Gradus III: Porticus et Diluvium',
      timeline: 'Hebdomades II–IV • Iulio MM',
      headline: 'Parietes Munitae, Quadraginta Horae Diluvii et Porticus Citharae',
      summary:
        'Perfectum ipso die quo ultima avena consumitur, tectum ex scandulis cedrinis, lutum argillae et porticus quattuor pedum tergeminos siccos servant dum diluvium sinum inferiorem obruit.',
      materialsUsed: [
        'Tabulae granitis argilla fontana et musco oblitatae',
        'Scandulae cedrinae duplices et cortex triplex',
        'Paxilli lignei ad vestes siccandas et porticus tecta quattuor pedum'
      ],
      rainAndWarmthNote:
        'Etiam per quadraginta horas nubium effusarum nulla gutta penetrat—unde nascitur carmen « Rain on Split Cedar ».'
    },
    {
      ...EN_US_PACK.shelterStages[3],
      label: 'Gradus IV: Cella Augusti',
      timeline: 'Augusto–Septembri MM',
      headline: 'Tructae Fumatae, Fideliae Fictiles, Quattuor Strues Laricis et Primum Aurum',
      summary:
        'In copia mensis Augusti accedunt tructae fumo alni curatae, fideliae ex argilla glaciali coctae aut sapo menthae cum magna lignaria antequam primae larices in iugo aureae fiant.',
      materialsUsed: [
        ' Conus fumarius ex cortice cedri et craticulae vimineae',
        'Fideliae fictiles arena granitica temperatae operculis ardesiis',
        'Quattuor strues laricis fissae et infundibulum cineris ad saponem'
      ],
      rainAndWarmthNote:
        'Septuaginta quinque diebus ultra saepem actis—omnibus $412 intactis—Via Lactea super porticum elucet.'
    }
  ],

  crossroadsPageKicker: 'RaggieSoft Story Crossroads • Duo Trivia = Novem Sedes Aestivae',
  crossroadsPageHeading: 'Novem Coniunctiones Domuum in Cedar Run',
  crossroadsPageLead:
    'In fabulis RaggieSoft Story Crossroads rami digrediuntur ac rursus in unum fluunt, omnis electionis memores. Electio tecti Iunii cum arte Augusti novem sedes silvestres componit:',
  crossroadsDecisionBtn: 'Legere Electionem Capitis II in Book Reader →',
  footholds: [
    {
      ...EN_US_PACK.footholds[0],
      badge: 'Trivium I • Optio I',
      title: ' Suggestus Cedrinus Supra Flexum Rivi',
      locationSummary: 'Triginta quinque pedes in rupe granitica supra tres gurgites smaragdinos',
      shelterStrategy:
        'Sinu arenoso obnoxio vitato, truncum cedri rubrae octoginta pedum pro pariete septentrionali adhibent tabulasque ac scandulas findunt.',
      forageAndWater:
        'Nassae vimineae ad tructas, fraga silvestria, rubi, placentae typhae et urticae tenerae.',
      rainExperience:
        'Etiam per quadraginta horas diluvii imber per scandulas cedrinas alte supra torrentem defluit.'
    },
    {
      ...EN_US_PACK.footholds[1],
      badge: 'Trivium I • Optio II',
      title: 'Supercilium Graniticum ad Meridiem Spectans',
      locationSummary: 'Dimidium miliarium sursum supra quinque iugera prati aprici',
      shelterStrategy:
        'Recessum saxeum siccum duodecim pedum tabulis granitis, perticis pini et argilla sub camino naturali munire.',
      forageAndWater:
        'Vaccinia montana in saxo calido siccata, bulbi camasi tosti, cepae silvestres et fons gelidus sexaginta passibus ad orientem.',
      rainExperience:
        'Velum argenteum pluviae ante labrum rupis cadit dum decem milia talentum granitis calorem diurnum per noctem reddunt.'
    },
    {
      ...EN_US_PACK.footholds[2],
      badge: 'Trivium I • Optio III',
      title: 'Domus Fontis Lapidea Oblita Annorum MCMXXX',
      locationSummary: 'Iugum apricum pseudotsugarum et laricum ad caput fontis',
      shelterStrategy:
        'Culmen abiegnum sedecim pedum, cantherios larignos, triplicem corticem cedri et porticum australem quattuor muris lapideis anni MCMXXX imponere.',
      forageAndWater:
        'Fungi aurei sub tignis suspensi, rubi idaei, radices tostae et alveus lapideus interior aquae gelidae XLII graduum.',
      rainExperience:
        'Imber montanus super corticem crassum susurrat dum fons limpidus iuxta murum septentrionalem canit.'
    }
  ],
  augustCrossroadsKicker: 'Trivium Secundum • Copia Mensis Augusti (Caput VI → Caput VIII)',
  augustCrossroadsHeading: 'Quam Artem Mensis Augusti Sex Manus Exstruunt?',
  augustCrossroadsLead:
    'Superato diluvio Iulio ultimoque sale consumpto, omnes tres viae conveniunt antequam in tria opera silvestria mensis Augusti dividantur:',
  augustDecisionBtn: 'Legere Trivium Augusti in Capite VI →',
  augustCrafts: [
    {
      ...EN_US_PACK.augustCrafts[0],
      badge: 'Trivium II • Ars I',
      title: 'Fumarium Alni Dulcis et Craticulae Vimineae',
      summary:
        'Fossam lapide tectam decem pedum fodere quae fumum frigidum in conum corticis cedri iuxta mensas vimineas ducat.',
      preservedStores:
        'Sexaginta frusta tructarum fumo aureo curata et octodecim volumina vacciniorum siccatorum sine ullo sale empto servata.'
    },
    {
      ...EN_US_PACK.augustCrafts[1],
      badge: 'Trivium II • Ars II',
      title: 'Fornax Argillae Glacialis et Cella Ardesia',
      summary:
        'Argillam caeruleo-canam diluvio nudatam arena granitica temperare atque in fossa lapidea fidelias fictiles firmas coquere.',
      preservedStores:
        'Duodecim fideliae sonantes resina pini et operculis ardesiis clausae in cella muscosa plena camasi tosti et ceparum.'
    },
    {
      ...EN_US_PACK.augustCrafts[2],
      badge: 'Trivium II • Ars III',
      title: 'Sapo Menthae ex Cinere, Herbae et Lignaria Quattuor Struum',
      summary:
        'Cinerem album alni per infundibulum cedrinum colare ad saponem lenem menthae et resinae coquendum iuxta magnam lignariam.',
      preservedStores:
        'Laterculi saponis menthae silvestris, fasciculi rosae caninae et menthae sub tignis atque quattuor strues laricis siccae.'
    }
  ],

  skyPageKicker: 'Silva Nationalis Colvillensis • Nulli Montes Igniferi',
  skyPageHeading: 'Diluvia Aestiva, Nix Interior Lenis et Via Lactea Supra Vertices',
  skyPageLead:
    'Iuga Kettle River ex granite antiquo, pinis, cedris et laricibus autumno aureis constant in umbra pluviali Cascadarum—sub caelo nocturno purissimo.',
  skyPageCaption:
    'Preme « 🌌 Caelum Stellatum » supra ad dextram ut totum situm coloribus nocturnis Cedar Run videas.',
  skyCard1Kicker: 'Perfugium in Rupe Alta',
  skyCard1Title: 'Cur Imbrem Ament',
  skyCard1Body:
    'Tuti triginta quinque pedibus supra fauces angustas, Lucas, Tessa et Sadia omnem tempestatem laeti excipiunt. Quadraginta horae fremitus aequabilis in tecto memoriam clamoris veteris delent.',
  skyCard2Kicker: 'Nix Sicca Interior',
  skyCard2Title: 'Vallis Tuta et Nix Pulviscula',
  skyCard2Body:
    'Centum quinquaginta milia passuum ab ora maritima remota, vallis nivem gravem vitat: post aurum laricum Octobrium cadit nix levis quae tecta fovet dum aqua fontana per hiemem fluit.',
  skyCard3Kicker: 'Una Sursum Spectantes',
  skyCard3Title: 'Caelum Purum Viae Lacteae',
  skyCard3Body:
    'Plus octoginta milia passuum ab omni lumine urbis, caelum imbre ablutum decem milia stellarum et cingulum argenteum Viae Lacteae ostendit.',

  songbookPageKicker: 'Engine Room Records • Spiritus Musicus Anni MCMLXXV',
  songbookPageHeading: 'Carmina ex Cedar Run',
  songbookPageLead:
    'Omni vespere ad prunas Sadia citharam Clearwater avi Oweni anni MCMLXXIV sumit, Tessa arcam cedrinam pulsat et tergemini tribus vocibus concinunt.',
  songs: [
    {
      ...EN_US_PACK.songs[0],
      chapterTieIn: 'Episodium I, Caput I • Aqua Nivalis et Cedrus Rubra',
      tempoAndFeel: 'Carmen Pastorale Montanum MCMLXXV • Taenia Calida',
      instruments: 'Citharae VI et XII chordarum, clavichordium rectum, bassus et concentus trium vocum',
      storyContext:
        'Scriptum post primam noctem quietam ultra saepem et lavationem matutinam in gurgite granitico.'
    },
    {
      ...EN_US_PACK.songs[1],
      chapterTieIn: 'Episodium I, Caput V • Cum Caelum Supra Kettle Range Apertum Est',
      tempoAndFeel: 'Cithara Lenis in D Gravi et Concentus Pluviae',
      instruments: 'Cithara abiegna in D gravi, percussio lignea lenis, voces geminae et vox gravis',
      storyContext:
        'Compositum sub stragulo communi dum vestes madidae ad focum siccantur et quadraginta horae imbris tectum pulsant.'
    },
    {
      ...EN_US_PACK.songs[2],
      chapterTieIn: 'Via I • Suggestus Cedrinus Supra Flexum Rivi',
      tempoAndFeel: 'Modus Narratorius Apricus Annorum MCMLXX',
      instruments: 'Duae citharae chordis chalybeis, arca cedrina rhythmica, bassus',
      storyContext:
        'Ad sonitum ferri fissorii cedrum rectam findentis alte supra fauces et tructarum quas Tessa cepit.'
    },
    {
      ...EN_US_PACK.songs[3],
      chapterTieIn: 'Via II • Supercilium Graniticum ad Meridiem',
      tempoAndFeel: 'Carmen Prati Aprici cum Cithara et Clavichordio (MCMLXXV)',
      instruments: 'Chordae arpeggiata, clavichordium calidum, chorus trium vocum',
      storyContext:
        'Ortum ex digitis vacciniis purpureis tinctis et rupe granitica calorem solis per noctem spirante.'
    },
    {
      ...EN_US_PACK.songs[4],
      chapterTieIn: 'Via III • Domus Fontis Lapidea Oblita',
      tempoAndFeel: 'Chorea Triplex Montis Alti cum Cithara et Harmonica',
      instruments: 'Cithara mensura ternaria, harmonica lenis, concentus fraternus',
      storyContext:
        'Cantatum sub novis cantheriis larignis super muros muscosos anni MCMXXX iuxta fontem gelidum.'
    },
    {
      ...EN_US_PACK.songs[5],
      chapterTieIn: 'Episodium I, Caput V • Ubi Olim Arena Erat (Media Nox)',
      tempoAndFeel: 'Nocturnum Latum MCMLXXV • Clavichordium et XII Chordae',
      instruments: 'Clavichordium, soni harmonici XII chordarum, voces longae in nocte silvestri',
      storyContext:
        'Postquam quadraginta horae imbris aera montanum laverunt, Lucas, Tessa et Sadia sub sagis laneis Viam Lacteam spectant.'
    }
  ],

  footerHeading: 'Cedar Run • Mundus RaggieSoft Story Crossroads',
  footerCreditText:
    'Scriptum, editum et divulgatum a Michaele P. Ragsdale per RaggieSoft Story Crossroads, Ocean View Archives et Engine Room Records.',
  footerPillBook: '📚 Legere in Book Reader',
  footerPillMusic: '🎧 Audire in The Listening Room',
  footerPillLore: '🧭 Archivum Universale Lore',
  footerPillBackstage: '🎬 RaggieSoft Backstage',
  footerLicenseLabel: 'Licentiae Apertae:',
  footerLicenseBodyBeforeMit: 'Fons programmatis sub ',
  footerLicenseBodyBetween: ' divulgatur. Capita, personae, imagines et carmina sub ',
  footerLicenseBodyCommercialPrefix: ' (rogationes mercatoriae per ',
  footerLicenseBodyAfter: ').',
  footerGovernanceLabel: 'Regimen RaggieSoft:',
  footerPrivacy: 'Ratio Secreti',
  footerTerms: 'Condiciones Usus',
  footerAiGovernance: 'IA et Ars Creandi | RaggieSoft Governance',
  footerDisclaimerAria: 'Monitum de personis et rebus fictis',
  footerDisclaimerLabel: 'Monitum de Personis et Entitatibus Fictis:',
  footerDisclaimerBody:
    'Cedar Run opus fictionis est. Omnes personae (inter quas Lucas, Tessa et Sadia Bridger, Owenus Sawyer necnon Ricardus et Evelina Bridger), greges musici, universitates (CPI, VDU), societates (OmniCorp, Apex Records, Prairie Coachworks, Sainte-Claire, Clearwater) et eventus ficti sunt. Nomina locorum publicorum qualia sunt Colville National Forest et Kettle River Range tantummodo ut sedes geographicae locis fictis velut Cedar Run Creek adhibentur. RaggieSoft, RaggieSoft Media, Engine Room Records, Ocean View Archives et RaggieSoft Story Crossroads nomina privata non incorporata Michaelis P. Ragsdale sunt.'
};

/**
 * Master lookup dictionary indexing all 9 network locales by their canonical code.
 */
export const CEDAR_RUN_LOCALES: Record<LocaleCode, CedarRunLocalePack> = {
  'en-us': EN_US_PACK,
  'x-valdauran': X_VALDAURAN_PACK,
  'fr-ca': FR_CA_PACK,
  'en-gb': EN_GB_PACK,
  'en-ca': EN_CA_PACK,
  de: DE_PACK,
  fr: FR_EU_PACK,
  cs: CS_PACK,
  la: LA_PACK
};

/**
 * Safely returns the `CedarRunLocalePack` for any requested string, falling back
 * cleanly to `EN_US_PACK` if an unknown code is passed.
 */
export function getCedarRunLocalePack(rawCode: string | null | undefined): CedarRunLocalePack {
  const normalized = (rawCode || 'en-us').toLowerCase();
  if (isSupportedLocaleCode(normalized)) {
    return CEDAR_RUN_LOCALES[normalized];
  }
  return EN_US_PACK;
}
