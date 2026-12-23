import {
  AdminOverviewStats,
  AmazoneCatalogEntry,
  AmazoneDetail,
  ApprovalStatus,
  AuthenticatedSession,
  CanonicalPublication,
  CommunityMemberSummary,
  CompetitionDuo,
  CompetitionNotification,
  CompetitionRole,
  DelegationOverview,
  EmailNotificationRecord,
  IndividualProfile,
  MemberStatus,
  MembershipApplication,
  Nation,
  NationSpace,
  OrganizationProfile,
  PublicationStatus,
  RegisterPayload as RecruitmentRegisterPayload,
  SocialLinks,
} from './types';

export interface CreatePublicationInput {
  title: string;
  nationId: string;
  space: NationSpace;
  categoryId?: string;
  organizationId?: string;
  mediaType: 'video' | 'image';
  mediaUrl: string;
  posterUrl: string;
  synopsis: string;
  question?: string;
}

export interface JuryVoteInput {
  duoId: string;
  resonance: number;
  authenticity: number;
  impact: number;
}

export interface DemoAccountOption {
  email: string;
  label: string;
  role: string;
  status: MemberStatus;
  nationName: string;
}

/**
 * Interface abstraite de dépôt (Repository Pattern)
 * Permet de basculer sans réécrire l'interface visuelle entre :
 * 1) L'API Express actuelle (`ApiCompetitionRepository`)
 * 2) Un adaptateur Supabase (`SupabaseCompetitionRepository`) lorsque `VITE_SUPABASE_URL` et `VITE_SUPABASE_ANON_KEY` sont configurés.
 */
export interface CompetitionRepository {
  getMode(): 'express-api' | 'supabase-ready';
  getNations(sort?: 'rank' | 'random', search?: string): Promise<Nation[]>;
  getNationDetail(nationId: string): Promise<DelegationOverview | null>;
  getAmazones(
    filter?: 'all' | 'WITH_AMBASSADOR' | 'LIBERATED' | 'PENDING',
    search?: string
  ): Promise<{
    items: AmazoneCatalogEntry[];
    liberatedCount: number;
    ambassadorsCount: number;
    totalCount: number;
  }>;
  getAmazoneDetail(idOrNumber: string): Promise<AmazoneDetail | null>;
  getDuos(): Promise<CompetitionDuo[]>;
  submitJuryVote(input: JuryVoteInput): Promise<{ duo: CompetitionDuo; updatedNations: Nation[]; liberatedCount: number }>;
  getIndividualProfile(profileId: string): Promise<{ profile: IndividualProfile; publications: CanonicalPublication[]; nation: Nation } | null>;
  listProfiles(): Promise<IndividualProfile[]>;
  getOrganizationProfile(orgId: string): Promise<{ organization: OrganizationProfile; publications: CanonicalPublication[]; nations: Nation[] } | null>;
  listOrganizations(): Promise<OrganizationProfile[]>;
  createPublication(input: CreatePublicationInput): Promise<CanonicalPublication>;
  moderatePublication(pubId: string, status: PublicationStatus): Promise<CanonicalPublication>;
  updateMemberStatus(profileId: string, status: MemberStatus): Promise<IndividualProfile>;
  getNotifications(): Promise<CompetitionNotification[]>;
}

/**
 * Schéma relationnel prêt pour Supabase (PostgreSQL) correspondant aux entités du domaine :
 * - `yony_nations` (id, slug, code, name, points, rank, liberated_amazones_count, ...)
 * - `yony_amazones` (id, number, name, value, liberation_status, linked_nation_id, points_threshold)
 * - `yony_organizations` (id, slug, name, org_type, nation_id, partner_nation_ids)
 * - `yony_profiles` (id, user_id, slug, name, nation_id, role, status, category_id, ...)
 * - `yony_publications` (id, nation_id, space, category_id, author_id, organization_id, media_url, poster_url, status)
 * - `yony_duos` & `yony_jury_votes` (avec RLS : vote limité au rôle JURY + status ACTIVE)
 */
export const SUPABASE_TABLE_MAPPING = {
  nations: 'yony_nations',
  amazones: 'yony_amazones',
  organizations: 'yony_organizations',
  profiles: 'yony_profiles',
  publications: 'yony_publications',
  duos: 'yony_duos',
  juryVotes: 'yony_jury_votes',
} as const;

let inMemoryAuthToken: string | null = null;

export function setSessionAuthToken(token: string | null) {
  inMemoryAuthToken = token;
}

export function getSessionAuthToken(): string | null {
  return inMemoryAuthToken;
}

async function apiFetch<T>(url: string, options?: RequestInit): Promise<T> {
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (inMemoryAuthToken) {
    headers['Authorization'] = `Bearer ${inMemoryAuthToken}`;
  }

  const res = await fetch(url, {
    ...options,
    headers: {
      ...headers,
      ...(options?.headers || {}),
    },
  });

  const payload = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(payload?.error || `Erreur serveur (${res.status})`);
  }
  return payload as T;
}

