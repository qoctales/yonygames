/**
 * Règles métier officielles et partagées de « LES JEUX DE YONY ».
 * Utilisées à la fois par le serveur Express (source d'autorité)
 * et par l'interface client (indications contextuelles et validation UX).
 */

export type CompetitionRole =
  | 'PUBLIC'
  | 'SPECIALIST'
  | 'JURY'
  | 'ANIMATOR'
  | 'MODERATOR'
  | 'ORGANIZATION'
  | 'ADMIN';

export type MemberStatus = 'ACTIVE' | 'INACTIVE';

export type NationSpace = 'delegation' | 'culture' | 'sponsors' | 'projets';

export type AmazoneLiberationStatus = 'LIBERATED' | 'PENDING';

export type PublicationStatus = 'PUBLISHED' | 'PENDING' | 'ARCHIVED';

export interface SpecialistCategory {
  id: string;
  index: number;
  label: string;
  shortLabel: string;
  description: string;
}

export const DELEGATION_QUOTAS = {
  maxSpecialistsPerNation: 256,
  categoriesCount: 16,
  maxSpecialistsPerCategory: 16,
  maxJuriesPerNation: 80,
  maxAnimatorsPerNation: 24,
  totalAmazones: 360,
} as const;

export const SPECIALIST_CATEGORIES: SpecialistCategory[] = [
  { id: 'nom', index: 1, label: 'Nom', shortLabel: 'Nom', description: 'Origines des noms, lignées et identités fondatrices.' },
  { id: 'conte', index: 2, label: 'Conte', shortLabel: 'Conte', description: 'Récits fondateurs, oralité et transmission narrative.' },
  { id: 'eloquence', index: 3, label: 'Éloquence', shortLabel: 'Éloquence', description: 'Art oratoire, plaidoyers et parole publique.' },
  { id: 'chant', index: 4, label: 'Chant', shortLabel: 'Chant', description: 'Polyphonies, chants traditionnels et créations vocales.' },
  { id: 'musique', index: 5, label: 'Musique', shortLabel: 'Musique', description: 'Instruments traditionnels, compositions et harmonies.' },
  { id: 'danse', index: 6, label: 'Danse', shortLabel: 'Danse', description: 'Chorégraphies rituelles, contemporaines et mouvement.' },
  { id: 'symbole', index: 7, label: 'Symbole', shortLabel: 'Symbole', description: 'Emblèmes, signes ancestraux et langages visuels.' },
  { id: 'illustration', index: 8, label: 'Illustration', shortLabel: 'Illustration', description: 'Dessin, gravure, enluminure et art graphique.' },
  { id: 'photographie', index: 9, label: 'Photographie', shortLabel: 'Photographie', description: 'Regard documentaire, portraits et lumière.' },
  { id: 'mode', index: 10, label: 'Mode', shortLabel: 'Mode', description: 'Étoffes royales, teintures naturelles et création vestimentaire.' },
  { id: 'artisanat', index: 11, label: 'Artisanat', shortLabel: 'Artisanat', description: 'Tissage, bronze, sculpture, céramique et gestes d’atelier.' },
  { id: 'gastronomie', index: 12, label: 'Gastronomie', shortLabel: 'Gastronomie', description: 'Savoir-faire culinaires, terroirs et arts de la table.' },
  { id: 'videographie', index: 13, label: 'Vidéographie', shortLabel: 'Vidéographie', description: 'Documentaire, mise en scène et mémoire filmée.' },
  { id: 'consultations-ethiques', index: 14, label: 'Consultations éthiques', shortLabel: 'Consultations', description: 'Discernement, médiation, sagesse et conseil éthique.' },
  { id: 'incarnation', index: 15, label: 'Incarnation', shortLabel: 'Incarnation', description: 'Présence scénique, posture vivante et transmission corporelle.' },
  { id: 'rituels-symboliques', index: 16, label: 'Rituels symboliques', shortLabel: 'Rituels', description: 'Cérémonies, passages et gestes mémoriels.' },
];

export type IkinElementId = 'feu' | 'terre' | 'air' | 'eau';

