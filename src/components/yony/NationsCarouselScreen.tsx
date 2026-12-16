import React, { useEffect, useState } from 'react';
import { Shuffle, Trophy, Search, Scroll, X } from 'lucide-react';
import { Nation } from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { DoorArchIcon } from '../YonywoodBrandIcons';
import { celestialAudio } from '../../utils/celestialAudio';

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
  const [infoNation, setInfoNation] = useState<Nation | null>(null);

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
      {/* Barre supérieure épurée : Icônes Mode (Classement / Aléatoire) + Recherche alignée sur la même ligne */}
      <div className="shrink-0 w-full max-w-2xl mx-auto px-4 pt-1 pb-1.5 flex items-center justify-between gap-2 flex-nowrap">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMode('ranking');
              celestialAudio.playOrbSelect();
            }}
            aria-label="Trier par classement"
            title="Classement"
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
              mode === 'ranking'
                ? 'bg-[#003399] text-[#E8B13A] shadow-sm'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            <Trophy className="w-4 h-4" />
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
            className={`w-9 h-9 rounded-xl flex items-center justify-center transition-colors cursor-pointer ${
              mode === 'random'
                ? 'bg-[#003399] text-[#E8B13A] shadow-sm'
                : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
            }`}
          >
            <Shuffle className="w-4 h-4" />
          </button>
        </div>

        <div className="relative flex-1 min-w-0 max-w-[230px]">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Choisir une nation..."
            aria-label="Rechercher une nation"
            className="w-full h-9 pl-8 pr-7 rounded-xl bg-stone-100 border border-stone-200 focus:border-[#003399] focus:bg-white text-xs text-stone-900 placeholder:text-stone-400 outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => handleSearchChange('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              aria-label="Effacer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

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
          disabled={Boolean(infoNation)}
          prevAriaLabel="Nation précédente"
          nextAriaLabel="Nation suivante"
          onCenterClick={(nation) => {
            celestialAudio.playOrbSelect();
            onNavigate({ type: 'nation_profile', nationId: nation.id });
          }}
          emptyState={
            <div className="text-center space-y-2">
              <p className="text-sm font-medium text-stone-700">Aucune nation ne correspond à « {search} ».</p>
              <button
                type="button"
                onClick={() => handleSearchChange('')}
                className="px-4 py-1.5 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
              >
                Afficher toutes les nations
              </button>
            </div>
          }
          renderCard={(nation, { isCenter, diff }) => (
            <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0B1736] text-white">
              <img
                src={nation.coverUrl}
                alt={nation.name}
                loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#061233]/90 via-transparent to-[#061233]/40 pointer-events-none" />

              {/* Haut : Rang + bouton discret de présentation sur la carte centrale */}
              <div
                className="relative z-10 flex items-center justify-between gap-2"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <div
                  className={`px-2.5 h-8 rounded-xl text-xs font-bold flex items-center justify-center border shadow-md ${
                    nation.stats.rank === 1
                      ? 'bg-[#E8B13A] text-[#061233] border-[#E8B13A]'
                      : 'bg-[#003399]/90 text-white border-white/25'
                  }`}
                >
                  #{nation.stats.rank}
                </div>

                {isCenter && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setInfoNation(nation);
                      celestialAudio.playOrbSelect();
                    }}
                    className="w-8.5 h-8.5 rounded-xl bg-black/55 hover:bg-[#003399] border border-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
                    title="Présentation de la délégation"
                  >
                    <Scroll className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Bas : Identité éditoriale sobre */}
              {isCenter ? (
                <div
                  className="relative z-10 space-y-2 pt-4"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-2xl leading-none drop-shadow">{nation.flag}</span>
                      <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight truncate drop-shadow">
                        {nation.name}
                      </h2>
                    </div>
                    <p className="text-[11px] text-white/75 mt-0.5 truncate">
                      {nation.continent}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-white/20 pt-2">
                    <span className="font-heading text-base font-bold text-[#E8B13A]">
                      {nation.stats.points.toLocaleString('fr-FR')} pts
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        celestialAudio.playOrbSelect();
                        onNavigate({ type: 'nation_profile', nationId: nation.id });
                      }}
                      className="inline-flex items-center gap-1.5 px-3 h-8.5 rounded-xl bg-[#003399] hover:bg-[#E8B13A] hover:text-[#061233] border border-white/25 text-white text-xs font-semibold transition-colors cursor-pointer"
                      title={`Ouvrir le profil de ${nation.name}`}
                    >
                      <DoorArchIcon className="w-3.5 h-3.5" />
                      <span>Entrer</span>
                    </button>
                  </div>
                </div>
              ) : (
                <div className="relative z-10 flex items-center gap-2 pt-2">
                  <span className="text-lg leading-none">{nation.flag}</span>
                  <span className="font-heading text-sm font-semibold text-white/95 truncate">
                    {nation.name}
                  </span>
                </div>
              )}
            </div>
          )}
        />
      )}

      {/* Modale Présentation de la Nation */}
      {infoNation && (
        <div
          onClick={() => setInfoNation(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm bg-white rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3 text-stone-900"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-3">
              <div className="flex items-center gap-2.5">
                <span className="text-2xl">{infoNation.flag}</span>
                <div>
                  <h3 className="font-heading text-base font-semibold">{infoNation.name}</h3>
                  <p className="text-[11px] text-[#003399] font-medium">
                    Rang #{infoNation.stats.rank} · {infoNation.stats.points} points
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setInfoNation(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs sm:text-[13px] text-stone-700 leading-relaxed">
              {infoNation.presentation}
            </p>

            <div className="pt-2 border-t border-stone-100 text-[11px] text-stone-600 flex items-center justify-between">
              <span>
                Délégation : {infoNation.delegation.specialistsActive}/256 spécialistes
              </span>
              <button
                type="button"
                onClick={() => {
                  const id = infoNation.id;
                  setInfoNation(null);
                  onNavigate({ type: 'nation_profile', nationId: id });
                }}
                className="px-3.5 py-1.5 rounded-xl bg-[#003399] text-white font-semibold cursor-pointer"
              >
                Ouvrir le profil
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
