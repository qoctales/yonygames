import React from 'react';
import { MapPin, Users, Trophy, Sparkles, X } from 'lucide-react';
import { Nation } from '../../domain/types';

interface NationGeoFact {
  population: string;
  location: string;
}

const NATION_GEO_FACTS: Record<string, NationGeoFact> = {
  benin: { population: '14,1 M', location: 'Afrique de l’Ouest · Porto-Novo' },
  'sao-tome-et-principe': { population: '235 k', location: 'Afrique centrale · São Tomé' },
  gabon: { population: '2,5 M', location: 'Afrique centrale · Libreville' },
  'afrique-du-sud': { population: '63,2 M', location: 'Afrique australe · Pretoria / Le Cap' },
  madagascar: { population: '31,9 M', location: 'Océan Indien · Antananarivo' },
  ethiopie: { population: '132 M', location: 'Afrique de l’Est · Addis-Abeba' },
  egypte: { population: '116 M', location: 'Afrique du Nord · Le Caire' },
  maroc: { population: '37,8 M', location: 'Afrique du Nord · Rabat' },
  'suede-sapmi': { population: '10,6 M', location: 'Europe du Nord · Stockholm & Sápmi' },
  turquie: { population: '85,4 M', location: 'Eurasie · Ankara / Istanbul' },
  inde: { population: '1,44 Md', location: 'Asie du Sud · New Delhi' },
  vietnam: { population: '100,9 M', location: 'Asie du Sud-Est · Hanoï' },
  japon: { population: '123,8 M', location: 'Asie de l’Est · Tokyo' },
  indonesie: { population: '283 M', location: 'Asie du Sud-Est · Jakarta' },
  australie: { population: '27,2 M', location: 'Océanie · Canberra' },
  vanuatu: { population: '335 k', location: 'Océanie · Port-Vila' },
  aotearoa: { population: '5,3 M', location: 'Océanie · Wellington' },
  'rapa-nui': { population: '8 k', location: 'Océanie · Hanga Roa' },
  perou: { population: '34,4 M', location: 'Amérique du Sud · Lima' },
  bresil: { population: '212,6 M', location: 'Amérique du Sud · Brasília' },
  colombie: { population: '52,8 M', location: 'Amérique du Sud · Bogotá' },
  mexique: { population: '130,8 M', location: 'Amérique du Nord · Mexico' },
  jamaique: { population: '2,8 M', location: 'Caraïbes · Kingston' },
  'etats-unis': { population: '340 M', location: 'Amérique du Nord · Washington' },
};

interface NationInfoModalProps {
  nation: Nation;
  onClose: () => void;
  onDiscover?: () => void;
}

export const NationInfoModal: React.FC<NationInfoModalProps> = ({
  nation,
  onClose,
  onDiscover,
}) => {
  const geo = NATION_GEO_FACTS[nation.id] || {
    population: '—',
    location: nation.continent,
  };
  const delegationMembers =
    nation.delegation.specialistsActive +
    nation.delegation.juriesActive +
    nation.delegation.animatorsActive;

  return (
    <div
      onClick={onClose}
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
            <linearGradient id="natModalTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="natModalTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path d="M 0,0 L 70,0 C 56,40 32,64 0,76 Z" fill="url(#natModalTopWarm)" />
          <path
            d="M 70,0 L 92,0 C 74,50 44,78 0,96 L 0,76 C 32,64 56,40 70,0 Z"
            fill="url(#natModalTopBlue)"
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
            <linearGradient id="natModalBotWarm" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
            </linearGradient>
            <linearGradient id="natModalBotBlue" x1="100%" y1="100%" x2="0%" y2="0%">
              <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
              <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
            </linearGradient>
          </defs>
          <path d="M 120,120 L 50,120 C 64,80 88,56 120,44 Z" fill="url(#natModalBotWarm)" />
          <path
            d="M 50,120 L 28,120 C 46,70 76,42 120,24 L 120,44 C 88,56 64,80 50,120 Z"
            fill="url(#natModalBotBlue)"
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
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-stone-100/90 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
          aria-label="Fermer"
        >
          <X className="w-3.5 h-3.5" />
        </button>

        <div className="relative z-10 max-h-[88dvh] overflow-y-auto no-scrollbar p-5 space-y-3">
          <div className="pr-6 space-y-0.5">
            <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#003399]">
              {nation.continent}
            </p>
            <h3 className="font-heading text-lg font-bold text-stone-900 leading-tight flex items-center gap-1.5">
              <span>{nation.flag}</span>
              <span className="truncate">{nation.name}</span>
            </h3>
            <p className="text-[11px] text-stone-500 font-medium flex items-center gap-1 pt-0.5">
              <MapPin className="w-3 h-3 text-[#003399] shrink-0" />
              <span className="truncate">{geo.location}</span>
            </p>
          </div>

          <p className="text-xs text-stone-700 leading-relaxed">
            {nation.presentation}
          </p>

          <div className="grid grid-cols-2 gap-2">
            <div className="p-2.5 rounded-2xl bg-[#FAF7F2]/90 border border-stone-200/80">
              <p className="text-[10px] text-stone-500 font-medium flex items-center gap-1">
                <Trophy className="w-3 h-3 text-[#E8B13A]" />
                <span>Points</span>
              </p>
              <p className="font-heading text-sm font-bold text-[#003399] mt-0.5">
                {nation.stats.points.toLocaleString('fr-FR')}
              </p>
            </div>

            <div className="p-2.5 rounded-2xl bg-[#FAF7F2]/90 border border-stone-200/80">
              <p className="text-[10px] text-stone-500 font-medium flex items-center gap-1">
                <Users className="w-3 h-3 text-[#003399]" />
                <span>Habitants</span>
              </p>
              <p className="font-heading text-sm font-bold text-stone-900 mt-0.5">
                {geo.population}
              </p>
            </div>

            <div className="p-2.5 rounded-2xl bg-[#FAF7F2]/90 border border-stone-200/80">
              <p className="text-[10px] text-stone-500 font-medium">Délégation</p>
              <p className="font-heading text-sm font-bold text-stone-900 mt-0.5">
                {delegationMembers} / 360
              </p>
            </div>

            <div className="p-2.5 rounded-2xl bg-[#FAF7F2]/90 border border-stone-200/80">
              <p className="text-[10px] text-stone-500 font-medium flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-[#E8B13A]" />
                <span>Amazones</span>
              </p>
              <p className="font-heading text-sm font-bold text-stone-900 mt-0.5">
                {nation.stats.liberatedAmazonesCount} / {nation.stats.totalAmazonesTarget}
              </p>
            </div>
          </div>

          {onDiscover && (
            <button
              type="button"
              onClick={onDiscover}
              className="w-full py-2.5 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              Découvrir {nation.name}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