export const CATEGORY_IKIN_MAP: Record<string, IkinElementId> = {
  nom: 'feu',
  conte: 'feu',
  eloquence: 'feu',
  chant: 'feu',
  musique: 'terre',
  danse: 'terre',
  symbole: 'terre',
  illustration: 'terre',
  photographie: 'air',
  mode: 'air',
  artisanat: 'air',
  gastronomie: 'air',
  videographie: 'eau',
  'consultations-ethiques': 'eau',
  incarnation: 'eau',
  'rituels-symboliques': 'eau',
};

export function getIkinForCategory(categoryId?: string): IkinElementId {
  if (!categoryId) return 'terre';
  return CATEGORY_IKIN_MAP[categoryId] || 'terre';
}

export type ApprovalStatus = 'PENDING' | 'APPROVED' | 'REJECTED';

export type AffiliationTrack = 'NATION' | 'AMAZONES';

export type ParticipationSpace = 'delegation' | 'culture' | 'sponsors' | 'projets' | 'admin';

export interface SocialLinks {
  instagram?: string;
  tiktok?: string;
  youtube?: string;
  linkedin?: string;
  website?: string;
}

export const COMMITTEE_VALIDATION_TARGET = 24;

export function sanitizeExternalUrl(raw?: string | null): string | undefined {
  if (!raw || typeof raw !== 'string') return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  const candidate = /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return undefined;
    if (!parsed.hostname || !parsed.hostname.includes('.')) return undefined;
    return parsed.toString().slice(0, 300);
  } catch {
    return undefined;
  }
}

export function sanitizeSocialLinks(input?: SocialLinks | null): SocialLinks {
  if (!input || typeof input !== 'object') return {};
  const result: SocialLinks = {};
  const ig = sanitizeExternalUrl(input.instagram);
  const tt = sanitizeExternalUrl(input.tiktok);
  const yt = sanitizeExternalUrl(input.youtube);
  const li = sanitizeExternalUrl(input.linkedin);
  const ws = sanitizeExternalUrl(input.website);
  if (ig) result.instagram = ig;
  if (tt) result.tiktok = tt;
  if (yt) result.youtube = yt;
  if (li) result.linkedin = li;
  if (ws) result.website = ws;
  return result;
}

/**
 * Normalise une chaîne pour la recherche insensible aux accents, à la casse
 * et aux ligatures courantes (ex. « Bénin » ↔ « benin », « Égypte » ↔ « egypte »,
 * « Brésil » ↔ « bresil », « Sápmi » ↔ « sapmi »).
 */
export function normalizeSearchText(value?: string | null): string {
  if (!value || typeof value !== 'string') return '';
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/œ/gi, 'oe')
    .replace(/æ/gi, 'ae')
    .toLowerCase()
    .trim();
}

export function matchesSearch(text: string | undefined | null, normalizedQuery: string): boolean {
  if (!normalizedQuery) return true;
  if (!text) return false;
  return normalizeSearchText(text).includes(normalizedQuery);
}

export const ROLE_LABELS: Record<CompetitionRole, string> = {
  PUBLIC: 'Public',
  SPECIALIST: 'Spécialiste',
  JURY: 'Arbitre',
  ANIMATOR: 'Administrateur',
  MODERATOR: 'Modérateur',
  ORGANIZATION: 'Sponsor',
  ADMIN: 'Super-Administrateur',
};

export const PARTICIPATION_SPACE_LABELS: Record<ParticipationSpace, string> = {
  delegation: 'Délégation (Spécialistes & Arbitres)',
  culture: 'Culture & Patrimoine',
  sponsors: 'Sponsors & Mécènes',
  projets: 'Projets à impact',
  admin: 'Administration de nation',
};

export function getDelegationStatusLabel(
  role?: CompetitionRole | null,
  categoryLabel?: string,
  categoryId?: string
): string | null {
  if (!role || role === 'PUBLIC') return null;
  if (role === 'SPECIALIST') {
    const resolvedCategory =
      (categoryId && SPECIALIST_CATEGORIES.find((c) => c.id === categoryId)?.label) ||
      categoryLabel;
    return resolvedCategory ? `Spécialiste ${resolvedCategory}` : 'Spécialiste';
  }
  if (role === 'JURY') return 'Arbitre';
  if (role === 'ANIMATOR') return 'Administrateur';
  if (role === 'ORGANIZATION') return 'Sponsor';
  if (role === 'MODERATOR') return 'Modérateur';
  if (role === 'ADMIN') return 'Super-Administrateur';
  return null;
}