export class ApiCompetitionRepository implements CompetitionRepository {
  getMode(): 'express-api' | 'supabase-ready' {
    const hasSupabase = Boolean(
      import.meta.env.VITE_SUPABASE_URL && import.meta.env.VITE_SUPABASE_ANON_KEY
    );
    return hasSupabase ? 'supabase-ready' : 'express-api';
  }

  async getNations(sort: 'rank' | 'random' = 'rank', search = ''): Promise<Nation[]> {
    const params = new URLSearchParams({ sort });
    if (search.trim()) params.set('q', search.trim());
    const data = await apiFetch<{ nations: Nation[] }>(`/api/yony/nations?${params.toString()}`);
    return data.nations;
  }

  async getNationDetail(nationId: string): Promise<DelegationOverview | null> {
    return await apiFetch<DelegationOverview>(`/api/yony/nations/${encodeURIComponent(nationId)}`);
  }

  async getAmazones(
    filter: 'all' | 'WITH_AMBASSADOR' | 'LIBERATED' | 'PENDING' = 'all',
    search = ''
  ) {
    const params = new URLSearchParams({ status: filter });
    if (search.trim()) params.set('q', search.trim());
    return await apiFetch<{
      items: AmazoneCatalogEntry[];
      liberatedCount: number;
      ambassadorsCount: number;
      totalCount: number;
    }>(`/api/yony/amazones?${params.toString()}`);
  }

  async getAmazoneDetail(idOrNumber: string): Promise<AmazoneDetail | null> {
    return await apiFetch<AmazoneDetail>(
      `/api/yony/amazones/${encodeURIComponent(idOrNumber)}`
    );
  }

  async assignAmazoneAmbassador(
    amazoneNumber: number,
    input: {
      profileId: string;
      shortBio?: string;
      projectOrCommitment?: string;
      ambassadorRoleStatement?: string;
      parcoursAndAchievements?: string[];
    }
  ): Promise<AmazoneDetail> {
    return await apiFetch<AmazoneDetail>(
      `/api/yony/amazones/${encodeURIComponent(String(amazoneNumber))}/assign-ambassador`,
      {
        method: 'POST',
        body: JSON.stringify(input),
      }
    );
  }

  async getDuos(): Promise<CompetitionDuo[]> {
    const data = await apiFetch<{ duos: CompetitionDuo[] }>('/api/yony/duos');
    return data.duos;
  }

  async submitJuryVote(input: JuryVoteInput) {
    return await apiFetch<{ duo: CompetitionDuo; updatedNations: Nation[]; liberatedCount: number }>(
      `/api/yony/duos/${encodeURIComponent(input.duoId)}/vote`,
      {
        method: 'POST',
        body: JSON.stringify({
          resonance: input.resonance,
          authenticity: input.authenticity,
          impact: input.impact,
        }),
      }
    );
  }

  async getIndividualProfile(profileId: string) {
    return await apiFetch<{ profile: IndividualProfile; publications: CanonicalPublication[]; nation: Nation }>(
      `/api/yony/profiles/${encodeURIComponent(profileId)}`
    );
  }

  async listProfiles(): Promise<IndividualProfile[]> {
    const data = await apiFetch<{ profiles: IndividualProfile[] }>('/api/yony/profiles');
    return data.profiles;
  }

  async getOrganizationProfile(orgId: string) {
    return await apiFetch<{ organization: OrganizationProfile; publications: CanonicalPublication[]; nations: Nation[] }>(
      `/api/yony/organizations/${encodeURIComponent(orgId)}`
    );
  }

  async listOrganizations(): Promise<OrganizationProfile[]> {
    const data = await apiFetch<{ organizations: OrganizationProfile[] }>('/api/yony/organizations');
    return data.organizations;
  }

  async createPublication(input: CreatePublicationInput): Promise<CanonicalPublication> {
    const data = await apiFetch<{ publication: CanonicalPublication }>('/api/yony/publications', {
      method: 'POST',
      body: JSON.stringify(input),
    });
    return data.publication;
  }

