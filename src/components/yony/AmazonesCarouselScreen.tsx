import React, { useEffect, useState } from 'react';
import {
  Pause,
  Play,
  Search,
  Share,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  AmazoneAmbassador,
  AmazoneCatalogEntry,
  SacredSeed,
} from '../../domain/types';
import {
  AmazoneValueCombination,
  getAmazoneValueCombination,
} from '../../data/yonyData';
import { yonyRepository } from '../../domain/repository';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { IKIN_PALETTES, IkinSeedIcon } from './IkinSeeds';
import { AmazoneHeroineArt, hasHeroineArtwork } from './AmazoneHeroineArt';
import { celestialAudio } from '../../utils/celestialAudio';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { OpenBookIcon } from '../YonywoodBrandIcons';
import { useAuth } from '../../services/authContext';
import { useI18n } from '../../i18n/i18nContext';
import { getLocalizedAmazoneValue } from '../../data/amazoneValuesI18n';

function shuffleCards<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

interface AmazonesCarouselScreenProps {
  onNavigate: (screen: ViewScreen) => void;
  initialAmazoneId?: string;
  initialIndex?: number;
}

type AmazoneFilter = 'all' | 'LIBERATED' | 'PENDING';

type InfoModalState =
  | {
      kind: 'ambassador';
      amazone: AmazoneCatalogEntry;
      ambassador: AmazoneAmbassador;
    }
  | {
      kind: 'value';
      amazone: AmazoneCatalogEntry;
      combo: AmazoneValueCombination;
    };

const NATION_FLAGS: Record<string, string> = {
  benin: '🇧🇯',
  'sao-tome-et-principe': '🇸🇹',
  gabon: '🇬🇦',
  'afrique-du-sud': '🇿🇦',
  madagascar: '🇲🇬',
  ethiopie: '🇪🇹',
  egypte: '🇪🇬',
  maroc: '🇲🇦',
  'suede-sapmi': '🇸🇪',
  turquie: '🇹🇷',
  inde: '🇮🇳',
  vietnam: '🇻🇳',
  japon: '🇯🇵',
  indonesie: '🇮🇩',
  australie: '🇦🇺',
  vanuatu: '🇻🇺',
  aotearoa: '🇳🇿',
  'rapa-nui': '🇨🇱',
  perou: '🇵🇪',
  bresil: '🇧🇷',
  colombie: '🇨🇴',
  mexique: '🇲🇽',
  jamaique: '🇯🇲',
  'etats-unis': '🇺🇸',
};

const SacredSeedsRow: React.FC<{ seeds: SacredSeed[] }> = ({ seeds }) => {
  const list =
    seeds && seeds.length === 4
      ? seeds
      : [
          { id: 'feu' as const, label: 'Ikin de Feu', unlocked: false },
          { id: 'terre' as const, label: 'Ikin de Terre', unlocked: false },
          { id: 'air' as const, label: 'Ikin d’Air', unlocked: false },
          { id: 'eau' as const, label: 'Ikin d’Eau', unlocked: false },
        ];

  return (
    <div
      className="flex items-center gap-1.5"
      aria-label="Quatre Ikin sacrés"
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      {list.map((seed) => {
        const palette = IKIN_PALETTES[seed.id] || IKIN_PALETTES.terre;
        const name = palette.name || seed.label;
        return (
          <span
            key={seed.id}
            title={
              seed.unlocked
                ? `${name} · Validé`
                : `${name} · Non validé`
            }
            style={{
              borderColor: seed.unlocked ? palette.base : '#FFFFFF',
            }}
            className="w-6.5 h-6.5 rounded-full flex items-center justify-center bg-white border-2 shadow-sm transition-all"
          >
            <IkinSeedIcon id={seed.id} unlocked={seed.unlocked} className="w-4 h-4" />
          </span>
        );
      })}
    </div>
  );
};

