import React, { useEffect, useState } from 'react';
import { Trophy } from 'lucide-react';
import { Nation } from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { celestialAudio } from '../../utils/celestialAudio';
import { EditorialArtworkBackdrop } from './EditorialArtworkBackdrop';

interface RankingCarouselScreenProps {
  onNavigate: (screen: ViewScreen) => void;
}

export const RankingCarouselScreen: React.FC<RankingCarouselScreenProps> = ({
  onNavigate,
}) => {
  const [rankedNations, setRankedNations] = useState<Nation[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    yonyRepository
      .getNations('rank')
      .then((list) => {
        if (active) setRankedNations(list);
      })
      .catch(() => {
        if (active) setRankedNations([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const currentNation = rankedNations[activeIndex];

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      {/* Bandeau d'en-tête sobre : Classement officiel par résultats */}
      <div className="shrink-0 w-full max-w-2xl mx-auto px-4 pt-1 pb-1.5 flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Trophy className="w-4 h-4 text-[#E8B13A]" />
          <span className="font-heading text-xs sm:text-sm font-semibold text-[#003399]">
            Classement international des Nations
          </span>
        </div>
        {currentNation && (
          <span className="text-[11px] font-medium text-stone-500">
            #{currentNation.stats.rank} / {rankedNations.length}
          </span>
        )}
      </div>

      {loading && rankedNations.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs font-medium text-stone-500">
          Calcul du classement officiel...
        </div>
      ) : (
        <ImmersiveCarousel3D<Nation>
          items={rankedNations}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          getKey={(n: Nation) => `ranking-card-${n.id}`}
          prevAriaLabel="Rang précédent"
          nextAriaLabel="Rang suivant"
          onCenterClick={(nation) => {
            celestialAudio.playOrbSelect();
            onNavigate({ type: 'nation_profile', nationId: nation.id });
          }}
          renderCard={(nation, { isCenter, diff }) => {
            const isFirst = nation.stats.rank === 1;
            const isTopThree = nation.stats.rank <= 3;

            return (
              <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#071538] text-white">
                {nation.coverUrl ? (
                  <img
                    src={nation.coverUrl}
                    alt={nation.name}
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
                {/* Voiles discrets haut/bas uniquement pour laisser la photographie respirer au centre */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/90 via-transparent to-[#05102E]/40 pointer-events-none" />

                {/* Haut : Grand rang officiel */}
                <div className="relative z-10 flex items-start justify-between">
                  <div
                    className={`px-3 h-9 sm:h-10 rounded-xl flex items-center justify-center font-heading text-base sm:text-lg font-bold shadow-md ${
                      isFirst
                        ? 'bg-[#E8B13A] text-[#05102E]'
                        : isTopThree
                        ? 'bg-[#003399] text-[#E8B13A] border border-[#E8B13A]/70'
                        : 'bg-[#003399]/90 text-white border border-white/25'
                    }`}
                  >
                    #{nation.stats.rank}
                  </div>
                </div>

                {/* Bas : Composition éditoriale épurée (Drapeau + Pays + Points officiels sur la carte centrale) */}
                {isCenter ? (
                  <div className="relative z-10 space-y-2 pt-4">
                    <div className="flex items-center gap-2.5">
                      <span className="text-2xl sm:text-3xl leading-none drop-shadow">
                        {nation.flag}
                      </span>
                      <h2 className="font-heading text-xl sm:text-2xl font-bold tracking-tight text-white truncate drop-shadow">
                        {nation.name}
                      </h2>
                    </div>

                    <div className="flex items-baseline justify-between border-t border-white/20 pt-2">
                      <span className="font-heading text-lg sm:text-xl font-bold text-[#E8B13A] tracking-tight">
                        {nation.stats.points.toLocaleString('fr-FR')} pts
                      </span>
                      <span className="text-[11px] font-medium text-white/80">
                        Profil national →
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Cartes latérales allégées : invitation discrète au swipe */
                  <div className="relative z-10 flex items-center gap-2 pt-2">
                    <span className="text-lg leading-none">{nation.flag}</span>
                    <span className="font-heading text-sm font-semibold text-white/95 truncate">
                      {nation.name}
                    </span>
                  </div>
                )}
              </div>
            );
          }}
        />
      )}
    </div>
  );
};
