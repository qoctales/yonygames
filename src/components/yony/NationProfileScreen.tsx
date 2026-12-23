import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Pause,
  Play,
  Plus,
  Share,
  Shield,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CanonicalPublication,
  DelegationOverview,
  NationSpace,
} from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import {
  ROLE_LABELS,
  SPECIALIST_CATEGORIES,
  canModerateNation,
  canPublishToNationSpace,
  getDelegationStatusLabel,
} from '../../../shared/competitionRules';
import { useAuth } from '../../services/authContext';
import { ViewScreen } from '../../types';
import { celestialAudio } from '../../utils/celestialAudio';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { NationInfoModal } from './NationInfoModal';
import { OpenBookIcon } from '../YonywoodBrandIcons';
import { EditorialArtworkBackdrop } from './EditorialArtworkBackdrop';

interface NationProfileScreenProps {
  nationId: string;
  initialSpace?: NationSpace;
  initialIndex?: number;
  returnTo?: ViewScreen;
  onNavigate: (screen: ViewScreen) => void;
}

const NATION_SPACES: Array<{ id: NationSpace; label: string }> = [
  { id: 'delegation', label: 'Délégation' },
  { id: 'culture', label: 'Culture' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'projets', label: 'Projets' },
];

interface DelegationCardItem {
  id: string;
  profileId: string;
  name: string;
  specialty: string;
  imageUrl: string;
  hasVideo: boolean;
  videoUrl?: string;
}

