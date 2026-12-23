import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  Clock,
  Crown,
  Edit3,
  ExternalLink,
  Globe2,
  LogIn,
  LogOut,
  Pause,
  Play,
  Plus,
  Share,
  ShieldCheck,
  SlidersHorizontal,
  UserPlus,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CanonicalPublication,
  IndividualProfile,
  Nation,
  NationSpace,
  SocialLinks,
} from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import {
  PARTICIPATION_SPACE_LABELS,
  ROLE_LABELS,
  SPECIALIST_CATEGORIES,
  getDelegationStatusLabel,
} from '../../../shared/competitionRules';
import { useAuth } from '../../services/authContext';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { celestialAudio } from '../../utils/celestialAudio';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { OpenBookIcon } from '../YonywoodBrandIcons';
import { getStoredReadNotificationIds } from './NotificationsScreen';
import { EditorialArtworkBackdrop } from './EditorialArtworkBackdrop';

interface IndividualProfileScreenProps {
  profileId?: string;
  returnTo?: ViewScreen;
  onNavigate: (screen: ViewScreen) => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
}

interface ProfileCardInfo {
  title: string;
  badge?: string;
  subtitle: string;
  synopsis: string;
  quote?: string;
}

export const IndividualProfileScreen: React.FC<IndividualProfileScreenProps> = ({
  profileId,
  returnTo,
  onNavigate,
  onOpenAuth,
}) => {
  const { competitionActor, logout, refreshUser } = useAuth();
  const resolvedId = profileId || competitionActor?.profileId || '';

  const [profileDetail, setProfileDetail] = useState<{
    profile: IndividualProfile;
    publications: CanonicalPublication[];
    nation: Nation;
  } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [loading, setLoading] = useState(Boolean(resolvedId));
  const [unreadCount, setUnreadCount] = useState(0);
  const [infoCard, setInfoCard] = useState<ProfileCardInfo | null>(null);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);

  // Édition de profil & première publication pour le propriétaire
  const [editOpen, setEditOpen] = useState(false);
  const [editBio, setEditBio] = useState('');
  const [editMotivation, setEditMotivation] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editSocials, setEditSocials] = useState<SocialLinks>({});
  const [savingEdit, setSavingEdit] = useState(false);

  const [publishOpen, setPublishOpen] = useState(false);
  const [pubTitle, setPubTitle] = useState('');
  const [pubSynopsis, setPubSynopsis] = useState('');
  const [pubSpace, setPubSpace] = useState<NationSpace>('culture');
  const [pubMediaType, setPubMediaType] = useState<'image' | 'video'>('image');
  const [pubMediaUrl, setPubMediaUrl] = useState('');
  const [pubError, setPubError] = useState('');
  const [publishing, setPublishing] = useState(false);

  const loadProfile = async (id: string) => {
    if (!id) {
      setProfileDetail(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    setPlayingId(null);
    setInfoCard(null);
    try {
      const detail = await yonyRepository.getIndividualProfile(id);
      setProfileDetail(detail);
      setActiveIndex(0);
    } catch {
      setProfileDetail(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadProfile(resolvedId);
  }, [resolvedId]);

  const isViewingOwnProfile = Boolean(
    competitionActor &&
      profileDetail?.profile &&
      competitionActor.profileId === profileDetail.profile.id
  );

  useEffect(() => {
    if (!isViewingOwnProfile) return;
    let active = true;
    yonyRepository
      .getNotifications()
      .then((list) => {
        if (!active) return;
        const readIds = getStoredReadNotificationIds();
        setUnreadCount(list.filter((n) => !readIds.has(n.id)).length);
      })
      .catch(() => {
        if (active) setUnreadCount(0);
      });
    return () => {
      active = false;
    };
  }, [isViewingOwnProfile]);

  useEffect(() => {
    setPlayingId(null);
  }, [activeIndex]);

  // Aucun profil ciblé et visiteur non connecté : invitation propre à se connecter
  if (!resolvedId) {
    return (
      <div className="w-full h-full bg-[#F5F7FB] flex flex-col items-center justify-center p-6 text-center space-y-4">
        <HeaderCenterPortal>
          <h1 className="font-heading text-sm sm:text-base font-bold text-[#003399]">
            Espace membre
          </h1>
        </HeaderCenterPortal>
        <div className="max-w-sm bg-white rounded-3xl border border-slate-200 p-6 space-y-4 shadow-xs">
          <h2 className="text-lg font-serif font-bold text-slate-900">
            Accédez à votre profil personnel
          </h2>
          <p className="text-xs text-slate-600 leading-relaxed">
            Connectez-vous pour retrouver votre page personnelle, vos notifications et vos
            paramètres — ou explorez librement les Nations, les Duos, les Amazones et le Voyage
            de l’Œuf.
          </p>
          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#003399] hover:bg-[#00287a] text-white text-xs font-bold cursor-pointer"
            >
              <LogIn className="w-4 h-4 text-[#E8B13A]" />
              Se connecter
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'join' })}
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-full bg-[#E8B13A] hover:bg-[#d8a129] text-slate-900 text-xs font-bold cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              Créer un compte
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (loading && !profileDetail) {
    return (
      <div className="w-full h-full bg-[#FFFFFF] flex items-center justify-center text-xs text-stone-500">
        Chargement du profil...
      </div>
    );
  }

  const profile = profileDetail?.profile;
  const nation = profileDetail?.nation;
  const rawPublications = profileDetail?.publications || [];
  const isOwner = Boolean(competitionActor && profile && competitionActor.profileId === profile.id);
  const canPublish = Boolean(
    isOwner &&
      competitionActor?.status === 'ACTIVE' &&
      competitionActor.role !== 'PUBLIC' &&
      competitionActor.role !== 'JURY'
  );

  if (!profile) {
    return (
      <div className="w-full h-full bg-[#F5F7FB] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <h2 className="text-base font-bold text-slate-900">Profil introuvable</h2>
        <p className="text-xs text-slate-500 max-w-xs">
          Ce compte n’existe pas ou a été retiré.
        </p>
        <button
          type="button"
          onClick={() => onNavigate(returnTo || { type: 'nations' })}
          className="px-4 py-2 rounded-full bg-[#003399] text-white text-xs font-bold cursor-pointer"
        >
          Retour aux Nations
        </button>
      </div>
    );
  }

  const openEditModal = () => {
    setEditBio(profile.presentation || '');
    setEditMotivation(profile.motivation || '');
    setEditCity(profile.city || '');
    setEditSocials(profile.socialLinks || {});
    setEditOpen(true);
  };

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingEdit(true);
    try {
      await yonyRepository.updateOwnProfile({
        bio: editBio,
        motivation: editMotivation,
        city: editCity,
        socialLinks: editSocials,
      });
      await refreshUser();
      await loadProfile(profile.id);
      setEditOpen(false);
    } catch {
      // keep open
    } finally {
      setSavingEdit(false);
    }
  };

  const handleCreateFirstPub = async (e: React.FormEvent) => {
    e.preventDefault();
    setPubError('');
    if (!pubTitle.trim() || !pubSynopsis.trim()) {
      setPubError('Titre et présentation requis.');
      return;
    }
    setPublishing(true);
    try {
      await yonyRepository.createPublication({
        title: pubTitle.trim(),
        nationId: profile.nationId,
        space: pubSpace,
        categoryId: profile.categoryId,
        mediaType: pubMediaType,
        mediaUrl: pubMediaUrl.trim(),
        posterUrl: pubMediaUrl.trim(),
        synopsis: pubSynopsis.trim(),
      });
      setPublishOpen(false);
      setPubTitle('');
      setPubSynopsis('');
      setPubMediaUrl('');
      await loadProfile(profile.id);
    } catch (err: any) {
      setPubError(err?.message || 'Publication impossible.');
    } finally {
      setPublishing(false);
    }
  };

  const delegationStatus = getDelegationStatusLabel(
    profile.role,
    profile.categoryLabel,
    profile.categoryId
  );

  // Page vide authentique pour tout nouveau compte sans publication
  const isEmptyNewAccount = rawPublications.length === 0 && profile.isSeededAccount === false;

  // En-tête épuré :
  // - Sur le profil public d'un tiers : Retour (optionnel) + Nom uniquement + Pays
  // - Sur SON propre profil (connecté) : Notifications + Paramètres + Déconnexion en plus
  const headerPortal = (
    <HeaderCenterPortal>
      <div className="flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 max-w-full px-1">
        {returnTo && (
          <button
            type="button"
            onClick={() => {
              celestialAudio.playOrbSelect();
              onNavigate(returnTo);
            }}
            className="w-8 h-8 rounded-full text-[#003399] hover:bg-stone-100/90 active:scale-95 flex items-center justify-center shrink-0 transition-all cursor-pointer"
            title="Retour"
            aria-label="Retour"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>
        )}

        <h1 className="font-heading text-[15px] sm:text-base font-semibold tracking-tight text-[#003399] leading-tight truncate">
          {profile.name}
        </h1>

        {isOwner && (
          <>
            <button
              type="button"
              onClick={() => {
                celestialAudio.playOrbSelect();
                onNavigate({
                  type: 'notifications',
                  returnTo: { type: 'profile', protagonistId: profile.id },
                });
              }}
              className="relative w-8 h-8 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-[#003399] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              title="Notifications"
              aria-label="Notifications"
            >
              <Bell className="w-3.5 h-3.5" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-[#003399] text-white text-[9px] font-bold flex items-center justify-center leading-none">
                  {unreadCount > 9 ? '9+' : unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                celestialAudio.playOrbSelect();
                onNavigate({ type: 'settings', returnTo: 'profile' });
              }}
              className="w-8 h-8 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 hover:text-[#003399] flex items-center justify-center shrink-0 transition-colors cursor-pointer"
              title="Préférences & Langue"
              aria-label="Préférences & Langue"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={logout}
              className="w-8 h-8 rounded-xl bg-stone-100 hover:text-red-600 text-stone-600 flex items-center justify-center cursor-pointer shrink-0"
              title="Se déconnecter"
              aria-label="Se déconnecter"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          </>
        )}
      </div>
    </HeaderCenterPortal>
  );

  // Rendu vide authentique pour un nouveau compte
  if (isEmptyNewAccount) {
    const initials = profile.name
      .split(/\s+/)
      .slice(0, 2)
      .map((s) => s[0])
      .join('')
      .toUpperCase();
    const socials = Object.entries(profile.socialLinks || {}).filter(([, v]) => Boolean(v));
    const statusLabel =
      profile.approvalStatus === 'APPROVED'
        ? 'Compte validé'
        : profile.approvalStatus === 'REJECTED'
          ? 'Candidature non retenue'
          : 'En attente de validation';

    return (
      <div className="w-full h-full overflow-y-auto bg-[#F5F7FB] pb-24">
        {headerPortal}
        <div className="max-w-xl mx-auto px-4 pt-6 space-y-4">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 space-y-5 shadow-xs">
            <div className="flex items-start gap-4">
              {profile.avatarUrl ? (
                <img
                  src={profile.avatarUrl}
                  alt={profile.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-[#003399]/15 shrink-0"
                />
              ) : (
                <div className="w-16 h-16 rounded-full bg-[#003399] text-white text-xl font-serif font-bold flex items-center justify-center shrink-0">
                  {initials}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <h2 className="text-xl font-serif font-bold text-slate-900 truncate">
                  {profile.name}
                </h2>
                <p className="text-xs text-slate-500">
                  {profile.handle} · {profile.city}
                </p>
                <div className="mt-2 flex flex-wrap items-center gap-2 text-[11px]">
                  <span
                    className={`inline-flex items-center gap-1 font-bold px-2.5 py-1 rounded-full ${
                      profile.approvalStatus === 'APPROVED'
                        ? 'bg-emerald-50 text-emerald-700'
                        : profile.approvalStatus === 'REJECTED'
                          ? 'bg-red-50 text-red-700'
                          : 'bg-amber-50 text-amber-800'
                    }`}
                  >
                    {profile.approvalStatus === 'APPROVED' ? (
                      <ShieldCheck className="w-3.5 h-3.5" />
                    ) : (
                      <Clock className="w-3.5 h-3.5" />
                    )}
                    {statusLabel}
                  </span>
                  <span className="inline-flex items-center gap-1 font-medium text-slate-600">
                    {profile.track === 'AMAZONES' ? (
                      <Crown className="w-3.5 h-3.5 text-[#b58115]" />
                    ) : (
                      <Globe2 className="w-3.5 h-3.5 text-[#003399]" />
                    )}
                    {profile.track === 'AMAZONES'
                      ? 'Cercle des 360 Amazones'
                      : `${profile.countryFlag} ${profile.countryName}`}
                  </span>
                </div>
              </div>
            </div>

            {profile.approvalStatus === 'PENDING' && (
              <div className="p-3.5 rounded-2xl bg-[#003399]/5 border border-[#003399]/15 text-xs text-slate-700 leading-relaxed">
                Votre demande pour{' '}
                <strong>
                  {profile.requestedSpace
                    ? PARTICIPATION_SPACE_LABELS[profile.requestedSpace]
                    : 'Les Jeux de Yony'}
                </strong>
                {profile.categoryLabel ? ` (${profile.categoryLabel})` : ''} est en cours
                d’examen. Dès validation par l’administration (
                {profile.committeeApprovalsCount || 0} / {profile.committeeApprovalsTarget || 24}{' '}
                validations du comité), vous pourrez publier vos premières créations ici.
              </div>
            )}

            {profile.presentation && (
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Présentation
                </h3>
                <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">
                  {profile.presentation}
                </p>
              </div>
            )}

            {profile.motivation && (
              <div>
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                  Motivation
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">
                  {profile.motivation}
                </p>
              </div>
            )}

            {socials.length > 0 && (
              <div className="pt-2 border-t border-slate-100">
                <h3 className="text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">
                  Réseaux sociaux
                </h3>
                <div className="flex flex-wrap gap-2">
                  {socials.map(([key, url]) => (
                    <a
                      key={key}
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-slate-200 text-xs font-bold text-[#003399] hover:bg-[#003399]/5"
                    >
                      {key}
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  ))}
                </div>
              </div>
            )}

            {isOwner && (
              <div className="pt-3 border-t border-slate-100 flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={openEditModal}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-slate-50 cursor-pointer"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Modifier mon profil
                </button>
                {canPublish && (
                  <button
                    type="button"
                    onClick={() => setPublishOpen(true)}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#003399] hover:bg-[#00287a] text-white text-xs font-bold cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Publier ma première création
                  </button>
                )}
              </div>
            )}
          </div>

          <div className="bg-white rounded-3xl border border-dashed border-slate-300 p-8 text-center space-y-2">
            <p className="text-sm font-bold text-slate-800">Aucune publication pour le moment</p>
            <p className="text-xs text-slate-500 max-w-sm mx-auto leading-relaxed">
              {canPublish
                ? 'Votre compte est validé ! Ajoutez votre première photo ou vidéo pour l’afficher ici et dans la page de votre nation.'
                : 'Cette page est volontairement vide en attendant la validation du compte et ses premières créations.'}
            </p>
          </div>
        </div>

        {/* Modale édition profil */}
        {editOpen && (
          <div
            className="fixed inset-0 z-[130] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setEditOpen(false)}
          >
            <form
              onSubmit={handleSaveProfile}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-3xl p-6 space-y-3 shadow-2xl"
            >
              <h3 className="text-base font-bold text-slate-900">Mettre à jour mon profil</h3>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Ville</label>
                <input
                  type="text"
                  value={editCity}
                  onChange={(e) => setEditCity(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Présentation</label>
                <textarea
                  rows={3}
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Motivation</label>
                <textarea
                  rows={2}
                  value={editMotivation}
                  onChange={(e) => setEditMotivation(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs resize-none"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Instagram</label>
                <input
                  type="text"
                  value={editSocials.instagram || ''}
                  onChange={(e) =>
                    setEditSocials((s) => ({ ...s, instagram: e.target.value }))
                  }
                  placeholder="instagram.com/..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setEditOpen(false)}
                  className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={savingEdit}
                  className="px-4 py-2 rounded-full bg-[#003399] text-white text-xs font-bold cursor-pointer"
                >
                  {savingEdit ? 'Enregistrement...' : 'Enregistrer'}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Modale première publication */}
        {publishOpen && (
          <div
            className="fixed inset-0 z-[130] bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4"
            onClick={() => setPublishOpen(false)}
          >
            <form
              onSubmit={handleCreateFirstPub}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white rounded-3xl p-6 space-y-3 shadow-2xl"
            >
              <h3 className="text-base font-bold text-slate-900">Nouvelle publication</h3>
              {pubError && (
                <div className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs">
                  {pubError}
                </div>
              )}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Titre *</label>
                <input
                  type="text"
                  value={pubTitle}
                  onChange={(e) => setPubTitle(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Espace</label>
                  <select
                    value={pubSpace}
                    onChange={(e) => setPubSpace(e.target.value as NationSpace)}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  >
                    <option value="culture">Culture</option>
                    <option value="delegation">Délégation</option>
                    <option value="projets">Projets</option>
                    <option value="sponsors">Sponsors</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Type</label>
                  <select
                    value={pubMediaType}
                    onChange={(e) => setPubMediaType(e.target.value as 'image' | 'video')}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs bg-white"
                  >
                    <option value="image">Photo</option>
                    <option value="video">Vidéo</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Lien image ou vidéo (optionnel)
                </label>
                <input
                  type="text"
                  value={pubMediaUrl}
                  onChange={(e) => setPubMediaUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Présentation *
                </label>
                <textarea
                  rows={3}
                  value={pubSynopsis}
                  onChange={(e) => setPubSynopsis(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl border border-slate-200 text-xs resize-none"
                />
              </div>
              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setPublishOpen(false)}
                  className="px-4 py-2 rounded-full border border-slate-200 text-xs font-bold text-slate-600 cursor-pointer"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={publishing}
                  className="px-4 py-2 rounded-full bg-[#003399] text-white text-xs font-bold cursor-pointer"
                >
                  {publishing ? 'Publication...' : 'Publier'}
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    );
  }

  // Pour les comptes historiques / seeded sans publication, on garde le portrait réel du compte uniquement
  const mediaItems: CanonicalPublication[] =
    rawPublications.length > 0
      ? rawPublications
      : [
          {
            id: `portrait-${profile.id}`,
            title: profile.name,
            nationId: profile.nationId,
            space: 'delegation',
            authorId: profile.id,
            authorName: profile.name,
            authorRole: profile.role,
            mediaType: 'image',
            mediaUrl: profile.avatarUrl,
            posterUrl: profile.avatarUrl,
            synopsis: profile.presentation || profile.quote,
            status: 'PUBLISHED',
            juryScoreAvg: 90,
            createdAt: '2026-03-01T10:00:00Z',
          },
        ];

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      {headerPortal}

      {/* Vitrine 9:16 swipeable des vidéos et photos de la personne */}
      <ImmersiveCarousel3D<CanonicalPublication>
        items={mediaItems}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        getKey={(pub: CanonicalPublication) => pub.id}
        disabled={Boolean(shareItem) || Boolean(infoCard)}
        prevAriaLabel="Média précédent"
        nextAriaLabel="Média suivant"
        onCenterClick={(pub) => {
          if (pub.mediaType === 'video') {
            celestialAudio.playOrbSelect();
            setPlayingId((prev) => (prev === pub.id ? null : pub.id));
          } else {
            celestialAudio.playOrbSelect();
            const isPortraitFallback = pub.id.startsWith('portrait-');
            const catLabel =
              SPECIALIST_CATEGORIES.find((c) => c.id === pub.categoryId)?.label ||
              profile.categoryLabel;
            setInfoCard({
              title: isPortraitFallback ? profile.name : pub.title,
              badge: catLabel || delegationStatus || ROLE_LABELS[profile.role],
              subtitle: `${nation?.flag ? `${nation.flag} ` : ''}${profile.name}${
                nation?.name ? ` · ${nation.name}` : ''
              }${delegationStatus ? ` · ${delegationStatus}` : ''}`,
              synopsis: pub.synopsis || profile.presentation,
              quote: profile.quote,
            });
          }
        }}
        renderCard={(pub, { isCenter, diff }) => {
          const isVideo = pub.mediaType === 'video';
          const isThisPlaying = isCenter && isVideo && playingId === pub.id;
          const isPortraitFallback = pub.id.startsWith('portrait-');
          const catLabel =
            SPECIALIST_CATEGORIES.find((c) => c.id === pub.categoryId)?.label ||
            profile.categoryLabel;
          const displayTitle = isPortraitFallback ? profile.name : pub.title;

          return (
            <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#071538] text-white">
              {isThisPlaying ? (
                <video
                  src={pub.mediaUrl}
                  poster={pub.posterUrl || undefined}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              ) : pub.posterUrl || pub.mediaUrl ? (
                <img
                  src={pub.posterUrl || pub.mediaUrl}
                  alt={displayTitle}
                  loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              ) : (
                <EditorialArtworkBackdrop
                  code={nation?.code || ''}
                  accentColor={nation?.emblemAccent}
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-transparent to-[#05102E]/35 pointer-events-none" />

              <div
                className="relative z-10 flex items-center justify-end gap-1.5"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                {isThisPlaying && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMuted((m) => !m);
                    }}
                    className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#003399] text-white border border-white/25 flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}

                {isVideo && isCenter && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      celestialAudio.playOrbSelect();
                      setPlayingId((prev) => (prev === pub.id ? null : pub.id));
                    }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md border transition-all cursor-pointer active:scale-95 ${
                      isThisPlaying
                        ? 'bg-[#003399] text-[#E8B13A] border-[#E8B13A]'
                        : 'bg-black/55 hover:bg-[#003399] border-white/25 text-white'
                    }`}
                    title={isThisPlaying ? 'Pause' : 'Lire'}
                    aria-label={isThisPlaying ? 'Mettre en pause' : 'Lire la vidéo'}
                  >
                    {isThisPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>
                )}
              </div>

              {isCenter && (
                <div
                  className="absolute right-3 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-2"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      celestialAudio.playOrbSelect();
                      setInfoCard({
                        title: displayTitle,
                        badge: catLabel || delegationStatus || undefined,
                        subtitle: `${nation?.flag ? `${nation.flag} ` : ''}${profile.name}${
                          nation?.name ? ` · ${nation.name}` : ''
                        }${delegationStatus ? ` · ${delegationStatus}` : ''}`,
                        synopsis: pub.synopsis || profile.presentation,
                        quote: profile.quote,
                      });
                    }}
                    className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    title={`À propos de ${displayTitle}`}
                    aria-label={`À propos de ${displayTitle}`}
                  >
                    <OpenBookIcon className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      celestialAudio.playOrbSelect();
                      setShareItem({
                        title: `${displayTitle} · ${profile.name}`,
                        id: pub.id,
                      });
                    }}
                    className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    title="Partager"
                    aria-label="Partager"
                  >
                    <Share className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {isCenter ? (
                <div
                  className="relative z-10 pt-3 space-y-1"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  {catLabel && (
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#E8B13A] font-semibold truncate">
                      {catLabel}
                    </p>
                  )}
                  <h2 className="font-heading text-base sm:text-[17px] font-semibold tracking-tight leading-snug truncate drop-shadow">
                    {displayTitle}
                  </h2>
                  <p className="text-[11.5px] sm:text-xs text-white/85 font-medium truncate">
                    {isPortraitFallback
                      ? `${nation?.flag ? `${nation.flag} ` : ''}${nation?.name || ''}`
                      : `${nation?.flag ? `${nation.flag} ` : ''}${profile.name}${
                          nation?.name ? ` · ${nation.name}` : ''
                        }`}
                  </p>
                </div>
              ) : (
                <div className="relative z-10 pt-2 space-y-0.5">
                  {catLabel && (
                    <p className="text-[10px] uppercase tracking-wider text-[#E8B13A] font-semibold truncate">
                      {catLabel}
                    </p>
                  )}
                  <p className="font-heading text-xs sm:text-sm font-semibold text-white/95 truncate">
                    {displayTitle}
                  </p>
                </div>
              )}
            </div>
          );
        }}
      />

      {infoCard && (
        <div
          onClick={() => setInfoCard(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative overflow-hidden w-[min(calc(100vw-64px),290px)] max-w-[228px] sm:max-w-[270px] md:max-w-[290px] bg-white rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 text-stone-900"
          >
            <button
              type="button"
              onClick={() => setInfoCard(null)}
              className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-stone-100/90 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="relative z-10 max-h-[82dvh] overflow-y-auto no-scrollbar p-5 space-y-3">
              <div className="pr-7 space-y-0.5">
                {infoCard.badge && (
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#003399]">
                    {infoCard.badge}
                  </p>
                )}
                <h3 className="font-heading text-lg font-bold text-stone-900 leading-tight">
                  {infoCard.title}
                </h3>
                <p className="text-xs text-stone-500 font-medium">{infoCard.subtitle}</p>
              </div>

              {infoCard.synopsis && (
                <p className="text-xs text-stone-700 leading-relaxed">{infoCard.synopsis}</p>
              )}

              {infoCard.quote && (
                <div className="p-2.5 rounded-2xl bg-[#FAF7F2]/90 border border-stone-200/80">
                  <p className="text-[11px] italic text-stone-700 leading-relaxed">
                    « {infoCard.quote} »
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {shareItem && (
        <VideoCardShareModal
          isOpen={Boolean(shareItem)}
          onClose={() => setShareItem(null)}
          videoTitle={shareItem.title}
          videoId={shareItem.id}
        />
      )}
    </div>
  );
};
