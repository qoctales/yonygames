export interface QuestionTranslation {
  lang: string;
  label: string;
  prompt: string;
}

export interface SeriesEffigie {
  id: string;
  name: string;
  role?: string;
  photoUrl?: string;
  videoUrl?: string;
  protagonistId?: string;
  status?: 'EFFIGIE_PRINCIPALE' | 'EFFIGIE_SERIE' | 'PASSEUR';
}

export interface QuestionItem {
  number: string;
  title: string;
  prompt: string;
  posterUrl?: string;
  videoUrl?: string;
  videoAvatarUrl?: string;
  audioDuration?: string;
  audioVoiceName?: string;
  effigies?: SeriesEffigie[];
  effigieName?: string;
  effigiePhoto?: string;
  effigieVideoUrl?: string;
  effigieProtagonistId?: string;
  translations?: QuestionTranslation[];
}

export interface UniverseInfo {
  name: string;
  tagline: string;
  description: string;
  territory: string;
}

export interface StoryCredit {
  role: 'story_owner' | 'director' | 'mentor' | 'camera' | 'sound';
  label: string;
  name: string;
  profileId?: string;
}

export interface ProtagonistStory {
  id: string;
  title: string;
  questionNumber: string;
  questionTitle: string;
  duration: string;
  summary: string;
  videoCoverUrl: string;
  videoDurationSeconds: number;
  credits: StoryCredit[];
}

export interface ProtagonistPasseur {
  id: string;
  name: string;
  role: string;
  country: string;
  photo: string;
}

export interface Protagonist {
  id: string;
  slug: string;
  name: string;
  firstName?: string;
  age?: number;
  role: string;
  territory: string;
  country: string;
  flag: string;
  bio: string;
  photoUrl: string;
  photo?: string;
  videoPreviewUrl?: string;
  videoAvatarUrl?: string;
  teaserVideoUrl?: string;
  documentaryId?: string;
  universeTag: string;
  quote: string;
  centralQuestion?: string;
  details?: any;
  storiesCount?: number;
  transmissionsCount?: number;
  projectsCount?: number;
  socialLinks?: any;
  seriesRoles?: Array<{
    role: 'producteur' | 'effigie' | 'auteur' | 'scenariste' | 'realisateur' | 'distributeur';
    roleLabel: string;
    seriesId: string;
    seriesTitle: string;
  }>;
  tree?: {
    passeurs?: ProtagonistPasseur[];
    heritiers?: ProtagonistPasseur[];
    transmissions: {
      id: string;
      title: string;
      ancestorOrMentor: string;
      description: string;
      connectedProtagonistId?: string;
    }[];
    duos: {
      id: string;
      partnerName: string;
      partnerRole: string;
      partnerPhoto: string;
      duoId: string;
      question: string;
    }[];
    opportunities: {
      id: string;
      title: string;
      description: string;
      badge: string;
    }[];
    creations: {
      id: string;
      title: string;
      type: string;
      description: string;
      priceOrDetail?: string;
    }[];
    parcours?: {
      id: string;
      year: string;
      title: string;
      location: string;
      role: string;
      description: string;
      highlight?: string;
      photoUrl?: string;
    }[];
    offers?: {
      id: string;
      title: string;
      type: 'produit' | 'service' | 'atelier' | 'consultation';
      categoryLabel: string;
      pricing: string;
      description: string;
      photoUrl?: string;
      stock?: string;
      origin?: string;
    }[];
    projects: {
      id: string;
      title: string;
      stage: string;
      description: string;
    }[];
    needs: {
      id: string;
      title: string;
      urgency: string;
      description: string;
    }[];
  };
  stories: ProtagonistStory[];
}

export interface ParcoursItem {
  id: string;
  year: string;
  title: string;
  location: string;
  role: string;
  description: string;
  highlight?: string;
  photoUrl?: string;
}

export interface OfferItem {
  id: string;
  title: string;
  type: 'produit' | 'service' | 'atelier' | 'consultation';
  categoryLabel: string;
  pricing: string;
  description: string;
  photoUrl?: string;
  stock?: string;
  origin?: string;
}

export interface SeriesAuthor {
  id?: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
  protagonistId?: string;
}

