import {
  CompetitionRole,
  MemberStatus,
  NationSpace,
  AmazoneLiberationStatus,
  PublicationStatus,
  ApprovalStatus,
  AffiliationTrack,
  ParticipationSpace,
  SocialLinks,
} from '../../shared/competitionRules';
import { Duo, Protagonist } from '../types';

export type {
  CompetitionRole,
  MemberStatus,
  NationSpace,
  AmazoneLiberationStatus,
  PublicationStatus,
  ApprovalStatus,
  AffiliationTrack,
  ParticipationSpace,
  SocialLinks,
};

export interface NationDelegationStats {
  specialistsActive: number;
  specialistsQuota: number;
  juriesActive: number;
  juriesQuota: number;
  animatorsActive: number;
  animatorsQuota: number;
  moderatorsCount: number;
  categoriesCovered: number;
}

export interface NationCompetitionStats {
  points: number;
  rank: number;
  liberatedAmazonesCount: number;
  totalAmazonesTarget: number;
  progressionPercent: number;
  creationsCount: number;
  duosCount: number;
}

export interface Nation {
  id: string;
  slug: string;
  code: string;
  name: string;
  continent: string;
  flag: string;
  emblemAccent: string;
  coverUrl: string;
  emblemUrl?: string;
  motto: string;
  presentation: string;
  highlights: string[];
  stats: NationCompetitionStats;
  delegation: NationDelegationStats;
}

export interface AmazoneAmbassador {
  id: string;
  profileId: string;
  fullName: string;
  countryId: string;
  countryName: string;
  countryFlag: string;
  portraitUrl: string;
  shortBio: string;
  parcoursAndAchievements: string[];
  projectOrCommitment: string;
  ambassadorRoleStatement: string;
  assignedAmazoneNumber: number;
  appointedAt: string;
  linkedPublicationIds: string[];
}

export type SacredSeedId = 'terre' | 'eau' | 'feu' | 'air';

export interface SacredSeed {
  id: SacredSeedId;
  label: string;
  unlocked: boolean;
}

export interface Amazone {
  id: string;
  number: number; // 1 .. 360
  name: string;
  symbolicTitle: string;
  title: string;
  value: string;
  sacredSeeds: SacredSeed[];
  categoryId: string;
  categoryLabel: string;
  archetype: string;
  meaningInGames: string;
  roleInGames: string;
  storyExcerpt: string;
  accentColor: string;
  liberationStatus: AmazoneLiberationStatus;
  linkedNationId: string;
  linkedNationName: string;
  pointsThreshold: number;
  liberatedAt?: string;
  ambassadorId: string | null;
}

export type AmazoneCatalogEntry = Amazone & {
  ambassador: AmazoneAmbassador | null;
};

export interface AmazoneDetail {
  amazone: Amazone;
  ambassador: AmazoneAmbassador | null;
  profile: IndividualProfile | null;
  publications: CanonicalPublication[];
  nation: Nation | null;
}

export interface ParcoursEntry {
  id: string;
  year: string;
  title: string;
  location: string;
  description: string;
}

export interface IndividualProfile {
  id: string;
  slug: string;
  name: string;
  firstName: string;
  lastName: string;
  handle: string;
  nationId: string;
  countryName: string;
  countryFlag: string;
  city: string;
  role: CompetitionRole;
  status: MemberStatus;
  categoryId?: string;
  categoryLabel?: string;
  avatarUrl: string;
  presentation: string;
  quote: string;
  parcours: ParcoursEntry[];
  participationsCount: number;
  duosCount: number;
  track?: AffiliationTrack;
  socialLinks?: SocialLinks;
  motivation?: string;
  approvalStatus?: ApprovalStatus;
  isSeededAccount?: boolean;
  requestedRole?: CompetitionRole;
  requestedSpace?: ParticipationSpace;
  committeeApprovalsCount?: number;
  committeeApprovalsTarget?: number;
  createdAt?: string;
  hasPublications?: boolean;
}

export type OrganizationCategory = 'SPONSOR' | 'ASSOCIATION' | 'CULTURAL_ACTOR' | 'PROJECT_HOLDER';

export interface OrganizationProfile {
  id: string;
  slug: string;
  name: string;
  orgType: OrganizationCategory;
  orgTypeLabel: string;
  logoUrl: string;
  coverUrl: string;
  nationId: string;
  countryName: string;
  city: string;
  activity: string;
  presentation: string;
  commitments: string[];
  projectsSummary: string[];
  partnerNationIds: string[];
  collaborationsCount: number;
  verified: boolean;
}

/**
 * Source unique normalisée pour toutes les publications médias 9:16.
 * Une publication signée par une organisation (espace 'sponsors' ou 'projets')
 * est résolue dynamiquement dans le profil national ET dans le profil organisation
 * sans aucune duplication.
 */
export interface CanonicalPublication {
  id: string;
  title: string;
  nationId: string;
  space: NationSpace;
  categoryId?: string;
  authorId: string;
  authorName: string;
  authorRole: CompetitionRole;
  organizationId?: string;
  organizationName?: string;
  mediaType: 'video' | 'image';
  mediaUrl: string;
  posterUrl: string;
  durationLabel?: string;
  synopsis: string;
  question?: string;
  status: PublicationStatus;
  juryScoreAvg: number;
  createdAt: string;
}

