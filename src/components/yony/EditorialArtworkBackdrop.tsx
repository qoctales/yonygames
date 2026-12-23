import React from 'react';

interface EditorialArtworkBackdropProps {
  code?: string;
  accentColor?: string;
  className?: string;
}

/**
 * Fond éditorial astrolabe en dégradé nocturne lorsque l'illustration dédiée
 * d'une nation ou d'un profil n'est pas encore générée (évite toute image générique inadaptée).
 */
export const EditorialArtworkBackdrop: React.FC<EditorialArtworkBackdropProps> = ({
  code = '',
  accentColor = '#E8B13A',
  className = '',
}) => {
  return (
    <div
      aria-hidden="true"
      className={`absolute inset-0 w-full h-full overflow-hidden pointer-events-none bg-gradient-to-b from-[#0C1D4F] via-[#081538] to-[#040B20] ${className}`.trim()}
    >
      <div
        className="absolute inset-0 opacity-35"
        style={{
          background: `radial-gradient(circle at 50% 38%, ${accentColor}40 0%, transparent 62%)`,
        }}
      />
      <svg
        viewBox="0 0 360 640"
        preserveAspectRatio="xMidYMid slice"
        className="w-full h-full opacity-55"
      >
        <g fill="none" stroke={accentColor} strokeOpacity="0.22">
          <circle cx="180" cy="260" r="142" strokeWidth="1" strokeDasharray="3 5" />
          <circle cx="180" cy="260" r="106" strokeWidth="0.9" />
          <circle cx="180" cy="260" r="68" strokeWidth="0.7" strokeOpacity="0.16" />
          <line x1="180" y1="88" x2="180" y2="432" strokeWidth="0.7" strokeOpacity="0.16" />
          <line x1="20" y1="260" x2="340" y2="260" strokeWidth="0.7" strokeOpacity="0.16" />
          <path d="M0,455 Q180,418 360,455" strokeWidth="1" strokeOpacity="0.28" />
          <path d="M0,488 Q180,454 360,488" strokeWidth="0.8" strokeOpacity="0.18" />
        </g>
        {code && (
          <text
            x="180"
            y="272"
            textAnchor="middle"
            fill="#FFFFFF"
            fillOpacity="0.13"
            fontSize="44"
            fontWeight="700"
            letterSpacing="6"
          >
            {code.slice(0, 4).toUpperCase()}
          </text>
        )}
      </svg>
    </div>
  );
};