export const NationProfileScreen: React.FC<NationProfileScreenProps> = ({
  nationId,
  initialSpace = 'delegation',
  initialIndex = 0,
  returnTo,
  onNavigate,
}) => {
  const { competitionActor } = useAuth();
  const [overview, setOverview] = useState<DelegationOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSpace, setActiveSpace] = useState<NationSpace>(initialSpace);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [showPublishModal, setShowPublishModal] = useState(false);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);
  const [showNationInfo, setShowNationInfo] = useState(false);

  // Formulaire de publication contextuelle
  const [pubTitle, setPubTitle] = useState('');
  const [pubSpace, setPubSpace] = useState<NationSpace>(initialSpace);
  const [pubCategoryId, setPubCategoryId] = useState(
    competitionActor?.categoryId || SPECIALIST_CATEGORIES[0].id
  );
  const [pubSynopsis, setPubSynopsis] = useState('');
  const [pubError, setPubError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);

  const loadDetail = async () => {
    setLoading(true);
    try {
      const data = await yonyRepository.getNationDetail(nationId);
      setOverview(data);
    } catch {
      setOverview(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setActiveSpace(initialSpace);
    setActiveIndex(initialIndex ?? 0);
    setPlayingId(null);
    void loadDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nationId, initialSpace, initialIndex]);

  useEffect(() => {
    setPlayingId(null);
  }, [activeIndex, activeSpace]);

  const delegationCards: DelegationCardItem[] = useMemo(() => {
    if (!overview) return [];
    const delPubs = overview.publicationsBySpace.delegation || [];
    const seenProfileIds = new Set<string>();
    const list: DelegationCardItem[] = [];

    for (const member of overview.members) {
      seenProfileIds.add(member.id);
      const memberPub = delPubs.find((p) => p.authorId === member.id && p.mediaType === 'video');
      list.push({
        id: `del-member-${member.id}`,
        profileId: member.id,
        name: member.name,
        specialty:
          getDelegationStatusLabel(member.role, member.categoryLabel, member.categoryId) ||
          '',
        imageUrl: member.avatarUrl,
        hasVideo: true,
        videoUrl: memberPub?.mediaUrl || '/sample.mp4',
      });
    }

    for (const pub of delPubs) {
      if (!seenProfileIds.has(pub.authorId)) {
        seenProfileIds.add(pub.authorId);
        const cat = SPECIALIST_CATEGORIES.find((c) => c.id === pub.categoryId);
        list.push({
          id: `del-pub-${pub.id}`,
          profileId: pub.authorId,
          name: pub.authorName,
          specialty:
            getDelegationStatusLabel(pub.authorRole, cat?.label, pub.categoryId) ||
            ROLE_LABELS[pub.authorRole] ||
            '',
          imageUrl: pub.posterUrl,
          hasVideo: pub.mediaType === 'video',
          videoUrl: pub.mediaType === 'video' ? pub.mediaUrl : undefined,
        });
      }
    }

    return list;
  }, [overview]);

  if (loading && !overview) {
    return (
      <div className="w-full h-full bg-[#FFFFFF] flex items-center justify-center text-xs text-stone-500">
        Chargement de la nation...
      </div>
    );
  }

  if (!overview) {
    return (
      <div className="w-full h-full bg-[#FFFFFF] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <p className="text-sm font-medium text-stone-700">Nation introuvable.</p>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'nations' })}
          className="px-4 py-2 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
        >
          Retour aux Nations
        </button>
      </div>
    );
  }

  const { nation, publicationsBySpace } = overview;
  const activePublications: CanonicalPublication[] =
    activeSpace === 'delegation' ? [] : publicationsBySpace[activeSpace] || [];

  const actorAuth = competitionActor
    ? {
        id: competitionActor.id,
        role: competitionActor.role,
        status: competitionActor.status,
        nationId: competitionActor.nationId,
        categoryId: competitionActor.categoryId,
        organizationId: competitionActor.organizationId,
      }
    : null;

  const canPublishHere = canPublishToNationSpace(actorAuth, nation.id, activeSpace).allowed;
  const canModerateHere = canModerateNation(actorAuth, nation.id).allowed;

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setPubError(null);
    setPublishing(true);
    try {
      await yonyRepository.createPublication({
        title: pubTitle.trim(),
        nationId: nation.id,
        space: pubSpace,
        categoryId: pubCategoryId,
        mediaType: 'image',
        mediaUrl: nation.coverUrl,
        posterUrl: nation.coverUrl,
        synopsis: pubSynopsis.trim(),
      });
      setPubTitle('');
      setPubSynopsis('');
      setShowPublishModal(false);
      setActiveSpace(pubSpace);
      setActiveIndex(0);
      await loadDetail();
    } catch (err: any) {
      setPubError(err?.message || 'Publication refusée par le serveur.');
    } finally {
      setPublishing(false);
    }
  };

  const handleArchivePublication = async (pubId: string) => {
    try {
      await yonyRepository.moderatePublication(pubId, 'ARCHIVED');
      await loadDetail();
    } catch {
      // handled silently
    }
  };

  const renderSpaceHeaderBar = () => (
    <HeaderCenterPortal>
      <div className="w-full max-w-[540px] flex items-center justify-center gap-1.5 overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => {
            celestialAudio.playOrbSelect();
            if (returnTo) {
              onNavigate(returnTo);
            } else {
              onNavigate({ type: 'nations', selectedNationId: nation.id });
            }
          }}
          className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold shrink-0 transition-colors cursor-pointer"
          title={returnTo ? 'Retour' : 'Retour aux Nations'}
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#003399]" />
          <span>{nation.flag}</span>
          <span className="hidden sm:inline">{nation.name}</span>
        </button>

        <div className="bg-stone-100 border border-stone-200/90 rounded-2xl p-1 flex items-center gap-1 shrink-0">
          {NATION_SPACES.map((space) => {
            const isActive = activeSpace === space.id;
            return (
              <button
                key={space.id}
                type="button"
                onClick={() => {
                  setActiveSpace(space.id);
                  setActiveIndex(0);
                  celestialAudio.playOrbSelect();
                }}
                className={`px-2.5 sm:px-3 h-7 rounded-xl text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#003399] text-white shadow-xs'
                    : 'text-stone-700 hover:bg-white/70'
                }`}
              >
                {space.label}
              </button>
            );
          })}
        </div>

        {canPublishHere && (
          <button
            type="button"
            onClick={() => {
              setPubSpace(activeSpace);
              setShowPublishModal(true);
            }}
            className="w-8 h-8 rounded-xl bg-[#003399] hover:bg-[#E8B13A] hover:text-[#05102E] text-white flex items-center justify-center shrink-0 transition-colors cursor-pointer"
            title={`Publier dans ${nation.name}`}
            aria-label="Publier"
          >
            <Plus className="w-4 h-4" />
          </button>
        )}
      </div>
    </HeaderCenterPortal>
  );

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      {renderSpaceHeaderBar()}

      {activeSpace === 'delegation' ? (
        <ImmersiveCarousel3D<DelegationCardItem>
          items={delegationCards}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          getKey={(item) => item.id}
          disabled={showPublishModal || Boolean(shareItem) || showNationInfo}
          prevAriaLabel="Membre précédent"
          nextAriaLabel="Membre suivant"
          emptyState={
            <div className="text-center space-y-2">
              <p className="text-sm text-stone-600">
                Aucun membre enregistré pour {nation.name} pour le moment.
              </p>
            </div>
          }
          renderCard={(member, { isCenter, diff }) => {
            const isThisPlaying = isCenter && member.hasVideo && playingId === member.id;
            return (
              <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#071538] text-white">
                {isThisPlaying ? (
                  <video
                    src={member.videoUrl || '/sample.mp4'}
                    poster={member.imageUrl || undefined}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                ) : member.imageUrl ? (
                  <img
                    src={member.imageUrl}
                    alt={member.name}
                    loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                ) : (
                  <EditorialArtworkBackdrop
                    code={nation.code}
                    accentColor={nation.emblemAccent}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-transparent to-[#05102E]/35 pointer-events-none" />

                {/* Haut : icône lecture classique en haut à droite */}
                <div
                  className="relative z-10 flex items-center justify-end gap-1.5"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  {isCenter && member.hasVideo && (
                    <>
                      {isThisPlaying && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsMuted((m) => !m);
                          }}
                          className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                          aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                        >
                          {isMuted ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          celestialAudio.playOrbSelect();
                          setPlayingId((prev) => (prev === member.id ? null : member.id));
                        }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md border transition-colors cursor-pointer ${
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
                    </>
                  )}
                </div>

                {/* Milieu droite vertical : Info pays + Partage */}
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
                        setShowNationInfo(true);
                      }}
                      className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      title={`En savoir plus sur ${nation.name}`}
                      aria-label={`En savoir plus sur ${nation.name}`}
                    >
                      <OpenBookIcon className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        celestialAudio.playOrbSelect();
                        setShareItem({
                          title: `${member.name} · ${nation.name}`,
                          id: member.id,
                        });
                      }}
                      className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      title={`Partager ${member.name}`}
                      aria-label={`Partager ${member.name}`}
                    >
                      <Share className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Bas : Spécialité, Nom cliquable élégant, Pays */}
                {isCenter ? (
                  <div
                    className="relative z-10 pt-3 space-y-1"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
                    <p className="text-[10px] uppercase tracking-[0.14em] text-[#E8B13A] font-semibold truncate">
                      {member.specialty}
                    </p>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        celestialAudio.playOrbSelect();
                        onNavigate({
                          type: 'profile',
                          protagonistId: member.profileId,
                          returnTo: {
                            type: 'nation_profile',
                            nationId: nation.id,
                            initialSpace: 'delegation',
                            initialIndex: activeIndex,
                            returnTo,
                          },
                        });
                      }}
                      className="block max-w-full text-left font-heading text-base sm:text-[17px] font-semibold tracking-tight leading-snug truncate hover:text-[#E8B13A] transition-colors cursor-pointer"
                      title={`Ouvrir le profil de ${member.name}`}
                    >
                      {member.name}
                    </button>
                    <p className="text-[11.5px] sm:text-xs text-white/85 font-medium truncate">
                      {nation.flag} {nation.name}
                    </p>
                  </div>
                ) : (
                  <div className="relative z-10 pt-2 space-y-0.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#E8B13A] font-semibold truncate">
                      {member.specialty}
                    </p>
                    <p className="font-heading text-xs sm:text-sm font-semibold text-white/95 truncate">
                      {member.name}
                    </p>
                  </div>
                )}
              </div>
            );
          }}
        />
      ) : (
        <ImmersiveCarousel3D<CanonicalPublication>
          items={activePublications}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          getKey={(item) => item.id}
          disabled={showPublishModal || Boolean(shareItem) || showNationInfo}
          prevAriaLabel="Publication précédente"
          nextAriaLabel="Publication suivante"
          emptyState={
            <div className="text-center space-y-2 max-w-xs">
              <p className="text-sm text-stone-600">
                Aucune publication dans l’espace « {NATION_SPACES.find((s) => s.id === activeSpace)?.label} » pour le moment.
              </p>
            </div>
          }
          renderCard={(item, { isCenter, diff }) => {
            const isVideo = item.mediaType === 'video';
            const isThisPlaying = isCenter && isVideo && playingId === item.id;
            const catLabel = SPECIALIST_CATEGORIES.find((c) => c.id === item.categoryId)?.label;

            return (
              <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#071538] text-white">
                {isThisPlaying ? (
                  <video
                    src={item.mediaUrl}
                    poster={item.posterUrl || undefined}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                ) : item.posterUrl || item.mediaUrl ? (
                  <img
                    src={item.posterUrl || item.mediaUrl}
                    alt={item.title}
                    loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                ) : (
                  <EditorialArtworkBackdrop
                    code={nation.code}
                    accentColor={nation.emblemAccent}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-transparent to-[#05102E]/40 pointer-events-none" />

                {/* Haut : contrôles vidéo / modération à droite uniquement */}
                <div
                  className="relative z-10 flex items-center justify-end gap-1.5"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  {isCenter && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      {canModerateHere && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            void handleArchivePublication(item.id);
                          }}
                          className="w-8 h-8 rounded-full bg-red-600/80 hover:bg-red-600 text-white flex items-center justify-center shadow-md cursor-pointer"
                          title="Archiver cette publication"
                          aria-label="Archiver cette publication"
                        >
                          <Shield className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {isThisPlaying && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsMuted((m) => !m);
                          }}
                          className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                          aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                        >
                          {isMuted ? (
                            <VolumeX className="w-3.5 h-3.5" />
                          ) : (
                            <Volume2 className="w-3.5 h-3.5" />
                          )}
                        </button>
                      )}
                      {isVideo && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            celestialAudio.playOrbSelect();
                            setPlayingId((prev) => (prev === item.id ? null : item.id));
                          }}
                          className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md border transition-colors cursor-pointer ${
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
                  )}
                </div>

                {/* Milieu droite vertical : Info pays + Partage */}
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
                        setShowNationInfo(true);
                      }}
                      className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      title={`En savoir plus sur ${nation.name}`}
                      aria-label={`En savoir plus sur ${nation.name}`}
                    >
                      <OpenBookIcon className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        celestialAudio.playOrbSelect();
                        setShareItem({
                          title:
                            activeSpace === 'sponsors'
                              ? item.organizationName || item.authorName
                              : item.title,
                          id: item.id,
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

                {/* Bas : Catégorie, Titre court / Entreprise sur une ligne, Pays ou Auteur */}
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

                    {activeSpace === 'sponsors' ? (
                      <>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            celestialAudio.playOrbSelect();
                            if (item.organizationId) {
                              onNavigate({
                                type: 'organization_profile',
                                organizationId: item.organizationId,
                                returnToNationId: nation.id,
                                returnTo: {
                                  type: 'nation_profile',
                                  nationId: nation.id,
                                  initialSpace: 'sponsors',
                                  initialIndex: activeIndex,
                                  returnTo,
                                },
                              });
                            }
                          }}
                          className="block max-w-full text-left font-heading text-base sm:text-[17px] font-semibold tracking-tight leading-snug truncate hover:text-[#E8B13A] transition-colors cursor-pointer drop-shadow"
                        >
                          {item.organizationName || item.authorName}
                        </button>
                        <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#E8B13A]/95 truncate">
                          Yony Place
                        </p>
                        <p className="text-[11.5px] sm:text-xs text-white/85 font-medium truncate">
                          {nation.flag} {nation.name}
                        </p>
                      </>
                    ) : (
                      <>
                        <h3 className="font-heading text-base sm:text-[17px] font-semibold tracking-tight leading-snug truncate drop-shadow">
                          {item.title}
                        </h3>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            celestialAudio.playOrbSelect();
                            const backHere: ViewScreen = {
                              type: 'nation_profile',
                              nationId: nation.id,
                              initialSpace: activeSpace,
                              initialIndex: activeIndex,
                              returnTo,
                            };
                            if (item.organizationId) {
                              onNavigate({
                                type: 'organization_profile',
                                organizationId: item.organizationId,
                                returnToNationId: nation.id,
                                returnTo: backHere,
                              });
                            } else {
                              onNavigate({
                                type: 'profile',
                                protagonistId: item.authorId,
                                returnTo: backHere,
                              });
                            }
                          }}
                          className="text-[11.5px] sm:text-xs text-white/85 hover:text-[#E8B13A] font-medium truncate block max-w-full text-left cursor-pointer"
                        >
                          {nation.flag} {item.organizationName || item.authorName}
                        </button>
                      </>
                    )}
                  </div>
                ) : (
                  <div className="relative z-10 pt-2 space-y-0.5">
                    <p className="font-heading text-xs sm:text-sm font-semibold text-white/95 truncate">
                      {activeSpace === 'sponsors'
                        ? item.organizationName || item.authorName
                        : item.title}
                    </p>
                  </div>
                )}
              </div>
            );
          }}
        />
      )}

      {/* Modale de publication dans la délégation */}
      {showPublishModal && (
        <div
          onClick={() => setShowPublishModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handlePublish}
            className="w-[min(calc(100vw-64px),290px)] max-w-[228px] sm:max-w-[270px] md:max-w-[290px] max-h-[88dvh] overflow-y-auto bg-white rounded-3xl p-4 sm:p-5 shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 space-y-3 text-stone-900"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
              <h3 className="font-heading text-base font-semibold text-[#003399]">
                Publier pour {nation.name}
              </h3>
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {pubError && (
              <p className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {pubError}
              </p>
            )}

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Espace cible
              </label>
              <select
                value={pubSpace}
                onChange={(e) => setPubSpace(e.target.value as NationSpace)}
                className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-300 text-xs outline-none focus:border-[#003399]"
              >
                {NATION_SPACES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Catégorie
              </label>
              <select
                value={pubCategoryId}
                onChange={(e) => setPubCategoryId(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-300 text-xs outline-none focus:border-[#003399]"
              >
                {SPECIALIST_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.index}. {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Titre de la création
              </label>
              <input
                type="text"
                value={pubTitle}
                onChange={(e) => setPubTitle(e.target.value)}
                placeholder="Ex : Tissage royal en plein air..."
                className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-300 text-xs outline-none focus:border-[#003399]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Présentation
              </label>
              <textarea
                rows={3}
                value={pubSynopsis}
                onChange={(e) => setPubSynopsis(e.target.value)}
                placeholder="Décrivez la création ou l’initiative..."
                className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 text-xs outline-none focus:border-[#003399]"
                required
              />
            </div>

            <button
              type="submit"
              disabled={publishing}
              className="w-full h-10 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              {publishing ? 'Validation serveur...' : 'Publier dans cet espace'}
            </button>
          </form>
        </div>
      )}

      {showNationInfo && (
        <NationInfoModal
          nation={nation}
          onClose={() => setShowNationInfo(false)}
        />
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