export interface SeriesScreenwriter {
  id?: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
  protagonistId?: string;
}

export interface SeriesDirector {
  id?: string;
  name: string;
  avatarUrl?: string;
  bio?: string;
  protagonistId?: string;
}

export interface SeriesProducerUser {
  id: string;
  name: string;
  avatarUrl: string;
  roleTitle: string;
  pledgeAmount?: number;
  joinedAt: string;
  bio?: string;
  videoPresentationUrl?: string;
  protagonistId?: string;
}

export interface SeriesDistributor {
  id: string;
  name: string;
  avatarUrl?: string;
  roleOrChannel: string;
  protagonistId?: string;
}

export interface SeriesSponsor {
  id: string;
  companyName: string;
  logoUrl?: string;
  websiteUrl?: string;
  partnershipType: string;
  description?: string;
}

export interface SequenceCredits {
  casting: Array<{
    name: string;
    roleOrCharacter: string;
    avatarUrl?: string;
    protagonistId?: string;
    age?: number;
  }>;
  director: {
    name: string;
    roleTitle?: string;
    avatarUrl?: string;
    protagonistId?: string;
  };
  postProduction: Array<{
    name: string;
    role: string;
    avatarUrl?: string;
    protagonistId?: string;
  }>;
}

export interface Documentary {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  centralQuestion: string;
  description: string;
  shortSynopsis?: string;
  coverImage: string;
  posterUrl?: string;
  teaserVideoUrl?: string;
  teaserDuration?: string;
  universes: [UniverseInfo, UniverseInfo];
  questions: QuestionItem[];
  episodeCount: number;
  protagonistsCount: number;
  territories: string[];
  effigies?: SeriesEffigie[];
  author?: SeriesAuthor;
  screenwriter?: SeriesScreenwriter;
  director?: SeriesDirector;
  producers?: SeriesProducerUser[];
  distributors?: SeriesDistributor[];
  sponsors?: SeriesSponsor[];
}

export interface FourFacesParticipant {
  id: string;
  name: string;
  firstName: string;
  avatarUrl: string;
  videoUrl: string; // Clip calibré à 8s max
  durationSeconds: number; // 8s max
  role?: string;
  territory?: string;
  quote?: string;
}

export interface FourFacesPublication {
  id: string;
  type: 'four_faces';
  questionTitle: string;
  questionIconType: 'conseil' | 'courage' | 'transmission' | 'proverbe' | 'valeur' | 'espoir';
  theme: string;
  posterUrl: string;
  participants: [
    FourFacesParticipant,
    FourFacesParticipant,
    FourFacesParticipant,
    FourFacesParticipant
  ];
  totalMaxDuration: 32;
  createdAt?: string;
}

export type FeedPublicationItem = 
  | { type: 'duo'; data: Duo }
  | { type: 'four_faces'; data: FourFacesPublication };

export interface Duo {
  id: string;
  slug: string;
  documentaryId: string;
  documentaryTitle: string;
  episodeNumber: string;
  protagonistA: Protagonist;
  protagonistB: Protagonist;
  questionNumber: string;
  questionTitle: string;
  centralQuestion: string;
  quoteA: string;
  quoteB: string;
  coverImage: string;
  storyA: ProtagonistStory;
  storyB: ProtagonistStory;
  editorialReflection: string;
  credits?: SequenceCredits;
}

export interface Videographer {
  id: string;
  name: string;
  firstName?: string;
  age?: number;
  photo?: string;
  photoUrl?: string;
  territory: string;
  country?: string;
  bio: string;
  gear?: string;
  equipment?: string;
  specialties?: string[];
  languages?: string[];
  rateInfo?: string;
  rate?: string;
  estimatedRateEuros?: number;
  videoUrl?: string;
  availability?: string;
  verified?: boolean;
  completedShoots?: number;
  rating?: number;
  storiesShot?: number;
  protagonistId?: string;
}

export interface ReviewCandidate {
  id: string;
  candidateName: string;
  candidatePhoto?: string;
  territory: string;
  documentaryTitle: string;
  questionNumber: string;
  questionTitle: string;
  storyTitle: string;
  summary: string;
  duration: string;
  stage: string;
  currentReviewsCount: number;
  requiredReviewsCount: number;
  videoCoverUrl: string;
}

