import React, { useId } from 'react';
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
    rib: '#9F3C0D',
    highlight: '#F08E4F',
    tip: '#F7B482',
  },
  terre: {
    name: 'Ikin de Terre',
    shortLabel: 'Terre',
    base: '#C4922B',
    rib: '#865C10',
    highlight: '#DBAE4B',
    tip: '#ECD07D',
  },
  air: {
    name: 'Ikin d’Air',
    shortLabel: 'Air',
    base: '#338E68',
    rib: '#1A573D',
    highlight: '#51AE87',
    tip: '#8ED6B8',
  },
  eau: {
    name: 'Ikin d’Eau',
    shortLabel: 'Eau',
    base: '#2D8AC6',
    rib: '#16537E',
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
 * Graine sacrée Ikin (Feu, Terre, Air, Eau) dessinée fidèlement d'après la présentation
 * officielle : silhouette en goutte/noix de palme à pointe douce et nervures longitudinales
 * convergentes.
 */
export const IkinSeedIcon: React.FC<IkinSeedIconProps> = ({
  id,
  unlocked = true,
  className = 'w-4 h-4',
}) => {
  const palette = IKIN_PALETTES[id] || IKIN_PALETTES.terre;
  const uid = useId().replace(/:/g, '');
  const clipId = `ikin-clip-${uid}`;
  const seedPath =
    'M20 4.2 C25.2 10.5, 34 20.5, 34 30.8 C34 39.2, 27.8 44.5, 20 44.5 C12.2 44.5, 6 39.2, 6 30.8 C6 20.5, 14.8 10.5, 20 4.2 Z';

  return (
    <svg
      viewBox="0 0 40 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} ${unlocked ? '' : 'opacity-80'}`.trim()}
      aria-hidden="true"
    >
      <defs>
        <clipPath id={clipId}>
          <path d={seedPath} />
        </clipPath>
      </defs>

      {/* Corps de l'Ikin */}
      <path d={seedPath} fill={palette.base} />

      <g clipPath={`url(#${clipId})`}>
        {/* Reflet organique doux sur le flanc gauche */}
        <path
          d="M19.5 6.8 C15.2 12.4, 9.2 20.8, 9.2 30.2 C9.2 34.8, 10.6 38.2, 12.8 40.6 C10.9 37.5, 10.3 33.8, 10.7 29.8 C11.4 21.8, 15.5 14.2, 19.5 6.8 Z"
          fill={palette.highlight}
          opacity="0.48"
        />

        {/* Nervures longitudinales convergentes de la pointe vers la base */}
        <g
          stroke={palette.rib}
          strokeWidth="1.05"
          strokeLinecap="round"
          opacity="0.72"
        >
          <path d="M20 4.6 Q9.4 21 8.4 39.5" />
          <path d="M20 4.6 Q12.8 22 12.1 42.5" />
          <path d="M20 4.6 Q16.3 23 16 44.2" />
          <line x1="20" y1="4.6" x2="20" y2="44.5" />
          <path d="M20 4.6 Q23.7 23 24 44.2" />
          <path d="M20 4.6 Q27.2 22 27.9 42.5" />
          <path d="M20 4.6 Q30.6 21 31.6 39.5" />
        </g>
      </g>

      {/* Contour net ton-sur-ton */}
      <path
        d={seedPath}
        stroke={palette.rib}
        strokeWidth="1.25"
        strokeLinejoin="round"
        opacity="0.88"
      />
    </svg>
  );
};

