import { Nation, OrganizationProfile } from '../domain/types';

export type VoyageStepStatus = 'VISITED' | 'CURRENT' | 'UPCOMING';
export type VoyageCardKind = 'TEAM' | 'SPONSOR';

export interface VoyageSwipeCard {
  id: string;
  kind: VoyageCardKind;
  title: string;
  subtitle: string;
  imageUrl: string;
  organizationId?: string;
}

export interface VoyageDestination {
  stepNumber: number; // 1 .. 24
  nationId: string;
  status: VoyageStepStatus;
  heritage: string;
  legColor: string;
  teamCards: VoyageSwipeCard[];
  sponsorCards: VoyageSwipeCard[];
}

const LEG_AFRIQUE = '#D44D1B';
const LEG_EURASIE = '#D4A33A';
const LEG_PACIFIQUE_AMERIQUES = '#1E9B84';

interface DestinationSeed {
  nationId: string;
  status: VoyageStepStatus;
  heritage: string;
  legColor: string;
  teamCards?: VoyageSwipeCard[];
  sponsorCards: VoyageSwipeCard[];
}

const DESTINATION_SEEDS: DestinationSeed[] = [
  // Étapes 1 à 8 — Afrique
  {
    nationId: 'benin',
    status: 'VISITED',
    heritage: 'Vodun · Fâ',
    legColor: LEG_AFRIQUE,
    teamCards: [
      {
        id: 'team-bj-1',
        kind: 'TEAM',
        title: 'Arrivée à Cotonou',
        subtitle: 'Récit · Cotonou',
        imageUrl: '/assets/images/romeo_arriving_cotonou_1792698426939.jpg',
      },
      {
        id: 'team-bj-2',
        kind: 'TEAM',
        title: 'Dialogue avec les anciens',
        subtitle: 'Témoignage · Porto-Novo',
        imageUrl: '/assets/images/romeo_dialogue_elders_1792698428934.jpg',
      },
      {
        id: 'team-bj-3',
        kind: 'TEAM',
        title: 'Crépuscule sur la lagune',
        subtitle: 'Rituel · Ganvié',
        imageUrl: '/assets/images/romeo_lagoon_sunset_1792698428025.jpg',
      },
      {
        id: 'team-bj-4',
        kind: 'TEAM',
        title: 'Métiers à tisser vivants',
        subtitle: 'Rencontre · Ganvié',
        imageUrl: '/assets/images/sika_tisserande_1792933605542.jpg',
      },
    ],
    sponsorCards: [
      {
        id: 'sp-bj-1',
        kind: 'SPONSOR',
        title: 'Bio Solaire Bénin',
        subtitle: 'Énergie & Impact',
        imageUrl: '/assets/images/bio_solaire_1792933744556.jpg',
        organizationId: 'org-biosolaire',
      },
      {
        id: 'sp-bj-2',
        kind: 'SPONSOR',
        title: 'Maison du Tissage Ganvié',
        subtitle: 'Patrimoine textile',
        imageUrl: '/assets/images/expertises_artisanat_1792085293909.jpg',
        organizationId: 'org-maison-tissage',
      },
    ],
  },
  {
    nationId: 'sao-tome-et-principe',
    status: 'CURRENT',
    heritage: 'Tchiloli · Djambi',
    legColor: LEG_AFRIQUE,
    teamCards: [
      {
        id: 'team-st-1',
        kind: 'TEAM',
        title: 'Répétition du Tchiloli',
        subtitle: 'Rituel · São Tomé',
        imageUrl: '/assets/images/home_afro_storyteller_1792193575638.jpg',
      },
      {
        id: 'team-st-2',
        kind: 'TEAM',
        title: 'Voix de l’île cacao',
        subtitle: 'Rencontre · Principe',
        imageUrl: '/assets/images/beninoise_jeune_senan_1792165025309.jpg',
      },
      {
        id: 'team-st-3',
        kind: 'TEAM',
        title: 'Rythmes du Djambi',
        subtitle: 'Témoignage · Neves',
        imageUrl: '/assets/images/duo_benin_danse_1797458708606.jpg',
      },
    ],
    sponsorCards: [
      {
        id: 'sp-st-1',
        kind: 'SPONSOR',
        title: 'Terroirs Cacao du Golfe',
        subtitle: 'Agriculture durable',
        imageUrl: '/assets/images/marques_alimentation_1792086435220.jpg',
      },
      {
        id: 'sp-st-2',
        kind: 'SPONSOR',
        title: 'Atelier Océan & Bois',
        subtitle: 'Artisanat local',
        imageUrl: '/assets/images/projets_ecologie_1792086393821.jpg',
      },
    ],
  },
  {
    nationId: 'gabon',
    status: 'UPCOMING',
    heritage: 'Bwiti · Iboga',
    legColor: LEG_AFRIQUE,
    sponsorCards: [
      {
        id: 'sp-ga-1',
        kind: 'SPONSOR',
        title: 'Canopée Énergie Libreville',
        subtitle: 'Écologie & Forêt',
        imageUrl: '/assets/images/projets_ecologie_1792086393821.jpg',
      },
      {
        id: 'sp-ga-2',
        kind: 'SPONSOR',
        title: 'Maison des Arts de l’Ogooué',
        subtitle: 'Mécénat culturel',
        imageUrl: '/assets/images/orga_rencontres_afro_1792611454422.jpg',
      },
    ],
  },
  {
    nationId: 'afrique-du-sud',
    status: 'UPCOMING',
    heritage: 'Ubuntu · Sangomas',
    legColor: LEG_AFRIQUE,
    sponsorCards: [
      {
        id: 'sp-za-1',
        kind: 'SPONSOR',
        title: 'Ubuntu Tech Collective',
        subtitle: 'Innovation sociale',
        imageUrl: '/assets/images/marques_tech_1792086434196.jpg',
      },
      {
        id: 'sp-za-2',
        kind: 'SPONSOR',
        title: 'Cap Création & Design',
        subtitle: 'Mode & Artisanat',
        imageUrl: '/assets/images/ps_mode_1792086355077.jpg',
      },
    ],
  },
  {
    nationId: 'madagascar',
    status: 'UPCOMING',
    heritage: 'Razana · Sikidy',
    legColor: LEG_AFRIQUE,
    sponsorCards: [
      {
        id: 'sp-mg-1',
        kind: 'SPONSOR',
        title: 'Atelier Soie des Hauts Plateaux',
        subtitle: 'Patrimoine textile',
        imageUrl: '/assets/images/marques_luxe_1792086431681.jpg',
      },
      {
        id: 'sp-mg-2',
        kind: 'SPONSOR',
        title: 'Nectar de la Grande Île',
        subtitle: 'Terroir & Savoir-faire',
        imageUrl: '/assets/images/ayaba_nectar_1792933764727.jpg',
      },
    ],
  },
  {
    nationId: 'ethiopie',
    status: 'UPCOMING',
    heritage: 'Lucy · Gadaa',
    legColor: LEG_AFRIQUE,
    sponsorCards: [
      {
        id: 'sp-et-1',
        kind: 'SPONSOR',
        title: 'Origines des Hautes Terres',
        subtitle: 'Agroécologie',
        imageUrl: '/assets/images/marques_alimentation_1792086435220.jpg',
      },
      {
        id: 'sp-et-2',
        kind: 'SPONSOR',
        title: 'Fondation Mémoire d’Axoum',
        subtitle: 'Culture & Transmission',
        imageUrl: '/assets/images/orga_transm_afro_1792611469008.jpg',
      },
    ],
  },
  {
    nationId: 'egypte',
    status: 'UPCOMING',
    heritage: 'Maât · Thot',
    legColor: LEG_AFRIQUE,
    sponsorCards: [
      {
        id: 'sp-eg-1',
        kind: 'SPONSOR',
        title: 'Institut Lumière du Nil',
        subtitle: 'Arts & Architecture',
        imageUrl: '/assets/images/senami_architecte_1792933801804.jpg',
      },
      {
        id: 'sp-eg-2',
        kind: 'SPONSOR',
        title: 'Cercle des Bâtisseurs',
        subtitle: 'Innovation & Finance',
        imageUrl: '/assets/images/marques_finance_1792086436922.jpg',
      },
    ],
  },
  {
    nationId: 'maroc',
    status: 'UPCOMING',
    heritage: 'Gnawa · Amazighs',
    legColor: LEG_AFRIQUE,
    sponsorCards: [
      {
        id: 'sp-ma-1',
        kind: 'SPONSOR',
        title: 'Fondation des Deux Rives',
        subtitle: 'Culture internationale',
        imageUrl: '/assets/images/orga_rencontres_afro_1792611454422.jpg',
        organizationId: 'org-fondation-dialogue',
      },
      {
        id: 'sp-ma-2',
        kind: 'SPONSOR',
        title: 'Maisons d’Art de Marrakech',
        subtitle: 'Luxe & Artisanat',
        imageUrl: '/assets/images/marques_luxe_1792086431681.jpg',
      },
    ],
  },

  // Étapes 9 à 16 — Eurasie & Océanie
  {
    nationId: 'suede-sapmi',
    status: 'UPCOMING',
    heritage: 'Joik · Noaidi',
    legColor: LEG_EURASIE,
    sponsorCards: [
      {
        id: 'sp-se-1',
        kind: 'SPONSOR',
        title: 'Nordic Voices Partner',
        subtitle: 'Culture & Musique',
        imageUrl: '/assets/images/projets_innovation_1792086397919.jpg',
      },
      {
        id: 'sp-se-2',
        kind: 'SPONSOR',
        title: 'Atelier Boréal',
        subtitle: 'Design durable',
        imageUrl: '/assets/images/ps_mode_1792086355077.jpg',
      },
    ],
  },
  {
    nationId: 'turquie',
    status: 'UPCOMING',
    heritage: 'Mevlevi · Sema',
    legColor: LEG_EURASIE,
    sponsorCards: [
      {
        id: 'sp-tr-1',
        kind: 'SPONSOR',
        title: 'Passerelles du Bosphore',
        subtitle: 'Dialogue culturel',
        imageUrl: '/assets/images/pers_arts_1792086472940.jpg',
      },
      {
        id: 'sp-tr-2',
        kind: 'SPONSOR',
        title: 'Ateliers d’Anatolie',
        subtitle: 'Artisanat & Textile',
        imageUrl: '/assets/images/expertises_artisanat_1792085293909.jpg',
      },
    ],
  },
  {
    nationId: 'inde',
    status: 'UPCOMING',
    heritage: 'Védas · Dharma',
    legColor: LEG_EURASIE,
    sponsorCards: [
      {
        id: 'sp-in-1',
        kind: 'SPONSOR',
        title: 'Lotus Heritage Foundation',
        subtitle: 'Arts & Savoirs',
        imageUrl: '/assets/images/marques_luxe_1792086431681.jpg',
      },
      {
        id: 'sp-in-2',
        kind: 'SPONSOR',
        title: 'Solar Looms India',
        subtitle: 'Énergie & Artisanat',
        imageUrl: '/assets/images/projets_social_1792086395729.jpg',
      },
    ],
  },
  {
    nationId: 'vietnam',
    status: 'UPCOMING',
    heritage: 'Đạo Mẫu · Liễu Hạnh',
    legColor: LEG_EURASIE,
    sponsorCards: [
      {
        id: 'sp-vn-1',
        kind: 'SPONSOR',
        title: 'Maison de Soie du Delta',
        subtitle: 'Création & Mode',
        imageUrl: '/assets/images/ps_beaute_1792086353881.jpg',
      },
      {
        id: 'sp-vn-2',
        kind: 'SPONSOR',
        title: 'Mékong Innovation Lab',
        subtitle: 'Impact & Tech',
        imageUrl: '/assets/images/marques_tech_1792086434196.jpg',
      },
    ],
  },
  {
    nationId: 'japon',
    status: 'UPCOMING',
    heritage: 'Shintō · Zen',
    legColor: LEG_EURASIE,
    sponsorCards: [
      {
        id: 'sp-jp-1',
        kind: 'SPONSOR',
        title: 'Kyoto Craft Alliance',
        subtitle: 'Maîtres artisans',
        imageUrl: '/assets/images/duo_japon_artisanat_1797458711814.jpg',
      },
      {
        id: 'sp-jp-2',
        kind: 'SPONSOR',
        title: 'Kizuna Culture Fund',
        subtitle: 'Mécénat & Cinéma',
        imageUrl: '/assets/images/marques_finance_1792086436922.jpg',
      },
    ],
  },
  {
    nationId: 'indonesie',
    status: 'UPCOMING',
    heritage: 'Gamelan · Wayang',
    legColor: LEG_EURASIE,
    sponsorCards: [
      {
        id: 'sp-id-1',
        kind: 'SPONSOR',
        title: 'Archipel Artisans Network',
        subtitle: 'Savoir-faire insulaire',
        imageUrl: '/assets/images/expertises_artisanat_1792085293909.jpg',
      },
      {
        id: 'sp-id-2',
        kind: 'SPONSOR',
        title: 'Nusantara Green Initiative',
        subtitle: 'Écologie & Impact',
        imageUrl: '/assets/images/projets_ecologie_1792086393821.jpg',
      },
    ],
  },
  {
    nationId: 'australie',
    status: 'UPCOMING',
    heritage: 'Uluru · Songlines',
    legColor: LEG_EURASIE,
    sponsorCards: [
      {
        id: 'sp-au-1',
        kind: 'SPONSOR',
        title: 'Red Earth Collective',
        subtitle: 'Transmission orale',
        imageUrl: '/assets/images/territoires_traditions_1792085253556.jpg',
      },
      {
        id: 'sp-au-2',
        kind: 'SPONSOR',
        title: 'Southern Horizon Media',
        subtitle: 'Production & Son',
        imageUrl: '/assets/images/pro_shoot_story.jpg',
      },
    ],
  },
  {
    nationId: 'vanuatu',
    status: 'UPCOMING',
    heritage: 'Naghol · Dessins sur sable',
    legColor: LEG_EURASIE,
    sponsorCards: [
      {
        id: 'sp-vu-1',
        kind: 'SPONSOR',
        title: 'Alliance des Îles du Vent',
        subtitle: 'Culture & Océan',
        imageUrl: '/assets/images/orga_transm_afro_1792611469008.jpg',
      },
      {
        id: 'sp-vu-2',
        kind: 'SPONSOR',
        title: 'Pacific Sand Arts',
        subtitle: 'Patrimoine vivant',
        imageUrl: '/assets/images/pers_arts_1792086472940.jpg',
      },
    ],
  },

  // Étapes 17 à 24 — Pacifique & Amériques
  {
    nationId: 'aotearoa',
    status: 'UPCOMING',
    heritage: 'Whakapapa · Haka',
    legColor: LEG_PACIFIQUE_AMERIQUES,
    sponsorCards: [
      {
        id: 'sp-nz-1',
        kind: 'SPONSOR',
        title: 'Mana Creative Trust',
        subtitle: 'Culture & Jeunesse',
        imageUrl: '/assets/images/projets_social_1792086395729.jpg',
      },
      {
        id: 'sp-nz-2',
        kind: 'SPONSOR',
        title: 'Aotearoa Design House',
        subtitle: 'Création contemporaine',
        imageUrl: '/assets/images/ps_mode_1792086355077.jpg',
      },
    ],
  },
  {
    nationId: 'rapa-nui',
    status: 'UPCOMING',
    heritage: 'Moai · Homme-oiseau',
    legColor: LEG_PACIFIQUE_AMERIQUES,
    sponsorCards: [
      {
        id: 'sp-rn-1',
        kind: 'SPONSOR',
        title: 'Cercle Pacifique Sud',
        subtitle: 'Préservation insulaire',
        imageUrl: '/assets/images/territoires_traditions_1792085253556.jpg',
      },
      {
        id: 'sp-rn-2',
        kind: 'SPONSOR',
        title: 'Fondation Pierre & Horizon',
        subtitle: 'Mécénat culturel',
        imageUrl: '/assets/images/projets_innovation_1792086397919.jpg',
      },
    ],
  },
  {
    nationId: 'perou',
    status: 'UPCOMING',
    heritage: 'Pachamama · Ayni',
    legColor: LEG_PACIFIQUE_AMERIQUES,
    sponsorCards: [
      {
        id: 'sp-pe-1',
        kind: 'SPONSOR',
        title: 'Collectif Andes Vivantes',
        subtitle: 'Terroirs & Biodiversité',
        imageUrl: '/assets/images/amara_andine_1792933642777.jpg',
        organizationId: 'org-andes-semences',
      },
      {
        id: 'sp-pe-2',
        kind: 'SPONSOR',
        title: 'Tisserands de Cusco',
        subtitle: 'Patrimoine textile',
        imageUrl: '/assets/images/expertises_artisanat_1792085293909.jpg',
      },
    ],
  },
  {
    nationId: 'bresil',
    status: 'UPCOMING',
    heritage: 'Candomblé · Capoeira',
    legColor: LEG_PACIFIQUE_AMERIQUES,
    sponsorCards: [
      {
        id: 'sp-br-1',
        kind: 'SPONSOR',
        title: 'Casa Bahia Cultura',
        subtitle: 'Musique & Danse',
        imageUrl: '/assets/images/duo_bresil_musique_1797458709850.jpg',
      },
      {
        id: 'sp-br-2',
        kind: 'SPONSOR',
        title: 'Verde Futuro Brasil',
        subtitle: 'Écologie & Impact',
        imageUrl: '/assets/images/projets_ecologie_1792086393821.jpg',
      },
    ],
  },
  {
    nationId: 'colombie',
    status: 'UPCOMING',
    heritage: 'San Basilio · Benkos Biohó',
    legColor: LEG_PACIFIQUE_AMERIQUES,
    sponsorCards: [
      {
        id: 'sp-co-1',
        kind: 'SPONSOR',
        title: 'Raíces de Palenque',
        subtitle: 'Mémoire & Musique',
        imageUrl: '/assets/images/projets_social_1792086395729.jpg',
      },
      {
        id: 'sp-co-2',
        kind: 'SPONSOR',
        title: 'Café & Territoires',
        subtitle: 'Terroir & Engagement',
        imageUrl: '/assets/images/marques_alimentation_1792086435220.jpg',
      },
    ],
  },
  {
    nationId: 'mexique',
    status: 'UPCOMING',
    heritage: 'Jour des Morts · Voladores',
    legColor: LEG_PACIFIQUE_AMERIQUES,
    sponsorCards: [
      {
        id: 'sp-mx-1',
        kind: 'SPONSOR',
        title: 'Taller Sol de Oaxaca',
        subtitle: 'Artisanat & Couleurs',
        imageUrl: '/assets/images/kpedetin_joailliere_1792933718361.jpg',
      },
      {
        id: 'sp-mx-2',
        kind: 'SPONSOR',
        title: 'Casa Maíz & Cultura',
        subtitle: 'Gastronomie & Patrimoine',
        imageUrl: '/assets/images/marques_alimentation_1792086435220.jpg',
      },
    ],
  },
  {
    nationId: 'jamaique',
    status: 'UPCOMING',
    heritage: 'Marrons · Queen Nanny',
    legColor: LEG_PACIFIQUE_AMERIQUES,
    sponsorCards: [
      {
        id: 'sp-jm-1',
        kind: 'SPONSOR',
        title: 'Blue Mountain Sounds',
        subtitle: 'Musique & Récits',
        imageUrl: '/assets/images/pers_arts_1792086472940.jpg',
      },
      {
        id: 'sp-jm-2',
        kind: 'SPONSOR',
        title: 'Kingston Creative Hub',
        subtitle: 'Innovation culturelle',
        imageUrl: '/assets/images/projets_innovation_1792086397919.jpg',
      },
    ],
  },
  {
    nationId: 'etats-unis',
    status: 'UPCOMING',
    heritage: 'Africatown · Peuples autochtones',
    legColor: LEG_PACIFIQUE_AMERIQUES,
    sponsorCards: [
      {
        id: 'sp-us-1',
        kind: 'SPONSOR',
        title: 'Bridges Heritage Fund',
        subtitle: 'Mécénat & Mémoire',
        imageUrl: '/assets/images/marques_finance_1792086436922.jpg',
      },
      {
        id: 'sp-us-2',
        kind: 'SPONSOR',
        title: 'Roots Film Studio',
        subtitle: 'Production documentaire',
        imageUrl: '/assets/images/pro_shoot_story.jpg',
      },
    ],
  },
];