  async moderatePublication(pubId: string, status: PublicationStatus): Promise<CanonicalPublication> {
    const data = await apiFetch<{ publication: CanonicalPublication }>(
      `/api/yony/publications/${encodeURIComponent(pubId)}/moderate`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }
    );
    return data.publication;
  }

  async updateMemberStatus(profileId: string, status: MemberStatus): Promise<IndividualProfile> {
    const data = await apiFetch<{ profile: IndividualProfile }>(
      `/api/yony/profiles/${encodeURIComponent(profileId)}/status`,
      {
        method: 'PATCH',
        body: JSON.stringify({ status }),
      }
    );
    return data.profile;
  }

  async getNotifications(): Promise<CompetitionNotification[]> {
    const data = await apiFetch<{ notifications: CompetitionNotification[] }>(
      '/api/yony/notifications'
    );
    return data.notifications;
  }

  async getDemoAccounts(): Promise<DemoAccountOption[]> {
    const data = await apiFetch<{ accounts: DemoAccountOption[] }>('/api/yony/auth/demo-accounts');
    return data.accounts;
  }

  async login(email: string, password: string): Promise<AuthenticatedSession> {
    return await apiFetch<AuthenticatedSession>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  }

  async register(
    payload: Partial<RecruitmentRegisterPayload> & {
      name: string;
      email: string;
      password: string;
      accountType?: 'INDIVIDUAL' | 'ORGANIZATION';
    }
  ): Promise<AuthenticatedSession & { application?: MembershipApplication }> {
    return await apiFetch<AuthenticatedSession & { application?: MembershipApplication }>(
      '/api/auth/register',
      {
        method: 'POST',
        body: JSON.stringify(payload),
      }
    );
  }

  async getAdminStatus(): Promise<{
    needsClaim: boolean;
    adminEmail: string;
    hasEnvPasscode: boolean;
  }> {
    return await apiFetch('/api/yony/admin/status');
  }

  async claimSuperAdmin(password: string, name?: string): Promise<AuthenticatedSession> {
    return await apiFetch<AuthenticatedSession>('/api/yony/admin/claim', {
      method: 'POST',
      body: JSON.stringify({ password, name }),
    });
  }

  async getAdminOverview(): Promise<AdminOverviewStats> {
    return await apiFetch<AdminOverviewStats>('/api/yony/admin/overview');
  }

  async getAdminApplications(filters?: {
    status?: string;
    track?: string;
    nationId?: string;
    q?: string;
  }): Promise<MembershipApplication[]> {
    const params = new URLSearchParams();
    if (filters?.status && filters.status !== 'ALL') params.set('status', filters.status);
    if (filters?.track && filters.track !== 'ALL') params.set('track', filters.track);
    if (filters?.nationId && filters.nationId !== 'ALL') params.set('nationId', filters.nationId);
    if (filters?.q?.trim()) params.set('q', filters.q.trim());
    const qs = params.toString();
    const data = await apiFetch<{ applications: MembershipApplication[] }>(
      `/api/yony/admin/applications${qs ? `?${qs}` : ''}`
    );
    return data.applications;
  }

  async reviewApplication(
    applicationId: string,
    input: { decision: ApprovalStatus; assignedRole?: CompetitionRole; adminNote?: string }
  ): Promise<MembershipApplication> {
    const data = await apiFetch<{ application: MembershipApplication }>(
      `/api/yony/admin/applications/${encodeURIComponent(applicationId)}/review`,
      {
        method: 'POST',
        body: JSON.stringify(input),
      }
    );
    return data.application;
  }

  async getAdminEmails(): Promise<{
    emails: EmailNotificationRecord[];
    emailDeliveryConfigured: boolean;
    adminEmail: string;
  }> {
    return await apiFetch('/api/yony/admin/emails');
  }

  async getMembersDirectory(filters?: {
    track?: string;
    nationId?: string;
    origin?: 'ALL' | 'SEEDED' | 'NEW';
    q?: string;
  }): Promise<CommunityMemberSummary[]> {
    const params = new URLSearchParams();
    if (filters?.track && filters.track !== 'ALL') params.set('track', filters.track);
    if (filters?.nationId && filters.nationId !== 'ALL') params.set('nationId', filters.nationId);
    if (filters?.origin && filters.origin !== 'ALL') params.set('origin', filters.origin);
    if (filters?.q?.trim()) params.set('q', filters.q.trim());
    const qs = params.toString();
    const data = await apiFetch<{ members: CommunityMemberSummary[] }>(
      `/api/yony/members${qs ? `?${qs}` : ''}`
    );
    return data.members;
  }

  async updateOwnProfile(input: {
    name?: string;
    city?: string;
    bio?: string;
    motivation?: string;
    socialLinks?: SocialLinks;
    avatarUrl?: string;
  }): Promise<{ user: AuthenticatedSession['user']; profile: IndividualProfile | null }> {
    return await apiFetch('/api/yony/profiles/me', {
      method: 'PATCH',
      body: JSON.stringify(input),
    });
  }

  async getMe(): Promise<AuthenticatedSession['user'] | null> {
    if (!inMemoryAuthToken) return null;
    try {
      return await apiFetch<AuthenticatedSession['user']>('/api/auth/me');
    } catch {
      return null;
    }
  }
}

export const yonyRepository = new ApiCompetitionRepository();
