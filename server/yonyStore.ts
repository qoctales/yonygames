import crypto from 'crypto';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import {
  AdminOverviewStats,
  AffiliationTrack,
  Amazone,
  AmazoneAmbassador,
  AmazoneCatalogEntry,
  AmazoneDetail,
  ApprovalStatus,
  CanonicalPublication,
  CommitteeVoteEntry,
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
  ParticipationSpace,
  PublicationStatus,
  RegisterPayload,
  SocialLinks,
} from '../src/domain/types';
import {
  INITIAL_AMBASSADORS,
  INITIAL_NATIONS,
  INITIAL_ORGANIZATIONS,
  INITIAL_PROFILES,
  INITIAL_PUBLICATIONS,
  buildAll360Amazones,
  buildCompetitionDuos,
  computeSacredSeeds,
} from '../src/data/yonyData';
import {
  AuthActor,
  COMMITTEE_VALIDATION_TARGET,
  DELEGATION_QUOTAS,
  SPECIALIST_CATEGORIES,
  canModerateNation,
  canPublishToNationSpace,
  canVoteOnDuo,
  computeAmazoneLiberationCount,
  matchesSearch,
  normalizeSearchText,
  sanitizeExternalUrl,
  sanitizeSocialLinks,
} from '../shared/competitionRules';
import {
  DEFAULT_ADMIN_EMAIL,
  getAdminNotificationEmail,
  isLiveEmailConfigured,
  sendApplicantReceiptEmail,
  sendApplicationDecisionEmail,
  sendNewApplicationAdminEmail,
} from './emailService';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.resolve(__dirname, 'data');
const STATE_FILE = path.join(DATA_DIR, 'yony_state.json');

export interface ServerUserRecord {
  id: string;
  email: string;
  passwordHash: string;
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
  isSeededAccount?: boolean;
  isSuperAdmin?: boolean;
  createdAt?: string;
}

interface JuryBallot {
  juryUserId: string;
  duoId: string;
  resonance: number;
  authenticity: number;
  impact: number;
  votedAt: string;
}

interface PersistedState {
  version: number;
  adminClaimed: boolean;
  users: ServerUserRecord[];
  profiles: IndividualProfile[];
  publications: CanonicalPublication[];
  applications: MembershipApplication[];
  emailNotifications: EmailNotificationRecord[];
  notifications: CompetitionNotification[];
  juryVotes: Array<[string, JuryBallot]>;
}

const SESSION_SECRET =
  process.env.SESSION_SECRET ||
  process.env.JWT_SECRET ||
  crypto.randomBytes(32).toString('hex');

