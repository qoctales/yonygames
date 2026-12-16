import crypto from 'crypto';
import {
  Amazone,
  AmazoneAmbassador,
  AmazoneCatalogEntry,
  AmazoneDetail,
  CanonicalPublication,
  CompetitionDuo,
  CompetitionNotification,
  CompetitionRole,
  DelegationOverview,
  IndividualProfile,
  MemberStatus,
  Nation,
  NationSpace,
  OrganizationProfile,
  PublicationStatus,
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
  DELEGATION_QUOTAS,
  SPECIALIST_CATEGORIES,
  canModerateNation,
  canPublishToNationSpace,
  canVoteOnDuo,
  computeAmazoneLiberationCount,
} from '../shared/competitionRules';

export interface ServerUserRecord {
  id: string;
  email: string;
  passwordHash: string;
  name: string;
  firstName: string;
  lastName: string;
  role: CompetitionRole;
  status: MemberStatus;
  nationId?: string;
  categoryId?: string;
  organizationId?: string;
  profileId?: string;
  avatarUrl?: string;
  country?: string;
  city?: string;
  bio?: string;
}

interface JuryBallot {
  juryUserId: string;
  duoId: string;
  resonance: number;
  authenticity: number;
  impact: number;
  votedAt: string;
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
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, keyHex] = parts;
  const derived = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(keyHex, 'hex');
  if (derived.length !== expected.length) return false;
  return crypto.timingSafeEqual(derived, expected);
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
  profiles: IndividualProfile[] = INITIAL_PROFILES.map((p) => ({ ...p, parcours: [...p.parcours] }));
  publications: CanonicalPublication[] = INITIAL_PUBLICATIONS.map((p) => ({ ...p }));
  duos: CompetitionDuo[] = [];
  juryVotes: Map<string, JuryBallot> = new Map(); // key: `${duoId}:${juryUserId}`
  users: Map<string, ServerUserRecord> = new Map(); // keyed by lowercase email
  notifications: CompetitionNotification[] = [];

  constructor() {
    this.amazones = buildAll360Amazones(this.nations, this.ambassadors);
    this.duos = buildCompetitionDuos(this.nations);
    this.seedUsers();
    this.recomputeRankingsAndAmazones();
    this.seedInitialNotifications();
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

    if (byRank[3]) {
      items.push({
        id: `notif-init-seeds-4`,
        kind: 'SEEDS',
        title: `${byRank[3].flag} ${byRank[3].name} a gagné 24 graines`,
        description: `Nouvelles créations et votes enregistrés pour la délégation.`,
        nationId: byRank[3].id,
        nationFlag: byRank[3].flag,
        nationName: byRank[3].name,
        deltaLabel: '+24 graines',
        createdAt: new Date(Date.now() - 1000 * 60 * 780).toISOString(),
      });
    }

    this.notifications = items;
  }

  getNotifications(): CompetitionNotification[] {
    return this.notifications;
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
        nationId: 'benin',
        profileId: 'prof-jure-koffi',
        avatarUrl: '/assets/images/koffi_portonovo_1792933660999.jpg',
        country: 'Bénin',
        city: 'Porto-Novo',
        bio: 'Membre du Jury officiel (80 jurés du Bénin).',
      },
      {
        id: 'usr-spec-sika',
        email: 'specialiste.benin@jeuxdeyony.org',
        name: 'Sika Dossou',
        firstName: 'Sika',
        lastName: 'Dossou',
        role: 'SPECIALIST',
        status: 'ACTIVE',
        nationId: 'benin',
        categoryId: 'artisanat',
        profileId: 'prof-sika-dossou',
        avatarUrl: '/assets/images/sika_tisserande_1792933605542.jpg',
        country: 'Bénin',
        city: 'Ganvié',
        bio: 'Spécialiste accréditée — Artisanat & Matières.',
      },
      {
        id: 'usr-spec-inactif',
        email: 'inactif.senegal@jeuxdeyony.org',
        name: 'Moussa Diop',
        firstName: 'Moussa',
        lastName: 'Diop',
        role: 'SPECIALIST',
        status: 'INACTIVE',
        nationId: 'senegal',
        categoryId: 'musique',
        profileId: 'prof-inactif-moussa',
        avatarUrl: '/assets/images/koffi_tisserand_1792933625628.jpg',
        country: 'Sénégal',
        city: 'Saint-Louis',
        bio: 'Profil inactif (archives publiques accessibles, permissions suspendues).',
      },
      {
        id: 'usr-anim-claire',
        email: 'animateur.france@jeuxdeyony.org',
        name: 'Claire Moreau',
        firstName: 'Claire',
        lastName: 'Moreau',
        role: 'ANIMATOR',
        status: 'ACTIVE',
        nationId: 'france',
        profileId: 'prof-animateur-claire',
        avatarUrl: '/assets/images/senami_architecte_1792933801804.jpg',
        country: 'France',
        city: 'Lyon',
        bio: 'Animatrice nationale de la délégation France.',
      },
      {
        id: 'usr-mod-fagnon',
        email: 'moderateur.benin@jeuxdeyony.org',
        name: 'Fagnon Agossa',
        firstName: 'Fagnon',
        lastName: 'Agossa',
        role: 'MODERATOR',
        status: 'ACTIVE',
        nationId: 'benin',
        profileId: 'prof-mod-fagnon',
        avatarUrl: '/assets/images/fagnon_agronome_1792933698985.jpg',
        country: 'Bénin',
        city: 'Parakou',
        bio: 'Modérateur national du Bénin.',
      },
      {
        id: 'usr-org-biosolaire',
        email: 'sponsor.biosolaire@jeuxdeyony.org',
        name: 'Bio Solaire Bénin',
        firstName: 'Bio Solaire',
        lastName: 'Bénin',
        role: 'ORGANIZATION',
        status: 'ACTIVE',
        nationId: 'benin',
        organizationId: 'org-biosolaire',
        avatarUrl: '/assets/images/bio_solaire_1792933744556.jpg',
        country: 'Bénin',
        city: 'Cotonou',
        bio: 'Organisation partenaire & sponsor officiel.',
      },
      {
        id: 'usr-public-visiteur',
        email: 'public@jeuxdeyony.org',
        name: 'Clara Dupont',
        firstName: 'Clara',
        lastName: 'Dupont',
        role: 'PUBLIC',
        status: 'ACTIVE',
        nationId: 'france',
        avatarUrl: '/assets/images/amara_andine_1792933642777.jpg',
        country: 'France',
        city: 'Lyon',
        bio: 'Spectatrice passionnée des Jeux de Yony.',
      },
      {
        id: 'usr-admin-romeo',
        email: 'admin@jeuxdeyony.org',
        name: 'Roméo Nonvide',
        firstName: 'Roméo',
        lastName: 'Nonvide',
        role: 'ADMIN',
        status: 'ACTIVE',
        nationId: 'benin',
        profileId: 'prof-admin-romeo',
        avatarUrl: '/assets/images/romeo_storyteller_1792933587573.jpg',
        country: 'Bénin',
        city: 'Cotonou',
        bio: 'Directeur général des Jeux de Yony.',
      },
    ];

    for (const s of seeds) {
      this.users.set(s.email, { ...s, passwordHash: defaultPassHash });
    }
  }

  getDemoAccountsSummary() {
    return Array.from(this.users.values()).map((u) => {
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

  registerPublicUser(input: {
    name: string;
    email: string;
    password: string;
    nationId?: string;
    accountType?: 'INDIVIDUAL' | 'ORGANIZATION';
  }): { user?: ServerUserRecord; error?: string; status?: number } {
    const cleanEmail = (input.email || '').trim().toLowerCase();
    if (!cleanEmail || !input.password || input.password.length < 4) {
      return { error: 'Email et mot de passe (4 caractères min.) requis.', status: 400 };
    }
    if (this.users.has(cleanEmail)) {
      return { error: 'Un compte existe déjà avec cet email.', status: 409 };
    }
    const cleanName = (input.name || cleanEmail.split('@')[0]).trim();
    const parts = cleanName.split(/\s+/);
    const id = `usr-${Date.now()}-${crypto.randomBytes(3).toString('hex')}`;
    const nationId =
      this.nations.find((n) => n.id === input.nationId)?.id || 'benin';

    // Les nouveaux comptes auto-inscrits démarrent strictement en PUBLIC (aucune auto-élévation de rôle !)
    const newUser: ServerUserRecord = {
      id,
      email: cleanEmail,
      passwordHash: hashPassword(input.password),
      name: cleanName,
      firstName: parts[0] || cleanName,
      lastName: parts.slice(1).join(' '),
      role: 'PUBLIC',
      status: 'ACTIVE',
      nationId,
      avatarUrl: '/assets/images/beninoise_jeune_senan_1792165025309.jpg',
      country: this.nations.find((n) => n.id === nationId)?.name || 'Bénin',
      city: 'En ligne',
      bio: 'Membre public des Jeux de Yony.',
    };
    this.users.set(cleanEmail, newUser);
    return { user: newUser };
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

    // Libération globale des Amazones proportionnelle au score cumulé des nations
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
      const q = search.trim().toLowerCase();
      list = list.filter(
        (n) =>
          n.name.toLowerCase().includes(q) ||
          n.continent.toLowerCase().includes(q) ||
          n.code.toLowerCase() === q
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
      const q = search.trim().toLowerCase();
      entries = entries.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.symbolicTitle.toLowerCase().includes(q) ||
          e.value.toLowerCase().includes(q) ||
          e.linkedNationName.toLowerCase().includes(q) ||
          e.categoryLabel.toLowerCase().includes(q) ||
          (e.ambassador &&
            (e.ambassador.fullName.toLowerCase().includes(q) ||
              e.ambassador.countryName.toLowerCase().includes(q))) ||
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
        error: 'Seuls l’administration ou les responsables nationaux actifs peuvent nommer une ambassadrice.',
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
    if (
      [res, auth, imp].some((v) => !Number.isFinite(v) || v < 0 || v > 100)
    ) {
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

    // Recalcul pondéré intégrant les votes officiels enregistrés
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

    // Attribution des points officiels aux deux nations représentées selon l'équilibre du vote
    if (isFirstVote) {
      const prevLiberated = new Set(
        this.amazones
          .filter((a) => a.liberationStatus === 'LIBERATED')
          .map((a) => a.id)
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

    const nation = this.nations.find((n) => n.id === input.nationId);
    if (!nation) {
      return { ok: false, status: 404, error: 'Nation cible introuvable.' };
    }

    // Vérification du quota de spécialistes avant publication d'un spécialiste
    if (actor.role === 'SPECIALIST' && nation.delegation.specialistsActive > DELEGATION_QUOTAS.maxSpecialistsPerNation) {
      return { ok: false, status: 409, error: 'Quota de 256 spécialistes atteint pour cette nation.' };
    }

    const check = canPublishToNationSpace(authActor, nation.id, input.space, input.categoryId);
    if (!check.allowed) {
      return { ok: false, status: 403, error: check.reason || 'Publication non autorisée.' };
    }

    const title = (input.title || '').trim();
    const synopsis = (input.synopsis || '').trim();
    if (!title || !synopsis) {
      return { ok: false, status: 400, error: 'Titre et présentation requis.' };
    }

    const category = SPECIALIST_CATEGORIES.find(
      (c) => c.id === (input.categoryId || actor.categoryId || 'patrimoine')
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
      categoryId: category?.id || 'patrimoine',
      authorId: actor.profileId || actor.id,
      authorName: actor.name,
      authorRole: actor.role,
      organizationId: org?.id,
      organizationName: org?.name,
      mediaType: input.mediaType === 'video' ? 'video' : 'image',
      mediaUrl: input.mediaUrl || '/assets/images/romeo_storyteller_1792933587573.jpg',
      posterUrl: input.posterUrl || '/assets/images/romeo_storyteller_1792933587573.jpg',
      synopsis,
      question: input.question?.trim() || undefined,
      status: 'PUBLISHED',
      juryScoreAvg: 85,
      createdAt: new Date().toISOString(),
    };

    this.publications.unshift(newPub);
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
    // Synchroniser également l'utilisateur lié s'il existe
    for (const user of this.users.values()) {
      if (user.profileId === profile.id) {
        user.status = status;
      }
    }
    return { ok: true, profile };
  }

  getIndividualProfile(profileId: string) {
    const profile =
      this.profiles.find((p) => p.id === profileId || p.slug === profileId) || null;
    if (profile) {
      const nation = this.nations.find((n) => n.id === profile.nationId) || this.nations[0];
      const publications = this.publications.filter(
        (pub) => pub.authorId === profile.id && pub.status === 'PUBLISHED'
      );
      return { profile, publications, nation };
    }

    // Fallback propre pour les protagonistes issus des Duos
    for (const duo of this.duos) {
      const matchA = duo.protagonistA.id === profileId;
      const matchB = duo.protagonistB.id === profileId;
      if (matchA || matchB) {
        const prot = matchA ? duo.protagonistA : duo.protagonistB;
        const nationId = matchA ? duo.nationAId : duo.nationBId;
        const nation = this.nations.find((n) => n.id === nationId) || this.nations[0];
        const parts = prot.name.trim().split(/\s+/);
        const synthesizedProfile: IndividualProfile = {
          id: prot.id,
          slug: prot.id,
          name: prot.name,
          firstName: prot.firstName || parts[0] || prot.name,
          lastName: parts.slice(1).join(' '),
          handle: `@${prot.id}`,
          nationId: nation.id,
          countryName: nation.name,
          countryFlag: nation.flag,
          city: prot.territory || nation.name,
          role: 'SPECIALIST',
          status: 'ACTIVE',
          categoryId: duo.categoryId,
          categoryLabel: duo.categoryLabel,
          avatarUrl: prot.photoUrl,
          presentation: prot.bio || '',
          quote: prot.quote || '',
          parcours: [],
          participationsCount: (prot.stories || []).length || 1,
          duosCount: 1,
        };
        const duoPubs: CanonicalPublication[] = [
          {
            id: `pub-${prot.id}-vid`,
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
          },
          {
            id: `pub-${prot.id}-img`,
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
          },
        ];
        return { profile: synthesizedProfile, publications: duoPubs, nation };
      }
    }

    return null;
  }

  getOrganizationProfile(orgId: string) {
    const organization =
      this.organizations.find((o) => o.id === orgId || o.slug === orgId) || null;
    if (!organization) return null;
    // Source unique : on filtre les publications canoniques rattachées à cette organisation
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
