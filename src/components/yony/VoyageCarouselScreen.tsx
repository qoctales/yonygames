import React, { useEffect, useState } from 'react';
import { ChevronRight, Share } from 'lucide-react';
import { Nation } from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import {
  VOYAGE_DESTINATIONS,
  VoyageDestination,
} from '../../data/voyageData';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { celestialAudio } from '../../utils/celestialAudio';
import { EditorialArtworkBackdrop } from './EditorialArtworkBackdrop';
import { useI18n } from '../../i18n/i18nContext';

interface VoyageCarouselScreenProps {
  onNavigate: (screen: ViewScreen) => void;
  initialNationId?: string;
}

interface EnrichedDestination {
  destination: VoyageDestination;
  nation: Nation;
}

export const VoyageCarouselScreen: React.FC<VoyageCarouselScreenProps> = ({
  onNavigate,
  initialNationId,
}) => {
  const { t } = useI18n();
  const [items, setItems] = useState<EnrichedDestination[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);

  useEffect(() => {
    let active = true;
    yonyRepository
      .getNations('rank', '')
      .then((nations) => {
        if (!active) return;
        const enriched: EnrichedDestination[] = [];
        for (const dest of VOYAGE_DESTINATIONS) {
          const nation = nations.find((n) => n.id === dest.nationId);
          if (nation) enriched.push({ destination: dest, nation });
        }
        setItems(enriched);

        if (initialNationId) {
          const idx = enriched.findIndex((x) => x.nation.id === initialNationId);
          setActiveIndex(idx >= 0 ? idx : 0);
        } else {
          const currentIdx = enriched.findIndex((x) => x.destination.status === 'CURRENT');
          setActiveIndex(currentIdx >= 0 ? currentIdx : 0);
        }
      })
      .catch(() => {
        if (active) setItems([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [initialNationId]);

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">

      {loading && items.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs font-medium text-stone-500">
          Chargement du voyage...
        </div>
      ) : (
        <ImmersiveCarousel3D<EnrichedDestination>
          items={items}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          getKey={(item) => `voyage-${item.destination.nationId}`}
          disabled={Boolean(shareItem)}
          prevAriaLabel="Étape précédente"
          nextAriaLabel="Étape suivante"
          onCenterClick={({ nation }) => {
            celestialAudio.playOrbSelect();
            onNavigate({ type: 'voyage_destination', nationId: nation.id });
          }}
          emptyState={
            <div className="text-center space-y-2">
              <p className="text-sm font-medium text-stone-700">
                Aucune étape disponible.
              </p>
            </div>
          }
          renderCard={({ destination, nation }, { isCenter, diff }) => {
            const isCurrent = destination.status === 'CURRENT';
            const isVisited = destination.status === 'VISITED';

            return (
              <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0B1736] text-white">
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
                    accentColor={destination.legColor}
                  />
                )}

                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#061233]/92 via-transparent to-[#061233]/40" />

                {/* Haut : Niveau de l'étape uniquement (sans numérotation) */}
                <div className="relative z-10 flex items-center justify-end">
                  <span
                    className={`inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] drop-shadow ${
                      isCurrent
                        ? 'text-[#E8B13A]'
                        : isVisited
                          ? 'text-emerald-300'
                          : 'text-white/85'
                    }`}
                  >
                    <span
                      className="w-2 h-2 rounded-full shrink-0"
                      style={{
                        backgroundColor: isCurrent
                          ? '#E8B13A'
                          : isVisited
                            ? '#6EE7B7'
                            : 'rgba(255,255,255,0.65)',
                      }}
                    />
                    {destination.status === 'VISITED'
                      ? t.voyage.visited
                      : destination.status === 'CURRENT'
                      ? t.voyage.current
                      : t.voyage.upcoming}
                  </span>
                </div>

                {/* Partage latéral sur la carte centrale */}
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
                        setShareItem({
                          title: `Voyage · ${nation.flag} ${nation.name}`,
                          id: `voyage-${nation.id}`,
                        });
                      }}
                      className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      title={`Partager l'étape ${nation.name}`}
                      aria-label={`Partager l'étape ${nation.name}`}
                    >
                      <Share className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}

                {/* Bas : Drapeau + Pays + Repères culturels + accès direct swipe */}
                {isCenter ? (
                  <div
                    className="relative z-10 space-y-1 pt-4"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
                    <div className="flex items-center gap-1.5 min-w-0">
                      <span className="text-base leading-none drop-shadow shrink-0">
                        {nation.flag}
                      </span>
                      <h2 className="font-heading text-base sm:text-[17px] font-semibold tracking-tight truncate drop-shadow">
                        {nation.name}
                      </h2>
                    </div>

                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] text-white/85 truncate">
                        {destination.heritage}
                      </p>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          celestialAudio.playOrbSelect();
                          onNavigate({
                            type: 'voyage_destination',
                            nationId: nation.id,
                          });
                        }}
                        className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        title={`Ouvrir ${nation.name}`}
                        aria-label={`Ouvrir ${nation.name}`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 flex items-center gap-1.5 pt-2 min-w-0">
                    <span className="text-sm leading-none shrink-0">{nation.flag}</span>
                    <span className="font-heading text-xs sm:text-sm font-medium text-white/95 truncate">
                      {nation.name}
                    </span>
                  </div>
                )}
              </div>
            );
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
