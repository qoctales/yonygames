import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Crown,
  ExternalLink,
  Globe2,
  KeyRound,
  Mail,
  Search,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import { useAuth } from '../../services/authContext';
import { yonyRepository } from '../../domain/repository';
import {
  AdminOverviewStats,
  ApprovalStatus,
  CommunityMemberSummary,
  CompetitionRole,
  EmailNotificationRecord,
  MembershipApplication,
} from '../../domain/types';
import {
  PARTICIPATION_SPACE_LABELS,
  ROLE_LABELS,
} from '../../../shared/competitionRules';

interface AdminValidationScreenProps {
  onBack: () => void;
  onOpenProfile: (profileId: string) => void;
}

type AdminTab = 'applications' | 'accounts' | 'emails';

function formatDateTime(iso: string) {
  try {
    return new Date(iso).toLocaleString('fr-FR', {
      day: '2-digit',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return iso;
  }
}

export const AdminValidationScreen: React.FC<AdminValidationScreenProps> = ({
  onBack,
  onOpenProfile,
}) => {
  const {
    competitionActor,
    isAdmin,
    isNationAdmin,
    login,
    claimSuperAdmin,
    logout,
  } = useAuth();

  const [tab, setTab] = useState<AdminTab>('applications');
  const [adminStatus, setAdminStatus] = useState<{
    needsClaim: boolean;
    adminEmail: string;
    hasEnvPasscode: boolean;
  } | null>(null);

  // Formulaire de connexion / activation admin
  const [emailInput, setEmailInput] = useState('akimnonvide@gmail.com');
  const [passwordInput, setPasswordInput] = useState('');
  const [confirmInput, setConfirmInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [authLoading, setAuthLoading] = useState(false);

  // Données serveur
  const [overview, setOverview] = useState<AdminOverviewStats | null>(null);
  const [applications, setApplications] = useState<MembershipApplication[]>([]);
  const [members, setMembers] = useState<CommunityMemberSummary[]>([]);
  const [emails, setEmails] = useState<EmailNotificationRecord[]>([]);
  const [emailDeliveryConfigured, setEmailDeliveryConfigured] = useState(false);
  const [adminEmailTarget, setAdminEmailTarget] = useState('akimnonvide@gmail.com');

  const [statusFilter, setStatusFilter] = useState<'ALL' | ApprovalStatus>('ALL');
  const [trackFilter, setTrackFilter] = useState<'ALL' | 'NATION' | 'AMAZONES'>('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [memberOrigin, setMemberOrigin] = useState<'ALL' | 'NEW' | 'SEEDED'>('ALL');

  const [selectedApp, setSelectedApp] = useState<MembershipApplication | null>(null);
  const [assignedRole, setAssignedRole] = useState<CompetitionRole>('SPECIALIST');
  const [adminNote, setAdminNote] = useState('');
  const [reviewing, setReviewing] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    yonyRepository
      .getAdminStatus()
      .then((st) => {
        setAdminStatus(st);
        setEmailInput(st.adminEmail);
      })
      .catch(() => {});
  }, []);

  const refreshData = async () => {
    if (!isNationAdmin) return;
    setLoading(true);
    try {
      const [ov, apps, dir] = await Promise.all([
        yonyRepository.getAdminOverview(),
        yonyRepository.getAdminApplications({
          status: statusFilter,
          track: trackFilter,
          q: searchQuery,
        }),
        yonyRepository.getMembersDirectory({
          origin: memberOrigin,
          q: searchQuery,
        }),
      ]);
      setOverview(ov);
      setApplications(apps);
      setMembers(dir);
      if (isAdmin) {
        const mailData = await yonyRepository.getAdminEmails();
        setEmails(mailData.emails);
        setEmailDeliveryConfigured(mailData.emailDeliveryConfigured);
        setAdminEmailTarget(mailData.adminEmail);
      }
    } catch (err: any) {
      setFeedback(err?.message || 'Erreur lors du chargement des données.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    refreshData();
  }, [isNationAdmin, isAdmin, statusFilter, trackFilter, memberOrigin, searchQuery]);

  const handleClaim = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    if (passwordInput.length < 8) {
      setAuthError('Le mot de passe doit contenir au moins 8 caractères.');
      return;
    }
    if (passwordInput !== confirmInput) {
      setAuthError('Les mots de passe ne correspondent pas.');
      return;
    }
    setAuthLoading(true);
    const res = await claimSuperAdmin(passwordInput);
    setAuthLoading(false);
    if (!res.success) {
      setAuthError(res.message || 'Activation impossible.');
      return;
    }
    setAdminStatus((prev) => (prev ? { ...prev, needsClaim: false } : prev));
    setPasswordInput('');
    setConfirmInput('');
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError('');
    setAuthLoading(true);
    const res = await login(emailInput, passwordInput);
    setAuthLoading(false);
    if (!res.success) {
      setAuthError(res.message || 'Identifiants invalides.');
      return;
    }
    setPasswordInput('');
  };

  const handleOpenApp = (app: MembershipApplication) => {
    setSelectedApp(app);
    setAssignedRole(
      app.assignedRole || (app.requestedRole === 'ADMIN' ? 'ANIMATOR' : app.requestedRole)
    );
    setAdminNote(app.adminNote || '');
    setFeedback('');
  };

  const handleReview = async (decision: ApprovalStatus) => {
    if (!selectedApp) return;
    setReviewing(true);
    setFeedback('');
    try {
      const updated = await yonyRepository.reviewApplication(selectedApp.id, {
        decision,
        assignedRole,
        adminNote,
      });
      setSelectedApp(updated);
      setFeedback(
        decision === 'APPROVED'
          ? `Compte de ${updated.fullName} validé. Notification e-mail enregistrée.`
          : decision === 'REJECTED'
            ? `Candidature de ${updated.fullName} refusée. Notification e-mail enregistrée.`
            : `Candidature remise en attente.`
      );
      await refreshData();
    } catch (err: any) {
      setFeedback(err?.message || 'Action impossible.');
    } finally {
      setReviewing(false);
    }
  };

  // Écran d'accès / première activation Super-Administrateur
  if (!isNationAdmin) {
    const needsClaim = adminStatus?.needsClaim === true;
    return (
      <div className="min-h-screen bg-[#F5F7FB] text-slate-900 pb-20">
        <div className="bg-[#003399] text-white px-5 py-4">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-white/85 hover:text-white cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            Retour aux Jeux de Yony
          </button>
          <div className="mt-3 flex items-center gap-2 text-[#E8B13A] text-[11px] font-bold uppercase tracking-widest">
            <ShieldCheck className="w-4 h-4" />
            Administration
          </div>
          <h1 className="text-2xl font-serif font-bold mt-1">
            Panneau de validation
          </h1>
          <p className="text-xs text-white/80 mt-1">
            Espace réservé au Super-Administrateur et aux administrateurs de nation.
          </p>
        </div>

        <div className="max-w-md mx-auto px-4 mt-8">
          <div className="bg-white rounded-3xl border border-slate-200 shadow-sm p-6 space-y-5">
            {competitionActor && (
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-800 flex items-center justify-between gap-2">
                <span>
                  Connecté en tant que <strong>{competitionActor.email}</strong> (non administrateur).
                </span>
                <button
                  type="button"
                  onClick={logout}
                  className="text-[11px] font-bold underline shrink-0 cursor-pointer"
                >
                  Déconnexion
                </button>
              </div>
            )}

            {needsClaim ? (
              <form onSubmit={handleClaim} className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#E8B13A]/15 flex items-center justify-center shrink-0">
                    <KeyRound className="w-5 h-5 text-[#b58115]" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-slate-900">
                      Première activation administrateur
                    </h2>
                    <p className="text-xs text-slate-600 mt-0.5 leading-relaxed">
                      Définissez le mot de passe principal pour{' '}
                      <strong>{adminStatus?.adminEmail}</strong>. Cette action ne s’effectue qu’une
                      seule fois.
                    </p>
                  </div>
                </div>
                {authError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {authError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Nouveau mot de passe (8 caractères min.)
                  </label>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Confirmer le mot de passe
                  </label>
                  <input
                    type="password"
                    value={confirmInput}
                    onChange={(e) => setConfirmInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-full bg-[#003399] hover:bg-[#00287a] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  {authLoading ? 'Activation...' : 'Activer mon espace administrateur'}
                </button>
              </form>
            ) : (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">Connexion administrateur</h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Utilisez votre compte Super-Administrateur ou administrateur de nation.
                  </p>
                </div>
                {authError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                    {authError}
                  </div>
                )}
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">E-mail</label>
                  <input
                    type="email"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Mot de passe
                  </label>
                  <input
                    type="password"
                    value={passwordInput}
                    onChange={(e) => setPasswordInput(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399]"
                  />
                </div>
                <button
                  type="submit"
                  disabled={authLoading}
                  className="w-full py-2.5 rounded-full bg-[#003399] hover:bg-[#00287a] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
                >
                  {authLoading ? 'Connexion...' : 'Entrer dans le panneau'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-slate-900 pb-24">
      {/* En-tête */}
      <div className="bg-[#003399] text-white px-5 pt-4 pb-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white/85 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </button>
            <div className="text-[11px] text-white/80">
              {competitionActor?.email} ·{' '}
              <span className="text-[#E8B13A] font-bold">
                {ROLE_LABELS[competitionActor?.role || 'ADMIN']}
              </span>
            </div>
          </div>

          <div className="mt-4">
            <h1 className="text-2xl font-serif font-bold tracking-tight">
              Validation des candidatures
            </h1>
            <p className="text-xs text-white/80 mt-1">
              {isAdmin
                ? 'Super-Administration : vous validez les demandes de toutes les nations et des 360 Amazones.'
                : 'Administration de nation : candidatures rattachées à votre délégation.'}
            </p>
          </div>

          {overview && (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-5">
              <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3">
                <div className="text-[11px] text-white/75">En attente</div>
                <div className="text-2xl font-bold text-[#E8B13A]">{overview.pendingCount}</div>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3">
                <div className="text-[11px] text-white/75">Validés</div>
                <div className="text-2xl font-bold text-white">{overview.approvedCount}</div>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3">
                <div className="text-[11px] text-white/75">Comptes totaux</div>
                <div className="text-2xl font-bold text-white">{overview.totalAccounts}</div>
                <div className="text-[10px] text-white/65">
                  dont {overview.newAccounts} nouveaux
                </div>
              </div>
              <div className="rounded-2xl bg-white/10 backdrop-blur px-4 py-3">
                <div className="text-[11px] text-white/75">Notifications e-mail</div>
                <div className="text-2xl font-bold text-white">{overview.emailsSentCount}</div>
                <div className="text-[10px] text-white/65">
                  {overview.emailDeliveryConfigured ? 'Envoi réel actif' : 'Mode simulé'}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Onglets */}
      <div className="max-w-5xl mx-auto px-4 -mt-3">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-1.5 flex gap-1">
          <button
            type="button"
            onClick={() => setTab('applications')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              tab === 'applications'
                ? 'bg-[#003399] text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Candidatures ({overview?.pendingCount ?? applications.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('accounts')}
            className={`flex-1 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
              tab === 'accounts'
                ? 'bg-[#003399] text-white'
                : 'text-slate-600 hover:bg-slate-50'
            }`}
          >
            Comptes ({members.length})
          </button>
          {isAdmin && (
            <button
              type="button"
              onClick={() => setTab('emails')}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                tab === 'emails'
                  ? 'bg-[#003399] text-white'
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              Boîte d’envoi ({emails.length})
            </button>
          )}
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-5 space-y-4">
        {/* Filtres communs */}
        {tab !== 'emails' && (
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher un nom, pays, spécialité..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#003399]"
              />
            </div>

            {tab === 'applications' && (
              <>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value as 'ALL' | ApprovalStatus)}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium"
                >
                  <option value="ALL">Tous statuts</option>
                  <option value="PENDING">En attente</option>
                  <option value="APPROVED">Validés</option>
                  <option value="REJECTED">Refusés</option>
                </select>
                <select
                  value={trackFilter}
                  onChange={(e) => setTrackFilter(e.target.value as 'ALL' | 'NATION' | 'AMAZONES')}
                  className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium"
                >
                  <option value="ALL">Nations & Amazones</option>
                  <option value="NATION">Nations uniquement</option>
                  <option value="AMAZONES">Amazones uniquement</option>
                </select>
              </>
            )}

            {tab === 'accounts' && (
              <select
                value={memberOrigin}
                onChange={(e) => setMemberOrigin(e.target.value as 'ALL' | 'NEW' | 'SEEDED')}
                className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium"
              >
                <option value="ALL">Tous les comptes</option>
                <option value="NEW">Nouveaux inscrits</option>
                <option value="SEEDED">Comptes fondateurs / Duos</option>
              </select>
            )}
          </div>
        )}

        {/* Onglet 1 : Candidatures */}
        {tab === 'applications' && (
          <div className="space-y-3">
            {loading && applications.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                Chargement des candidatures...
              </div>
            ) : applications.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
                <Users className="w-8 h-8 text-slate-300 mx-auto" />
                <div className="text-sm font-bold text-slate-800">
                  Aucune candidature pour le moment
                </div>
                <p className="text-xs text-slate-500">
                  Dès qu’un utilisateur crée un compte depuis le formulaire d’inscription, son
                  dossier apparaît ici.
                </p>
              </div>
            ) : (
              applications.map((app) => {
                const approvedVotes = app.committeeVotes.filter(
                  (v) => v.decision === 'APPROVED'
                ).length;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => handleOpenApp(app)}
                    className="w-full text-left bg-white rounded-2xl border border-slate-200 hover:border-[#003399]/50 p-4 transition-colors cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-bold text-slate-900">{app.fullName}</span>
                          <span className="text-[11px] text-slate-500">{app.email}</span>
                        </div>
                        <div className="mt-1 flex items-center gap-2 text-xs text-slate-600 flex-wrap">
                          <span className="inline-flex items-center gap-1">
                            {app.track === 'AMAZONES' ? (
                              <Crown className="w-3.5 h-3.5 text-[#b58115]" />
                            ) : (
                              <Globe2 className="w-3.5 h-3.5 text-[#003399]" />
                            )}
                            {app.track === 'AMAZONES'
                              ? 'Cercle des 360 Amazones'
                              : `${app.nationFlag} ${app.nationName}`}
                          </span>
                          <span>·</span>
                          <span>{PARTICIPATION_SPACE_LABELS[app.requestedSpace]}</span>
                          {app.categoryLabel && (
                            <>
                              <span>·</span>
                              <span className="font-medium">{app.categoryLabel}</span>
                            </>
                          )}
                        </div>
                      </div>
                      <span
                        className={`shrink-0 text-[11px] font-bold px-2.5 py-1 rounded-full ${
                          app.approvalStatus === 'APPROVED'
                            ? 'bg-emerald-50 text-emerald-700'
                            : app.approvalStatus === 'REJECTED'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-amber-50 text-amber-800'
                        }`}
                      >
                        {app.approvalStatus === 'APPROVED'
                          ? 'Validé'
                          : app.approvalStatus === 'REJECTED'
                            ? 'Refusé'
                            : 'En attente'}
                      </span>
                    </div>
                    <p className="mt-2 text-xs text-slate-600 line-clamp-2">{app.bio}</p>
                    <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
                      <span>Comité : {approvedVotes} / {app.committeeTarget} validations</span>
                      <span>Déposé le {formatDateTime(app.createdAt)}</span>
                    </div>
                  </button>
                );
              })
            )}
          </div>
        )}

        {/* Onglet 2 : Comptes */}
        {tab === 'accounts' && (
          <div className="bg-white rounded-2xl border border-slate-200 divide-y divide-slate-100 overflow-hidden">
            {members.map((m) => (
              <div
                key={m.id}
                className="px-4 py-3 flex items-center justify-between gap-3 hover:bg-slate-50 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {m.avatarUrl ? (
                    <img
                      src={m.avatarUrl}
                      alt={m.name}
                      className="w-10 h-10 rounded-full object-cover shrink-0 border border-slate-200"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-[#003399] text-white text-xs font-bold flex items-center justify-center shrink-0">
                      {m.name
                        .split(/\s+/)
                        .slice(0, 2)
                        .map((s) => s[0])
                        .join('')
                        .toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-slate-900 truncate">{m.name}</div>
                    <div className="text-[11px] text-slate-500 truncate">
                      {m.countryFlag} {m.countryName} · {ROLE_LABELS[m.role]}
                      {m.categoryLabel ? ` · ${m.categoryLabel}` : ''} · {m.publicationsCount}{' '}
                      pub.
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  {!m.isSeededAccount && (
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        m.approvalStatus === 'APPROVED'
                          ? 'bg-emerald-50 text-emerald-700'
                          : m.approvalStatus === 'REJECTED'
                            ? 'bg-red-50 text-red-700'
                            : 'bg-amber-50 text-amber-800'
                      }`}
                    >
                      {m.approvalStatus === 'APPROVED'
                        ? 'Validé'
                        : m.approvalStatus === 'REJECTED'
                          ? 'Refusé'
                          : 'Nouveau'}
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenProfile(m.profileId)}
                    className="px-3 py-1.5 rounded-full border border-slate-200 text-[11px] font-bold text-[#003399] hover:bg-[#003399]/5 cursor-pointer"
                  >
                    Voir page
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Onglet 3 : Boîte d'envoi e-mail */}
        {tab === 'emails' && isAdmin && (
          <div className="space-y-3">
            <div className="p-4 rounded-2xl bg-white border border-slate-200 flex items-start gap-3">
              <Mail className="w-5 h-5 text-[#003399] shrink-0 mt-0.5" />
              <div className="text-xs text-slate-600 leading-relaxed">
                <div className="font-bold text-slate-900">
                  Alertes destinées à {adminEmailTarget}
                </div>
                <p className="mt-0.5">
                  {emailDeliveryConfigured
                    ? 'L’envoi réel par e-mail est actif.'
                    : 'Mode simulation actif : chaque e-mail d’inscription et de validation est enregistré ici instantanément. Pour recevoir ces messages directement dans Gmail, il suffit d’ajouter votre clé d’envoi RESEND_API_KEY dans la configuration du serveur.'}
                </p>
              </div>
            </div>

            {emails.length === 0 ? (
              <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
                Aucun e-mail enregistré pour le moment.
              </div>
            ) : (
              <div className="space-y-2.5">
                {emails.map((mail) => (
                  <div
                    key={mail.id}
                    className="bg-white rounded-2xl border border-slate-200 p-4 space-y-2"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <div className="text-xs font-bold text-slate-900">{mail.subject}</div>
                        <div className="text-[11px] text-slate-500">
                          À : <strong>{mail.to}</strong> · {formatDateTime(mail.createdAt)}
                        </div>
                      </div>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full shrink-0 ${
                          mail.mode === 'sent'
                            ? 'bg-emerald-50 text-emerald-700'
                            : mail.mode === 'failed'
                              ? 'bg-red-50 text-red-700'
                              : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {mail.mode === 'sent'
                          ? 'Envoyé'
                          : mail.mode === 'failed'
                            ? 'Échec'
                            : 'Simulé'}
                      </span>
                    </div>
                    <pre className="whitespace-pre-wrap font-sans text-xs text-slate-600 bg-slate-50 rounded-xl p-3 border border-slate-100">
                      {mail.bodyText}
                    </pre>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Modale d'examen détaillé d'une candidature */}
      {selectedApp && (
        <div
          className="fixed inset-0 z-[130] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3"
          onClick={() => setSelectedApp(null)}
        >
          <div
            className="w-full max-w-xl max-h-[90vh] bg-white rounded-3xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-[#003399] text-white flex items-start justify-between gap-3">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-widest text-[#E8B13A]">
                  Dossier de candidature
                </div>
                <h2 className="text-lg font-serif font-bold mt-0.5">{selectedApp.fullName}</h2>
                <div className="text-xs text-white/80">
                  {selectedApp.email} · {selectedApp.city}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedApp(null)}
                className="text-white/80 hover:text-white text-xs font-bold cursor-pointer"
              >
                Fermer
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-5 space-y-4 text-xs">
              {feedback && (
                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-medium">
                  {feedback}
                </div>
              )}

              <div className="grid grid-cols-2 gap-3 p-3.5 rounded-2xl bg-slate-50 border border-slate-100">
                <div>
                  <div className="text-[10px] uppercase text-slate-400 font-bold">Parcours</div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {selectedApp.track === 'AMAZONES'
                      ? 'Cercle des 360 Amazones'
                      : `${selectedApp.nationFlag} ${selectedApp.nationName}`}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400 font-bold">Espace</div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {PARTICIPATION_SPACE_LABELS[selectedApp.requestedSpace]}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400 font-bold">
                    Rôle demandé
                  </div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {ROLE_LABELS[selectedApp.requestedRole]}
                    {selectedApp.categoryLabel ? ` (${selectedApp.categoryLabel})` : ''}
                  </div>
                </div>
                <div>
                  <div className="text-[10px] uppercase text-slate-400 font-bold">
                    Comité de validation
                  </div>
                  <div className="font-bold text-slate-900 mt-0.5">
                    {
                      selectedApp.committeeVotes.filter((v) => v.decision === 'APPROVED')
                        .length
                    }{' '}
                    / {selectedApp.committeeTarget} validations
                  </div>
                </div>
              </div>

              <div>
                <div className="font-bold text-slate-700 mb-1">Ce que fait le candidat</div>
                <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                  {selectedApp.bio}
                </p>
              </div>

              <div>
                <div className="font-bold text-slate-700 mb-1">Motivation</div>
                <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                  {selectedApp.motivation}
                </p>
              </div>

              {Object.values(selectedApp.socialLinks || {}).some(Boolean) && (
                <div>
                  <div className="font-bold text-slate-700 mb-1.5">Réseaux sociaux</div>
                  <div className="flex flex-wrap gap-2">
                    {Object.entries(selectedApp.socialLinks).map(([key, url]) =>
                      url ? (
                        <a
                          key={key}
                          href={url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-slate-200 text-[#003399] font-bold hover:bg-[#003399]/5"
                        >
                          {key}
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : null
                    )}
                  </div>
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Rôle attribué en cas de validation
                  </label>
                  <select
                    value={assignedRole}
                    onChange={(e) => setAssignedRole(e.target.value as CompetitionRole)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 bg-white"
                  >
                    <option value="SPECIALIST">Spécialiste</option>
                    <option value="JURY">Arbitre / Jury</option>
                    <option value="ORGANIZATION">Sponsor / Organisation</option>
                    {isAdmin && (
                      <>
                        <option value="ANIMATOR">Administrateur de nation</option>
                        <option value="MODERATOR">Modérateur</option>
                      </>
                    )}
                    <option value="PUBLIC">Membre public</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">
                    Note ou message (inclus dans l’e-mail envoyé)
                  </label>
                  <textarea
                    rows={2}
                    value={adminNote}
                    onChange={(e) => setAdminNote(e.target.value)}
                    placeholder="Mot de bienvenue ou précision éventuelle..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 resize-none"
                  />
                </div>
              </div>
            </div>

            <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => onOpenProfile(selectedApp.profileId)}
                className="text-xs font-bold text-[#003399] hover:underline cursor-pointer"
              >
                Voir sa page
              </button>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  disabled={reviewing}
                  onClick={() => handleReview('PENDING')}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-full border border-slate-300 text-slate-700 text-xs font-bold hover:bg-white cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5" />
                  Attente
                </button>
                <button
                  type="button"
                  disabled={reviewing}
                  onClick={() => handleReview('REJECTED')}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-red-600 hover:bg-red-700 text-white text-xs font-bold cursor-pointer"
                >
                  <XCircle className="w-3.5 h-3.5" />
                  Refuser
                </button>
                <button
                  type="button"
                  disabled={reviewing}
                  onClick={() => handleReview('APPROVED')}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold cursor-pointer"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Valider
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
