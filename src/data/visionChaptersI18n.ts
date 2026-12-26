import type { SupportedLang } from '../services/founderApplications';

export interface VisionSlide {
  imageUrl: string;
  secondaryImageUrl?: string;
  fit?: 'cover' | 'contain';
  bg?: string;
  caption?: string;
  isLightCard?: boolean;
}

export interface VisionChapter {
  id: string;
  number: number;
  imageUrl: string;
  kicker: string;
  title: string;
  subtitle: string;
  summary: string;
  voiceScript: string;
  slides?: VisionSlide[];
}

export interface VisionUiLabels {
  listen: string;
  pause: string;
  loadingAudio: string;
  mute: string;
  unmute: string;
  readText: string;
  share: string;
  prevAria: string;
  nextAria: string;
  close: string;
  closingNote: string;
  yonyPlaceLabel: string;
  slideAria: string;
}

export const BRAND_ASSETS = {
  yonyQueenLogo: '/assets/aistudio/Capture_d_e_cran_2026-12-25_a__08.29.41_dce44561.png',
  yonyEggLogo: '/assets/aistudio/Capture_d_e_cran_2026-12-25_a__08.33.03_fcb4b86d.png',
  yonyWordmark: '/assets/aistudio/Capture_d_e_cran_2026-12-25_a__08.33.29_952bed52.png',
  fourIkins: '/assets/aistudio/Capture_d_e_cran_2026-12-25_a__08.30.08_812ac117.png',
  yonyStarsMosaic: '/assets/aistudio/Capture_d_e_cran_2026-12-25_a__08.30.42_d5036f25.png',
  voyageMap24: '/assets/aistudio/Capture_d_e_cran_2026-12-25_a__08.31.51_0b18f283.png',
};

export const VISION_UI_LABELS: Record<SupportedLang, VisionUiLabels> = {
  fr: {
    listen: 'Écouter le récit',
    pause: 'Mettre en pause',
    loadingAudio: 'Préparation de la voix…',
    mute: 'Couper le son',
    unmute: 'Activer le son',
    readText: 'Lire le résumé',
    share: 'Partager',
    prevAria: 'Chapitre précédent',
    nextAria: 'Chapitre suivant',
    close: 'Fermer',
    closingNote: 'Prenez le temps de parcourir librement le reste de l’univers Yony Games.',
    yonyPlaceLabel: 'Yony Place',
    slideAria: 'Voir la planche',
  },
  en: {
    listen: 'Listen to the story',
    pause: 'Pause',
    loadingAudio: 'Preparing voice…',
    mute: 'Mute',
    unmute: 'Unmute',
    readText: 'Read summary',
    share: 'Share',
    prevAria: 'Previous chapter',
    nextAria: 'Next chapter',
    close: 'Close',
    closingNote: 'Take your time to freely explore the rest of the Yony Games universe.',
    yonyPlaceLabel: 'Yony Place',
    slideAria: 'View slide',
  },
  es: {
    listen: 'Escuchar el relato',
    pause: 'Pausar',
    loadingAudio: 'Preparando la voz…',
    mute: 'Silenciar',
    unmute: 'Activar sonido',
    readText: 'Leer resumen',
    share: 'Compartir',
    prevAria: 'Capítulo anterior',
    nextAria: 'Siguiente capítulo',
    close: 'Cerrar',
    closingNote: 'Tómate tu tiempo para recorrer libremente el resto del universo Yony Games.',
    yonyPlaceLabel: 'Yony Place',
    slideAria: 'Ver diapositiva',
  },
  pt: {
    listen: 'Ouvir o relato',
    pause: 'Pausar',
    loadingAudio: 'Preparando a voz…',
    mute: 'Silenciar',
    unmute: 'Ativar som',
    readText: 'Ler resumo',
    share: 'Compartilhar',
    prevAria: 'Capítulo anterior',
    nextAria: 'Próximo capítulo',
    close: 'Fechar',
    closingNote: 'Fique à vontade para explorar livremente o resto do universo Yony Games.',
    yonyPlaceLabel: 'Yony Place',
    slideAria: 'Ver slide',
  },
};