export interface CommunityReviewItem {
  id: string;
  candidateName: string;
  candidatePhoto: string;
  territory: string;
  documentaryTitle: string;
  questionNumber: string;
  questionTitle: string;
  pitch: string;
  videoDuration: string;
  videoThumbnail: string;
  supports: number;
  revisionRequests: number;
  userVoted?: 'SUPPORT' | 'REVISION';
}

export interface BackOfficeApplication {
  id: string;
  candidateName: string;
  candidatePhoto: string;
  territory: string;
  documentaryId: string;
  documentaryTitle: string;
  universeGroup: string;
  status: 'NOUVELLES' | 'CONTROLE_TECHNIQUE' | 'AVIS_FORET' | 'COMITE' | 'REVISIONS' | 'APPROUVEES' | 'PUBLIEES';
  submittedDate: string;
  assignedReviewer: string;
  technicalStatus: 'EN_ATTENTE' | 'VALIDE' | 'REVISION_REQUISE';
  videoDuration: string;
}

export interface AffiliationPerson {
  id: string;
  name: string;
  firstName?: string;
  age: number;
  role: string;
  territory: string;
  country: string;
  flag: string;
  universeTag: string;
  photoUrl: string;
  isPioneer?: boolean;
  badge: string;
  invitationStory: string;
  invitedById?: string;
  invitedByName?: string;
  invitedPeople?: AffiliationPerson[];
  duoPartnerName?: string;
  duoPartnerPhoto?: string;
  duoId?: string;
  episodeQuestion?: string;
  question?: string;
  protagonistIdRef?: string;
  teaserVideoUrl?: string;
  teaserPitch?: string;
  generation?: number;
}

export interface SeriesAffiliationTree {
  seriesId: string;
  seriesTitle: string;
  subtitle: string;
  description: string;
  centralQuestion: string;
  totalAffiliatedCount: number;
  generationsCount: number;
  pioneers: AffiliationPerson[];
}

export interface StoryResonanceRating {
  storyId: string;
  topicId: string;
  percentage?: number;
  ratings?: {
    authenticity: number;
    relevance: number;
    impact: number;
  };
  createdAt: string;
}

export type ExplorerCategory = 
  | 'series' 
  // Les 16 Dimensions Officielles
  | 'sagesses'
  | 'territoires'
  | 'expertises'
  | 'produits-services'
  | 'projets'
  | 'marques'
  | 'personnalites'
  | 'figures-du-quotidien'
  | 'evenements'
  | 'communautes'
  | 'institutions'
  | 'objets'
  | 'savoir-faire'
  | 'passions'
  | 'moments-de-vie'
  // Alias de rétrocompatibilité
  | 'countries' 
  | 'thematics' 
  | 'personalities' 
  | 'brands' 
  | 'projects' 
  | 'offers' 
  | 'questions';

export interface ExplorerTopicItem {
  id: string;
  title: string;
  category: ExplorerCategory;
  tagline?: string;
  flag?: string;
  photoUrl?: string;
  badge?: string;
}

export interface ExplorerStoryItem {
  id: string;
  topicId: string;
  protagonistIdRef: string;
  name: string;
  firstName?: string;
  age: number;
  role: string;
  territory: string;
  country: string;
  flag: string;
  photoUrl: string;
  teaserVideoUrl: string;
  teaserPitch: string;
  storyTitle: string;
  universeTag: string;
}

export type UserRole = 'ADMIN' | 'CREATOR' | 'USER';
export type CompetitionRoleType = 'PUBLIC' | 'SPECIALIST' | 'JURY' | 'ANIMATOR' | 'MODERATOR' | 'ORGANIZATION' | 'ADMIN';
export type AccountType = 'INDIVIDUAL' | 'ORGANIZATION';
export type OrgCategoryType = 'ENTERPRISE' | 'ASSOCIATION' | 'COOPERATIVE' | 'INSTITUTION';

