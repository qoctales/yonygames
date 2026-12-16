import React from 'react';
import { SacredSeedId } from '../../domain/types';

interface IkinSeedPalette {
  name: string;
  shortLabel: string;
  base: string;
  rib: string;
  highlight: string;
  tip: string;
}

export const IKIN_PALETTES: Record<SacredSeedId, IkinSeedPalette> = {
  feu: {
    name: 'Ikin de Feu',
    shortLabel: 'Feu',
    base: '#DE6A26',
    rib: '#A64112',
    highlight: '#F08E4F',
    tip: '#F7B482',
  },
  terre: {
    name: 'Ikin de Terre',
    shortLabel: 'Terre',
    base: '#C4922B',
    rib: '#8F6413',
    highlight: '#DBAE4B',
    tip: '#ECD07D',
  },
  air: {
    name: 'Ikin d’Air',
    shortLabel: 'Air',
    base: '#338E68',
    rib: '#1E6144',
    highlight: '#51AE87',
    tip: '#8ED6B8',
  },
  eau: {
    name: 'Ikin d’Eau',
    shortLabel: 'Eau',
    base: '#2D8AC6',
    rib: '#185D8C',
    highlight: '#52A9DF',
    tip: '#94D1F5',
  },
};

interface IkinSeedIconProps {
  id: SacredSeedId;
  unlocked?: boolean;
  className?: string;
}

/**
 * Graine sacrée Ikin (Feu, Terre, Air, Eau) dessinée fidèlement avec sa silhouette en goutte nervurée
 * et ses éclats verticaux depuis le sommet.
 */
export const IkinSeedIcon: React.FC<IkinSeedIconProps> = ({
  id,
  unlocked = true,
  className = 'w-4 h-4',
}) => {
  const palette = IKIN_PALETTES[id] || IKIN_PALETTES.terre;

  return (
    <svg
      viewBox="0 0 40 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${unlocked ? '' : 'opacity-80'}`.trim()}
      aria-hidden="true"
    >
      {/* Corps de l'Ikin (forme en goutte bombée vers le bas, pointe au sommet) */}
      <path
        d="M20 3 C23 11, 34 21, 34 31.5 C34 40.2, 27.8 45, 20 45 C12.2 45, 6 40.2, 6 31.5 C6 21, 17 11, 20 3 Z"
        fill={palette.base}
      />

      {/* Reflet latéral doux sur le flanc gauche */}
      <path
        d="M17.5 8.5 C14.5 15, 8.8 22.8, 8.8 31.5 C8.8 36.2, 10.6 39.6, 13.5 41.8 C11.4 39.2, 10.4 35.8, 10.7 31.5 C11.1 24.5, 14.8 16.5, 18.2 9.5 Z"
        fill={palette.highlight}
        opacity="0.72"
      />

      {/* Nervures longitudinales rayonnant depuis la pointe supérieure */}
      <g stroke={palette.rib} strokeWidth="0.95" strokeLinecap="round" opacity="0.78">
        <path d="M20 4.5 Q15.5 22 10.8 41.2" />
        <path d="M20 4.5 Q17.6 24 15.2 44.1" />
        <line x1="20" y1="4.5" x2="20" y2="45" />
        <path d="M20 4.5 Q22.4 24 24.8 44.1" />
        <path d="M20 4.5 Q24.5 22 29.2 41.2" />
      </g>

      {/* Éclat clair au sommet de l'Ikin */}
      <g stroke={palette.tip} strokeWidth="1.2" strokeLinecap="round">
        <line x1="20" y1="3.4" x2="20" y2="9.5" />
        <line x1="19.6" y1="3.8" x2="17.2" y2="8.8" />
        <line x1="20.4" y1="3.8" x2="22.8" y2="8.8" />
      </g>
    </svg>
  );
};
