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
  { id: 'patrimoine', index: 1, label: 'Patrimoine & Mémoires', shortLabel: 'Patrimoine', description: 'Récits fondateurs, archives vivantes et transmission historique.' },
  { id: 'gastronomie', index: 2, label: 'Art culinaire & Terroirs', shortLabel: 'Terroirs', description: 'Savoir-faire culinaires, semences et arts de la table.' },
  { id: 'artisanat', index: 3, label: 'Artisanat & Matières', shortLabel: 'Artisanat', description: 'Tissage, bronze, sculpture, poterie et gestes d’atelier.' },
  { id: 'musique', index: 4, label: 'Musique & Voix', shortLabel: 'Musique', description: 'Instruments traditionnels, polyphonies et créations sonores.' },
  { id: 'danse', index: 5, label: 'Danse & Rythme', shortLabel: 'Danse', description: 'Chorégraphies rituelles, contemporaines et expression du corps.' },
  { id: 'cinema', index: 6, label: 'Cinéma & Récit', shortLabel: 'Cinéma', description: 'Documentaire, narration visuelle et mise en scène.' },
  { id: 'mode', index: 7, label: 'Mode & Textiles', shortLabel: 'Textiles', description: 'Étoffes royales, teintures naturelles et création vestimentaire.' },
  { id: 'architecture', index: 8, label: 'Architecture & Espaces', shortLabel: 'Architecture', description: 'Habitat durable, urbanisme culturel et bâti patrimonial.' },
  { id: 'ecologie', index: 9, label: 'Écologie & Vivant', shortLabel: 'Écologie', description: 'Forêts sacrées, eau, biodiversité et régénération.' },
  { id: 'innovation', index: 10, label: 'Innovation & Tech', shortLabel: 'Innovation', description: 'Outils numériques, énergie solaire et ingénierie locale.' },
  { id: 'sport', index: 11, label: 'Sport & Dépassement', shortLabel: 'Sport', description: 'Disciplines athlétiques, luttes traditionnelles et endurance.' },
  { id: 'philosophie', index: 12, label: 'Sagesses & Pensée', shortLabel: 'Sagesses', description: 'Éthique, oracles, dialogues philosophiques et médiation.' },
  { id: 'litterature', index: 13, label: 'Lettres & Poésie', shortLabel: 'Lettres', description: 'Oralité, littérature, poésie et langues vivantes.' },
  { id: 'arts-visuels', index: 14, label: 'Arts visuels', shortLabel: 'Arts visuels', description: 'Peinture, photographie, fresques et arts plastiques.' },
  { id: 'entreprenariat', index: 15, label: 'Initiatives & Économie', shortLabel: 'Initiatives', description: 'Coopératives, économie culturelle et projets d’impact.' },
  { id: 'transmission', index: 16, label: 'Éducation & Transmission', shortLabel: 'Transmission', description: 'Pédagogie, mentorat et passage intergénérationnel.' },
];

export const ROLE_LABELS: Record<CompetitionRole, string> = {
  PUBLIC: 'Public',
  SPECIALIST: 'Spécialiste',
  JURY: 'Juré officiel',
  ANIMATOR: 'Animateur national',
  MODERATOR: 'Modérateur',
  ORGANIZATION: 'Organisation partenaire',
  ADMIN: 'Administrateur des Jeux',
};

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