export const AmazonesCarouselScreen: React.FC<AmazonesCarouselScreenProps> = ({
  onNavigate,
  initialAmazoneId,
  initialIndex,
}) => {
  const { competitionActor } = useAuth();
  const { lang, t } = useI18n();
  const isDelegationMember = Boolean(competitionActor);
  const [filter, setFilter] = useState<AmazoneFilter>('all');
  const [search, setSearch] = useState('');
  const [amazones, setAmazones] = useState<AmazoneCatalogEntry[]>([]);
  const [activeIndex, setActiveIndex] = useState(initialIndex ?? 0);
  const [loading, setLoading] = useState(true);
  // Bascule entre l'ambassadrice réelle et la super-héroïne masquée de la valeur
  const [flippedValueMap, setFlippedValueMap] = useState<Record<string, boolean>>({});
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  const [selectedInfoModal, setSelectedInfoModal] = useState<InfoModalState | null>(null);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);

  useEffect(() => {
    setPlayingVideoId(null);
  }, [activeIndex]);

  const loadAmazones = async (status: AmazoneFilter, q: string) => {
    setLoading(true);
    try {
      const data = await yonyRepository.getAmazones(status, q);
      const completeItems = data.items.filter(
        (a) =>
          Boolean(a.ambassador) &&
          Boolean(a.ambassador?.portraitUrl) &&
          hasHeroineArtwork(a.value)
      );
      const shouldShuffle =
        !isDelegationMember && !initialAmazoneId && q === '' && status === 'all';
      const finalItems = shouldShuffle ? shuffleCards(completeItems) : completeItems;
      setAmazones(finalItems);
      if (initialAmazoneId && q === '' && status === 'all') {
        const idx = finalItems.findIndex((a) => a.id === initialAmazoneId);
        setActiveIndex(idx >= 0 ? idx : initialIndex ?? 0);
      } else if (typeof initialIndex === 'number' && q === '' && status === 'all') {
        setActiveIndex(
          finalItems.length > 0 ? Math.min(initialIndex, finalItems.length - 1) : 0
        );
      } else {
        setActiveIndex(0);
      }
    } catch {
      setAmazones([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAmazones(filter, search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const handleSearch = (val: string) => {
    setSearch(val);
    void loadAmazones(filter, val);
  };

  const toggleFilter = (target: 'LIBERATED' | 'PENDING') => {
    celestialAudio.playOrbSelect();
    setFilter((prev) => (prev === target ? 'all' : target));
  };

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      {/* Barre de filtres et recherche réservée aux membres de délégation */}
      {isDelegationMember && (
        <HeaderCenterPortal>
          <div className="w-full max-w-[380px] sm:max-w-[410px] bg-stone-100 border border-stone-200/90 rounded-2xl p-1 flex items-center gap-1 shadow-xs">
            <button
              type="button"
              onClick={() => toggleFilter('LIBERATED')}
              className={`px-2.5 h-7.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === 'LIBERATED'
                  ? 'bg-[#003399] text-white shadow-xs'
                  : 'text-stone-700 hover:bg-white/70'
              }`}
            >
              Valeurs libérées
            </button>
            <button
              type="button"
              onClick={() => toggleFilter('PENDING')}
              className={`px-2.5 h-7.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                filter === 'PENDING'
                  ? 'bg-[#003399] text-white shadow-xs'
                  : 'text-stone-700 hover:bg-white/70'
              }`}
            >
              À libérer
            </button>

            <div className="w-px h-4.5 bg-stone-200 mx-0.5 shrink-0" />

            <div className="relative flex-1 min-w-0">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Rechercher..."
                aria-label="Rechercher une valeur ou une ambassadrice"
                className="w-full h-7.5 pl-7.5 pr-6 rounded-xl bg-white/85 focus:bg-white text-xs text-stone-900 placeholder:text-stone-400 outline-none border border-transparent focus:border-[#003399]/30 transition-colors"
              />
              {search && (
                <button
                  type="button"
                  onClick={() => handleSearch('')}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                  aria-label="Effacer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>
          </div>
        </HeaderCenterPortal>
      )}

      {/* Carrousel 3D fenêtré des Amazones (clic sur la carte centrale inactif, réservé aux futures vidéos) */}
      {loading && amazones.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs font-medium text-stone-500">
          Chargement des Amazones...
        </div>
      ) : (
        <ImmersiveCarousel3D<AmazoneCatalogEntry>
          items={amazones}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          getKey={(a: AmazoneCatalogEntry) => a.id}
          disabled={Boolean(selectedInfoModal) || Boolean(shareItem)}
          prevAriaLabel="Amazone précédente"
          nextAriaLabel="Amazone suivante"
          emptyState={
            <div className="text-center space-y-2">
              <p className="text-sm text-stone-600">{t.amazones.empty}</p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  handleSearch('');
                }}
                className="px-4 py-1.5 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
              >
                {t.amazones.showAll}
              </button>
            </div>
          }
          renderCard={(entry, { isCenter, diff }) => {
            const amb = entry.ambassador;
            const showSymbolicFace = !amb || Boolean(flippedValueMap[entry.id]);
            const isThisPlaying = Boolean(
              amb && isCenter && !showSymbolicFace && playingVideoId === entry.id
            );
            const firstName = amb ? amb.fullName.split(/\s+/)[0] : '';
            const countryFlag = amb
              ? amb.countryFlag
              : NATION_FLAGS[entry.linkedNationId] || '🌍';
            const countryName = amb ? amb.countryName : entry.linkedNationName;
            const localizedVal = getLocalizedAmazoneValue(entry.value, lang);

            return (
              <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-gradient-to-b from-[#003399] via-[#00246B] to-[#05102E] text-white">
                {/* Alternance entre l'ambassadrice réelle et la super-héroïne masquée incarnant la valeur */}
                {!showSymbolicFace && amb ? (
                  <>
                    {isThisPlaying ? (
                      <video
                        src="/sample.mp4"
                        poster={amb.portraitUrl}
                        autoPlay
                        loop
                        muted={isMuted}
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      />
                    ) : (
                      <img
                        src={amb.portraitUrl}
                        alt={firstName}
                        loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-transparent to-[#05102E]/45 pointer-events-none" />
                  </>
                ) : (
                  <>
                    <AmazoneHeroineArt value={entry.value} />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/92 via-transparent to-[#05102E]/35 pointer-events-none" />
                  </>
                )}

                {/* Haut : 4 Ikin sacrés sur fond blanc + icône vidéo classique en haut à droite */}
                <div
                  className="relative z-10 flex items-center justify-between gap-2"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <SacredSeedsRow seeds={entry.sacredSeeds} />

                  <div className="flex items-center gap-1.5 shrink-0">
                    {showSymbolicFace && (
                      <span className="text-[8.5px] font-semibold uppercase tracking-[0.14em] px-2 py-[3px] rounded-full bg-black/45 backdrop-blur-sm border border-white/20 text-white/90">
                        {t.amazones.illustration}
                      </span>
                    )}

                  {amb && isCenter && (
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
                          if (showSymbolicFace) {
                            setFlippedValueMap((prev) => ({
                              ...prev,
                              [entry.id]: false,
                            }));
                            setPlayingVideoId(entry.id);
                          } else {
                            setPlayingVideoId((prev) =>
                              prev === entry.id ? null : entry.id
                            );
                          }
                        }}
                        className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md border transition-colors cursor-pointer ${
                          isThisPlaying
                            ? 'bg-[#003399] text-[#E8B13A] border-[#E8B13A]'
                            : 'bg-black/55 hover:bg-[#003399] border-white/25 text-white'
                        }`}
                        title={isThisPlaying ? 'Pause' : 'Lire la vidéo'}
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
                </div>

                {/* Milieu droite vertical : Information + Partage */}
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
                        if (!showSymbolicFace && amb) {
                          setSelectedInfoModal({
                            kind: 'ambassador',
                            amazone: entry,
                            ambassador: amb,
                          });
                        } else {
                          setSelectedInfoModal({
                            kind: 'value',
                            amazone: entry,
                            combo: getAmazoneValueCombination(entry.value),
                          });
                        }
                      }}
                      className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      title={
                        !showSymbolicFace && amb
                          ? `À propos de ${firstName}`
                          : `En savoir plus sur l’Amazone ${entry.value}`
                      }
                      aria-label={
                        !showSymbolicFace && amb
                          ? `À propos de ${firstName}`
                          : `En savoir plus sur l’Amazone ${entry.value}`
                      }
                    >
                      <OpenBookIcon className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        celestialAudio.playOrbSelect();
                        setShareItem({
                          title: firstName ? `${entry.value} · ${firstName}` : entry.value,
                          id: entry.id,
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

                {/* Bas : texte à gauche + vignette interactive sans texte à droite */}
                {isCenter ? (
                  <div
                    className="relative z-20 pt-3 flex items-end justify-between gap-3"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
                    <div className="min-w-0 flex-1 space-y-1">
                      {amb && !showSymbolicFace ? (
                        <>
                          <p className="text-[10px] uppercase tracking-[0.14em] text-[#E8B13A] font-semibold truncate">
                            {localizedVal.label}
                          </p>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              celestialAudio.playOrbSelect();
                              onNavigate({
                                type: 'profile',
                                protagonistId: amb.profileId,
                                returnTo: {
                                  type: 'amazones',
                                  initialAmazoneId: entry.id,
                                  initialIndex: activeIndex,
                                },
                              });
                            }}
                            className="flex items-baseline gap-1.5 max-w-full text-left font-heading text-base sm:text-[17px] font-semibold tracking-tight leading-snug hover:text-[#E8B13A] transition-colors cursor-pointer"
                            title={firstName}
                          >
                            <span className="truncate">{firstName}</span>
                            <span className="text-[11px] font-medium text-white/75 shrink-0">
                              · {t.amazones.yonyStar}
                            </span>
                          </button>

                          <p className="text-[11.5px] sm:text-xs text-white/85 font-medium truncate">
                            {countryFlag} {countryName}
                          </p>
                        </>
                      ) : (
                        <p className="font-heading text-base sm:text-[17px] font-semibold tracking-tight leading-snug text-[#E8B13A] truncate">
                          {localizedVal.label}
                        </p>
                      )}
                    </div>

                    {amb && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          celestialAudio.playOrbSelect();
                          if (!showSymbolicFace) {
                            setPlayingVideoId((prev) =>
                              prev === entry.id ? null : prev
                            );
                          }
                          setFlippedValueMap((prev) => ({
                            ...prev,
                            [entry.id]: !prev[entry.id],
                          }));
                        }}
                        className="relative w-[52px] h-[88px] sm:w-[58px] sm:h-[98px] shrink-0 rounded-xl overflow-hidden border border-white/70 ring-1 ring-[#E8B13A]/55 bg-[#05102E] shadow-[0_10px_24px_rgba(0,0,0,0.48)] hover:scale-[1.04] active:scale-95 transition-transform duration-200 cursor-pointer"
                        title={
                          showSymbolicFace
                            ? `Afficher ${firstName}, Yony Star`
                            : `Afficher l’Amazone ${entry.value}`
                        }
                        aria-label={
                          showSymbolicFace
                            ? `Afficher ${firstName}, Yony Star`
                            : `Afficher l’Amazone ${entry.value}`
                        }
                      >
                        {showSymbolicFace ? (
                          <img
                            src={amb.portraitUrl}
                            alt=""
                            loading="lazy"
                            decoding="async"
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                          />
                        ) : (
                          <AmazoneHeroineArt value={entry.value} />
                        )}
                      </button>
                    )}
                  </div>
                ) : (
                  <div className="relative z-10 pt-2 space-y-0.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#E8B13A] font-semibold truncate">
                      {localizedVal.label}
                    </p>
                    {amb && !showSymbolicFace && (
                      <p className="font-heading text-xs sm:text-sm font-semibold text-white/95 truncate">
                        {countryFlag} {firstName} · {t.amazones.yonyStar}
                      </p>
                    )}
                  </div>
                )}
              </div>
            );
          }}
        />
      )}

      {/* MODALE CONTEXTUELLE LÉGÈRE (LARGEUR DE LA CARTE VIDÉO, SANS VOILE SOMBRE) */}
      {selectedInfoModal && (
        <div
          onClick={() => setSelectedInfoModal(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent"
        >
          {selectedInfoModal.kind === 'ambassador' ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative overflow-hidden w-[min(calc(100vw-64px),290px)] max-w-[228px] sm:max-w-[270px] md:max-w-[290px] bg-white rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 p-5 text-stone-900"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute top-0 left-0 w-20 h-20 z-0"
              >
                <defs>
                  <linearGradient id="ambModalTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="ambModalTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                  </linearGradient>
                </defs>
                <path d="M 0,0 L 70,0 C 56,40 32,64 0,76 Z" fill="url(#ambModalTopWarm)" />
                <path
                  d="M 70,0 L 92,0 C 74,50 44,78 0,96 L 0,76 C 32,64 56,40 70,0 Z"
                  fill="url(#ambModalTopBlue)"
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
                  <linearGradient id="ambModalBotWarm" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="ambModalBotBlue" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                  </linearGradient>
                </defs>
                <path d="M 120,120 L 50,120 C 64,80 88,56 120,44 Z" fill="url(#ambModalBotWarm)" />
                <path
                  d="M 50,120 L 28,120 C 46,70 76,42 120,24 L 120,44 C 88,56 64,80 50,120 Z"
                  fill="url(#ambModalBotBlue)"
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
                onClick={() => setSelectedInfoModal(null)}
                className="relative z-20 float-right -mt-1 -mr-1 w-7 h-7 rounded-full bg-stone-100/90 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="relative z-10 space-y-3">
                <div className="pr-7 space-y-0.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#003399]">
                    Yony Star · {selectedInfoModal.amazone.value}
                  </p>
                  <h3 className="font-heading text-lg font-bold text-stone-900 leading-tight">
                    {selectedInfoModal.ambassador.fullName}
                  </h3>
                  <p className="text-xs text-stone-500 font-medium">
                    {selectedInfoModal.ambassador.countryFlag}{' '}
                    {selectedInfoModal.ambassador.countryName}
                  </p>
                </div>

                <p className="text-xs text-stone-700 leading-relaxed">
                  {selectedInfoModal.ambassador.shortBio}
                </p>

                <div className="p-2.5 rounded-2xl bg-[#FAF7F2]/90 border border-stone-200/80">
                  <p className="text-[11px] italic text-stone-700 leading-snug">
                    « {selectedInfoModal.ambassador.ambassadorRoleStatement ||
                      selectedInfoModal.ambassador.projectOrCommitment} »
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    const profileId = selectedInfoModal.ambassador.profileId;
                    const amazoneId = selectedInfoModal.amazone.id;
                    setSelectedInfoModal(null);
                    onNavigate({
                      type: 'profile',
                      protagonistId: profileId,
                      returnTo: {
                        type: 'amazones',
                        initialAmazoneId: amazoneId,
                        initialIndex: activeIndex,
                      },
                    });
                  }}
                  className="w-full py-2.5 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  Voir son profil
                </button>
              </div>
            </div>
          ) : (
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative overflow-hidden w-[min(calc(100vw-64px),290px)] max-w-[228px] sm:max-w-[270px] md:max-w-[290px] bg-white rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 px-5 py-6 text-center text-stone-900"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute top-0 left-0 w-20 h-20 z-0"
              >
                <defs>
                  <linearGradient id="valModalTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="valModalTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.14" />
                  </linearGradient>
                </defs>
                <path d="M 0,0 L 70,0 C 56,40 32,64 0,76 Z" fill="url(#valModalTopWarm)" />
                <path
                  d="M 70,0 L 92,0 C 74,50 44,78 0,96 L 0,76 C 32,64 56,40 70,0 Z"
                  fill="url(#valModalTopBlue)"
                />
                <path
                  d="M 92,0 C 74,50 44,78 0,96"
                  fill="none"
                  stroke="#9CC0EE"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
              </svg>

              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute bottom-0 right-0 w-20 h-20 z-0"
              >
                <defs>
                  <linearGradient id="valModalBotWarm" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.32" />
                    <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="valModalBotBlue" x1="100%" y1="100%" x2="0%" y2="0%">
                    <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.14" />
                  </linearGradient>
                </defs>
                <path d="M 120,120 L 50,120 C 64,80 88,56 120,44 Z" fill="url(#valModalBotWarm)" />
                <path
                  d="M 50,120 L 28,120 C 46,70 76,42 120,24 L 120,44 C 88,56 64,80 50,120 Z"
                  fill="url(#valModalBotBlue)"
                />
                <path
                  d="M 28,120 C 46,70 76,42 120,24"
                  fill="none"
                  stroke="#9CC0EE"
                  strokeOpacity="0.28"
                  strokeWidth="1.2"
                />
              </svg>

              <button
                type="button"
                onClick={() => setSelectedInfoModal(null)}
                className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-stone-100/90 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-3.5 h-3.5" />
              </button>

              {(() => {
                const modalVal = getLocalizedAmazoneValue(
                  selectedInfoModal.combo.value,
                  lang
                );
                return (
                  <div className="relative z-10 px-1 space-y-3">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500">
                      {selectedInfoModal.amazone.liberationStatus === 'LIBERATED'
                        ? t.amazones.liberated
                        : t.amazones.toLiberate}
                    </p>

                    <h3 className="font-heading text-xl font-bold text-[#003399] tracking-tight">
                      {modalVal.label}
                    </h3>

                    <p className="inline-flex items-center justify-center gap-1.5 font-heading text-[13px] sm:text-[14px] font-semibold text-stone-800">
                      <span>{modalVal.factorA}</span>
                      <span className="text-[#E8B13A] font-bold">×</span>
                      <span>{modalVal.factorB}</span>
                    </p>

                    <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#E8B13A]/75 to-transparent mx-auto" />

                    <div className="space-y-1 text-center">
                      <p className="text-[9.5px] font-bold uppercase tracking-[0.14em] text-[#B57B00]">
                        {t.amazones.impactHeading}
                      </p>
                      <p className="text-[11.5px] text-stone-700 leading-relaxed">
                        {modalVal.harmony}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        const valueKey = selectedInfoModal.amazone.value;
                        const amazoneId = selectedInfoModal.amazone.id;
                        setSelectedInfoModal(null);
                        celestialAudio.playOrbSelect();
                        onNavigate({
                          type: 'join',
                          initialRole: 'YONY_STAR',
                          initialAmazoneValue: valueKey,
                          returnTo: {
                            type: 'amazones',
                            initialAmazoneId: amazoneId,
                            initialIndex: activeIndex,
                          },
                        });
                      }}
                      className="w-full py-2.5 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold transition-colors cursor-pointer"
                    >
                      {t.amazones.becomeYonyStar}
                    </button>

                    {selectedInfoModal.amazone.ambassador && (
                      <p className="text-[10.5px] text-stone-500">
                        {t.amazones.yonyStar} :{' '}
                        <span className="font-semibold text-stone-800">
                          {selectedInfoModal.amazone.ambassador.fullName.split(/\s+/)[0]}
                        </span>
                      </p>
                    )}
                  </div>
                );
              })()}
            </div>
          )}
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