export const VISION_CHAPTERS: Record<SupportedLang, VisionChapter[]> = {
  fr: [
    {
      id: 'vision-01-cycle',
      number: 1,
      imageUrl: '/assets/images/vision/ch01_cycle_v2.jpg',
      kicker: 'Yony Games · Chapitre 1',
      title: 'Un nouveau cycle',
      subtitle: 'Une odyssée mondiale née au Bénin.',
      summary:
        'Les Yony Games sont une odyssée culturelle et humaine de 360 jours (10 janvier 2028 – 3 janvier 2029), née au Bénin et ouverte à toutes les nations et tous les territoires du monde.',
      voiceScript:
        'Bienvenue dans les Yony Games. Regardez le monde autour de nous : quelque chose arrive au bout de son souffle, et un nouveau cycle s’ouvre. Les Yony Games sont une odyssée collective de trois cent soixante jours autour des cultures, des traditions et des sagesses du monde, née au Bénin et ouverte à tous les peuples de la Terre.',
    },
    {
      id: 'vision-02-legend',
      number: 2,
      imageUrl: '/assets/images/vision/ch02_legend.jpg',
      kicker: 'Chapitre 2',
      title: 'La Légende de Yony',
      subtitle: 'Un Œuf brisé, 360 Amazones à libérer.',
      summary:
        'Yony, la Reine de l’Harmonie, veillait sur le monde avec 360 Amazones et un Œuf sacré. Par jalousie, le roi Édatawun les enferma derrière les Portes de l’Oubli : l’Œuf se brisa en 24 fragments, reliant 24 territoires.',
      voiceScript:
        'L’Univers détient l’Œuf que la Terre convoite. Yony, la Reine de l’Harmonie, veillait sur l’équilibre du monde grâce à un Œuf sacré et trois cent soixante Amazones. Par jalousie, le roi Édatawun les enferma derrière les Portes de l’Oubli : l’Œuf se brisa alors en vingt-quatre fragments, et le déséquilibre s’installa. La mission des Yony Games est simple : libérer les Amazones et réunir les vingt-quatre fragments.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.yonyQueenLogo,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'Yony · Reine de l’Harmonie',
        },
        {
          imageUrl: '/assets/images/vision/ch02_legend.jpg',
          fit: 'cover',
          caption: '360 Amazones derrière les Portes de l’Oubli',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: '24 fragments à réunir',
        },
      ],
    },
    {
      id: 'vision-03-four-locks',
      number: 3,
      imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
      kicker: 'Chapitre 3',
      title: 'Les 4 cadenas et les Ikin',
      subtitle: 'Feu, Terre, Air et Eau ouvrent chaque porte.',
      summary:
        'Chaque Amazone attend derrière une Porte de l’Oubli scellée par 4 cadenas magiques. Pour l’ouvrir, il faut déposer une graine sacrée appelée Ikin dans chaque cadenas : Feu, Terre, Air et Eau.',
      voiceScript:
        'Pour libérer chaque Amazone, il faut ouvrir les quatre cadenas magiques de sa Porte de l’Oubli. Chaque cadenas s’ouvre avec une graine sacrée appelée Ikin : l’Ikin de Feu, l’Ikin de Terre, l’Ikin d’Air et l’Ikin d’Eau. Lorsque les quatre clés sont réunies, l’Amazone retrouve sa lumière.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
          fit: 'cover',
          caption: '4 cadenas magiques scellent chaque porte',
        },
        {
          imageUrl: BRAND_ASSETS.fourIkins,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Les 4 clés sacrées : Feu, Terre, Air, Eau',
        },
      ],
    },
    {
      id: 'vision-04-amazones',
      number: 4,
      imageUrl: '/assets/images/vision/ch04_amazones.jpg',
      kicker: 'Chapitre 4',
      title: 'Amazones et Yony Stars',
      subtitle: '360 valeurs incarnées par 360 femmes réelles.',
      summary:
        'Derrière chacune des 360 Amazones se tient une femme réelle appelée Yony Star, venue des quatre coins du monde. Mettre le féminin au centre rééquilibre les récits du monde sans jamais exclure les hommes.',
      voiceScript:
        'Pour chaque Amazone à libérer, une femme réelle porte sa voix dans le monde : on les appelle les Yony Stars. Issues de tous les continents et de toutes les générations, ces trois cent soixante femmes incarnent chacune l’une des trois cent soixante valeurs des Yony Games, pour rétablir l’équilibre sans jamais exclure les hommes.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.yonyStarsMosaic,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Une mosaïque de femmes du monde entier',
        },
        {
          imageUrl: '/assets/images/vision/ch04_amazones.jpg',
          fit: 'cover',
          caption: '360 Amazones · 360 Yony Stars',
        },
      ],
    },
    {
      id: 'vision-05-fa-yanantin',
      number: 5,
      imageUrl: '/assets/images/vision/ch05_fa_yanantin_v2.jpg',
      kicker: 'Chapitre 5',
      title: 'Le Fâ et le Yanantin',
      subtitle: 'Bénin et Andes unis pour bâtir les Jeux.',
      summary:
        'Le Fâ, sagesse majeure du Bénin reconnue par l’UNESCO, a inspiré la matrice des 360 valeurs (256 solaires et 104 lunaires). La philosophie andine du yanantin inspire les duos : une compétition au service de la complémentarité.',
      voiceScript:
        'Deux grandes sagesses fondent l’architecture des Yony Games. Au Bénin, le Fâ, reconnu par l’UNESCO, a inspiré nos trois cent soixante valeurs : deux cent cinquante-six valeurs solaires et cent quatre valeurs lunaires. Dans les Andes au Pérou, le yanantin, art d’unir les contraires, a inspiré la forme des duos : une rencontre en miroir qui révèle notre complémentarité.',
    },
    {
      id: 'vision-06-delegations',
      number: 6,
      imageUrl: '/assets/images/vision/ch06_delegations.jpg',
      kicker: 'Chapitre 6',
      title: 'Délégations et 16 Arts',
      subtitle: 'Ouvert à toutes les nations et territoires.',
      summary:
        'En plus des 24 territoires du Voyage, toute nation ou tout territoire du monde peut créer sa délégation officielle de 360 membres : 256 spécialistes dans 16 arts vivants, 24 animateurs et 80 jurés indépendants.',
      voiceScript:
        'Au-delà des vingt-quatre territoires étapes, les Yony Games sont ouverts à toutes les nations et tous les territoires du monde. Chacun peut former sa délégation officielle de trois cent soixante voix : deux cent cinquante-six spécialistes dans seize arts vivants, du conte à la danse, de la mode à la gastronomie, vingt-quatre animateurs et quatre-vingts jurés indépendants.',
    },
    {
      id: 'vision-07-win-ikins',
      number: 7,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Chapitre 7',
      title: 'Comment gagner les Ikin',
      subtitle: 'Deux voies : Duos en miroir et Ikin Joker.',
      summary:
        'Il existe deux façons de gagner des Ikin pour sa nation. Première voie : les Duos en miroir, où deux créations sur la même valeur et le même art sont départagées par 80 jurés indépendants (jamais pour leur propre pays) pour offrir un Ikin de Feu, Terre, Air ou Eau. Seconde voie : les Yony Places, où les témoignages du public font gagner des Ikin Joker, dont on choisit librement l’élément parmi les quatre au moment de libérer une Amazone.',
      voiceScript:
        'Comment une nation gagne-t-elle des Ikin ? Il existe exactement deux manières. La première passe par les Duos en miroir : une valeur et un art sont tirés au sort, deux nations proposent leur création, et quatre-vingts jurés indépendants votent sans jamais juger leur propre pays. La nation qui remporte le duo gagne un Ikin de Feu, de Terre, d’Air ou d’Eau. La seconde manière passe par les Yony Places : lorsque des visiteurs laissent des témoignages ou partagent des histoires sur place ou en ligne, au bout d’un certain nombre de contributions, la délégation remporte un Ikin Joker. Et un Ikin Joker est précieux : au moment de libérer une Amazone, c’est vous qui choisissez l’élément qu’il représente parmi le Feu, la Terre, l’Air ou l’Eau.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
          fit: 'cover',
          caption: 'Voie 1 · Les Duos en miroir (vote des jurés)',
        },
        {
          imageUrl: BRAND_ASSETS.fourIkins,
          fit: 'contain',
          bg: '#003CA6',
          caption: '1 Ikin gagné : Feu, Terre, Air ou Eau',
        },
        {
          imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
          fit: 'cover',
          caption: 'Voie 2 · Yony Places → Ikin Joker au choix',
        },
        {
          imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
          fit: 'cover',
          caption: '4 Ikin déposés libèrent l’Amazone',
        },
      ],
    },
    {
      id: 'vision-08-yony-places',
      number: 8,
      imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
      kicker: 'Chapitre 8',
      title: 'Yony Places et Ikin Joker',
      subtitle: 'Des lieux réels où la communauté agit.',
      summary:
        'Les Yony Places sont des lieux partenaires ouverts à toutes origines. En scannant un simple QR code pour laisser un témoignage ou partager une histoire, chacun enrichit la mémoire vivante et fait gagner des Ikin Joker à la délégation.',
      voiceScript:
        'Les Yony Places font descendre les Jeux dans la vie réelle. Dans ces cafés, musées, centres culturels ou tiers-lieux ouverts à toutes les origines, chacun peut se rencontrer et laisser un témoignage par un simple QR code. Ces partages nourrissent notre mémoire commune et déclenchent des Ikin Joker pour aider les délégations à ouvrir les portes des Amazones.',
    },
    {
      id: 'vision-09-duos',
      number: 9,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Chapitre 9',
      title: 'Libérer et devenir Yony Nation',
      subtitle: 'Les 8 nations en tête après 360 jours.',
      summary:
        'Chaque Ikin déposé sur une Amazone rapporte des points à la nation et rapproche la libération de la gardienne. À l’issue des 360 jours, les 8 nations totalisant le plus de points deviennent les Yony Nations, les 8 branches de l’étoile.',
      voiceScript:
        'Chaque fois qu’une nation dépose un Ikin ou un Ikin Joker sur le cadenas d’une Amazone, elle cumule des points et fait grandir l’harmonie. Quand les quatre cadenas sont ouverts, l’Amazone est libérée. Au bout de trois cent soixante jours, les huit nations ayant réuni le plus de points reçoivent le titre de Yony Nations.',
    },
    {
      id: 'vision-10-clotilda',
      number: 10,
      imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
      kicker: 'Chapitre 10',
      title: 'La mémoire du Clotilda',
      subtitle: 'De Ouidah, au Bénin, jusqu’en Alabama.',
      summary:
        'En 1860, le Clotilda, dernier navire négrier connu, a quitté Ouidah, au Bénin, pour l’Alabama. Se souvenir éclaire ce que les Yony Games veulent réparer : transformer une blessure historique en chemin de paix.',
      voiceScript:
        'En mille huit cent soixante, le Clotilda, dernier navire négrier connu, a quitté Ouidah, au Bénin, vers l’Alabama. L’ONU a reconnu l’esclavage comme le plus grand crime contre l’humanité. Nous regardons cette blessure en face non pour y rester enfermés, mais pour tracer ensemble un chemin de réparation et de fraternité.',
    },
    {
      id: 'vision-11-voyage',
      number: 11,
      imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
      kicker: 'Chapitre 11',
      title: 'Le Bénin et les 24 territoires',
      subtitle: 'Un Œuf parti du Bénin traverse la planète.',
      summary:
        'Le Bénin est le cœur battant et le siège des Yony Games (CIJY, 32 membres). Comme la flamme olympique, un Œuf sculpté au Bénin partira le 10 janvier 2028 et traversera 24 territoires sur 5 continents jusqu’à Africatown aux États-Unis le 3 janvier 2029.',
      voiceScript:
        'Le Bénin est au centre des Yony Games : c’est là que naît l’Œuf sculpté et que siège le Comité International des Jeux. Comme la flamme olympique, l’Œuf partira du Bénin le dix janvier deux mille vingt-huit et traversera vingt-quatre territoires à travers le monde : Sao Tomé, Gabon, Afrique du Sud, Madagascar, Éthiopie, Égypte, Maroc, Suède, Turquie, Inde, Vietnam, Japon, Indonésie, Australie, Vanuatu, Aotearoa, Rapa Nui, Pérou, Brésil, Colombie, Mexique, Jamaïque, jusqu’à Africatown aux États-Unis le trois janvier deux mille vingt-neuf.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.voyageMap24,
          fit: 'contain',
          bg: '#003CA6',
          caption: '24 territoires · Départ : Bénin',
        },
        {
          imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
          fit: 'cover',
          caption: '10 janvier 2028 — 3 janvier 2029',
        },
        {
          imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
          fit: 'cover',
          caption: 'De Ouidah (Bénin) à Africatown',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'Bénin · Cœur des Yony Games',
        },
      ],
    },
    {
      id: 'vision-12-ecosystem',
      number: 12,
      imageUrl: '/assets/images/vision/ch11_ecosystem.jpg',
      kicker: 'Chapitre 12',
      title: 'Un écosystème durable',
      subtitle: 'Un pavillon numérique par territoire.',
      summary:
        'Chaque nation dispose d’un pavillon numérique réunissant ses 360 visages, ses projets à impact, sa vitrine culturelle et ses sponsors ou Yony Angels. Délégations, institutions et campagnes collaboratives construisent un modèle durable.',
      voiceScript:
        'Chaque territoire dispose sur la plateforme de son pavillon numérique réunissant ses trois cent soixante membres, ses projets à impact, sa vitrine culturelle et ses sponsors et Yony Angels. Ensemble, avec le financement collaboratif international, nous bâtissons un écosystème utile et pérenne.',
    },
    {
      id: 'vision-13-tomorrow',
      number: 13,
      imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
      kicker: 'Chapitre 13',
      title: 'Les Yony Games de demain',
      subtitle: 'Un rendez-vous mondial biennal.',
      summary:
        'Pensés pour devenir un rendez-vous mondial régulier, les Yony Games offrent une année entière pour respirer, créer et se reconnaître — avec le Bénin comme phare et toutes les nations du monde invitées.',
      voiceScript:
        'Imaginez un futur où la planète entière se donne régulièrement rendez-vous pour les Yony Games, comme pour les Jeux olympiques. Une année entière pour respirer, créer et écouter les sagesses, où le Bénin demeure le phare et le cœur battant. Ce premier cycle n’est que le commencement. Bienvenue dans l’aventure Yony Games.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
          fit: 'cover',
          caption: 'Un rendez-vous mondial biennal',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: '10 janvier 2028 – 3 janvier 2029',
        },
      ],
    },
  ],

  en: [
    {
      id: 'vision-01-cycle',
      number: 1,
      imageUrl: '/assets/images/vision/ch01_cycle_v2.jpg',
      kicker: 'Yony Games · Chapter 1',
      title: 'A new cycle',
      subtitle: 'A global odyssey born in Benin.',
      summary:
        'Yony Games is a 360-day cultural and human odyssey (January 10, 2028 – January 3, 2029), born in Benin and open to every nation and territory on Earth.',
      voiceScript:
        'Welcome to Yony Games. Something in our world has reached the end of its breath, and a new cycle is opening. Yony Games is a collective three-hundred-and-sixty-day odyssey celebrating world cultures, traditions, and wisdom, born in Benin and open to every people on Earth.',
    },
    {
      id: 'vision-02-legend',
      number: 2,
      imageUrl: '/assets/images/vision/ch02_legend.jpg',
      kicker: 'Chapter 2',
      title: 'The Legend of Yony',
      subtitle: 'A shattered Egg, 360 Amazons to free.',
      summary:
        'Yony, Queen of Harmony, protected balance through a sacred Egg and 360 Amazons. Out of jealousy, King Édatawun locked them behind the Gates of Oblivion: the Egg shattered into 24 fragments across 24 territories.',
      voiceScript:
        'The Universe holds the Egg that the Earth longs for. Yony, Queen of Harmony, preserved world balance through a sacred Egg and three hundred and sixty Amazons. Out of jealousy, King Édatawun locked them behind the Gates of Oblivion, and the Egg shattered into twenty-four fragments. Our mission in Yony Games is simple: free the Amazons and reunite all twenty-four fragments.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.yonyQueenLogo,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'Yony · Queen of Harmony',
        },
        {
          imageUrl: '/assets/images/vision/ch02_legend.jpg',
          fit: 'cover',
          caption: '360 Amazons behind the Gates of Oblivion',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: '24 fragments to reunite',
        },
      ],
    },
    {
      id: 'vision-03-four-locks',
      number: 3,
      imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
      kicker: 'Chapter 3',
      title: 'Four locks and the Ikin',
      subtitle: 'Fire, Earth, Air, and Water unlock each gate.',
      summary:
        'Each Amazon waits behind a Gate of Oblivion sealed by 4 magical locks. Opening it requires placing a sacred seed called an Ikin into each lock: Fire, Earth, Air, and Water.',
      voiceScript:
        'To free each Amazon, four magical locks must be opened using sacred seeds called Ikin: the Ikin of Fire, Earth, Air, and Water. When all four keys are placed, the gate opens and harmony returns.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
          fit: 'cover',
          caption: '4 locks seal every gate',
        },
        {
          imageUrl: BRAND_ASSETS.fourIkins,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'The 4 sacred keys: Fire, Earth, Air, Water',
        },
      ],
    },
    {
      id: 'vision-04-amazones',
      number: 4,
      imageUrl: '/assets/images/vision/ch04_amazones.jpg',
      kicker: 'Chapter 4',
      title: 'Amazons and Yony Stars',
      subtitle: '360 values embodied by 360 real women.',
      summary:
        'Behind every Amazon stands a real woman called a Yony Star from across the globe. Centering feminine strength restores balance without ever excluding men.',
      voiceScript:
        'Behind each of the three hundred and sixty Amazons stands a real woman called a Yony Star, representing every continent and generation to bring balance and dignity without ever excluding men.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.yonyStarsMosaic,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'A mosaic of women from around the world',
        },
        {
          imageUrl: '/assets/images/vision/ch04_amazones.jpg',
          fit: 'cover',
          caption: '360 Amazons · 360 Yony Stars',
        },
      ],
    },
    {
      id: 'vision-05-fa-yanantin',
      number: 5,
      imageUrl: '/assets/images/vision/ch05_fa_yanantin_v2.jpg',
      kicker: 'Chapter 5',
      title: 'Fa and Yanantin',
      subtitle: 'Benin and the Andes united.',
      summary:
        'Benin’s UNESCO-recognized Fa tradition inspired the 360-value matrix (256 solar, 104 lunar). Andean yanantin inspired mirror duos where competition serves complementarity.',
      voiceScript:
        'Two living wisdoms shaped Yony Games. From Benin, the UNESCO-recognized Fa tradition inspired three hundred and sixty values. From the Peruvian Andes, yanantin inspired mirror duos built for complementarity rather than division.',
    },
    {
      id: 'vision-06-delegations',
      number: 6,
      imageUrl: '/assets/images/vision/ch06_delegations.jpg',
      kicker: 'Chapter 6',
      title: 'Delegations and 16 Arts',
      subtitle: 'Open to every nation and territory.',
      summary:
        'Beyond the 24 Journey territories, every nation or territory worldwide can form an official 360-member delegation: 256 specialists in 16 living arts, 24 hosts, and 80 independent jurors.',
      voiceScript:
        'Beyond the twenty-four Journey stops, Yony Games are open to every nation and territory on Earth. Each can assemble three hundred and sixty equal voices: two hundred and fifty-six specialists across sixteen arts, twenty-four hosts, and eighty independent jurors.',
    },
    {
      id: 'vision-07-win-ikins',
      number: 7,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Chapter 7',
      title: 'How to win Ikin',
      subtitle: 'Two paths: Mirror Duos & Joker Ikin.',
      summary:
        'There are two ways to win Ikin. First: Mirror Duos, where two nations share creations on the same value and art and 80 independent jurors award a Fire, Earth, Air, or Water Ikin. Second: Yony Places, where public testimonies and stories earn Joker Ikin — letting you freely choose any of the 4 elements when freeing an Amazon.',
      voiceScript:
        'How does a nation win Ikin? In exactly two ways. First, through Mirror Duos: a value and an art are drawn, two nations share their creations, and eighty independent jurors vote fairly without judging their own country. The winner receives an Ikin of Fire, Earth, Air, or Water. Second, through Yony Places: when visitors leave testimonies or share stories, reaching a milestone earns the delegation a Joker Ikin. When unlocking an Amazon, you freely choose which of the four elements that Joker Ikin represents.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
          fit: 'cover',
          caption: 'Path 1 · Mirror Duos (juror vote)',
        },
        {
          imageUrl: BRAND_ASSETS.fourIkins,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Earn Fire, Earth, Air, or Water Ikin',
        },
        {
          imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
          fit: 'cover',
          caption: 'Path 2 · Yony Places → Joker Ikin',
        },
        {
          imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
          fit: 'cover',
          caption: '4 keys unlock the Amazon',
        },
      ],
    },
    {
      id: 'vision-08-yony-places',
      number: 8,
      imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
      kicker: 'Chapter 8',
      title: 'Yony Places & Joker Ikin',
      subtitle: 'Real venues where communities take part.',
      summary:
        'Yony Places are partner venues open to people of every origin. Scanning a simple QR code to share a testimony weaves our living memory and earns Joker Ikin for delegations.',
      voiceScript:
        'Yony Places bring the Games into everyday life. Anyone can visit a partner venue, scan a simple QR code, leave a testimony, and help earn Joker Ikin for delegations.',
    },
    {
      id: 'vision-09-duos',
      number: 9,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Chapter 9',
      title: 'Free Amazons & Yony Nations',
      subtitle: 'The top 8 nations after 360 days.',
      summary:
        'Every Ikin placed on an Amazon earns points for the nation and moves her closer to freedom. After 360 days, the 8 highest-scoring nations become the Yony Nations.',
      voiceScript:
        'Every Ikin or Joker Ikin placed on a lock earns points toward freeing an Amazon. After three hundred and sixty days, the eight leading nations become the Yony Nations.',
    },
    {
      id: 'vision-10-clotilda',
      number: 10,
      imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
      kicker: 'Chapter 10',
      title: 'Memory of the Clotilda',
      subtitle: 'From Ouidah, Benin, to Alabama.',
      summary:
        'In 1860, the Clotilda, the last known slave ship, departed Ouidah, Benin, for Alabama. Remembering guides what Yony Games seek to heal in peace.',
      voiceScript:
        'In 1860, the Clotilda left Ouidah in Benin for Alabama. Remembering this wound guides our shared journey toward healing, dignity, and peace.',
    },
    {
      id: 'vision-11-voyage',
      number: 11,
      imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
      kicker: 'Chapter 11',
      title: 'Benin & the 24 Territories',
      subtitle: 'A sculpted Egg travels across the globe.',
      summary:
        'Benin stands at the center of Yony Games (home of the 32-member International Committee). From January 10, 2028 to January 3, 2029, a wooden Egg carved in Benin travels across 24 territories to Africatown in the United States.',
      voiceScript:
        'Benin stands at the beating heart of Yony Games, where the carved Egg begins its journey and the International Committee sits. From January tenth twenty twenty-eight to January third twenty twenty-nine, the Egg travels across twenty-four territories from Benin to Africatown in the United States.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.voyageMap24,
          fit: 'contain',
          bg: '#003CA6',
          caption: '24 territories · Starting in Benin',
        },
        {
          imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
          fit: 'cover',
          caption: 'January 10, 2028 — January 3, 2029',
        },
        {
          imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
          fit: 'cover',
          caption: 'From Ouidah (Benin) to Africatown',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'Benin · Heart of Yony Games',
        },
      ],
    },
    {
      id: 'vision-12-ecosystem',
      number: 12,
      imageUrl: '/assets/images/vision/ch11_ecosystem.jpg',
      kicker: 'Chapter 12',
      title: 'A lasting ecosystem',
      subtitle: 'One digital pavilion per territory.',
      summary:
        'Each nation receives a digital pavilion featuring its 360 voices, impact projects, cultural showcase, sponsors, and Yony Angels — powered by international crowdfunding and partners.',
      voiceScript:
        'Each territory receives a digital pavilion uniting its three hundred and sixty voices, impact projects, cultural showcase, sponsors, and Yony Angels, supported by collective international crowdfunding.',
    },
    {
      id: 'vision-13-tomorrow',
      number: 13,
      imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
      kicker: 'Chapter 13',
      title: 'The Yony Games of tomorrow',
      subtitle: 'A recurring global biennial.',
      summary:
        'Built to become a recurring biennial milestone, Yony Games offer one full year to breathe, create, and recognize each other — with Benin as its beacon.',
      voiceScript:
        'Imagine a future where the entire planet gathers regularly for Yony Games, a full year to breathe, create, and listen to living wisdom, with Benin shining as its beacon. Welcome to Yony Games.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
          fit: 'cover',
          caption: 'A global biennial gathering',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'January 10, 2028 – January 3, 2029',
        },
      ],
    },
  ],

  es: [
    {
      id: 'vision-01-cycle',
      number: 1,
      imageUrl: '/assets/images/vision/ch01_cycle_v2.jpg',
      kicker: 'Yony Games · Capítulo 1',
      title: 'Un nuevo ciclo',
      subtitle: 'Una odisea mundial nacida en Benín.',
      summary:
        'Yony Games es una odisea cultural de 360 días (10 de enero de 2028 – 3 de enero de 2029), nacida en Benín y abierta a todas las naciones y territorios del mundo.',
      voiceScript:
        'Bienvenidos a Yony Games. Se abre un nuevo ciclo: una odisea colectiva de trescientos sesenta días en torno a las culturas y sabidurías del mundo, nacida en Benín y abierta a todos los pueblos.',
    },
    {
      id: 'vision-02-legend',
      number: 2,
      imageUrl: '/assets/images/vision/ch02_legend.jpg',
      kicker: 'Capítulo 2',
      title: 'La Leyenda de Yony',
      subtitle: 'Un Huevo roto, 360 Amazonas por liberar.',
      summary:
        'Yony, Reina de la Armonía, protegía el equilibrio con 360 Amazonas y un Huevo sagrado. El rey Édatawun las encerró tras las Puertas del Olvido y el Huevo se dividió en 24 fragmentos.',
      voiceScript:
        'Yony, Reina de la Armonía, custodiaba el equilibrio del mundo con un Huevo sagrado y trescientas sesenta Amazonas. Por celos, el rey Édatawun las encerró y el Huevo se dividió en veinticuatro fragmentos.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.yonyQueenLogo,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'Yony · Reina de la Armonía',
        },
        {
          imageUrl: '/assets/images/vision/ch02_legend.jpg',
          fit: 'cover',
          caption: '360 Amazonas por liberar',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: '24 fragmentos por reunir',
        },
      ],
    },
    {
      id: 'vision-03-four-locks',
      number: 3,
      imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
      kicker: 'Capítulo 3',
      title: 'Los 4 candados e Ikin',
      subtitle: 'Fuego, Tierra, Aire y Agua abren cada puerta.',
      summary:
        'Cada Amazona espera tras 4 candados mágicos que se abren con una semilla sagrada llamada Ikin: Fuego, Tierra, Aire y Agua.',
      voiceScript:
        'Para liberar a cada Amazona hay que colocar cuatro semillas sagradas llamadas Ikin en sus candados: Fuego, Tierra, Aire y Agua.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
          fit: 'cover',
          caption: '4 candados mágicos por puerta',
        },
        {
          imageUrl: BRAND_ASSETS.fourIkins,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Fuego, Tierra, Aire y Agua',
        },
      ],
    },
    {
      id: 'vision-04-amazones',
      number: 4,
      imageUrl: '/assets/images/vision/ch04_amazones.jpg',
      kicker: 'Capítulo 4',
      title: 'Amazonas y Yony Stars',
      subtitle: '360 valores encarnados por mujeres reales.',
      summary:
        'Detrás de cada Amazona hay una mujer real llamada Yony Star de todo el mundo, devolviendo equilibrio sin excluir a los hombres.',
      voiceScript:
        'Detrás de cada una de las trescientas sesenta Amazonas hay una mujer real llamada Yony Star, representando a todos los continentes y generaciones.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.yonyStarsMosaic,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Un mosaico mundial de mujeres',
        },
        {
          imageUrl: '/assets/images/vision/ch04_amazones.jpg',
          fit: 'cover',
          caption: '360 Amazonas · 360 Yony Stars',
        },
      ],
    },
    {
      id: 'vision-05-fa-yanantin',
      number: 5,
      imageUrl: '/assets/images/vision/ch05_fa_yanantin_v2.jpg',
      kicker: 'Capítulo 5',
      title: 'El Fâ y el Yanantin',
      subtitle: 'Benín y los Andes unidos.',
      summary:
        'El Fâ de Benín (UNESCO) inspiró las 360 valores y el yanantin andino inspiró los dúos en espejo al servicio de la complementariedad.',
      voiceScript:
        'El Fâ de Benín, reconocido por la UNESCO, y el yanantin andino de Perú se unen para dar forma a los valores y a los dúos en espejo.',
    },
    {
      id: 'vision-06-delegations',
      number: 6,
      imageUrl: '/assets/images/vision/ch06_delegations.jpg',
      kicker: 'Capítulo 6',
      title: 'Delegaciones y 16 Artes',
      subtitle: 'Abierto a todas las naciones y territorios.',
      summary:
        'Más allá de los 24 territorios del Viaje, cualquier nación o territorio puede formar su delegación oficial de 360 miembros.',
      voiceScript:
        'Yony Games está abierto a todas las naciones y territorios del mundo. Cada uno puede reunir trescientas sesenta voces en dieciséis artes vivas.',
    },
    {
      id: 'vision-07-win-ikins',
      number: 7,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Capítulo 7',
      title: 'Cómo ganar los Ikin',
      subtitle: 'Dos vías: Dúos en espejo e Ikin Joker.',
      summary:
        'Hay dos formas de ganar Ikin: (1) mediante Dúos en espejo juzgados por 80 jurados independientes para ganar un Ikin de Fuego, Tierra, Aire o Agua, y (2) en las Yony Places, donde los testimonios del público otorgan Ikin Joker cuyo elemento se elige libremente entre los cuatro al liberar una Amazona.',
      voiceScript:
        'Hay exactamente dos maneras de ganar Ikin. Primero, en los Dúos en espejo, donde ochenta jurados independientes otorgan un Ikin de Fuego, Tierra, Aire o Agua a la mejor creación. Segundo, en las Yony Places: al reunir testimonios del público, la delegación gana un Ikin Joker y tú eliges libremente su elemento entre los cuatro al liberar una Amazona.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
          fit: 'cover',
          caption: 'Vía 1 · Dúos en espejo',
        },
        {
          imageUrl: BRAND_ASSETS.fourIkins,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Fuego, Tierra, Aire o Agua',
        },
        {
          imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
          fit: 'cover',
          caption: 'Vía 2 · Yony Places → Ikin Joker',
        },
        {
          imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
          fit: 'cover',
          caption: '4 llaves abren la puerta',
        },
      ],
    },
    {
      id: 'vision-08-yony-places',
      number: 8,
      imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
      kicker: 'Capítulo 8',
      title: 'Yony Places e Ikin Joker',
      subtitle: 'Lugares reales abiertos a todos.',
      summary:
        'En las Yony Places cualquiera deja su testimonio mediante un código QR y contribuye a ganar Ikin Joker para las delegaciones.',
      voiceScript:
        'En las Yony Places cada visitante comparte su historia con un código QR y ayuda a sumar Ikin Joker para liberar Amazonas.',
    },
    {
      id: 'vision-09-duos',
      number: 9,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Capítulo 9',
      title: 'Liberar y ser Yony Nation',
      subtitle: 'Las 8 naciones líderes en 360 días.',
      summary:
        'Cada Ikin depositado suma puntos y acerca la liberación de la Amazona. Al final, las 8 naciones con más puntos se convierten en Yony Nations.',
      voiceScript:
        'Cada Ikin depositado suma puntos. Al terminar los trescientos sesenta días, las ocho naciones líderes reciben el título de Yony Nations.',
    },
    {
      id: 'vision-10-clotilda',
      number: 10,
      imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
      kicker: 'Capítulo 10',
      title: 'La memoria del Clotilda',
      subtitle: 'De Ouidah (Benín) a Alabama.',
      summary:
        'En 1860 el Clotilda partió de Ouidah, Benín, hacia Alabama. Recordarlo guía el propósito de paz y reparación de Yony Games.',
      voiceScript:
        'En mil ochocientos sesenta el Clotilda zarpó de Ouidah en Benín. Recordar esta herida ilumina nuestro camino de paz y fraternidad.',
    },
    {
      id: 'vision-11-voyage',
      number: 11,
      imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
      kicker: 'Capítulo 11',
      title: 'Benín y los 24 territorios',
      subtitle: 'Un Huevo esculpido en Benín cruza el mundo.',
      summary:
        'Benín es el corazón y la sede de Yony Games. Del 10 de enero de 2028 al 3 de enero de 2029, el Huevo cruzará 24 territorios hasta Africatown, EE. UU.',
      voiceScript:
        'Benín está en el centro de Yony Games. Del diez de enero de dos mil veintiocho al tres de enero de dos mil veintinueve, el Huevo esculpido en Benín recorrerá veinticuatro territorios hasta Africatown en Estados Unidos.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.voyageMap24,
          fit: 'contain',
          bg: '#003CA6',
          caption: '24 territorios · Salida: Benín',
        },
        {
          imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
          fit: 'cover',
          caption: '10 ene 2028 — 3 ene 2029',
        },
        {
          imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
          fit: 'cover',
          caption: 'De Ouidah (Benín) a Africatown',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'Benín · Corazón de Yony Games',
        },
      ],
    },
    {
      id: 'vision-12-ecosystem',
      number: 12,
      imageUrl: '/assets/images/vision/ch11_ecosystem.jpg',
      kicker: 'Capítulo 12',
      title: 'Un ecosistema sostenible',
      subtitle: 'Un pabellón digital por territorio.',
      summary:
        'Cada nación reúne en su pabellón digital su delegación, proyectos, cultura, patrocinadores y Yony Angels.',
      voiceScript:
        'Cada territorio cuenta con un pabellón digital para sus talentos, proyectos, cultura, patrocinadores y Yony Angels.',
    },
    {
      id: 'vision-13-tomorrow',
      number: 13,
      imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
      kicker: 'Capítulo 13',
      title: 'Los Yony Games del mañana',
      subtitle: 'Una cita mundial bienal.',
      summary:
        'Un encuentro regular donde el planeta respira, crea y se reconoce, con Benín como faro permanente.',
      voiceScript:
        'Imagina una cita mundial bienal donde la humanidad se reúne para crear y escuchar sabidurías, con Benín como faro. Bienvenidos a Yony Games.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
          fit: 'cover',
          caption: 'Una cita mundial bienal',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: '10 enero 2028 – 3 enero 2029',
        },
      ],
    },
  ],

  pt: [
    {
      id: 'vision-01-cycle',
      number: 1,
      imageUrl: '/assets/images/vision/ch01_cycle_v2.jpg',
      kicker: 'Yony Games · Capítulo 1',
      title: 'Um novo ciclo',
      subtitle: 'Uma odisseia mundial nascida no Benim.',
      summary:
        'Yony Games é uma odisseia cultural de 360 dias (10 de janeiro de 2028 – 3 de janeiro de 2029), nascida no Benim e aberta a todas as nações e territórios.',
      voiceScript:
        'Bem-vindos aos Yony Games. Abre-se um novo ciclo: uma odisseia coletiva de trezentos e sessenta dias pelas culturas e sabedorias do mundo, nascida no Benim e aberta a todos os povos.',
    },
    {
      id: 'vision-02-legend',
      number: 2,
      imageUrl: '/assets/images/vision/ch02_legend.jpg',
      kicker: 'Capítulo 2',
      title: 'A Lenda de Yony',
      subtitle: 'Um Ovo partido, 360 Amazonas a libertar.',
      summary:
        'Yony, Rainha da Harmonia, guardava o equilíbrio com 360 Amazonas e um Ovo sagrado. O rei Édatawun as prendeu e o Ovo se partiu em 24 fragmentos.',
      voiceScript:
        'Yony, Rainha da Harmonia, protegia o equilíbrio do mundo com um Ovo sagrado e trezentas e sessenta Amazonas. O rei Édatawun as prendeu e o Ovo se partiu em vinte e quatro fragmentos.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.yonyQueenLogo,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'Yony · Rainha da Harmonia',
        },
        {
          imageUrl: '/assets/images/vision/ch02_legend.jpg',
          fit: 'cover',
          caption: '360 Amazonas a libertar',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: '24 fragmentos a reunir',
        },
      ],
    },
    {
      id: 'vision-03-four-locks',
      number: 3,
      imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
      kicker: 'Capítulo 3',
      title: 'Os 4 cadeados e Ikin',
      subtitle: 'Fogo, Terra, Ar e Água abrem cada porta.',
      summary:
        'Cada Amazona espera atrás de 4 cadeados mágicos abertos com uma semente sagrada chamada Ikin: Fogo, Terra, Ar e Água.',
      voiceScript:
        'Para libertar cada Amazona, é preciso depositar quatro sementes sagradas chamadas Ikin: Fogo, Terra, Ar e Água.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
          fit: 'cover',
          caption: '4 cadeados mágicos por porta',
        },
        {
          imageUrl: BRAND_ASSETS.fourIkins,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Fogo, Terra, Ar e Água',
        },
      ],
    },
    {
      id: 'vision-04-amazones',
      number: 4,
      imageUrl: '/assets/images/vision/ch04_amazones.jpg',
      kicker: 'Capítulo 4',
      title: 'Amazonas e Yony Stars',
      subtitle: '360 valores encarnados por mulheres reais.',
      summary:
        'Por trás de cada Amazona está uma mulher real chamada Yony Star de todo o mundo, trazendo equilíbrio sem excluir os homens.',
      voiceScript:
        'Por trás de cada uma das trezentas e sessenta Amazonas existe uma mulher real chamada Yony Star, representando continentes e gerações.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.yonyStarsMosaic,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Um mosaico mundial de mulheres',
        },
        {
          imageUrl: '/assets/images/vision/ch04_amazones.jpg',
          fit: 'cover',
          caption: '360 Amazonas · 360 Yony Stars',
        },
      ],
    },
    {
      id: 'vision-05-fa-yanantin',
      number: 5,
      imageUrl: '/assets/images/vision/ch05_fa_yanantin_v2.jpg',
      kicker: 'Capítulo 5',
      title: 'O Fâ e o Yanantin',
      subtitle: 'Benim e Andes unidos.',
      summary:
        'O Fâ do Benim (UNESCO) inspirou os 360 valores e o yanantin andino inspirou os duos em espelho em nome da complementaridade.',
      voiceScript:
        'O Fâ do Benim e o yanantin andino do Peru unem-se para moldar os valores e os duos em espelho dos Yony Games.',
    },
    {
      id: 'vision-06-delegations',
      number: 6,
      imageUrl: '/assets/images/vision/ch06_delegations.jpg',
      kicker: 'Capítulo 6',
      title: 'Delegações e 16 Artes',
      subtitle: 'Aberto a todas as nações e territórios.',
      summary:
        'Além dos 24 territórios da Viagem, qualquer nação ou território pode formar sua delegação oficial de 360 membros.',
      voiceScript:
        'Os Yony Games estão abertos a todas as nações e territórios do mundo, cada qual com trezentas e sessenta vozes em dezesseis artes.',
    },
    {
      id: 'vision-07-win-ikins',
      number: 7,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Capítulo 7',
      title: 'Como ganhar Ikin',
      subtitle: 'Dois caminhos: Duos e Ikin Coringa.',
      summary:
        'Há duas formas de ganhar Ikin: (1) nos Duos em espelho, julgados por 80 jurados independentes (Ikin de Fogo, Terra, Ar ou Água), e (2) nas Yony Places, onde os testemunhos do público geram Ikin Coringa cujo elemento você escolhe livremente entre os quatro ao libertar uma Amazona.',
      voiceScript:
        'Existem exatamente duas maneiras de ganhar Ikin. Primeiro, nos Duos em espelho, onde oitenta jurados independentes concedem um Ikin de Fogo, Terra, Ar ou Água. Segundo, nas Yony Places: os testemunhos do público acumulam-se e geram um Ikin Coringa, cujo elemento você escolhe livremente entre os quatro ao libertar uma Amazona.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
          fit: 'cover',
          caption: 'Caminho 1 · Duos em espelho',
        },
        {
          imageUrl: BRAND_ASSETS.fourIkins,
          fit: 'contain',
          bg: '#003CA6',
          caption: 'Fogo, Terra, Ar ou Água',
        },
        {
          imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
          fit: 'cover',
          caption: 'Caminho 2 · Yony Places → Ikin Coringa',
        },
        {
          imageUrl: '/assets/images/vision/ch03_four_locks.jpg',
          fit: 'cover',
          caption: '4 chaves abrem a porta',
        },
      ],
    },
    {
      id: 'vision-08-yony-places',
      number: 8,
      imageUrl: '/assets/images/vision/ch07_yony_places_v2.jpg',
      kicker: 'Capítulo 8',
      title: 'Yony Places e Ikin Coringa',
      subtitle: 'Espaços reais abertos a todos.',
      summary:
        'Nas Yony Places cada visitante compartilha sua história via QR code e ajuda a gerar Ikin Coringa para a delegação.',
      voiceScript:
        'Nas Yony Places qualquer pessoa deixa um testemunho com um simples QR code e contribui para conquistar Ikin Coringa.',
    },
    {
      id: 'vision-09-duos',
      number: 9,
      imageUrl: '/assets/images/vision/ch08_duos_ikin.jpg',
      kicker: 'Capítulo 9',
      title: 'Libertar e ser Yony Nation',
      subtitle: 'As 8 nações líderes em 360 dias.',
      summary:
        'Cada Ikin depositado soma pontos e aproxima a libertação da Amazona. Ao final, as 8 nações líderes tornam-se Yony Nations.',
      voiceScript:
        'Cada Ikin depositado soma pontos. Ao final dos trezentos e sessenta dias, as oito nações líderes tornam-se Yony Nations.',
    },
    {
      id: 'vision-10-clotilda',
      number: 10,
      imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
      kicker: 'Capítulo 10',
      title: 'A memória do Clotilda',
      subtitle: 'De Ouidah (Benim) ao Alabama.',
      summary:
        'Em 1860 o Clotilda partiu de Ouidah, Benim, rumo ao Alabama. Recordar ilumina o propósito de paz dos Yony Games.',
      voiceScript:
        'Em mil oitocentos e sessenta o Clotilda partiu de Ouidah no Benim. Lembrar orienta nosso caminho de paz e reconciliação.',
    },
    {
      id: 'vision-11-voyage',
      number: 11,
      imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
      kicker: 'Capítulo 11',
      title: 'Benim e os 24 territórios',
      subtitle: 'Um Ovo esculpido no Benim cruza o mundo.',
      summary:
        'O Benim está no coração e é a sede dos Yony Games. De 10 de janeiro de 2028 a 3 de janeiro de 2029, o Ovo percorre 24 territórios até Africatown nos EUA.',
      voiceScript:
        'O Benim está no centro dos Yony Games. De dez de janeiro de dois mil e vinte e oito a três de janeiro de dois mil e vinte e nove, o Ovo esculpido no Benim atravessará vinte e quatro territórios até Africatown nos Estados Unidos.',
      slides: [
        {
          imageUrl: BRAND_ASSETS.voyageMap24,
          fit: 'contain',
          bg: '#003CA6',
          caption: '24 territórios · Saída: Benim',
        },
        {
          imageUrl: '/assets/images/vision/ch10_voyage_egg_v3.jpg',
          fit: 'cover',
          caption: '10 jan 2028 — 3 jan 2029',
        },
        {
          imageUrl: '/assets/images/vision/ch09_clotilda.jpg',
          fit: 'cover',
          caption: 'De Ouidah (Benim) a Africatown',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: 'Benim · Coração dos Yony Games',
        },
      ],
    },
    {
      id: 'vision-12-ecosystem',
      number: 12,
      imageUrl: '/assets/images/vision/ch11_ecosystem.jpg',
      kicker: 'Capítulo 12',
      title: 'Um ecossistema duradouro',
      subtitle: 'Um pavilhão digital por território.',
      summary:
        'Cada nação reúne em seu pavilhão digital delegação, projetos, cultura, patrocinadores e Yony Angels.',
      voiceScript:
        'Cada território conta com um pavilhão digital reunindo talentos, projetos, cultura, patrocinadores e Yony Angels.',
    },
    {
      id: 'vision-13-tomorrow',
      number: 13,
      imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
      kicker: 'Capítulo 13',
      title: 'Os Yony Games do amanhã',
      subtitle: 'Um encontro mundial bienal.',
      summary:
        'Um encontro regular onde o planeta respira, cria e se reconhece, com o Benim como farol permanente.',
      voiceScript:
        'Imagine um encontro mundial bienal para criar e ouvir sabedorias, com o Benim como farol. Bem-vindos aos Yony Games.',
      slides: [
        {
          imageUrl: '/assets/images/vision/ch12_tomorrow.jpg',
          fit: 'cover',
          caption: 'Um encontro mundial bienal',
        },
        {
          imageUrl: BRAND_ASSETS.yonyEggLogo,
          secondaryImageUrl: BRAND_ASSETS.yonyWordmark,
          fit: 'contain',
          bg: '#FFFFFF',
          isLightCard: true,
          caption: '10 janeiro 2028 – 3 janeiro 2029',
        },
      ],
    },
  ],
};
