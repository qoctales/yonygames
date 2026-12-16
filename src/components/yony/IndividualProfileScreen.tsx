import React, { useEffect, useState } from 'react';
import { LogOut, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import {
  CanonicalPublication,
  IndividualProfile,
  Nation,
} from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import { useAuth } from '../../services/authContext';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { celestialAudio } from '../../utils/celestialAudio';

interface IndividualProfileScreenProps {
  profileId?: string;
  onNavigate: (screen: ViewScreen) => void;
  onOpenAuth: (mode?: 'login' | 'register') => void;
}

export const IndividualProfileScreen: React.FC<IndividualProfileScreenProps> = ({
  profileId,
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
            synopsis: '',
            status: 'PUBLISHED',
            juryScoreAvg: 90,
            createdAt: '2026-03-01T10:00:00Z',
          },
        ]
      : [];

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      {/* En-tête minimal : Nom de la personne & Nation */}
      {profile && (
        <div className="shrink-0 w-full max-w-2xl mx-auto px-4 pt-1 pb-1 flex items-center justify-between gap-2">
          <div className="min-w-0 flex items-center gap-2">
            <h1 className="font-heading text-base sm:text-lg font-bold text-[#003399] truncate">
              {profile.name}
            </h1>
            {nation && (
              <button
                type="button"
                onClick={() => onNavigate({ type: 'nation_profile', nationId: nation.id })}
                className="text-xs text-stone-500 hover:text-[#003399] truncate cursor-pointer shrink-0"
              >
                {nation.flag} {nation.name}
              </button>
            )}
          </div>

          {competitionActor && competitionActor.profileId === profile.id && (
            <button
              type="button"
              onClick={logout}
              className="p-2 rounded-xl bg-stone-100 hover:text-red-600 text-stone-600 cursor-pointer shrink-0"
              title="Se déconnecter"
              aria-label="Se déconnecter"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}

      {/* Vitrine 9:16 swipeable des vidéos et photos de la personne */}
      <ImmersiveCarousel3D<CanonicalPublication>
        items={mediaItems}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        getKey={(pub: CanonicalPublication) => pub.id}
        prevAriaLabel="Média précédent"
        nextAriaLabel="Média suivant"
        onCenterClick={(pub) => {
          if (pub.mediaType === 'video') {
            celestialAudio.playOrbSelect();
            setPlayingId((prev) => (prev === pub.id ? null : pub.id));
          }
        }}
        renderCard={(pub, { isCenter, diff }) => {
          const isVideo = pub.mediaType === 'video';
          const isThisPlaying = isCenter && isVideo && playingId === pub.id;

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
                  alt={pub.title}
                  loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-b from-[#05102E]/65 via-transparent to-[#05102E]/30 pointer-events-none" />

              {/* Haut : Uniquement le titre (sans bouton en haut à gauche) */}
              <div className="relative z-10 flex items-start justify-between gap-2">
                <h2 className="font-heading text-sm sm:text-base font-bold leading-snug text-white drop-shadow line-clamp-2">
                  {pub.title}
                </h2>

                {isThisPlaying && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMuted((m) => !m);
                    }}
                    className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#003399] text-white flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                  >
                    {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                  </button>
                )}
              </div>

              {/* Centre : Bouton classique de lecture pour les vidéos */}
              {isVideo && isCenter && (
                <div className="absolute inset-0 z-10 flex items-center justify-center pointer-events-none">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      celestialAudio.playOrbSelect();
                      setPlayingId((prev) => (prev === pub.id ? null : pub.id));
                    }}
                    className={`pointer-events-auto w-13 h-13 rounded-full flex items-center justify-center shadow-2xl border transition-all cursor-pointer active:scale-95 ${
                      isThisPlaying
                        ? 'bg-black/55 hover:bg-black/75 border-white/40 text-white'
                        : 'bg-[#003399]/85 hover:bg-[#003399] border-[#E8B13A]/85 text-white'
                    }`}
                    aria-label={isThisPlaying ? 'Mettre en pause' : 'Lire la vidéo'}
                  >
                    {isThisPlaying ? (
                      <Pause className="w-5 h-5 text-white" />
                    ) : (
                      <Play className="w-5 h-5 ml-0.5 fill-white text-white" />
                    )}
                  </button>
                </div>
              )}

              <div className="relative z-10" />
            </div>
          );
        }}
      />
    </div>
  );
};