export const VOYAGE_DESTINATIONS: VoyageDestination[] = DESTINATION_SEEDS.map(
  (seed, index) => ({
    stepNumber: index + 1,
    nationId: seed.nationId,
    status: seed.status,
    heritage: seed.heritage,
    legColor: seed.legColor,
    teamCards: seed.teamCards || [],
    sponsorCards: seed.sponsorCards,
  })
);

export function getVoyageDestinationWithNation(
  nationId: string,
  nations: Nation[]
): { destination: VoyageDestination; nation: Nation | null } | null {
  const destination = VOYAGE_DESTINATIONS.find((d) => d.nationId === nationId);
  if (!destination) return null;
  const nation = nations.find((n) => n.id === nationId) || null;
  return { destination, nation };
}

/**
 * Construit la file de cartes à swiper pour une étape :
 * - Avant le passage des voyageurs (UPCOMING) : uniquement les cartes Sponsors.
 * - Étape en cours / visitée (CURRENT / VISITED) : cartes Équipe de voyage + Sponsors.
 */
export function buildVoyageSwipeCards(
  destination: VoyageDestination,
  organizations: OrganizationProfile[]
): VoyageSwipeCard[] {
  const matchedOrgs = organizations.filter((o) => o.nationId === destination.nationId);
  const existingOrgIds = new Set(
    destination.sponsorCards.map((c) => c.organizationId).filter(Boolean)
  );

  const extraOrgCards: VoyageSwipeCard[] = matchedOrgs
    .filter((o) => !existingOrgIds.has(o.id))
    .map((o) => ({
      id: `org-${o.id}`,
      kind: 'SPONSOR',
      title: o.name,
      subtitle: o.orgTypeLabel,
      imageUrl: o.coverUrl || o.logoUrl,
      organizationId: o.id,
    }));

  const sponsors = [...destination.sponsorCards, ...extraOrgCards];

  if (destination.status === 'UPCOMING') {
    return sponsors;
  }

  return [...destination.teamCards, ...sponsors];
}
