import React, { useEffect, useState } from 'react';
import {
  ChevronRight,
  Pause,
  Play,
  Search,
  Share,
  Shuffle,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { Nation } from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { celestialAudio } from '../../utils/celestialAudio';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { NationInfoModal } from './NationInfoModal';
import { ElegantInfoIcon } from '../YonywoodBrandIcons';

interface NationsCarouselScreenProps {
  onNavigate: (screen: ViewScreen) => void;
  initialMode?: 'random' | 'ranking';
  initialNationId?: string;
}

export const NationsCarouselScreen: React.FC<NationsCarouselScreenProps> = ({
  onNavigate,
  initialMode = 'ranking',
  initialNationId,
}) => {
  const [mode, setMode] = useState<'random' | 'ranking'>(initialMode);
  const [search, setSearch] = useState('');
  const [nations, setNations] = useState<Nation[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);
  const [infoNation, setInfoNation] = useState<Nation | null>(null);

  useEffect(() => {
    setPlayingVideoId(null);
  }, [activeIndex]);

  const loadNations = async (targetMode: 'random' | 'ranking', query: string) => {
    setLoading(true);
    try {
      const sortParam = targetMode === 'ranking' ? 'rank' : 'random';
      const list = await yonyRepository.getNations(sortParam, query);
      setNations(list);
      if (initialNationId && query === '') {
        const idx = list.findIndex((n) => n.id === initialNationId);
        setActiveIndex(idx >= 0 ? idx : 0);
      } else {
        setActiveIndex(0);
      }
    } catch {
      setNations([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadNations(mode, search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  const handleSearchChange = (val: string) => {
    setSearch(val);
    void loadNations(mode, val);
  };

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      <HeaderCenterPortal>
        <div className="w-full max-w-[330px] bg-stone-100 border border-stone-200/90 rounded-2xl p-1 flex items-center gap-1 shadow-xs">
          <button
            type="button"
            onClick={() => {
              setMode('ranking');
              celestialAudio.playOrbSelect();
            }}
            aria-label="Trier par classement"
            title="Classement"
            className={`w-7.5 h-7.5 rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              mode === 'ranking'
                ? 'bg-[#003399] text-[#E8B13A] shadow-xs'
                : 'text-stone-600 hover:bg-white/70'
            }`}
          >
            <Trophy className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMode('random');
              void loadNations('random', search);
              celestialAudio.playOrbSelect();
            }}
            aria-label="Ordre aléatoire"
            title="Aléatoire"
            className={`w-7.5 h-7.5 rounded-xl flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
              mode === 'random'
                ? 'bg-[#003399] text-[#E8B13A] shadow-xs'
                : 'text-stone-600 hover:bg-white/70'
            }`}
          >
            <Shuffle className="w-3.5 h-3.5" />
          </button>

          <div className="w-px h-4.5 bg-stone-200 mx-0.5 shrink-0" />

          <div className="relative flex-1 min-w-0">
            <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={search}
              onChange={(e) => handleSearchChange(e.target.value)}
              placeholder="Choisir une nation..."
              aria-label="Rechercher une nation"
              className="w-full h-7.5 pl-7.5 pr-6 rounded-xl bg-white/85 focus:bg-white text-xs text-stone-900 placeholder:text-stone-400 outline-none border border-transparent focus:border-[#003399]/30 transition-colors"
            />
            {search && (
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                aria-label="Effacer"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </HeaderCenterPortal>

      {/* Carrousel 3D immersif des Nations */}
      {loading && nations.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs font-medium text-stone-500">
          Chargement des nations...
        </div>
      ) : (
        <ImmersiveCarousel3D<Nation>
          items={nations}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          getKey={(n: Nation) => `nation-card-${n.id}`}
          disabled={Boolean(shareItem) || Boolean(infoNation)}
          prevAriaLabel="Nation précédente"
          nextAriaLabel="Nation suivante"
          onCenterClick={(nation) => {
            celestialAudio.playOrbSelect();
            onNavigate({ type: 'nation_profile', nationId: nation.id });
          }}
          emptyState={
            <div className="text-center space-y-2">
              <p className="text-sm font-medium text-stone-700">
                Aucune nation ne correspond à « {search} ».
              </p>
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="px-4 py-1.5 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
              >
                Afficher toutes les nations
              </button>
            </div>
          }
          renderCard={(nation, { isCenter, diff }) => {
            const isThisPlaying = isCenter && playingVideoId === nation.id;

            return (
              <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0B1736] text-white">
                {isThisPlaying ? (
                  <video
                    src="/sample.mp4"
                    poster={nation.coverUrl}
                    autoPlay
                    loop
                    muted={isMuted}
                    playsInline
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                ) : (
                  <img
                    src={nation.coverUrl}
                    alt={nation.name}
                    loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061233]/92 via-transparent to-[#061233]/35 pointer-events-none" />

                {/* Haut : Icône vidéo classique en haut à droite sur la carte centrale */}
                <div
                  className="relative z-10 flex items-center justify-end gap-1.5"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  {isCenter && (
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
                          title={isMuted ? 'Activer le son' : 'Couper le son'}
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
                          setPlayingVideoId((prev) =>
                            prev === nation.id ? null : nation.id
                          );
                        }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md border transition-colors cursor-pointer ${
                          isThisPlaying
                            ? 'bg-[#003399] text-[#E8B13A] border-[#E8B13A]'
                            : 'bg-black/55 hover:bg-[#003399] border-white/25 text-white'
                        }`}
                        title={isThisPlaying ? 'Pause' : 'Lire le teaser'}
                        aria-label={
                          isThisPlaying ? 'Mettre en pause' : 'Lire le teaser'
                        }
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

                {/* Milieu droite vertical : Info pays au-dessus + Partage en dessous */}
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
                        setInfoNation(nation);
                      }}
                      className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      title={`En savoir plus sur ${nation.name}`}
                      aria-label={`En savoir plus sur ${nation.name}`}
                    >
                      <ElegantInfoIcon className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        celestialAudio.playOrbSelect();
                        setShareItem({
                          title: `${nation.flag} ${nation.name}`,
                          id: `nation-${nation.id}`,
                        });
                      }}
                      className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      title={`Partager ${nation.name}`}
                      aria-label={`Partager ${nation.name}`}
                    >
                      <Share className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Bas épuré : Drapeau + Nom, Rang neutre, Continent + accès discret */}
                {isCenter ? (
                  <div
                    className="relative z-10 space-y-1 pt-4"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5 min-w-0">
                        <span className="text-base leading-none drop-shadow shrink-0">
                          {nation.flag}
                        </span>
                        <h2 className="font-heading text-base sm:text-[17px] font-semibold tracking-tight truncate drop-shadow">
                          {nation.name}
                        </h2>
                      </div>

                      <span className="shrink-0 px-2 py-0.5 rounded-lg text-[11px] font-semibold border bg-black/50 text-white/95 border-white/20">
                        #{nation.stats.rank}
                      </span>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] text-white/75 truncate">
                        {nation.continent}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          celestialAudio.playOrbSelect();
                          onNavigate({
                            type: 'nation_profile',
                            nationId: nation.id,
                          });
                        }}
                        className="w-7 h-7 rounded-full bg-white/12 hover:bg-white/25 border border-white/20 text-white/90 flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        title={`Ouvrir ${nation.name}`}
                        aria-label={`Ouvrir ${nation.name}`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 flex items-center justify-between gap-1.5 pt-2">
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-sm leading-none shrink-0">{nation.flag}</span>
                      <span className="font-heading text-xs sm:text-sm font-medium text-white/95 truncate">
                        {nation.name}
                      </span>
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold text-white/75">
                      #{nation.stats.rank}
                    </span>
                  </div>
                )}
              </div>
            );
          }}
        />
      )}

      {infoNation && (
        <NationInfoModal
          nation={infoNation}
          onClose={() => setInfoNation(null)}
          onDiscover={() => {
            const targetId = infoNation.id;
            setInfoNation(null);
            celestialAudio.playOrbSelect();
            onNavigate({ type: 'nation_profile', nationId: targetId });
          }}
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