export interface AuthActor {
  id: string;
  role: CompetitionRole;
  status: MemberStatus;
  nationId?: string;
  categoryId?: string;
  organizationId?: string;
}

export function canVoteOnDuo(actor: AuthActor | null | undefined): { allowed: boolean; reason?: string } {
  if (!actor || actor.role === 'PUBLIC') {
    return { allowed: false, reason: 'Connexion requise en tant que juré accrédité.' };
  }
  if (actor.status !== 'ACTIVE') {
    return { allowed: false, reason: 'Compte inactif : vote officiel suspendu.' };
  }
  if (actor.role !== 'JURY') {
    return { allowed: false, reason: 'Le vote officiel sur les Duos est strictement réservé aux Jurés accrédités.' };
  }
  return { allowed: true };
}

export function canPublishToNationSpace(
  actor: AuthActor | null | undefined,
  targetNationId: string,
  targetSpace: NationSpace,
  targetCategoryId?: string
): { allowed: boolean; reason?: string } {
  if (!actor || actor.role === 'PUBLIC') {
    return { allowed: false, reason: 'Authentification requise pour publier.' };
  }
  if (actor.status !== 'ACTIVE') {
    return { allowed: false, reason: 'Votre statut est actuellement inactif : publication non autorisée.' };
  }
  if (actor.role === 'ADMIN') {
    return { allowed: true };
  }
  if (actor.role === 'JURY') {
    return { allowed: false, reason: 'Les jurés évaluent les Duos mais ne publient pas dans les sélections.' };
  }
  if (actor.role === 'ORGANIZATION') {
    if (targetSpace !== 'sponsors' && targetSpace !== 'projets') {
      return { allowed: false, reason: 'Les organisations publient uniquement dans Sponsors ou Projets.' };
    }
    if (actor.nationId && actor.nationId !== targetNationId) {
      return { allowed: false, reason: 'Publication limitée aux nations partenaires de votre organisation.' };
    }
    return { allowed: true };
  }
  // SPECIALIST, ANIMATOR, MODERATOR: liés à leur nation
  if (actor.nationId !== targetNationId) {
    return { allowed: false, reason: 'Vous ne pouvez publier que pour votre délégation nationale.' };
  }
  if (actor.role === 'SPECIALIST') {
    if (targetSpace !== 'delegation' && targetSpace !== 'culture' && targetSpace !== 'projets') {
      return { allowed: false, reason: 'Un spécialiste publie dans Délégation, Culture ou Projets.' };
    }
    if (targetCategoryId && actor.categoryId && actor.categoryId !== targetCategoryId) {
      return { allowed: false, reason: `Publication restreinte à votre catégorie accréditée (${actor.categoryId}).` };
    }
  }
  return { allowed: true };
}

export function canModerateNation(
  actor: AuthActor | null | undefined,
  targetNationId: string
): { allowed: boolean; reason?: string } {
  if (!actor || actor.status !== 'ACTIVE') {
    return { allowed: false, reason: 'Compte actif requis.' };
  }
  if (actor.role === 'ADMIN') {
    return { allowed: true };
  }
  if ((actor.role === 'MODERATOR' || actor.role === 'ANIMATOR') && actor.nationId === targetNationId) {
    return { allowed: true };
  }
  return { allowed: false, reason: 'Action réservée aux modérateurs/animateurs de la nation ou à l’administrateur.' };
}

export function computeAmazoneLiberationCount(totalPoints: number): number {
  // Progression calibrée : chaque palier de 25 points sur l'ensemble des nations libère une Amazone, jusqu'à 360.
  const unlocked = Math.floor(totalPoints / 25);
  return Math.max(0, Math.min(DELEGATION_QUOTAS.totalAmazones, unlocked));
}