export interface CompetitionDuoJurySummary {
  resonanceAvg: number;
  authenticityAvg: number;
  impactAvg: number;
  overallScore: number;
  votesCount: number;
  userVote?: {
    resonance: number;
    authenticity: number;
    impact: number;
    votedAt: string;
  } | null;
}

export interface CompetitionDuo extends Duo {
  nationAId: string;
  nationAName: string;
  nationAFlag: string;
  nationBId: string;
  nationBName: string;
  nationBFlag: string;
  categoryId: string;
  categoryLabel: string;
  ikinElement?: SacredSeedId;
  sharedValue: string;
  sharedValueFormula: string;
  protagonistA: Protagonist;
  protagonistB: Protagonist;
  juryStats: CompetitionDuoJurySummary;
}

export interface DelegationOverview {
  nation: Nation;
  publicationsBySpace: Record<NationSpace, CanonicalPublication[]>;
  members: IndividualProfile[];
  organizations: OrganizationProfile[];
  duos: CompetitionDuo[];
  liberatedAmazones: Amazone[];
}

export interface AuthenticatedSession {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
    firstName: string;
    lastName: string;
    role: CompetitionRole;
    status: MemberStatus;
    approvalStatus?: ApprovalStatus;
    track?: AffiliationTrack;
    nationId?: string;
    categoryId?: string;
    organizationId?: string;
    profileId?: string;
    avatarUrl?: string;
    country?: string;
    city?: string;
    bio?: string;
    motivation?: string;
    socialLinks?: SocialLinks;
    requestedRole?: CompetitionRole;
    requestedSpace?: ParticipationSpace;
    isSuperAdmin?: boolean;
  };
}

export type CompetitionNotificationKind =
  | 'SEEDS'
  | 'AMAZONE_LIBERATED'
  | 'PUBLICATION'
  | 'RANKING'
  | 'NEW_APPLICATION'
  | 'APPLICATION_DECISION';

export interface CompetitionNotification {
  id: string;
  kind: CompetitionNotificationKind;
  title: string;
  description: string;
  nationId?: string;
  nationFlag?: string;
  nationName?: string;
  amazoneId?: string;
  amazoneValue?: string;
  deltaLabel?: string;
  applicationId?: string;
  profileId?: string;
  createdAt: string;
  read?: boolean;
}

export interface CommitteeVoteEntry {
  voterId: string;
  voterName: string;
  voterRole: CompetitionRole;
  decision: 'APPROVED' | 'REJECTED';
  note?: string;
  votedAt: string;
}

export interface MembershipApplication {
  id: string;
  userId: string;
  profileId: string;
  fullName: string;
  email: string;
  city: string;
  track: AffiliationTrack;
  nationId: string;
  nationName: string;
  nationFlag: string;
  requestedSpace: ParticipationSpace;
  requestedRole: CompetitionRole;
  categoryId?: string;
  categoryLabel?: string;
  bio: string;
  motivation: string;
  socialLinks: SocialLinks;
  approvalStatus: ApprovalStatus;
  assignedRole?: CompetitionRole;
  adminNote?: string;
  reviewedBy?: string;
  reviewedAt?: string;
  committeeVotes: CommitteeVoteEntry[];
  committeeTarget: number;
  createdAt: string;
}

export type EmailNotificationMode = 'simulated' | 'sent' | 'failed';

export interface EmailNotificationRecord {
  id: string;
  to: string;
  subject: string;
  bodyText: string;
  kind: 'NEW_APPLICATION_ADMIN' | 'APPLICATION_RECEIVED' | 'APPLICATION_APPROVED' | 'APPLICATION_REJECTED';
  relatedApplicationId?: string;
  mode: EmailNotificationMode;
  providerMessageId?: string;
  errorMessage?: string;
  createdAt: string;
}

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  city?: string;
  track: AffiliationTrack;
  nationId: string;
  requestedSpace: ParticipationSpace;
  requestedRole: CompetitionRole;
  categoryId?: string;
  bio: string;
  motivation: string;
  socialLinks?: SocialLinks;
}

export interface AdminOverviewStats {
  pendingCount: number;
  approvedCount: number;
  rejectedCount: number;
  totalAccounts: number;
  seededAccounts: number;
  newAccounts: number;
  emailsSentCount: number;
  emailDeliveryConfigured: boolean;
  adminEmail: string;
}

export interface CommunityMemberSummary {
  id: string;
  profileId: string;
  name: string;
  handle: string;
  avatarUrl: string;
  role: CompetitionRole;
  status: MemberStatus;
  approvalStatus: ApprovalStatus;
  track: AffiliationTrack;
  nationId: string;
  countryName: string;
  countryFlag: string;
  city: string;
  categoryId?: string;
  categoryLabel?: string;
  requestedSpace?: ParticipationSpace;
  isSeededAccount: boolean;
  publicationsCount: number;
  createdAt?: string;
}


