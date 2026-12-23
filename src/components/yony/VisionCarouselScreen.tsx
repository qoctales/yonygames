import React, { useState } from 'react';
import { ChevronRight, Share, X } from 'lucide-react';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { OpenBookIcon } from '../YonywoodBrandIcons';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { celestialAudio } from '../../utils/celestialAudio';
import { useI18n } from '../../i18n/i18nContext';

interface VisionCarouselScreenProps {
  onNavigate: (screen: ViewScreen) => void;
}

export const VisionCarouselScreen: React.FC<VisionCarouselScreenProps> = ({
  onNavigate,
}) => {
  const { t } = useI18n();
  const cards = t.vision.cards;
  const [activeIndex, setActiveIndex] = useState(0);
  const [infoIndex, setInfoIndex] = useState<number | null>(null);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);

  const navigateTarget = (target: (typeof cards)[number]['target']) => {
    celestialAudio.playOrbSelect();
    switch (target) {
      case 'nations':
        onNavigate({ type: 'nations' });
        break;
      case 'duos':
        onNavigate({ type: 'duo_feed' });
        break;
      case 'amazones':
        onNavigate({ type: 'amazones' });
        break;
      case 'voyage':
        onNavigate({ type: 'voyage' });
        break;
      case 'join':
        onNavigate({ type: 'join', returnTo: { type: 'vision' } });
        break;
    }
  };

  const activeInfoCard = infoIndex !== null ? cards[infoIndex] : null;

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      <ImmersiveCarousel3D<(typeof cards)[number]>
        items={cards}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        getKey={(c) => c.id}
        disabled={Boolean(activeInfoCard) || Boolean(shareItem)}
        prevAriaLabel="Carte précédente"
        nextAriaLabel="Carte suivante"
        onCenterClick={(card) => {
          celestialAudio.playOrbSelect();
          navigateTarget(card.target);
        }}
        renderCard={(card, { isCenter, diff, index }) => (
          <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#061233] text-white">
            <img
              src={card.imageUrl}
              alt={card.title}
              loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
              decoding="async"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#05102E]/94 via-[#05102E]/15 to-[#05102E]/35" />

            {/* Haut : Sceau officiel œuf-iris sans fond blanc + kicker discret */}
            <div className="relative z-10 flex items-center justify-between gap-2">
              <span className="w-6.5 h-6.5 sm:w-7.5 sm:h-7.5 flex items-center justify-center shrink-0">
                <img
                  src="/yony-egg-emblem.svg"
                  alt="Yony Games"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain drop-shadow-[0_1px_4px_rgba(0,0,0,0.45)]"
                />
              </span>

              <span className="text-[9px] font-semibold uppercase tracking-[0.16em] text-white/90 drop-shadow">
                {card.kicker}
              </span>
            </div>

            {/* Milieu droite : Lecture du texte + Partage */}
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
                    setInfoIndex(index);
                  }}
                  className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                  title={card.title}
                  aria-label={card.title}
                >
                  <OpenBookIcon className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    celestialAudio.playOrbSelect();
                    setShareItem({ title: card.title, id: card.id });
                  }}
                  className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                  title="Partager"
                  aria-label="Partager"
                >
                  <Share className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Bas : Titre, sous-titre et accès direct */}
            {isCenter ? (
              <div
                className="relative z-10 space-y-1.5 pt-4"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <h2 className="font-heading text-base sm:text-lg font-semibold tracking-tight leading-tight drop-shadow">
                  {card.title}
                </h2>
                <p className="text-[11.5px] sm:text-xs text-white/85 leading-snug line-clamp-2">
                  {card.subtitle}
                </p>

                <div className="pt-1.5 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateTarget(card.target);
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-white text-[#003399] text-[11px] font-bold shadow-md transition-colors cursor-pointer"
                  >
                    <span>{card.cta}</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ) : (
              <div className="relative z-10 pt-2 min-w-0">
                <p className="font-heading text-xs sm:text-sm font-medium text-white/95 truncate">
                  {card.title}
                </p>
              </div>
            )}
          </div>
        )}
      />

      {/* Modale papyrus épurée pour lire l'intention complète du pilier */}
      {activeInfoCard && (
        <div
          onClick={() => setInfoIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative overflow-hidden w-[min(calc(100vw-64px),290px)] bg-white rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 p-5 text-center text-stone-900 space-y-3"
          >
            <button
              type="button"
              onClick={() => setInfoIndex(null)}
              className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
              aria-label={t.amazones.close}
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-stone-500 pt-1">
              {activeInfoCard.kicker}
            </p>
            <h3 className="font-heading text-lg font-bold text-[#003399] leading-tight">
              {activeInfoCard.title}
            </h3>
            <div className="w-10 h-px bg-gradient-to-r from-transparent via-[#E8B13A]/80 to-transparent mx-auto" />
            <p className="text-xs text-stone-700 leading-relaxed">
              {activeInfoCard.body}
            </p>

            <button
              type="button"
              onClick={() => {
                const target = activeInfoCard.target;
                setInfoIndex(null);
                navigateTarget(target);
              }}
              className="w-full py-2.5 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {activeInfoCard.cta}
            </button>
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
