import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  LogOut,
  Pause,
  Play,
  Share,
  SlidersHorizontal,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CanonicalPublication,
  IndividualProfile,
  Nation,
} from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import { SPECIALIST_CATEGORIES } from '../../../shared/competitionRules';
import { useAuth } from '../../services/authContext';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { celestialAudio } from '../../utils/celestialAudio';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { ElegantInfoIcon } from '../YonywoodBrandIcons';
import { getStoredReadNotificationIds } from './NotificationsScreen';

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
}) => {
  const { competitionActor, logout } = useAuth();
  const [selectedId, setSelectedId] = useState<string>(
    profileId || competitionActor?.profileId || 'prof-sika-dossou'
  );
  const [profileDetail, setProfileDetail] = useState<{
    profile: IndividualProfile;
    publications: CanonicalPublication[];
    nation: Nation;
  } | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [unreadCount, setUnreadCount] = useState(0);
  const [infoCard, setInfoCard] = useState<ProfileCardInfo | null>(null);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);

  useEffect(() => {
    if (profileId) {
      setSelectedId(profileId);
    } else if (competitionActor?.profileId) {
      setSelectedId(competitionActor.profileId);
    }
  }, [profileId, competitionActor?.profileId]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setPlayingId(null);
    setInfoCard(null);

    yonyRepository
      .getIndividualProfile(selectedId)
      .then(async (detail) => {
        if (!active) return;
        if (detail) {
          setProfileDetail(detail);
          setActiveIndex(0);
        } else {
          const fallback = await yonyRepository.getIndividualProfile('prof-sika-dossou');
          if (active) {
            setProfileDetail(fallback);
            setActiveIndex(0);
          }
        }
      })
      .catch(() => {
        if (active) setProfileDetail(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedId]);

  useEffect(() => {
    if (returnTo) return;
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
  }, [returnTo]);

  useEffect(() => {
    setPlayingId(null);
  }, [activeIndex]);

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

  // Garantit au moins un média si aucun n'est rattaché côté serveur
  const mediaItems: CanonicalPublication[] =
    rawPublications.length > 0
      ? rawPublications
      : profile
      ? [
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
        ]
      : [];

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      {/* En-tête minimal centré dans le header : Retour éventuel, Nom, Nation, Notifications & Préférences */}
      {profile && (
        <HeaderCenterPortal>
          <div className="flex items-center justify-center gap-1.5 sm:gap-2 min-w-0 max-w-full">
            {returnTo && (
              <button
                type="button"
                onClick={() => {
                  celestialAudio.playOrbSelect();
                  onNavigate(returnTo);
                }}
                className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold shrink-0 transition-colors cursor-pointer"
                title="Retour"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#003399]" />
                <span>Retour</span>
              </button>
            )}

            <h1 className="font-heading text-sm sm:text-base font-bold text-[#003399] truncate">
              {profile.name}
            </h1>

            {nation && (
              <button
                type="button"
                onClick={() => {
                  celestialAudio.playOrbSelect();
                  onNavigate({
                    type: 'nation_profile',
                    nationId: nation.id,
                    returnTo: {
                      type: 'profile',
                      protagonistId: profile.id,
                      returnTo,
                    },
                  });
                }}
                className="text-xs text-stone-600 hover:text-[#003399] font-medium truncate cursor-pointer shrink-0 bg-stone-100 px-2.5 py-1 rounded-xl"
              >
                {nation.flag} {nation.name}
              </button>
            )}

            {!returnTo && (
              <>
                <button
                  type="button"
                  onClick={() => {
                    celestialAudio.playOrbSelect();
                    onNavigate({
                      type: 'notifications',
                      returnTo: { type: 'profile', protagonistId: profileId },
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
              </>
            )}

            {competitionActor && competitionActor.profileId === profile.id && (
              <button
                type="button"
                onClick={logout}
                className="w-8 h-8 rounded-xl bg-stone-100 hover:text-red-600 text-stone-600 flex items-center justify-center cursor-pointer shrink-0"
                title="Se déconnecter"
                aria-label="Se déconnecter"
              >
                <LogOut className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </HeaderCenterPortal>
      )}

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
          } else if (profile) {
            celestialAudio.playOrbSelect();
            const isPortraitFallback = pub.id.startsWith('portrait-');
            const catLabel =
              SPECIALIST_CATEGORIES.find((c) => c.id === pub.categoryId)?.label ||
              profile.categoryLabel;
            setInfoCard({
              title: isPortraitFallback ? profile.name : pub.title,
              badge: catLabel,
              subtitle: `${nation?.flag ? `${nation.flag} ` : ''}${profile.name}${
                nation?.name ? ` · ${nation.name}` : ''
              }`,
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
            profile?.categoryLabel;
          const displayTitle = isPortraitFallback ? profile?.name || pub.title : pub.title;

          return (
            <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#071538] text-white">
              {/* Média plein écran 9:16 (Vidéo ou Photo) */}
              {isThisPlaying ? (
                <video
                  src={pub.mediaUrl}
                  poster={pub.posterUrl}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              ) : (
                <img
                  src={pub.posterUrl || pub.mediaUrl}
                  alt={displayTitle}
                  loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-transparent to-[#05102E]/35 pointer-events-none" />

              {/* Haut : lecteur vidéo classique en haut à droite */}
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
                    {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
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

              {/* Milieu droite vertical : Information + Partage */}
              {isCenter && profile && (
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
                        badge: catLabel,
                        subtitle: `${nation?.flag ? `${nation.flag} ` : ''}${profile.name}${
                          nation?.name ? ` · ${nation.name}` : ''
                        }`,
                        synopsis: pub.synopsis || profile.presentation,
                        quote: profile.quote,
                      });
                    }}
                    className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    title={`À propos de ${displayTitle}`}
                    aria-label={`À propos de ${displayTitle}`}
                  >
                    <ElegantInfoIcon className="w-4 h-4" />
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

              {/* Bas : Catégorie, Titre court sur une ligne, Nom & Pays comme sur les autres cartes */}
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
                      : `${nation?.flag ? `${nation.flag} ` : ''}${profile?.name || ''}${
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

      {/* Modale d'information sur la publication / le portrait */}
      {infoCard && (
        <div
          onClick={() => setInfoCard(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative overflow-hidden w-[min(calc(100vw-64px),290px)] max-w-[228px] sm:max-w-[270px] md:max-w-[290px] bg-white rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 text-stone-900"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute top-0 left-0 w-20 h-20 z-0"
            >
              <defs>
                <linearGradient id="profModalTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="profModalTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path d="M 0,0 L 70,0 C 56,40 32,64 0,76 Z" fill="url(#profModalTopWarm)" />
              <path
                d="M 70,0 L 92,0 C 74,50 44,78 0,96 L 0,76 C 32,64 56,40 70,0 Z"
                fill="url(#profModalTopBlue)"
              />
              <path
                d="M 92,0 C 74,50 44,78 0,96"
                fill="none"
                stroke="#9CC0EE"
                strokeOpacity="0.26"
                strokeWidth="1.2"
              />
            </svg>

            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute bottom-0 right-0 w-20 h-20 z-0"
            >
              <defs>
                <linearGradient id="profModalBotWarm" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="profModalBotBlue" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path d="M 120,120 L 50,120 C 64,80 88,56 120,44 Z" fill="url(#profModalBotWarm)" />
              <path
                d="M 50,120 L 28,120 C 46,70 76,42 120,24 L 120,44 C 88,56 64,80 50,120 Z"
                fill="url(#profModalBotBlue)"
              />
              <path
                d="M 28,120 C 46,70 76,42 120,24"
                fill="none"
                stroke="#9CC0EE"
                strokeOpacity="0.26"
                strokeWidth="1.2"
              />
            </svg>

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