export function hashPassword(password: string, salt?: string): string {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return `${usedSalt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  if (!storedHash || !storedHash.includes(':')) return false;
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  if (!salt || !keyHex) return false;
  try {
    const derived = crypto.scryptSync(password, salt, 64);
    const expected = Buffer.from(keyHex, 'hex');
    if (derived.length !== expected.length) return false;
    return crypto.timingSafeEqual(derived, expected);
  } catch {
    return false;
  }
}

export function signAuthToken(userId: string): string {
  const exp = Date.now() + 1000 * 60 * 60 * 24; // 24h
  const payload = Buffer.from(JSON.stringify({ sub: userId, exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

export function verifyAuthToken(token: string): string | null {
  try {
    const parts = token.split('.');
    if (parts.length !== 2) return null;
    const [payload, sig] = parts;
    const expectedSig = crypto.createHmac('sha256', SESSION_SECRET).update(payload).digest('base64url');
    const a = Buffer.from(sig);
    const b = Buffer.from(expectedSig);
    if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
    const decoded = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'));
    if (!decoded?.sub || typeof decoded.exp !== 'number' || decoded.exp < Date.now()) {
      return null;
    }
    return String(decoded.sub);
  } catch {
    return null;
  }
}

export function toPublicUser(u: ServerUserRecord) {
  const { passwordHash: _ph, ...safe } = u;
  return safe;
}

function slugifyEmailPart(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '.')
    .replace(/^\.+|\.+$/g, '')
    .slice(0, 48) || 'membre';
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

class YonyCompetitionStore {
  nations: Nation[] = INITIAL_NATIONS.map((n) => ({
    ...n,
    stats: { ...n.stats },
    delegation: { ...n.delegation },
    highlights: [...n.highlights],
  }));

  amazones: Amazone[] = [];
  ambassadors: AmazoneAmbassador[] = INITIAL_AMBASSADORS.map((a) => ({
    ...a,
    parcoursAndAchievements: [...a.parcoursAndAchievements],
    linkedPublicationIds: [...a.linkedPublicationIds],
  }));
  organizations: OrganizationProfile[] = INITIAL_ORGANIZATIONS.map((o) => ({ ...o }));
  profiles: IndividualProfile[] = INITIAL_PROFILES.map((p) => ({
    ...p,
    parcours: [...p.parcours],
    isSeededAccount: true,
    approvalStatus: 'APPROVED',
    track: 'NATION',
    committeeApprovalsCount: COMMITTEE_VALIDATION_TARGET,
    committeeApprovalsTarget: COMMITTEE_VALIDATION_TARGET,
  }));
  publications: CanonicalPublication[] = INITIAL_PUBLICATIONS.map((p) => ({ ...p }));
  duos: CompetitionDuo[] = [];
  juryVotes: Map<string, JuryBallot> = new Map();
  users: Map<string, ServerUserRecord> = new Map();
  applications: MembershipApplication[] = [];
  emailNotifications: EmailNotificationRecord[] = [];
  notifications: CompetitionNotification[] = [];
  private adminClaimed = false;

  constructor() {
    this.amazones = buildAll360Amazones(this.nations, this.ambassadors);
    this.duos = buildCompetitionDuos(this.nations);
    this.seedUsers();
    this.promoteMockEntitiesToRealAccounts();
    this.loadPersistedState();
    this.ensureSuperAdminFromEnv();
    this.recomputeRankingsAndAmazones();
    if (this.notifications.length === 0) {
      this.seedInitialNotifications();
    }
  }

  private savePersistedState() {
    try {
      if (!fs.existsSync(DATA_DIR)) {
        fs.mkdirSync(DATA_DIR, { recursive: true });
      }
      const snapshot: PersistedState = {
        version: 1,
        adminClaimed: this.adminClaimed,
        users: Array.from(this.users.values()),
        profiles: this.profiles,
        publications: this.publications,
        applications: this.applications,
        emailNotifications: this.emailNotifications.slice(0, 300),
        notifications: this.notifications.slice(0, 150),
        juryVotes: Array.from(this.juryVotes.entries()),
      };
      const tmpFile = `${STATE_FILE}.tmp`;
      fs.writeFileSync(tmpFile, JSON.stringify(snapshot, null, 2), 'utf8');
      fs.renameSync(tmpFile, STATE_FILE);
    } catch (err) {
      console.error('[YonyStore] Impossible de persister l’état:', err);
    }
  }

  private loadPersistedState() {
    if (!fs.existsSync(STATE_FILE)) return;
    try {
      const raw = fs.readFileSync(STATE_FILE, 'utf8');
      const parsed = JSON.parse(raw) as Partial<PersistedState>;
      if (parsed.adminClaimed === true) {
        this.adminClaimed = true;
      }
      if (Array.isArray(parsed.users) && parsed.users.length > 0) {
        const merged = new Map(this.users);
        for (const u of parsed.users) {
          if (u && typeof u.email === 'string') {
            merged.set(u.email.toLowerCase(), u);
          }
        }
        this.users = merged;
      }
      if (Array.isArray(parsed.profiles) && parsed.profiles.length > 0) {
        const profileMap = new Map<string, IndividualProfile>();
        for (const p of this.profiles) profileMap.set(p.id, p);
        for (const p of parsed.profiles) {
          if (p && p.id) profileMap.set(p.id, p);
        }
        this.profiles = Array.from(profileMap.values());
      }
      if (Array.isArray(parsed.publications) && parsed.publications.length > 0) {
        const pubMap = new Map<string, CanonicalPublication>();
        for (const pub of this.publications) pubMap.set(pub.id, pub);
        for (const pub of parsed.publications) {
          if (pub && pub.id) pubMap.set(pub.id, pub);
        }
        this.publications = Array.from(pubMap.values());
      }
      if (Array.isArray(parsed.applications)) {
        this.applications = parsed.applications;
      }
      if (Array.isArray(parsed.emailNotifications)) {
        this.emailNotifications = parsed.emailNotifications;
      }
      if (Array.isArray(parsed.notifications) && parsed.notifications.length > 0) {
        this.notifications = parsed.notifications;
      }
      if (Array.isArray(parsed.juryVotes)) {
        this.juryVotes = new Map(parsed.juryVotes);
      }
    } catch (err) {
      console.error('[YonyStore] Lecture de l’état persisté échouée, démarrage propre:', err);
    }
  }

  private ensureSuperAdminFromEnv() {
    const adminEmail = DEFAULT_ADMIN_EMAIL.toLowerCase();
    const envPass = process.env.ADMIN_PASSCODE?.trim();
    const existing = this.users.get(adminEmail);

    if (envPass) {
      const profileId = existing?.profileId || 'prof-superadmin-akim';
      const userRecord: ServerUserRecord = {
        id: existing?.id || 'usr-superadmin-akim',
        email: adminEmail,
        passwordHash: hashPassword(envPass),
        name: existing?.name || 'Akim Nonvide',
        firstName: existing?.firstName || 'Akim',
        lastName: existing?.lastName || 'Nonvide',
        role: 'ADMIN',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: existing?.nationId || 'benin',
        profileId,
        avatarUrl: existing?.avatarUrl || '',
        country: existing?.country || 'Bénin',
        city: existing?.city || 'Cotonou',
        bio: existing?.bio || 'Fondateur et Super-Administrateur des Jeux de Yony.',
        isSeededAccount: true,
        isSuperAdmin: true,
        createdAt: existing?.createdAt || new Date().toISOString(),
      };
      this.users.set(adminEmail, userRecord);
      this.adminClaimed = true;
      this.ensureSuperAdminProfile(userRecord);
    } else if (existing) {
      existing.isSuperAdmin = true;
      existing.role = 'ADMIN';
      existing.status = 'ACTIVE';
      existing.approvalStatus = 'APPROVED';
      if (existing.passwordHash) {
        this.adminClaimed = true;
      }
    }
  }

  private ensureSuperAdminProfile(user: ServerUserRecord) {
    const profileId = user.profileId || 'prof-superadmin-akim';
    if (!this.profiles.some((p) => p.id === profileId)) {
      this.profiles.unshift({
        id: profileId,
        slug: 'akim-nonvide',
        name: user.name,
        firstName: user.firstName,
        lastName: user.lastName,
        handle: '@akim.nonvide',
        nationId: user.nationId || 'benin',
        countryName: 'Bénin',
        countryFlag: '🇧🇯',
        city: user.city || 'Cotonou',
        role: 'ADMIN',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        avatarUrl: '',
        presentation: user.bio || 'Fondateur et Super-Administrateur des Jeux de Yony.',
        quote: 'Relier les cultures par l’excellence, la transparence et le dialogue.',
        parcours: [],
        participationsCount: 0,
        duosCount: 0,
        isSeededAccount: true,
        committeeApprovalsCount: COMMITTEE_VALIDATION_TARGET,
        committeeApprovalsTarget: COMMITTEE_VALIDATION_TARGET,
        createdAt: user.createdAt,
      });
    }
  }

  getAdminClaimStatus() {
    const adminEmail = DEFAULT_ADMIN_EMAIL.toLowerCase();
    const existing = this.users.get(adminEmail);
    const hasEnvPasscode = Boolean(process.env.ADMIN_PASSCODE?.trim());
    const alreadySet = this.adminClaimed || Boolean(existing?.passwordHash) || hasEnvPasscode;
    return {
      needsClaim: !alreadySet,
      adminEmail: DEFAULT_ADMIN_EMAIL,
      hasEnvPasscode,
    };
  }

  claimSuperAdmin(password: string, name?: string):
    | { ok: true; user: ServerUserRecord }
    | { ok: false; status: number; error: string } {
    const status = this.getAdminClaimStatus();
    if (!status.needsClaim) {
      return {
        ok: false,
        status: 409,
        error: 'Le compte Super-Administrateur est déjà activé. Veuillez vous connecter normalement.',
      };
    }
    const cleanPass = (password || '').trim();
    if (cleanPass.length < 8) {
      return {
        ok: false,
        status: 400,
        error: 'Choisissez un mot de passe d’administrateur d’au moins 8 caractères.',
      };
    }

    const adminEmail = DEFAULT_ADMIN_EMAIL.toLowerCase();
    const displayName = (name || 'Akim Nonvide').trim().slice(0, 80);
    const parts = displayName.split(/\s+/);
    const nowIso = new Date().toISOString();
    const userRecord: ServerUserRecord = {
      id: 'usr-superadmin-akim',
      email: adminEmail,
      passwordHash: hashPassword(cleanPass),
      name: displayName,
      firstName: parts[0] || 'Akim',
      lastName: parts.slice(1).join(' ') || 'Nonvide',
      role: 'ADMIN',
      status: 'ACTIVE',
      approvalStatus: 'APPROVED',
      track: 'NATION',
      nationId: 'benin',
      profileId: 'prof-superadmin-akim',
      avatarUrl: '',
      country: 'Bénin',
      city: 'Cotonou',
      bio: 'Fondateur et Super-Administrateur des Jeux de Yony.',
      isSeededAccount: true,
      isSuperAdmin: true,
      createdAt: nowIso,
    };

    this.users.set(adminEmail, userRecord);
    this.adminClaimed = true;
    this.ensureSuperAdminProfile(userRecord);
    this.savePersistedState();
    return { ok: true, user: userRecord };
  }

  private promoteMockEntitiesToRealAccounts() {
    const defaultPassHash = hashPassword(crypto.randomBytes(16).toString('hex'));
    const existingProfileIds = new Set(this.profiles.map((p) => p.id));
    const existingPubIds = new Set(this.publications.map((p) => p.id));

    // 1. Promouvoir les ambassadrices Amazones en profils réels si absentes
    for (const amb of this.ambassadors) {
      if (!existingProfileIds.has(amb.profileId)) {
        const nation = this.nations.find((n) => n.id === amb.countryId) || this.nations[0];
        const parts = amb.fullName.trim().split(/\s+/);
        this.profiles.push({
          id: amb.profileId,
          slug: slugifyEmailPart(amb.fullName),
          name: amb.fullName,
          firstName: parts[0] || amb.fullName,
          lastName: parts.slice(1).join(' '),
          handle: `@${slugifyEmailPart(amb.fullName)}`,
          nationId: nation.id,
          countryName: nation.name,
          countryFlag: nation.flag,
          city: nation.name,
          role: 'SPECIALIST',
          status: 'ACTIVE',
          approvalStatus: 'APPROVED',
          track: 'AMAZONES',
          avatarUrl: amb.portraitUrl,
          presentation: amb.shortBio,
          quote: amb.ambassadorRoleStatement,
          parcours: amb.parcoursAndAchievements.map((label, idx) => ({
            id: `par-${amb.id}-${idx}`,
            year: String(2022 + (idx % 4)),
            title: label,
            location: nation.name,
            description: amb.projectOrCommitment,
          })),
          participationsCount: amb.linkedPublicationIds.length || 1,
          duosCount: 0,
          isSeededAccount: true,
          committeeApprovalsCount: COMMITTEE_VALIDATION_TARGET,
          committeeApprovalsTarget: COMMITTEE_VALIDATION_TARGET,
          createdAt: amb.appointedAt,
        });
        existingProfileIds.add(amb.profileId);
      }
    }

    // 2. Promouvoir tous les protagonistes des Duos en vrais comptes + publications canoniques
    for (const duo of this.duos) {
      const pairs: Array<{ prot: CompetitionDuo['protagonistA']; nationId: string }> = [
        { prot: duo.protagonistA, nationId: duo.nationAId },
        { prot: duo.protagonistB, nationId: duo.nationBId },
      ];
      for (const { prot, nationId } of pairs) {
        const nation = this.nations.find((n) => n.id === nationId) || this.nations[0];
        if (!existingProfileIds.has(prot.id)) {
          const parts = prot.name.trim().split(/\s+/);
          this.profiles.push({
            id: prot.id,
            slug: prot.id,
            name: prot.name,
            firstName: prot.firstName || parts[0] || prot.name,
            lastName: parts.slice(1).join(' '),
            handle: `@${slugifyEmailPart(prot.name)}`,
            nationId: nation.id,
            countryName: nation.name,
            countryFlag: nation.flag,
            city: prot.territory || nation.name,
            role: 'SPECIALIST',
            status: 'ACTIVE',
            approvalStatus: 'APPROVED',
            track: 'NATION',
            categoryId: duo.categoryId,
            categoryLabel: duo.categoryLabel,
            avatarUrl: prot.photoUrl,
            presentation: prot.bio || `Représentant(e) de ${nation.name} en ${duo.categoryLabel}.`,
            quote: prot.quote || duo.sharedValueFormula,
            parcours: [],
            participationsCount: (prot.stories || []).length || 1,
            duosCount: 1,
            isSeededAccount: true,
            committeeApprovalsCount: COMMITTEE_VALIDATION_TARGET,
            committeeApprovalsTarget: COMMITTEE_VALIDATION_TARGET,
            createdAt: '2026-02-15T10:00:00Z',
          });
          existingProfileIds.add(prot.id);
        }

        const vidPubId = `pub-${prot.id}-vid`;
        if (!existingPubIds.has(vidPubId)) {
          this.publications.push({
            id: vidPubId,
            title: prot.stories?.[0]?.title || duo.sharedValue,
            nationId: nation.id,
            space: 'culture',
            categoryId: duo.categoryId,
            authorId: prot.id,
            authorName: prot.name,
            authorRole: 'SPECIALIST',
            mediaType: 'video',
            mediaUrl: prot.videoAvatarUrl || prot.videoPreviewUrl || '/sample.mp4',
            posterUrl: prot.photoUrl,
            synopsis: prot.bio || '',
            status: 'PUBLISHED',
            juryScoreAvg: duo.juryStats.overallScore,
            createdAt: '2026-03-01T10:00:00Z',
          });
          existingPubIds.add(vidPubId);
        }

        const imgPubId = `pub-${prot.id}-img`;
        if (!existingPubIds.has(imgPubId)) {
          this.publications.push({
            id: imgPubId,
            title: prot.name,
            nationId: nation.id,
            space: 'delegation',
            categoryId: duo.categoryId,
            authorId: prot.id,
            authorName: prot.name,
            authorRole: 'SPECIALIST',
            mediaType: 'image',
            mediaUrl: prot.photoUrl,
            posterUrl: prot.photoUrl,
            synopsis: prot.bio || '',
            status: 'PUBLISHED',
            juryScoreAvg: duo.juryStats.overallScore,
            createdAt: '2026-02-28T10:00:00Z',
          });
          existingPubIds.add(imgPubId);
        }
      }
    }

    // 3. Associer chaque profil réel à un enregistrement utilisateur réel
    const linkedProfileIds = new Set(
      Array.from(this.users.values())
        .map((u) => u.profileId)
        .filter(Boolean)
    );

    for (const profile of this.profiles) {
      if (linkedProfileIds.has(profile.id)) continue;
      let candidateEmail = `${slugifyEmailPart(profile.slug || profile.name)}@jeuxdeyony.org`;
      let counter = 1;
      while (this.users.has(candidateEmail)) {
        counter += 1;
        candidateEmail = `${slugifyEmailPart(profile.slug || profile.name)}.${counter}@jeuxdeyony.org`;
      }
      this.users.set(candidateEmail, {
        id: `usr-${profile.id}`,
        email: candidateEmail,
        passwordHash: defaultPassHash,
        name: profile.name,
        firstName: profile.firstName,
        lastName: profile.lastName,
        role: profile.role,
        status: profile.status,
        approvalStatus: profile.approvalStatus || 'APPROVED',
        track: profile.track || 'NATION',
        nationId: profile.nationId,
        categoryId: profile.categoryId,
        profileId: profile.id,
        avatarUrl: profile.avatarUrl,
        country: profile.countryName,
        city: profile.city,
        bio: profile.presentation,
        isSeededAccount: true,
        createdAt: profile.createdAt || '2026-01-10T09:00:00Z',
      });
      linkedProfileIds.add(profile.id);
    }
  }

  private seedInitialNotifications() {
    const byRank = [...this.nations].sort((a, b) => a.stats.rank - b.stats.rank);
    const liberatedList = this.amazones.filter((a) => a.liberationStatus === 'LIBERATED');
    const items: CompetitionNotification[] = [];

    const firstLib = liberatedList[0];
    if (firstLib) {
      const n = this.nations.find((x) => x.id === firstLib.linkedNationId);
      items.push({
        id: `notif-init-amz-${firstLib.id}`,
        kind: 'AMAZONE_LIBERATED',
        title: `${n?.flag || '👑'} ${n?.name || firstLib.linkedNationName} a libéré une Amazone`,
        description: `La valeur « ${firstLib.value} » est désormais libérée grâce à la progression de la délégation.`,
        nationId: firstLib.linkedNationId,
        nationFlag: n?.flag,
        nationName: n?.name || firstLib.linkedNationName,
        amazoneId: firstLib.id,
        amazoneValue: firstLib.value,
        deltaLabel: 'Amazone libérée',
        createdAt: new Date(Date.now() - 1000 * 60 * 35).toISOString(),
      });
    }

    if (byRank[0]) {
      items.push({
        id: `notif-init-seeds-1`,
        kind: 'SEEDS',
        title: `${byRank[0].flag} ${byRank[0].name} a gagné 48 graines`,
        description: `Progression portée à ${byRank[0].stats.points.toLocaleString('fr-FR')} points (#${byRank[0].stats.rank} au classement).`,
        nationId: byRank[0].id,
        nationFlag: byRank[0].flag,
        nationName: byRank[0].name,
        deltaLabel: '+48 graines',
        createdAt: new Date(Date.now() - 1000 * 60 * 95).toISOString(),
      });
    }

    const secondLib = liberatedList[1];
    if (secondLib) {
      const n = this.nations.find((x) => x.id === secondLib.linkedNationId);
      items.push({
        id: `notif-init-amz-${secondLib.id}`,
        kind: 'AMAZONE_LIBERATED',
        title: `${n?.flag || '👑'} ${n?.name || secondLib.linkedNationName} a libéré « ${secondLib.value} »`,
        description: `Les quatre Ikin sacrés se sont alignés pour libérer cette figure symbolique.`,
        nationId: secondLib.linkedNationId,
        nationFlag: n?.flag,
        nationName: n?.name || secondLib.linkedNationName,
        amazoneId: secondLib.id,
        amazoneValue: secondLib.value,
        deltaLabel: '4 Ikin validés',
        createdAt: new Date(Date.now() - 1000 * 60 * 180).toISOString(),
      });
    }

    if (byRank[1]) {
      items.push({
        id: `notif-init-seeds-2`,
        kind: 'SEEDS',
        title: `${byRank[1].flag} ${byRank[1].name} a gagné 36 graines`,
        description: `Forte résonance du jury sur les derniers Duos (${byRank[1].stats.points.toLocaleString('fr-FR')} pts).`,
        nationId: byRank[1].id,
        nationFlag: byRank[1].flag,
        nationName: byRank[1].name,
        deltaLabel: '+36 graines',
        createdAt: new Date(Date.now() - 1000 * 60 * 300).toISOString(),
      });
    }

    if (byRank[2]) {
      items.push({
        id: `notif-init-rank-3`,
        kind: 'RANKING',
        title: `${byRank[2].flag} ${byRank[2].name} rejoint le top 3`,
        description: `${byRank[2].stats.liberatedAmazonesCount} Amazones libérées et ${byRank[2].stats.creationsCount} créations publiées.`,
        nationId: byRank[2].id,
        nationFlag: byRank[2].flag,
        nationName: byRank[2].name,
        deltaLabel: `#${byRank[2].stats.rank}`,
        createdAt: new Date(Date.now() - 1000 * 60 * 520).toISOString(),
      });
    }

    this.notifications = items;
  }

  getNotifications(actor?: ServerUserRecord | null): CompetitionNotification[] {
    const isAdminOrMod =
      actor &&
      actor.status === 'ACTIVE' &&
      (actor.role === 'ADMIN' || actor.role === 'ANIMATOR' || actor.role === 'MODERATOR');
    return this.notifications.filter((n) => {
      if (n.kind === 'NEW_APPLICATION') {
        if (!isAdminOrMod) return false;
        if (actor!.role === 'ADMIN') return true;
        return !n.nationId || n.nationId === actor!.nationId;
      }
      if (n.kind === 'APPLICATION_DECISION') {
        if (!actor) return false;
        if (isAdminOrMod && (actor.role === 'ADMIN' || n.nationId === actor.nationId)) return true;
        return n.profileId === actor.profileId;
      }
      return true;
    });
  }

  private seedUsers() {
    const defaultPassHash = hashPassword('yony2026');
    const seeds: Array<Omit<ServerUserRecord, 'passwordHash'>> = [
      {
        id: 'usr-jury-koffi',
        email: 'jure.benin@jeuxdeyony.org',
        name: 'Koffi Mensah',
        firstName: 'Koffi',
        lastName: 'Mensah',
        role: 'JURY',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: 'benin',
        profileId: 'prof-jure-koffi',
        avatarUrl: '/assets/images/koffi_portonovo_1792933660999.jpg',
        country: 'Bénin',
        city: 'Porto-Novo',
        bio: 'Membre du Jury officiel (80 jurés du Bénin).',
        isSeededAccount: true,
      },
      {
        id: 'usr-spec-sika',
        email: 'specialiste.benin@jeuxdeyony.org',
        name: 'Sika Dossou',
        firstName: 'Sika',
        lastName: 'Dossou',
        role: 'SPECIALIST',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: 'benin',
        categoryId: 'artisanat',
        profileId: 'prof-sika-dossou',
        avatarUrl: '/assets/images/sika_tisserande_1792933605542.jpg',
        country: 'Bénin',
        city: 'Ganvié',
        bio: 'Spécialiste accréditée — Artisanat.',
        isSeededAccount: true,
      },
      {
        id: 'usr-spec-inactif',
        email: 'inactif.gabon@jeuxdeyony.org',
        name: 'Moussa Diop',
        firstName: 'Moussa',
        lastName: 'Diop',
        role: 'SPECIALIST',
        status: 'INACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: 'gabon',
        categoryId: 'musique',
        profileId: 'prof-inactif-moussa',
        avatarUrl: '/assets/images/koffi_tisserand_1792933625628.jpg',
        country: 'Gabon',
        city: 'Libreville',
        bio: 'Profil inactif (archives publiques accessibles, permissions suspendues).',
        isSeededAccount: true,
      },
      {
        id: 'usr-anim-claire',
        email: 'animateur.maroc@jeuxdeyony.org',
        name: 'Claire Moreau',
        firstName: 'Claire',
        lastName: 'Moreau',
        role: 'ANIMATOR',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: 'maroc',
        profileId: 'prof-animateur-claire',
        avatarUrl: '/assets/images/senami_architecte_1792933801804.jpg',
        country: 'Maroc',
        city: 'Casablanca',
        bio: 'Administratrice nationale de la délégation Maroc.',
        isSeededAccount: true,
      },
      {
        id: 'usr-mod-fagnon',
        email: 'moderateur.benin@jeuxdeyony.org',
        name: 'Fagnon Agossa',
        firstName: 'Fagnon',
        lastName: 'Agossa',
        role: 'MODERATOR',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: 'benin',
        profileId: 'prof-mod-fagnon',
        avatarUrl: '/assets/images/fagnon_agronome_1792933698985.jpg',
        country: 'Bénin',
        city: 'Parakou',
        bio: 'Modérateur national du Bénin.',
        isSeededAccount: true,
      },
      {
        id: 'usr-org-biosolaire',
        email: 'sponsor.biosolaire@jeuxdeyony.org',
        name: 'Bio Solaire Bénin',
        firstName: 'Bio Solaire',
        lastName: 'Bénin',
        role: 'ORGANIZATION',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: 'benin',
        organizationId: 'org-biosolaire',
        avatarUrl: '/assets/images/bio_solaire_1792933744556.jpg',
        country: 'Bénin',
        city: 'Cotonou',
        bio: 'Organisation partenaire & sponsor officiel.',
        isSeededAccount: true,
      },
      {
        id: 'usr-public-visiteur',
        email: 'public@jeuxdeyony.org',
        name: 'Clara Dupont',
        firstName: 'Clara',
        lastName: 'Dupont',
        role: 'PUBLIC',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: 'etats-unis',
        avatarUrl: '/assets/images/amara_andine_1792933642777.jpg',
        country: 'États-Unis',
        city: 'New York',
        bio: 'Spectatrice passionnée des Jeux de Yony.',
        isSeededAccount: true,
      },
      {
        id: 'usr-admin-romeo',
        email: 'admin@jeuxdeyony.org',
        name: 'Roméo Nonvide',
        firstName: 'Roméo',
        lastName: 'Nonvide',
        role: 'ADMIN',
        status: 'ACTIVE',
        approvalStatus: 'APPROVED',
        track: 'NATION',
        nationId: 'benin',
        profileId: 'prof-admin-romeo',
        avatarUrl: '/assets/images/romeo_storyteller_1792933587573.jpg',
        country: 'Bénin',
        city: 'Cotonou',
        bio: 'Directeur général des Jeux de Yony.',
        isSeededAccount: true,
      },
    ];

    for (const s of seeds) {
      this.users.set(s.email, { ...s, passwordHash: defaultPassHash });
    }
  }

  getDemoAccountsSummary() {
    const featuredIds = new Set([
      'usr-jury-koffi',
      'usr-spec-sika',
      'usr-spec-inactif',
      'usr-anim-claire',
      'usr-mod-fagnon',
      'usr-org-biosolaire',
      'usr-public-visiteur',
      'usr-admin-romeo',
    ]);
    return Array.from(this.users.values())
      .filter((u) => featuredIds.has(u.id))
      .map((u) => {
        const nation = this.nations.find((n) => n.id === u.nationId);
        return {
          email: u.email,
          label: u.name,
          role: u.role,
          status: u.status,
          nationName: nation?.name || 'International',
        };
      });
  }

  findUserById(userId: string): ServerUserRecord | null {
    for (const u of this.users.values()) {
      if (u.id === userId) return u;
    }
    return null;
  }

  authenticateUser(email: string, password: string): ServerUserRecord | null {
    const clean = email.trim().toLowerCase();
    const user = this.users.get(clean);
    if (!user) return null;
    if (!verifyPassword(password, user.passwordHash)) return null;
    return user;
  }

  async registerCandidate(
    input: Partial<RegisterPayload>
  ): Promise<{ user?: ServerUserRecord; application?: MembershipApplication; error?: string; status?: number }> {
    const cleanEmail = (input.email || '').trim().toLowerCase();
    if (!cleanEmail || !isValidEmail(cleanEmail)) {
      return { error: 'Veuillez renseigner une adresse e-mail valide.', status: 400 };
    }
    if (!input.password || input.password.length < 6) {
      return { error: 'Le mot de passe doit contenir au moins 6 caractères.', status: 400 };
    }
    if (this.users.has(cleanEmail)) {
      return { error: 'Un compte existe déjà avec cette adresse e-mail.', status: 409 };
    }

    const cleanName = (input.name || cleanEmail.split('@')[0]).trim().slice(0, 80);
    if (cleanName.length < 2) {
      return { error: 'Veuillez indiquer votre nom complet.', status: 400 };
    }

    const parts = cleanName.split(/\s+/);
    const track: AffiliationTrack = input.track === 'AMAZONES' ? 'AMAZONES' : 'NATION';
    const nation = this.nations.find((n) => n.id === input.nationId) || this.nations[0];
    const city = (input.city || '').trim().slice(0, 80) || nation.name;
    const bio = (input.bio || '').trim().slice(0, 800);
    const motivation = (input.motivation || '').trim().slice(0, 1000);
    const socialLinks = sanitizeSocialLinks(input.socialLinks);

    const allowedSpaces: ParticipationSpace[] = ['delegation', 'culture', 'sponsors', 'projets', 'admin'];
    const requestedSpace: ParticipationSpace =
      input.requestedSpace && allowedSpaces.includes(input.requestedSpace)
        ? input.requestedSpace
        : 'culture';

    // Sécurité : empêcher toute demande de rôle ADMIN global lors d'une inscription publique
    const allowedRequestedRoles: CompetitionRole[] = ['SPECIALIST', 'JURY', 'ANIMATOR', 'ORGANIZATION', 'PUBLIC'];
    const requestedRole: CompetitionRole =
      input.requestedRole && allowedRequestedRoles.includes(input.requestedRole)
        ? input.requestedRole
        : requestedSpace === 'sponsors'
          ? 'ORGANIZATION'
          : requestedSpace === 'admin'
            ? 'ANIMATOR'
            : 'SPECIALIST';

    const categoryObj = input.categoryId
      ? SPECIALIST_CATEGORIES.find((c) => c.id === input.categoryId)
      : undefined;

    const nowIso = new Date().toISOString();
    const uid = `usr-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
    const profileId = `prof-user-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
    const appId = `app-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
    const handleBase = slugifyEmailPart(cleanName);

    // Tous les nouveaux inscrits démarrent strictement en PUBLIC / INACTIVE / PENDING
    // jusqu'à validation explicite par l'administration.
    const newUser: ServerUserRecord = {
      id: uid,
      email: cleanEmail,
      passwordHash: hashPassword(input.password),
      name: cleanName,
      firstName: parts[0] || cleanName,
      lastName: parts.slice(1).join(' '),
      role: 'PUBLIC',
      status: 'INACTIVE',
      approvalStatus: 'PENDING',
      track,
      nationId: nation.id,
      categoryId: categoryObj?.id,
      profileId,
      avatarUrl: '', // Aucune fausse photo stock pour un nouveau compte
      country: nation.name,
      city,
      bio,
      motivation,
      socialLinks,
      requestedRole,
      requestedSpace,
      isSeededAccount: false,
      createdAt: nowIso,
    };

    // Profil public réellement VIDE (0 publication)
    const emptyProfile: IndividualProfile = {
      id: profileId,
      slug: `${handleBase}-${crypto.randomBytes(2).toString('hex')}`,
      name: cleanName,
      firstName: parts[0] || cleanName,
      lastName: parts.slice(1).join(' '),
      handle: `@${handleBase}`,
      nationId: nation.id,
      countryName: nation.name,
      countryFlag: nation.flag,
      city,
      role: 'PUBLIC',
      status: 'INACTIVE',
      approvalStatus: 'PENDING',
      track,
      categoryId: categoryObj?.id,
      categoryLabel: categoryObj?.label,
      avatarUrl: '',
      presentation: bio,
      quote: '',
      motivation,
      socialLinks,
      requestedRole,
      requestedSpace,
      parcours: [],
      participationsCount: 0,
      duosCount: 0,
      isSeededAccount: false,
      committeeApprovalsCount: 0,
      committeeApprovalsTarget: COMMITTEE_VALIDATION_TARGET,
      createdAt: nowIso,
      hasPublications: false,
    };

    const application: MembershipApplication = {
      id: appId,
      userId: uid,
      profileId,
      fullName: cleanName,
      email: cleanEmail,
      city,
      track,
      nationId: nation.id,
      nationName: nation.name,
      nationFlag: nation.flag,
      requestedSpace,
      requestedRole,
      categoryId: categoryObj?.id,
      categoryLabel: categoryObj?.label,
      bio,
      motivation,
      socialLinks,
      approvalStatus: 'PENDING',
      committeeVotes: [],
      committeeTarget: COMMITTEE_VALIDATION_TARGET,
      createdAt: nowIso,
    };

    this.users.set(cleanEmail, newUser);
    this.profiles.unshift(emptyProfile);
    this.applications.unshift(application);

    // Notification interne destinée uniquement à l'administration (sans e-mail privé exposé)
    this.notifications.unshift({
      id: `notif-app-${appId}`,
      kind: 'NEW_APPLICATION',
      title: `Nouvelle candidature : ${cleanName}`,
      description:
        track === 'AMAZONES'
          ? `Demande à rejoindre le Cercle des 360 Amazones (${nation.name}).`
          : `Demande à représenter ${nation.flag} ${nation.name} (${requestedSpace}).`,
      nationId: nation.id,
      nationFlag: nation.flag,
      nationName: nation.name,
      applicationId: appId,
      profileId,
      deltaLabel: 'À valider',
      createdAt: nowIso,
    });

    // Enregistrement + envoi éventuel (Resend) des e-mails de notification
    const [adminMail, receiptMail] = await Promise.all([
      sendNewApplicationAdminEmail(application),
      sendApplicantReceiptEmail(application),
    ]);
    this.emailNotifications.unshift(adminMail, receiptMail);

    this.savePersistedState();
    return { user: newUser, application };
  }

  private assertCanAdmin(actor: ServerUserRecord | null, nationId?: string):
    | { ok: true }
    | { ok: false; status: number; error: string } {
    if (!actor) {
      return { ok: false, status: 401, error: 'Authentification requise.' };
    }
    if (actor.status !== 'ACTIVE') {
      return { ok: false, status: 403, error: 'Compte administrateur inactif.' };
    }
    if (actor.role === 'ADMIN' || actor.isSuperAdmin) {
      return { ok: true };
    }
    if (
      (actor.role === 'ANIMATOR' || actor.role === 'MODERATOR') &&
      nationId &&
      actor.nationId === nationId
    ) {
      return { ok: true };
    }
    if ((actor.role === 'ANIMATOR' || actor.role === 'MODERATOR') && !nationId) {
      return { ok: true };
    }
    return {
      ok: false,
      status: 403,
      error: 'Accès réservé au Super-Administrateur ou aux administrateurs de nation.',
    };
  }

  getAdminOverview(actor: ServerUserRecord | null):
    | { ok: true; stats: AdminOverviewStats }
    | { ok: false; status: number; error: string } {
    const auth = this.assertCanAdmin(actor);
    if (auth.ok === false) return { ok: false, status: auth.status, error: auth.error };

    const isGlobal = actor!.role === 'ADMIN' || actor!.isSuperAdmin;
    const scopedApps = isGlobal
      ? this.applications
      : this.applications.filter((a) => a.nationId === actor!.nationId);

    const allProfiles = isGlobal
      ? this.profiles
      : this.profiles.filter((p) => p.nationId === actor!.nationId);

    return {
      ok: true,
      stats: {
        pendingCount: scopedApps.filter((a) => a.approvalStatus === 'PENDING').length,
        approvedCount: scopedApps.filter((a) => a.approvalStatus === 'APPROVED').length,
        rejectedCount: scopedApps.filter((a) => a.approvalStatus === 'REJECTED').length,
        totalAccounts: allProfiles.length,
        seededAccounts: allProfiles.filter((p) => p.isSeededAccount !== false).length,
        newAccounts: allProfiles.filter((p) => p.isSeededAccount === false).length,
        emailsSentCount: this.emailNotifications.length,
        emailDeliveryConfigured: isLiveEmailConfigured(),
        adminEmail: getAdminNotificationEmail(),
      },
    };
  }

  listApplications(
    actor: ServerUserRecord | null,
    filters?: { status?: string; track?: string; nationId?: string; q?: string }
  ):
    | { ok: true; applications: MembershipApplication[] }
    | { ok: false; status: number; error: string } {
    const auth = this.assertCanAdmin(actor);
    if (auth.ok === false) return { ok: false, status: auth.status, error: auth.error };

    const isGlobal = actor!.role === 'ADMIN' || actor!.isSuperAdmin;
    let list = isGlobal
      ? [...this.applications]
      : this.applications.filter((a) => a.nationId === actor!.nationId);

    if (filters?.status && filters.status !== 'ALL') {
      list = list.filter((a) => a.approvalStatus === filters.status);
    }
    if (filters?.track && filters.track !== 'ALL') {
      list = list.filter((a) => a.track === filters.track);
    }
    if (filters?.nationId && filters.nationId !== 'ALL') {
      list = list.filter((a) => a.nationId === filters.nationId);
    }
    if (filters?.q?.trim()) {
      const q = normalizeSearchText(filters.q);
      list = list.filter(
        (a) =>
          matchesSearch(a.fullName, q) ||
          matchesSearch(a.email, q) ||
          matchesSearch(a.nationName, q) ||
          matchesSearch(a.nationId, q) ||
          matchesSearch(a.city, q) ||
          matchesSearch(a.categoryLabel, q) ||
          matchesSearch(a.bio, q)
      );
    }

    return { ok: true, applications: list };
  }

  async reviewApplication(
    actor: ServerUserRecord | null,
    applicationId: string,
    input: {
      decision: ApprovalStatus;
      assignedRole?: CompetitionRole;
      adminNote?: string;
    }
  ): Promise<
    | { ok: true; application: MembershipApplication }
    | { ok: false; status: number; error: string }
  > {
    const appRecord = this.applications.find((a) => a.id === applicationId);
    if (!appRecord) {
      return { ok: false, status: 404, error: 'Candidature introuvable.' };
    }

    const auth = this.assertCanAdmin(actor, appRecord.nationId);
    if (auth.ok === false) return { ok: false, status: auth.status, error: auth.error };

    const allowedDecisions: ApprovalStatus[] = ['APPROVED', 'REJECTED', 'PENDING'];
    if (!allowedDecisions.includes(input.decision)) {
      return { ok: false, status: 400, error: 'Décision invalide.' };
    }

    const isGlobal = actor!.role === 'ADMIN' || actor!.isSuperAdmin;
    const allowedAssignRoles: CompetitionRole[] = isGlobal
      ? ['SPECIALIST', 'JURY', 'ANIMATOR', 'MODERATOR', 'ORGANIZATION', 'PUBLIC', 'ADMIN']
      : ['SPECIALIST', 'JURY', 'ORGANIZATION', 'PUBLIC'];
    const finalRole: CompetitionRole =
      input.decision === 'APPROVED'
        ? input.assignedRole && allowedAssignRoles.includes(input.assignedRole)
          ? input.assignedRole
          : appRecord.requestedRole === 'ADMIN'
            ? 'ANIMATOR'
            : appRecord.requestedRole
        : 'PUBLIC';

    const note = (input.adminNote || '').trim().slice(0, 600);
    const nowIso = new Date().toISOString();

    appRecord.approvalStatus = input.decision;
    appRecord.assignedRole = input.decision === 'APPROVED' ? finalRole : undefined;
    appRecord.adminNote = note || appRecord.adminNote;
    appRecord.reviewedBy = actor!.name;
    appRecord.reviewedAt = nowIso;

    if (input.decision === 'APPROVED' || input.decision === 'REJECTED') {
      const existingVoteIdx = appRecord.committeeVotes.findIndex((v) => v.voterId === actor!.id);
      const voteEntry: CommitteeVoteEntry = {
        voterId: actor!.id,
        voterName: actor!.name,
        voterRole: actor!.role,
        decision: input.decision,
        note: note || undefined,
        votedAt: nowIso,
      };
      if (existingVoteIdx >= 0) {
        appRecord.committeeVotes[existingVoteIdx] = voteEntry;
      } else {
        appRecord.committeeVotes.push(voteEntry);
      }
    }

    // Synchroniser l'utilisateur et le profil
    const user = this.findUserById(appRecord.userId);
    const profile = this.profiles.find((p) => p.id === appRecord.profileId);

    const approvalsCount = appRecord.committeeVotes.filter((v) => v.decision === 'APPROVED').length;
    const nextStatus: MemberStatus = input.decision === 'APPROVED' ? 'ACTIVE' : 'INACTIVE';

    if (user) {
      user.role = input.decision === 'APPROVED' ? finalRole : 'PUBLIC';
      user.status = nextStatus;
      user.approvalStatus = input.decision;
    }

    if (profile) {
      profile.role = input.decision === 'APPROVED' ? finalRole : 'PUBLIC';
      profile.status = nextStatus;
      profile.approvalStatus = input.decision;
      profile.committeeApprovalsCount =
        input.decision === 'APPROVED'
          ? Math.max(approvalsCount, isGlobal ? 1 : approvalsCount)
          : approvalsCount;
    }

    // Notifier dans l'app
    if (input.decision === 'APPROVED' || input.decision === 'REJECTED') {
      this.notifications.unshift({
        id: `notif-dec-${appRecord.id}-${Date.now().toString(36)}`,
        kind: 'APPLICATION_DECISION',
        title:
          input.decision === 'APPROVED'
            ? `Candidature validée : ${appRecord.fullName}`
            : `Candidature refusée : ${appRecord.fullName}`,
        description:
          input.decision === 'APPROVED'
            ? `Accès activé pour ${appRecord.nationFlag} ${appRecord.nationName} (${finalRole}).`
            : `La demande pour ${appRecord.nationFlag} ${appRecord.nationName} n’a pas été retenue.`,
        nationId: appRecord.nationId,
        nationFlag: appRecord.nationFlag,
        nationName: appRecord.nationName,
        applicationId: appRecord.id,
        profileId: appRecord.profileId,
        deltaLabel: input.decision === 'APPROVED' ? 'Validé' : 'Refusé',
        createdAt: nowIso,
      });

      const decisionEmail = await sendApplicationDecisionEmail(appRecord, input.decision, note);
      this.emailNotifications.unshift(decisionEmail);
    }

    this.savePersistedState();
    return { ok: true, application: appRecord };
  }

  listEmailNotifications(actor: ServerUserRecord | null):
    | { ok: true; emails: EmailNotificationRecord[]; emailDeliveryConfigured: boolean; adminEmail: string }
    | { ok: false; status: number; error: string } {
    if (!actor || actor.status !== 'ACTIVE' || !(actor.role === 'ADMIN' || actor.isSuperAdmin)) {
      return { ok: false, status: 403, error: 'Boîte d’envoi réservée au Super-Administrateur.' };
    }
    return {
      ok: true,
      emails: this.emailNotifications,
      emailDeliveryConfigured: isLiveEmailConfigured(),
      adminEmail: getAdminNotificationEmail(),
    };
  }

  updateOwnProfile(
    actor: ServerUserRecord | null,
    input: {
      name?: string;
      city?: string;
      bio?: string;
      motivation?: string;
      socialLinks?: SocialLinks;
      avatarUrl?: string;
    }
  ):
    | { ok: true; user: ServerUserRecord; profile: IndividualProfile | null }
    | { ok: false; status: number; error: string } {
    if (!actor) return { ok: false, status: 401, error: 'Authentification requise.' };

    const cleanName = typeof input.name === 'string' ? input.name.trim().slice(0, 80) : undefined;
    const cleanCity = typeof input.city === 'string' ? input.city.trim().slice(0, 80) : undefined;
    const cleanBio = typeof input.bio === 'string' ? input.bio.trim().slice(0, 800) : undefined;
    const cleanMotivation =
      typeof input.motivation === 'string' ? input.motivation.trim().slice(0, 1000) : undefined;
    const cleanSocials = input.socialLinks ? sanitizeSocialLinks(input.socialLinks) : undefined;
    const cleanAvatar =
      typeof input.avatarUrl === 'string'
        ? input.avatarUrl.trim().startsWith('/')
          ? input.avatarUrl.trim().slice(0, 300)
          : sanitizeExternalUrl(input.avatarUrl) || ''
        : undefined;

    if (cleanName && cleanName.length >= 2) {
      actor.name = cleanName;
      const parts = cleanName.split(/\s+/);
      actor.firstName = parts[0] || cleanName;
      actor.lastName = parts.slice(1).join(' ');
    }
    if (cleanCity !== undefined) actor.city = cleanCity;
    if (cleanBio !== undefined) actor.bio = cleanBio;
    if (cleanMotivation !== undefined) actor.motivation = cleanMotivation;
    if (cleanSocials !== undefined) actor.socialLinks = cleanSocials;
    if (cleanAvatar !== undefined) actor.avatarUrl = cleanAvatar;

    const profile = actor.profileId
      ? this.profiles.find((p) => p.id === actor.profileId) || null
      : null;
    if (profile) {
      if (cleanName && cleanName.length >= 2) {
        profile.name = actor.name;
        profile.firstName = actor.firstName;
        profile.lastName = actor.lastName;
      }
      if (cleanCity !== undefined) profile.city = cleanCity;
      if (cleanBio !== undefined) profile.presentation = cleanBio;
      if (cleanMotivation !== undefined) profile.motivation = cleanMotivation;
      if (cleanSocials !== undefined) profile.socialLinks = cleanSocials;
      if (cleanAvatar !== undefined) profile.avatarUrl = cleanAvatar;
    }

    this.savePersistedState();
    return { ok: true, user: actor, profile };
  }

  getPublicMembersDirectory(filters?: {
    track?: string;
    nationId?: string;
    origin?: 'ALL' | 'SEEDED' | 'NEW';
    q?: string;
  }): CommunityMemberSummary[] {
    const pubCounts = new Map<string, number>();
    for (const pub of this.publications) {
      if (pub.status !== 'PUBLISHED') continue;
      pubCounts.set(pub.authorId, (pubCounts.get(pub.authorId) || 0) + 1);
    }

    let items: CommunityMemberSummary[] = this.profiles.map((p) => ({
      id: p.id,
      profileId: p.id,
      name: p.name,
      handle: p.handle,
      avatarUrl: p.avatarUrl,
      role: p.role,
      status: p.status,
      approvalStatus: p.approvalStatus || 'APPROVED',
      track: p.track || 'NATION',
      nationId: p.nationId,
      countryName: p.countryName,
      countryFlag: p.countryFlag,
      city: p.city,
      categoryId: p.categoryId,
      categoryLabel: p.categoryLabel,
      requestedSpace: p.requestedSpace,
      isSeededAccount: p.isSeededAccount !== false,
      publicationsCount: pubCounts.get(p.id) || 0,
      createdAt: p.createdAt,
    }));

    if (filters?.track && filters.track !== 'ALL') {
      items = items.filter((m) => m.track === filters.track);
    }
    if (filters?.nationId && filters.nationId !== 'ALL') {
      items = items.filter((m) => m.nationId === filters.nationId);
    }
    if (filters?.origin === 'NEW') {
      items = items.filter((m) => !m.isSeededAccount);
    } else if (filters?.origin === 'SEEDED') {
      items = items.filter((m) => m.isSeededAccount);
    }
    if (filters?.q?.trim()) {
      const q = normalizeSearchText(filters.q);
      items = items.filter(
        (m) =>
          matchesSearch(m.name, q) ||
          matchesSearch(m.countryName, q) ||
          matchesSearch(m.nationId, q) ||
          matchesSearch(m.categoryLabel, q) ||
          matchesSearch(m.city, q)
      );
    }

    return items.sort((a, b) => {
      if (a.isSeededAccount !== b.isSeededAccount) {
        return a.isSeededAccount ? 1 : -1;
      }
      return a.name.localeCompare(b.name, 'fr');
    });
  }

  recomputeRankingsAndAmazones() {
    const sorted = [...this.nations].sort((a, b) => b.stats.points - a.stats.points);
    sorted.forEach((nation, index) => {
      nation.stats.rank = index + 1;
      const nationPubs = this.publications.filter(
        (p) => p.nationId === nation.id && p.status === 'PUBLISHED'
      );
      nation.stats.creationsCount = Math.max(nation.stats.creationsCount, nationPubs.length);
      nation.stats.duosCount = this.duos.filter(
        (d) => d.nationAId === nation.id || d.nationBId === nation.id
      ).length;
      nation.stats.liberatedAmazonesCount = computeAmazoneLiberationCount(nation.stats.points);
      nation.stats.progressionPercent = Math.min(
        100,
        Math.round((nation.stats.points / 2500) * 100)
      );
    });
    this.nations = sorted;

    const totalGlobalPoints = this.nations.reduce((sum, n) => sum + n.stats.points, 0);
    const globalLiberated = Math.min(
      DELEGATION_QUOTAS.totalAmazones,
      Math.max(48, Math.floor(totalGlobalPoints / 320))
    );

    const extraUnlocked = Math.max(0, globalLiberated - 48);

    this.amazones = this.amazones.map((a) => {
      const baseLiberated =
        a.number === 3 ||
        a.number === 5 ||
        a.number === 7 ||
        (a.number >= 8 && a.number <= 88 && a.number % 2 === 1);
      const dynamicLiberated =
        extraUnlocked > 0 && a.number > 88 && a.number <= 88 + extraUnlocked;
      const liberated = baseLiberated || dynamicLiberated;
      return {
        ...a,
        liberationStatus: liberated ? 'LIBERATED' : 'PENDING',
        liberatedAt: liberated
          ? a.liberatedAt || new Date().toISOString().split('T')[0]
          : undefined,
        sacredSeeds: computeSacredSeeds(a.number, liberated, totalGlobalPoints),
      };
    });
  }

  getNations(sort: 'rank' | 'random' = 'rank', search = ''): Nation[] {
    let list = [...this.nations];
    if (search.trim()) {
      const q = normalizeSearchText(search);
      list = list.filter(
        (n) =>
          matchesSearch(n.name, q) ||
          matchesSearch(n.slug, q) ||
          matchesSearch(n.continent, q) ||
          normalizeSearchText(n.code) === q
      );
    }
    if (sort === 'random') {
      return list.sort(() => Math.random() - 0.5);
    }
    return list.sort((a, b) => a.stats.rank - b.stats.rank);
  }

  getNationDetail(nationId: string): DelegationOverview | null {
    const nation = this.nations.find((n) => n.id === nationId || n.slug === nationId);
    if (!nation) return null;

    const pubs = this.publications.filter(
      (p) => p.nationId === nation.id && p.status === 'PUBLISHED'
    );
    const publicationsBySpace: Record<NationSpace, CanonicalPublication[]> = {
      delegation: pubs.filter((p) => p.space === 'delegation'),
      culture: pubs.filter((p) => p.space === 'culture'),
      sponsors: pubs.filter((p) => p.space === 'sponsors'),
      projets: pubs.filter((p) => p.space === 'projets'),
    };

    const members = this.profiles.filter((pr) => pr.nationId === nation.id);
    const organizations = this.organizations.filter(
      (org) => org.nationId === nation.id || org.partnerNationIds.includes(nation.id)
    );
    const duos = this.duos.filter(
      (d) => d.nationAId === nation.id || d.nationBId === nation.id
    );
    const liberatedAmazones = this.amazones.filter(
      (a) => a.linkedNationId === nation.id && a.liberationStatus === 'LIBERATED'
    );

    return {
      nation,
      publicationsBySpace,
      members,
      organizations,
      duos,
      liberatedAmazones,
    };
  }

  private enrichAmazone(amazone: Amazone): AmazoneCatalogEntry {
    const ambassador = amazone.ambassadorId
      ? this.ambassadors.find((amb) => amb.id === amazone.ambassadorId) || null
      : null;
    return {
      ...amazone,
      ambassador,
    };
  }

  getAmazones(
    filter: 'all' | 'WITH_AMBASSADOR' | 'LIBERATED' | 'PENDING' = 'all',
    search = ''
  ) {
    let entries = this.amazones.map((a) => this.enrichAmazone(a));

    if (filter === 'WITH_AMBASSADOR') {
      entries = entries.filter((e) => Boolean(e.ambassador));
    } else if (filter === 'LIBERATED' || filter === 'PENDING') {
      entries = entries.filter((e) => e.liberationStatus === filter);
    }

    if (search.trim()) {
      const q = normalizeSearchText(search);
      entries = entries.filter(
        (e) =>
          matchesSearch(e.name, q) ||
          matchesSearch(e.symbolicTitle, q) ||
          matchesSearch(e.value, q) ||
          matchesSearch(e.linkedNationName, q) ||
          matchesSearch(e.linkedNationId, q) ||
          matchesSearch(e.categoryLabel, q) ||
          (e.ambassador &&
            (matchesSearch(e.ambassador.fullName, q) ||
              matchesSearch(e.ambassador.countryName, q) ||
              matchesSearch(e.ambassador.countryId, q))) ||
          String(e.number) === q
      );
    }

    const liberatedCount = this.amazones.filter((a) => a.liberationStatus === 'LIBERATED').length;
    const ambassadorsCount = this.amazones.filter((a) => Boolean(a.ambassadorId)).length;

    return {
      items: entries,
      liberatedCount,
      ambassadorsCount,
      totalCount: this.amazones.length,
    };
  }

  getAmazoneDetail(idOrNumber: string): AmazoneDetail | null {
    const num = Number(idOrNumber);
    const amazone =
      this.amazones.find(
        (a) => a.id === idOrNumber || (!Number.isNaN(num) && a.number === num)
      ) || null;
    if (!amazone) return null;

    const ambassador = amazone.ambassadorId
      ? this.ambassadors.find((amb) => amb.id === amazone.ambassadorId) || null
      : null;
    const profile = ambassador
      ? this.profiles.find((p) => p.id === ambassador.profileId) || null
      : null;
    const publications = ambassador
      ? this.publications.filter(
          (pub) =>
            pub.status === 'PUBLISHED' &&
            (ambassador.linkedPublicationIds.includes(pub.id) ||
              pub.authorId === ambassador.profileId)
        )
      : [];
    const nationId = ambassador ? ambassador.countryId : amazone.linkedNationId;
    const nation = this.nations.find((n) => n.id === nationId) || null;

    return {
      amazone,
      ambassador,
      profile,
      publications,
      nation,
    };
  }

  assignAmazoneAmbassador(
    actor: ServerUserRecord | null,
    amazoneNumber: number,
    input: {
      profileId: string;
      shortBio?: string;
      projectOrCommitment?: string;
      ambassadorRoleStatement?: string;
      parcoursAndAchievements?: string[];
    }
  ):
    | { ok: true; detail: AmazoneDetail }
    | { ok: false; status: number; error: string } {
    if (!actor) {
      return { ok: false, status: 401, error: 'Authentification requise.' };
    }
    const amazone = this.amazones.find((a) => a.number === amazoneNumber);
    if (!amazone) {
      return { ok: false, status: 404, error: 'Amazone symbolique introuvable.' };
    }

    const canAssign =
      actor.status === 'ACTIVE' &&
      (actor.role === 'ADMIN' ||
        ((actor.role === 'MODERATOR' || actor.role === 'ANIMATOR') &&
          actor.nationId === amazone.linkedNationId));
    if (!canAssign) {
      return {
        ok: false,
        status: 403,
        error: 'Seuls l’administration ou les administrateurs nationaux actifs peuvent nommer une ambassadrice.',
      };
    }

    const profile = this.profiles.find((p) => p.id === input.profileId);
    if (!profile) {
      return { ok: false, status: 404, error: 'Profil individuel de l’ambassadrice introuvable.' };
    }

    const newAmb: AmazoneAmbassador = {
      id: `amb-${String(amazone.number).padStart(3, '0')}`,
      profileId: profile.id,
      fullName: profile.name,
      countryId: profile.nationId,
      countryName: profile.countryName,
      countryFlag: profile.countryFlag,
      portraitUrl: profile.avatarUrl,
      shortBio: input.shortBio?.trim() || profile.presentation,
      parcoursAndAchievements:
        input.parcoursAndAchievements && input.parcoursAndAchievements.length > 0
          ? input.parcoursAndAchievements
          : profile.parcours.map((p) => `${p.title} (${p.location}, ${p.year})`),
      projectOrCommitment:
        input.projectOrCommitment?.trim() ||
        `Engagement actif pour la discipline ${profile.categoryLabel || amazone.categoryLabel}.`,
      ambassadorRoleStatement:
        input.ambassadorRoleStatement?.trim() ||
        `Ambassadrice de la valeur « ${amazone.value} » durant les 360 jours de l’édition.`,
      assignedAmazoneNumber: amazone.number,
      appointedAt: new Date().toISOString().split('T')[0],
      linkedPublicationIds: this.publications
        .filter((pub) => pub.authorId === profile.id && pub.status === 'PUBLISHED')
        .map((pub) => pub.id),
    };

    this.ambassadors = [
      ...this.ambassadors.filter((a) => a.assignedAmazoneNumber !== amazone.number && a.id !== newAmb.id),
      newAmb,
    ];
    amazone.ambassadorId = newAmb.id;
    amazone.linkedNationId = profile.nationId;
    amazone.linkedNationName = profile.countryName;

    const detail = this.getAmazoneDetail(amazone.id);
    this.savePersistedState();
    return { ok: true, detail: detail! };
  }

  getDuosForUser(user: ServerUserRecord | null): CompetitionDuo[] {
    return this.duos.map((duo) => {
      const userVote = user
        ? this.juryVotes.get(`${duo.id}:${user.id}`) || null
        : null;
      return {
        ...duo,
        juryStats: {
          ...duo.juryStats,
          userVote: userVote
            ? {
                resonance: userVote.resonance,
                authenticity: userVote.authenticity,
                impact: userVote.impact,
                votedAt: userVote.votedAt,
              }
            : null,
        },
      };
    });
  }

  submitJuryVote(
    actor: ServerUserRecord | null,
    duoId: string,
    scores: { resonance: number; authenticity: number; impact: number }
  ): { ok: true; duo: CompetitionDuo; updatedNations: Nation[]; liberatedCount: number } | { ok: false; status: number; error: string } {
    const authActor: AuthActor | null = actor
      ? {
          id: actor.id,
          role: actor.role,
          status: actor.status,
          nationId: actor.nationId,
          categoryId: actor.categoryId,
        }
      : null;

    const verdict = canVoteOnDuo(authActor);
    if (!verdict.allowed) {
      return {
        ok: false,
        status: !actor ? 401 : 403,
        error: verdict.reason || 'Vote non autorisé.',
      };
    }

    const duo = this.duos.find((d) => d.id === duoId);
    if (!duo) {
      return { ok: false, status: 404, error: 'Duo introuvable.' };
    }

    const res = Number(scores.resonance);
    const auth = Number(scores.authenticity);
    const imp = Number(scores.impact);
    if ([res, auth, imp].some((v) => !Number.isFinite(v) || v < 0 || v > 100)) {
      return { ok: false, status: 400, error: 'Les scores doivent être compris entre 0 et 100.' };
    }

    const voteKey = `${duo.id}:${actor!.id}`;
    const isFirstVote = !this.juryVotes.has(voteKey);
    const ballot: JuryBallot = {
      juryUserId: actor!.id,
      duoId: duo.id,
      resonance: Math.round(res),
      authenticity: Math.round(auth),
      impact: Math.round(imp),
      votedAt: new Date().toISOString(),
    };
    this.juryVotes.set(voteKey, ballot);

    const duoBallots = Array.from(this.juryVotes.values()).filter((b) => b.duoId === duo.id);
    const baseWeight = 4;
    const sumR = duo.juryStats.resonanceAvg * baseWeight + duoBallots.reduce((s, b) => s + b.resonance, 0);
    const sumA = duo.juryStats.authenticityAvg * baseWeight + duoBallots.reduce((s, b) => s + b.authenticity, 0);
    const sumI = duo.juryStats.impactAvg * baseWeight + duoBallots.reduce((s, b) => s + b.impact, 0);
    const totalWeight = baseWeight + duoBallots.length;

    duo.juryStats = {
      resonanceAvg: Math.round(sumR / totalWeight),
      authenticityAvg: Math.round(sumA / totalWeight),
      impactAvg: Math.round(sumI / totalWeight),
      overallScore: Math.round((sumR + sumA + sumI) / (3 * totalWeight)),
      votesCount: duo.juryStats.votesCount + (isFirstVote ? 1 : 0),
      userVote: {
        resonance: ballot.resonance,
        authenticity: ballot.authenticity,
        impact: ballot.impact,
        votedAt: ballot.votedAt,
      },
    };

    if (isFirstVote) {
      const prevLiberated = new Set(
        this.amazones.filter((a) => a.liberationStatus === 'LIBERATED').map((a) => a.id)
      );
      const nA = this.nations.find((n) => n.id === duo.nationAId);
      const nB = this.nations.find((n) => n.id === duo.nationBId);
      const avg = (ballot.resonance + ballot.authenticity + ballot.impact) / 3;
      const gainA = Math.max(10, Math.round((100 - avg) * 0.45) + 12);
      const gainB = Math.max(10, Math.round(avg * 0.45) + 12);
      if (nA) nA.stats.points += gainA;
      if (nB) nB.stats.points += gainB;
      this.recomputeRankingsAndAmazones();

      const nowIso = new Date().toISOString();
      if (nA) {
        this.notifications.unshift({
          id: `notif-vote-a-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          kind: 'SEEDS',
          title: `${nA.flag} ${nA.name} a gagné ${gainA} graines`,
          description: `Vote du jury sur le Duo « ${duo.sharedValue} » (${nA.stats.points.toLocaleString('fr-FR')} pts).`,
          nationId: nA.id,
          nationFlag: nA.flag,
          nationName: nA.name,
          deltaLabel: `+${gainA} graines`,
          createdAt: nowIso,
        });
      }
      if (nB) {
        this.notifications.unshift({
          id: `notif-vote-b-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          kind: 'SEEDS',
          title: `${nB.flag} ${nB.name} a gagné ${gainB} graines`,
          description: `Vote du jury sur le Duo « ${duo.sharedValue} » (${nB.stats.points.toLocaleString('fr-FR')} pts).`,
          nationId: nB.id,
          nationFlag: nB.flag,
          nationName: nB.name,
          deltaLabel: `+${gainB} graines`,
          createdAt: nowIso,
        });
      }
      const newlyLiberated = this.amazones.filter(
        (a) => a.liberationStatus === 'LIBERATED' && !prevLiberated.has(a.id)
      );
      for (const amz of newlyLiberated) {
        const amzNation = this.nations.find((n) => n.id === amz.linkedNationId);
        this.notifications.unshift({
          id: `notif-lib-${amz.id}-${Date.now()}`,
          kind: 'AMAZONE_LIBERATED',
          title: `${amzNation?.flag || '👑'} ${amzNation?.name || amz.linkedNationName} a libéré « ${amz.value} »`,
          description: `Nouvelle Amazone libérée suite aux points remportés en compétition.`,
          nationId: amz.linkedNationId,
          nationFlag: amzNation?.flag,
          nationName: amzNation?.name || amz.linkedNationName,
          amazoneId: amz.id,
          amazoneValue: amz.value,
          deltaLabel: 'Amazone libérée',
          createdAt: nowIso,
        });
      }
    }

    this.savePersistedState();
    const liberatedCount = this.amazones.filter((a) => a.liberationStatus === 'LIBERATED').length;
    return {
      ok: true,
      duo,
      updatedNations: this.getNations('rank'),
      liberatedCount,
    };
  }

  createPublication(
    actor: ServerUserRecord | null,
    input: {
      title: string;
      nationId: string;
      space: NationSpace;
      categoryId?: string;
      organizationId?: string;
      mediaType?: 'video' | 'image';
      mediaUrl?: string;
      posterUrl?: string;
      synopsis: string;
      question?: string;
    }
  ): { ok: true; publication: CanonicalPublication } | { ok: false; status: number; error: string } {
    if (!actor) {
      return { ok: false, status: 401, error: 'Authentification requise.' };
    }

    const authActor: AuthActor = {
      id: actor.id,
      role: actor.role,
      status: actor.status,
      nationId: actor.nationId,
      categoryId: actor.categoryId,
      organizationId: actor.organizationId,
    };

    const nation = this.nations.find((n) => n.id === input.nationId) || this.nations.find((n) => n.id === actor.nationId);
    if (!nation) {
      return { ok: false, status: 404, error: 'Nation cible introuvable.' };
    }

    if (actor.role === 'SPECIALIST' && nation.delegation.specialistsActive > DELEGATION_QUOTAS.maxSpecialistsPerNation) {
      return { ok: false, status: 409, error: 'Quota de 256 spécialistes atteint pour cette nation.' };
    }

    const check = canPublishToNationSpace(authActor, nation.id, input.space, input.categoryId);
    if (!check.allowed) {
      return { ok: false, status: 403, error: check.reason || 'Publication non autorisée.' };
    }

    const title = (input.title || '').trim().slice(0, 140);
    const synopsis = (input.synopsis || '').trim().slice(0, 1200);
    if (!title || !synopsis) {
      return { ok: false, status: 400, error: 'Titre et présentation requis.' };
    }

    const safeMediaUrl =
      input.mediaUrl && input.mediaUrl.trim().startsWith('/')
        ? input.mediaUrl.trim().slice(0, 300)
        : sanitizeExternalUrl(input.mediaUrl) || '/assets/images/romeo_storyteller_1792933587573.jpg';
    const safePosterUrl =
      input.posterUrl && input.posterUrl.trim().startsWith('/')
        ? input.posterUrl.trim().slice(0, 300)
        : sanitizeExternalUrl(input.posterUrl) || safeMediaUrl;

    const category = SPECIALIST_CATEGORIES.find(
      (c) => c.id === (input.categoryId || actor.categoryId || 'conte')
    );
    const linkedOrgId =
      actor.role === 'ORGANIZATION'
        ? actor.organizationId || input.organizationId
        : input.organizationId;
    const org = linkedOrgId ? this.organizations.find((o) => o.id === linkedOrgId) : undefined;

    const newPub: CanonicalPublication = {
      id: `pub-${nation.code.toLowerCase()}-${Date.now()}`,
      title,
      nationId: nation.id,
      space: input.space,
      categoryId: category?.id || 'conte',
      authorId: actor.profileId || actor.id,
      authorName: actor.name,
      authorRole: actor.role,
      organizationId: org?.id,
      organizationName: org?.name,
      mediaType: input.mediaType === 'video' ? 'video' : 'image',
      mediaUrl: safeMediaUrl,
      posterUrl: safePosterUrl,
      synopsis,
      question: input.question?.trim().slice(0, 240) || undefined,
      status: 'PUBLISHED',
      juryScoreAvg: 85,
      createdAt: new Date().toISOString(),
    };

    this.publications.unshift(newPub);
    const authorProfile = actor.profileId
      ? this.profiles.find((p) => p.id === actor.profileId)
      : undefined;
    if (authorProfile) {
      authorProfile.participationsCount = (authorProfile.participationsCount || 0) + 1;
      authorProfile.hasPublications = true;
    }

    nation.stats.points += 15;
    nation.stats.creationsCount += 1;
    this.recomputeRankingsAndAmazones();
    this.notifications.unshift({
      id: `notif-pub-${newPub.id}`,
      kind: 'PUBLICATION',
      title: `${nation.flag} ${nation.name} · Nouvelle création publiée`,
      description: `« ${newPub.title} » apporte 15 graines à la délégation.`,
      nationId: nation.id,
      nationFlag: nation.flag,
      nationName: nation.name,
      deltaLabel: '+15 graines',
      createdAt: newPub.createdAt,
    });

    this.savePersistedState();
    return { ok: true, publication: newPub };
  }

  moderatePublication(
    actor: ServerUserRecord | null,
    pubId: string,
    status: PublicationStatus
  ): { ok: true; publication: CanonicalPublication } | { ok: false; status: number; error: string } {
    if (!actor) return { ok: false, status: 401, error: 'Authentification requise.' };
    const pub = this.publications.find((p) => p.id === pubId);
    if (!pub) return { ok: false, status: 404, error: 'Publication introuvable.' };

    const check = canModerateNation(
      { id: actor.id, role: actor.role, status: actor.status, nationId: actor.nationId },
      pub.nationId
    );
    if (!check.allowed) {
      return { ok: false, status: 403, error: check.reason || 'Modération refusée.' };
    }

    pub.status = status;
    this.recomputeRankingsAndAmazones();
    this.savePersistedState();
    return { ok: true, publication: pub };
  }

  updateMemberStatus(
    actor: ServerUserRecord | null,
    profileId: string,
    status: MemberStatus
  ): { ok: true; profile: IndividualProfile } | { ok: false; status: number; error: string } {
    if (!actor) return { ok: false, status: 401, error: 'Authentification requise.' };
    const profile = this.profiles.find((p) => p.id === profileId || p.slug === profileId);
    if (!profile) return { ok: false, status: 404, error: 'Profil introuvable.' };

    const check = canModerateNation(
      { id: actor.id, role: actor.role, status: actor.status, nationId: actor.nationId },
      profile.nationId
    );
    if (!check.allowed) {
      return { ok: false, status: 403, error: check.reason || 'Action refusée.' };
    }

    profile.status = status;
    for (const user of this.users.values()) {
      if (user.profileId === profile.id) {
        user.status = status;
      }
    }
    this.savePersistedState();
    return { ok: true, profile };
  }

  getIndividualProfile(profileId: string) {
    const profile =
      this.profiles.find((p) => p.id === profileId || p.slug === profileId) || null;
    if (!profile) return null;

    const nation = this.nations.find((n) => n.id === profile.nationId) || this.nations[0];
    const publications = this.publications.filter(
      (pub) => pub.authorId === profile.id && pub.status === 'PUBLISHED'
    );
    return {
      profile: {
        ...profile,
        hasPublications: publications.length > 0,
      },
      publications,
      nation,
    };
  }

  getOrganizationProfile(orgId: string) {
    const organization =
      this.organizations.find((o) => o.id === orgId || o.slug === orgId) || null;
    if (!organization) return null;
    const publications = this.publications.filter(
      (pub) => pub.organizationId === organization.id && pub.status === 'PUBLISHED'
    );
    const nations = this.nations.filter(
      (n) => n.id === organization.nationId || organization.partnerNationIds.includes(n.id)
    );
    return { organization, publications, nations };
  }
}

export const yonyStore = new YonyCompetitionStore();
