import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ChevronRight, Share } from 'lucide-react';
import { Nation, OrganizationProfile } from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import {
  VoyageSwipeCard,
  buildVoyageSwipeCards,
  getVoyageDestinationWithNation,
} from '../../data/voyageData';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { celestialAudio } from '../../utils/celestialAudio';
import { useI18n } from '../../i18n/i18nContext';

interface VoyageDestinationScreenProps {
  nationId: string;
  onNavigate: (screen: ViewScreen) => void;
}

export const VoyageDestinationScreen: React.FC<VoyageDestinationScreenProps> = ({
  nationId,
  onNavigate,
}) => {
  const { t } = useI18n();
  const [nations, setNations] = useState<Nation[]>([]);
  const [organizations, setOrganizations] = useState<OrganizationProfile[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveIndex(0);
    Promise.all([
      yonyRepository.getNations('rank', ''),
      yonyRepository.listOrganizations(),
    ])
      .then(([nationList, orgList]) => {
        if (!active) return;
        setNations(nationList);
        setOrganizations(orgList);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [nationId]);

  const resolved = useMemo(
    () => getVoyageDestinationWithNation(nationId, nations),
    [nationId, nations]
  );
  const destination = resolved?.destination;
  const nation = resolved?.nation;

  const cards = useMemo<VoyageSwipeCard[]>(() => {
    if (!destination) return [];
    return buildVoyageSwipeCards(destination, organizations);
  }, [destination, organizations]);

  const handleCardAction = (card: VoyageSwipeCard) => {
    if (card.kind === 'SPONSOR' && card.organizationId && nation) {
      celestialAudio.playOrbSelect();
      onNavigate({
        type: 'organization_profile',
        organizationId: card.organizationId,
        returnToNationId: nation.id,
        returnTo: { type: 'voyage_destination', nationId: nation.id },
      });
    }
  };

  if (loading && !nation) {
    return (
      <div className="w-full h-full bg-[#FFFFFF] flex items-center justify-center text-xs text-stone-500">
        Chargement...
      </div>
    );
  }

  if (!destination || !nation) {
    return (
      <div className="w-full h-full bg-[#FFFFFF] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <p className="text-sm font-medium text-stone-700">Étape introuvable.</p>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'voyage' })}
          className="px-4 py-2 rounded-full bg-[#003399] text-white text-xs font-bold cursor-pointer"
        >
          Retour au Voyage
        </button>
      </div>
    );
  }

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      <HeaderCenterPortal>
        <div className="flex items-center justify-center gap-2 min-w-0 max-w-full px-1">
          <button
            type="button"
            onClick={() => {
              celestialAudio.playOrbSelect();
              onNavigate({ type: 'voyage', initialNationId: nation.id });
            }}
            className="w-8 h-8 rounded-full text-[#003399] hover:bg-stone-100/90 active:scale-95 flex items-center justify-center shrink-0 transition-all cursor-pointer"
            aria-label="Retour au Voyage"
            title="Retour"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>

          <h1 className="font-heading text-[15px] sm:text-base font-semibold tracking-tight text-[#003399] truncate">
            {nation.flag} {nation.name}
          </h1>
        </div>
      </HeaderCenterPortal>

      <ImmersiveCarousel3D<VoyageSwipeCard>
        items={cards}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        getKey={(card) => card.id}
        disabled={Boolean(shareItem)}
        prevAriaLabel="Carte précédente"
        nextAriaLabel="Carte suivante"
        onCenterClick={handleCardAction}
        emptyState={
          <div className="text-center space-y-2">
            <p className="text-sm font-medium text-stone-700">
              Aucun contenu pour cette étape.
            </p>
          </div>
        }
        renderCard={(card, { isCenter, diff }) => {
          const isSponsor = card.kind === 'SPONSOR';
          const canOpenOrg = isSponsor && Boolean(card.organizationId);

          return (
            <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#0B1736] text-white">
              <img
                src={card.imageUrl}
                alt={card.title}
                loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
              />

              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#061233]/92 via-transparent to-[#061233]/40" />

              {/* Haut : Sceau de l'œuf-iris pour le voyage, étiquette discrète Sponsor sinon */}
              <div className="relative z-10 flex items-center justify-between gap-2">
                {isSponsor ? (
                  <span className="text-[8.5px] sm:text-[9px] font-semibold uppercase tracking-[0.14em] px-2 py-[3px] rounded-full bg-[#E8B13A]/92 text-[#061233] shadow-xs">
                    {t.voyage.sponsor}
                  </span>
                ) : (
                  <span
                    className="w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center"
                    title={t.voyage.eggJourney}
                    aria-label={t.voyage.eggJourney}
                  >
                    <img
                      src="/yony-egg-emblem.svg"
                      alt="Yony Games"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                    />
                  </span>
                )}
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
                        title: `${nation.flag} ${nation.name} · ${card.title}`,
                        id: card.id,
                      });
                    }}
                    className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    title={`Partager ${card.title}`}
                    aria-label={`Partager ${card.title}`}
                  >
                    <Share className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Bas : Titre + légende courte uniquement */}
              {isCenter ? (
                <div
                  className="relative z-10 space-y-0.5 pt-4"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <h2 className="font-heading text-base sm:text-[17px] font-semibold tracking-tight truncate drop-shadow">
                    {card.title}
                  </h2>

                  {isSponsor && (
                    <p className="text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#E8B13A]/95 truncate">
                      Yony Place
                    </p>
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <p className="text-[11px] text-white/85 truncate">
                      {card.subtitle}
                    </p>

                    {canOpenOrg && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleCardAction(card);
                        }}
                        className="w-7 h-7 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
                        title={`Voir ${card.title}`}
                        aria-label={`Voir ${card.title}`}
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="relative z-10 pt-2 min-w-0">
                  <span className="font-heading text-xs sm:text-sm font-medium text-white/95 truncate block">
                    {card.title}
                  </span>
                </div>
              )}
            </div>
          );
        }}
      />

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