export interface UserAccount {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  competitionRole?: CompetitionRoleType;
  status?: 'ACTIVE' | 'INACTIVE';
  nationId?: string;
  categoryId?: string;
  organizationId?: string;
  profileId?: string;
  accountType?: AccountType;
  handle?: string;
  avatarUrl?: string;
  coverUrl?: string;
  bio?: string;
  catchphrase?: string;
  city?: string;
  territory?: string;
  country?: string;
  sharesCount?: number;
  sharesAcquiredDate?: string;
  sharesInvestedAmount?: number;
  sharesEstimatedDividends?: number;
  phone?: string;
  createdAt: string;
  // Spécifique Organisation (pour Lumière)
  orgDetails?: {
    legalName?: string;
    orgType?: OrgCategoryType;
    sector?: string;
    legalRepresentative?: string;
    foundationYear?: number;
    website?: string;
    accreditedMembers?: string[];
  };
  // Spécifique Individu
  individualDetails?: {
    firstName?: string;
    lastName?: string;
    profession?: string;
  };
}

export interface UserVideoSubmission {
  id: string;
  userId: string;
  userType: AccountType;
  authorName: string;
  authorAvatarUrl?: string;
  title: string;
  synopsis: string;
  universe: string;
  videoUrl?: string;
  thumbnailUrl?: string;
  partId?: 'part-a' | 'part-b';
  credits?: {
    realisation?: string[];
    protagonistes?: string[];
    postProduction?: string[];
  };
  status: 'PENDING' | 'APPROVED' | 'REJECTED';
  rejectionReason?: string;
  createdAt: string;
  reviewedAt?: string;
}

export interface LineageRelationItem {
  id: string;
  fromUserId: string;
  fromUserName: string;
  fromUserAvatar?: string;
  fromUserType?: AccountType;
  toUserId?: string;
  toUserName?: string;
  toUserAvatar?: string;
  toUserType?: AccountType;
  toUserEmail?: string;
  relationType: 'ASCENDANT' | 'DESCENDANT';
  relationLabel: string;
  status: 'PENDING' | 'ACCEPTED' | 'DECLINED';
  createdAt: string;
  acceptedAt?: string;
}

export interface ReportItem {
  id: string;
  reason: 'inappropriate' | 'copyright' | 'violence' | 'misinformation' | 'other';
  reasonLabel: string;
  details?: string;
  targetType: 'duo' | 'series' | 'episode';
  targetId: string;
  targetTitle: string;
  reportedBy: string;
  createdAt: string;
  status: 'PENDING' | 'RESOLVED' | 'DISMISSED';
}

export interface CoproductionEarning {
  id: string;
  coproducerName: string;
  coproducerEmail: string;
  seriesId: string;
  seriesTitle: string;
  initialInvestment: number;
  sharesOwned: number;
  totalViews: number;
  audienceMilestone: string;
  dividendEarned: number;
  payoutStatus: 'PAID' | 'PENDING' | 'PROCESSING';
  payoutDate?: string;
}

export interface PlatformFinancials {
  platformFeePercentage: number;
  totalFundsRaised: number;
  totalPlatformRevenue: number;
  totalDividendsPaid: number;
  activeCoproducersCount: number;
  earnings: CoproductionEarning[];
}

export type OrderStatus =
  | 'COMMANDE_PASSEE'
  | 'COMMANDE_CONFIRMEE'
  | 'EN_PREPARATION'
  | 'EXPEDIEE'
  | 'RECUE'
  | 'TERMINEE'
  | 'PROBLEME_SIGNALE';

export interface UserPurchaseOrder {
  id: string;
  itemTitle: string;
  itemType: 'produit' | 'service';
  categoryLabel?: string;
  sellerId: string;
  sellerName: string;
  sellerPhoto?: string;
  orderDate: string;
  amount: number;
  currency: string;
  quantity: number;
  status: OrderStatus;
  statusHistory: { status: OrderStatus; date: string; note?: string }[];
  deliveryInfo?: string;
  trackingNumber?: string;
  buyerNotes?: string;
  issueReported?: {
    date: string;
    description: string;
    resolutionStatus: 'EN_ATTENTE' | 'EN_MEDIATION' | 'RESOLU';
  };
}

export type ContributionStatus =
  | 'CONTRIBUTION_EFFECTUEE'
  | 'CONTREPARTIE_A_VENIR'
  | 'CONTREPARTIE_EN_COURS'
  | 'CONTREPARTIE_ATTRIBUEE'
  | 'CONTREPARTIE_SANS'
  | 'PROBLEME_SIGNALE';

export interface UserProjectContribution {
  id: string;
  projectId: string;
  projectTitle: string;
  projectOwnerId: string;
  projectOwnerName: string;
  projectOwnerPhoto?: string;
  date: string;
  amount: number;
  nature: string;
  counterpart?: {
    id: string;
    title: string;
    description: string;
    estimatedDelivery?: string;
    isDelivered: boolean;
  };
  status: ContributionStatus;
  statusHistory: { status: ContributionStatus; date: string; note?: string }[];
  issueReported?: {
    date: string;
    description: string;
    resolutionStatus: 'EN_ATTENTE' | 'EN_MEDIATION' | 'RESOLU';
  };
}

export type ViewScreen = 
  | { type: 'nations'; mode?: 'random' | 'ranking'; selectedNationId?: string }
  | { type: 'ranking' }
  | { type: 'amazones'; initialAmazoneId?: string; initialIndex?: number; returnTo?: ViewScreen }
  | { type: 'nation_profile'; nationId: string; initialSpace?: 'delegation' | 'culture' | 'sponsors' | 'projets'; initialIndex?: number; returnTo?: ViewScreen }
  | { type: 'organization_profile'; organizationId: string; returnToNationId?: string; returnTo?: ViewScreen }
  | { type: 'landing' }
  | { type: 'home' }
  | { type: 'matrix_view' }
  | { type: 'duo_feed'; selectedDocId?: string; currentDuoIndex?: number; initialSlideIndex?: 0 | 1 | 2 }
  | { type: 'enterprise'; selectedCompanyId?: string }
  | { type: 'focus'; selectedTopicId?: string; selectedCompanyId?: string }
  | { 
      type: 'marketplace'; 
      initialPeerOfferId?: string; 
      initialPeerIndex?: number; 
      initialTab?: 'coproduire' | 'marche';
      restoreContext?: {
        offerId: string;
        offerIndex: number;
        sellerId: string;
        sellerName: string;
        sharesCount: number;
        unitPrice: number;
        seriesTitle: string;
      };
    }
  | { type: 'documentaries' }
  | { type: 'documentary_detail'; documentaryId: string }
  | { type: 'duo_detail'; duoId: string }
  | { type: 'video_player'; story: ProtagonistStory; protagonist: Protagonist; duoId?: string; documentaryTitle: string }
  | { 
      type: 'protagonist_profile'; 
      protagonistId: string; 
      returnTo?: ViewScreen;
      returnToDuoId?: string; 
      returnToDuoIndex?: number; 
      returnToDocId?: string; 
      returnToProtagonistId?: string; 
      returnToMarketplace?: boolean;
      marketplaceContext?: {
        offerId: string;
        offerIndex: number;
        sellerId: string;
        sellerName: string;
        sharesCount: number;
        unitPrice: number;
        seriesTitle: string;
      };
    }
  | { type: 'transmission_detail'; protagonistId: string; transmissionId: string }
  | { type: 'my_forest' }
  | { 
      type: 'profile'; 
      protagonistId?: string;
      returnTo?: ViewScreen;
      returnToDuoId?: string; 
      returnToDuoIndex?: number; 
      returnToDocId?: string; 
      returnToProtagonistId?: string; 
      initialModal?: 'orders' | 'contributions';
    }
  | { type: 'vision' }
  | { type: 'founder' }
  | { type: 'notifications'; returnTo?: ViewScreen }
  | {
      type: 'join';
      initialRole?: 'YONY_STAR' | 'NATION_MEMBER' | 'SPONSOR' | 'PARTNER_CULTURE';
      initialAmazoneValue?: string;
      returnTo?: ViewScreen;
    }
  | { type: 'members'; returnTo?: ViewScreen }
  | { type: 'voyage'; initialNationId?: string }
  | { type: 'voyage_destination'; nationId: string }
  | { type: 'settings'; returnTo?: 'profile' | 'duo_feed' }
  | { type: 'portfolio'; returnToDuoId?: string; returnToDuoIndex?: number; returnToDocId?: string }
  | { type: 'transactions'; initialTab?: 'achats' | 'projets' | 'parts'; returnToDuoId?: string; returnToDuoIndex?: number; returnToDocId?: string }
  | { type: 'messaging' }
  | { 
      type: 'submit_story'; 
      preselectedDocumentaryId?: string;
      initialPillarId?: string;
      initialCastingCategoryId?: string;
      initialFinalChoiceId?: string;
    }
  | { 
      type: 'request_videographer';
      returnPillarId?: string;
      returnCastingCategoryId?: string;
      returnFinalChoiceId?: string;
    }
  | { type: 'review_system' }
  | { type: 'forest_reviews' }
  | { type: 'site_map' }
  | { type: 'editorial_backoffice' }
  | { 
      type: 'admin_dashboard'; 
      tab?: 'overview' | 'users' | 'heritage' | 'series' | 'producers' | 'cooptations' | 'advertising' | 'finances' | 'moderation' | 'audit' | string;
      filterId?: string;
      seriesId?: string;
    }
  | {
      type: 'participate';
      initialRole?: 'effigie' | 'coproducteur' | 'entreprise' | 'partenaire';
      preselectedSeriesId?: string;
    };

export type ProfileCategory = 'parcours' | 'produits' | 'projets' | 'besoins' | 'recit' | 'production' | 'offre' | 'appel';
export type DimensionTab = ProfileCategory | 'episodes' | 'productions' | 'creations' | 'initiatives' | 'appels';

// 1. Récit : Vidéo personnelle / histoire personnelle
export interface UserRecitItem {
  id: string;
  title: string;
  chapter?: string;
  subtitle?: string;
  description: string;
  duration: string;
  viewsCount?: number;
  videoUrl: string;
  posterUrl: string;
  year?: string;
  quote?: string;
}

// 2. Épisodes : Vidéos dans les séries documentaires
export interface UserEpisodeVideo {
  id: string;
  title: string;
  seriesId: string;
  seriesTitle: string;
  status?: string;
  submissionDate?: string;
  viewsCount: number;
  duration: string;
  videoUrl: string;
  posterUrl: string;
}

// 3. Productions : Parts de coproduction
export interface UserProductionShare {
  id: string;
  seriesId: string;
  seriesTitle: string;
  sharesCount: number; // Total parts détenues
  sharesOnSale: number; // Mises en vente
  startPrice?: number; // Prix d'achat / départ unitaire par part
  salePrice: number; // Prix de vente actuel unitaire
  purchasePrice: number; // Total investi
  recommendedPrice: number;
  rsiPercent?: number; // Retour sur investissement en %
  returnForecastPercent: number;
  returnForecastAmount: number;
  viewsCount?: number; // Nombre de vues de la série
  growthRatePercent?: number; // Taux de croissance trimestriel
  liquidityScore?: 'Haute' | 'Moyenne' | 'Élevée'; // Liquidité marché
  videoUrl: string;
  posterUrl: string;
  status: string;
}

// 3.b Historique des ventes / transactions de coproduction
export interface ShareTransaction {
  id: string;
  seriesId: string;
  seriesTitle: string;
  sharesSold: number;
  boughtPriceUnit: number;
  soldPriceUnit: number;
  totalBought: number;
  totalSold: number;
  netGain: number;
  date: string;
  buyerName?: string;
}

// 4. Créations : Artisanat, pièces & ateliers
export interface UserCreationItem {
  id: string;
  title: string;
  seriesTitle?: string;
  categoryLabel: string;
  type: 'produit' | 'service' | 'atelier' | 'consultation' | 'artisanat';
  price: string;
  priceNumeric: number;
  stock?: string;
  description: string;
  specs?: string;
  videoUrl: string;
  posterUrl: string;
}

// 5. Initiatives : Financement participatif
export interface UserInitiativeItem {
  id: string;
  title: string;
  seriesTitle?: string;
  category: string;
  collectedAmount: number;
  targetAmount: number;
  backersCount: number;
  daysRemaining: number;
  description: string;
  videoUrl: string;
  posterUrl: string;
}

// 6. Appels : Besoins & collaborations
export interface UserAppelItem {
  id: string;
  title: string;
  category: string;
  urgency: string;
  description: string;
  impact?: string;
  videoUrl: string;
  posterUrl: string;
}

