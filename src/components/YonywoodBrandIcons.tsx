import React, { useId } from 'react';

interface IconProps {
  className?: string;
  strokeWidth?: number | string;
  isActive?: boolean;
}

/**
 * ExplorerEggIcon:
 * Symbole Explorer inspiré d'un œuf ouvert en haut et en bas,
 * formant deux parenthèses ouvertes face à face qui ne se touchent pas.
 */
export const ExplorerEggIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Parenthèse / Coquille gauche (ouverte en haut et en bas) */}
      <path d="M 9 3.5 C 4 7, 4 17, 9 20.5" />
      {/* Parenthèse / Coquille droite (ouverte en haut et en bas) */}
      <path d="M 15 3.5 C 20 7, 20 17, 15 20.5" />
    </svg>
  );
};

/**
 * YonywoodLogoIcon:
 * Logo officiel du projet : les deux parenthèses ouvertes (l'œuf cosmique ouvert)
 * renfermant les symboles inférieur (<) et supérieur (>) qui ne se touchent pas,
 * avec les barres centrales en vis-à-vis qui ne se touchent pas.
 */
export const YonywoodLogoIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Parenthèse / Coquille extérieure gauche */}
      <path d="M 8 3.5 C 3 7, 3 17, 8 20.5" />
      {/* Parenthèse / Coquille extérieure droite */}
      <path d="M 16 3.5 C 21 7, 21 17, 16 20.5" />
      {/* Symbole inférieur (<) tourné vers le centre, ne touche rien */}
      <path d="M 10.5 9.2 L 7.5 12 L 10.5 14.8" />
      {/* Symbole supérieur (>) tourné vers le centre, en vis-à-vis sans se toucher */}
      <path d="M 13.5 9.2 L 16.5 12 L 13.5 14.8" />
    </svg>
  );
};

/**
 * CircleDotsIcon:
 * Symbole « Cercle » : un cercle central entouré d'une couronne de petits points en cercle,
 * symbolisant l'assemblée, le groupe réuni, la communauté chorale et l'astrolabe.
 */
export const CircleDotsIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Cercle central */}
      <circle cx="12" cy="12" r="4.2" />
      
      {/* 8 petits points disposés en couronne circulaire autour */}
      <circle cx="12" cy="3.2" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="18.2" cy="5.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="20.8" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="18.2" cy="18.2" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="20.8" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="5.8" cy="18.2" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="3.2" cy="12" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="5.8" cy="5.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
};

/**
 * LaurelNominationsIcon:
 * Symbole « Nominations » : lauriers de sélection officielle / festival.
 * Rendu net et ultra-lisible en petite taille, formé de paires de feuilles
 * évasées en haut qui convergent gracieusement vers le bas en pointe en V.
 */
export const LaurelNominationsIcon: React.FC<IconProps> = ({ className = 'w-5 h-5' }) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      className={className}
      aria-hidden="true"
    >
      {/* Paire 1 (Haut, feuilles évasées) */}
      <path 
        d="M 6.4 5.2 C 6.8 3.9 8.8 4.2 8.7 5.6 C 8.5 6.8 6.2 6.5 6.4 5.2 Z" 
        fill="currentColor" 
      />
      <path 
        d="M 17.6 5.2 C 17.2 3.9 15.2 4.2 15.3 5.6 C 15.5 6.8 17.8 6.5 17.6 5.2 Z" 
        fill="currentColor" 
      />

      {/* Paire 2 (Inclinée vers l'intérieur) */}
      <path 
        d="M 7.2 8.8 C 7.6 7.6 9.5 8.1 9.2 9.4 C 8.9 10.5 7.0 10.0 7.2 8.8 Z" 
        fill="currentColor" 
      />
      <path 
        d="M 16.8 8.8 C 16.4 7.6 14.5 8.1 14.8 9.4 C 15.1 10.5 17.0 10.0 16.8 8.8 Z" 
        fill="currentColor" 
      />

      {/* Paire 3 (Mi-hauteur, resserrée) */}
      <path 
        d="M 8.5 12.3 C 8.8 11.2 10.6 11.8 10.3 13.0 C 9.9 14.1 8.3 13.4 8.5 12.3 Z" 
        fill="currentColor" 
      />
      <path 
        d="M 15.5 12.3 C 15.2 11.2 13.4 11.8 13.7 13.0 C 14.1 14.1 15.7 13.4 15.5 12.3 Z" 
        fill="currentColor" 
      />

      {/* Paire 4 (Bas, convergence) */}
      <path 
        d="M 10.1 15.8 C 10.3 14.8 12.0 15.5 11.6 16.6 C 11.2 17.5 9.9 16.8 10.1 15.8 Z" 
        fill="currentColor" 
      />
      <path 
        d="M 13.9 15.8 C 13.7 14.8 12.0 15.5 12.4 16.6 C 12.8 17.5 14.1 16.8 13.9 15.8 Z" 
        fill="currentColor" 
      />

      {/* Paire 5 (Pointe en V terminale au centre) */}
      <path 
        d="M 11.4 18.8 C 11.4 18.0 12.5 18.4 12.1 19.6 C 11.7 20.0 11.2 19.5 11.4 18.8 Z" 
        fill="currentColor" 
      />
      <path 
        d="M 12.6 18.8 C 12.6 18.0 11.5 18.4 11.9 19.6 C 12.3 20.0 12.8 19.5 12.6 18.8 Z" 
        fill="currentColor" 
      />
    </svg>
  );
};

/**
 * AgoraAlveolesIcon:
 * Symbole « Agora » : Les trois alvéoles partageant leurs arêtes en rayon de miel,
 * trait fin 1.5, bouts et angles arrondis, sans traits intérieurs superflus.
 */
export const AgoraAlveolesIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Contour extérieur des 3 alvéoles */}
      <path d="M 12 3.6 L 16.16 6.0 L 16.16 10.8 L 20.32 13.2 L 20.32 18.0 L 16.16 20.4 L 12 18.0 L 7.84 20.4 L 3.68 18.0 L 3.68 13.2 L 7.84 10.8 L 7.84 6.0 Z" />
      {/* Les 3 arêtes partagées rayonnant depuis la jonction centrale (12, 13.2) */}
      <path d="M 12 13.2 L 16.16 10.8 M 12 13.2 L 7.84 10.8 M 12 13.2 L 12 18.0" />
    </svg>
  );
};

// Rétrocompatibilité
export const AgoraAssemblyIcon = AgoraAlveolesIcon;

/**
 * MarcheCloverIcon:
 * Symbole « Marché » : Le trèfle à quatre feuilles signature YonyWood,
 * composé de 4 feuilles en cœur avec leurs nervures axiales et une petite tige
 * gracieuse en bas pour un rendu floral et botanique immédiatement identifiable.
 */
export const MarcheCloverIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  const strokeVal = typeof strokeWidth === 'number' ? strokeWidth : parseFloat(String(strokeWidth)) || 1.5;
  const s = 0.060; // Taille légèrement réduite des fleurs pour laisser respirer l'icône
  const innerStroke = strokeVal / s;

  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <g transform={`translate(12, 9.2) scale(${s})`} strokeWidth={innerStroke}>
        {/* Les 4 feuilles du trèfle */}
        <g transform="translate(-4, -4) rotate(-45)">
          <path d="M0 0 C8 -9 46 -32 57 -57 C74 -76 68 -111 42 -116 C26 -119 10 -110 0 -100 C-10 -110 -26 -119 -42 -116 C-68 -111 -74 -76 -57 -57 C-46 -32 -8 -9 0 0 Z" />
        </g>
        <g transform="translate(4, -4) rotate(45)">
          <path d="M0 0 C8 -9 46 -32 57 -57 C74 -76 68 -111 42 -116 C26 -119 10 -110 0 -100 C-10 -110 -26 -119 -42 -116 C-68 -111 -74 -76 -57 -57 C-46 -32 -8 -9 0 0 Z" />
        </g>
        <g transform="translate(-4, 4) rotate(-135)">
          <path d="M0 0 C8 -9 46 -32 57 -57 C74 -76 68 -111 42 -116 C26 -119 10 -110 0 -100 C-10 -110 -26 -119 -42 -116 C-68 -111 -74 -76 -57 -57 C-46 -32 -8 -9 0 0 Z" />
        </g>
        <g transform="translate(4, 4) rotate(135)">
          <path d="M0 0 C8 -9 46 -32 57 -57 C74 -76 68 -111 42 -116 C26 -119 10 -110 0 -100 C-10 -110 -26 -119 -42 -116 C-68 -111 -74 -76 -57 -57 C-46 -32 -8 -9 0 0 Z" />
        </g>

        {/* Les 4 nervures axiales intérieures */}
        <g fill="currentColor" stroke="none">
          <g transform="translate(-4, -4) rotate(-45)">
            <path d="M0 -34 Q2.4 -60 0 -88 Q-2.4 -60 0 -34 Z" />
          </g>
          <g transform="translate(4, -4) rotate(45)">
            <path d="M0 -34 Q2.4 -60 0 -88 Q-2.4 -60 0 -34 Z" />
          </g>
          <g transform="translate(-4, 4) rotate(-135)">
            <path d="M0 -34 Q2.4 -60 0 -88 Q-2.4 -60 0 -34 Z" />
          </g>
          <g transform="translate(4, 4) rotate(135)">
            <path d="M0 -34 Q2.4 -60 0 -88 Q-2.4 -60 0 -34 Z" />
          </g>
        </g>

        {/* Tige allongée et nettement visible, courbée vers la gauche */}
        <path d="M 0 25 C -2 90, -24 150, -52 198" />
      </g>
    </svg>
  );
};

// Rétrocompatibilité
export const MarcheSproutIcon = MarcheCloverIcon;

/**
 * ProductionTokenIcon:
 * Symbole « Production » : Jeton de valeur / Pièce inspirée des jetons de casino,
 * avec contour dentelé/cannelé, double anneau concentrique et noyau central,
 * distinguant clairement la participation économique et financière de l'imaginaire végétal.
 */
export const ProductionTokenIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Anneau extérieur du jeton */}
      <circle cx="12" cy="12" r="9.5" />
      {/* Anneau intérieur concentrique pointillé */}
      <circle cx="12" cy="12" r="6" strokeDasharray="2.5 2" />
      {/* Noyau central (symbole de pièce/valeur) */}
      <circle cx="12" cy="12" r="2.8" />
      {/* Cannelures radiales du jeton de casino (8 repères de tranche) */}
      <line x1="12" y1="2.5" x2="12" y2="4.5" />
      <line x1="12" y1="19.5" x2="12" y2="21.5" />
      <line x1="2.5" y1="12" x2="4.5" y2="12" />
      <line x1="19.5" y1="12" x2="21.5" y2="12" />
      <line x1="5.28" y1="5.28" x2="6.7" y2="6.7" />
      <line x1="17.3" y1="17.3" x2="18.72" y2="18.72" />
      <line x1="5.28" y1="18.72" x2="6.7" y2="17.3" />
      <line x1="17.3" y1="6.7" x2="18.72" y2="5.28" />
    </svg>
  );
};

/**
 * SingleAlveoleIcon:
 * Alvéole pour remplacer les sacs sur la page Agora / Matrice.
 */
export const SingleAlveoleIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <path d="M 12 3 L 19.5 7.3 L 19.5 16.7 L 12 21 L 4.5 16.7 L 4.5 7.3 Z" />
    </svg>
  );
};

/**
 * CastingSearchIcon:
 * Symbole « Casting » : loupe de recherche entourant la silhouette d'un profil/personnage,
 * symbolisant la détection des talents, la sélection et le casting.
 */
export const CastingSearchIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Cercle généreux et harmonieux de la loupe agrandie */}
      <circle cx="10.2" cy="10.2" r="8.2" />
      {/* Tête de l'acteur / protagoniste */}
      <circle cx="10.2" cy="8.2" r="2.5" />
      {/* Buste / Épaules bien proportionnés */}
      <path d="M 6.2 15.2 C 6.8 12.8 8.3 12.0 10.2 12.0 C 12.1 12.0 13.6 12.8 14.2 15.2" />
      {/* Manche solide de la loupe à 45° */}
      <line x1="16.3" y1="16.3" x2="21.8" y2="21.8" />
    </svg>
  );
};

/**
 * CoproduireRingsIcon:
 * Symbole « Coproduire » : deux anneaux entrelacés / cercles sécants en diagonale,
 * symbolisant l'alliance, le cofinancement créatif et le partage de valeur.
 */
export const CoproduireRingsIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Anneau inférieur gauche */}
      <circle cx="9.5" cy="14" r="5" />
      {/* Anneau supérieur droit */}
      <circle cx="14.5" cy="9.5" r="5" />
    </svg>
  );
};

/**
 * DuocumentairesTvIcon (DuoIcon / duos-pieds-logo-un-peu-plus-inclines):
 * Symbole officiel « Duo » de la barre de navigation :
 * Écran double rétro avec ses deux compartiments, la séparation centrale,
 * les deux points-yeux intérieurs et les deux pieds inclinés (5.7,14 -> 3.7,17.15 & 18.3,14 -> 20.3,17.15).
 * En mode actif : blanc pur (#FFFFFF) au cœur de la capsule terracotta (#A2482B).
 * En mode inactif : gris discret (#6E6254 / text-stone-600).
 */
export interface DuoIconProps extends IconProps {
  isActive?: boolean;
}

export const DuocumentairesTvIcon: React.FC<DuoIconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${isActive === true ? 'text-white' : isActive === false ? 'text-[#6E6254]' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <title>Dialogue</title>
      {/* Boîtier double carré noble (ratio 2:1 exact : 21 x 10.5 -> deux carrés parfaits de 10.5 x 10.5) */}
      <rect x="1.5" y="5.2" width="21" height="10.5" rx="2.2" />
      {/* Séparation médiane formant les deux compartiments carrés */}
      <line x1="12" y1="5.2" x2="12" y2="15.7" />
      {/* Deux pupilles centrales au cœur de chaque carré (terracotta au repos, blanches en mode actif) */}
      <circle cx="6.75" cy="10.45" r="1.35" fill={isActive ? 'currentColor' : '#A2482B'} stroke="none" />
      <circle cx="17.25" cy="10.45" r="1.35" fill={isActive ? 'currentColor' : '#A2482B'} stroke="none" />
      {/* Deux pieds courts et robustes de téléviseur console (hauteur 3px, angle 29° fidèle à la capture) */}
      <path d="M 5.6 15.7 L 3.9 18.7 M 18.4 15.7 L 20.1 18.7" />
    </svg>
  );
};

export const DuoIcon = DuocumentairesTvIcon;
export const DuoNavIcon = DuocumentairesTvIcon;

/**
 * ProfileSoloIcon:
 * Symbole officiel « Portrait » du projet :
 * Écran-tête singulier en forme de télé retournée formant un visage
 * (rectangle arrondi, deux yeux terracotta au repos, deux petits pieds vintage).
 * Utilisée dans la barre de navigation et sur les cartes vidéo pour renvoyer vers le profil.
 */
export interface ProfileSoloIconProps extends IconProps {
  isActive?: boolean;
}

export const ProfileSoloIcon: React.FC<ProfileSoloIconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${isActive === true ? 'text-white' : isActive === false ? 'text-[#6E6254]' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <title>Portrait</title>
      {/* Boîtier / tête rétro compacte du protagoniste solo */}
      <rect x="5.2" y="3.6" width="13.6" height="11.8" rx="2.6" />

      {/* Regard / yeux du protagoniste (terracotta au repos dans le menu si isActive===false, sinon blanc / currentColor) */}
      <circle cx="9.9" cy="9.5" r="1.1" fill={isActive === false ? '#A2482B' : 'currentColor'} stroke="none" />
      <circle cx="14.1" cy="9.5" r="1.1" fill={isActive === false ? '#A2482B' : 'currentColor'} stroke="none" />

      {/* Piétement vintage évasé vers l'extérieur (les deux petits pieds) */}
      <path d="M 8.6 15.4 L 6.2 20.5" />
      <path d="M 15.4 15.4 L 17.8 20.5" />
    </svg>
  );
};

export { ProfilePhotoTvFrame } from './ProfilePhotoTvFrame';

/**
 * TvPlayerIcon:
 * Symbole officiel « Petite Télé / Lecteur Vidéo » en haut à droite des cartes vidéo.
 * Boîtier rétro compact avec ses deux antennes élégantes pointées vers le haut
 * et ses deux points de mire expressifs.
 */
export const TvPlayerIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.6 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Boîtier écran télévision compact */}
      <rect x="6.25" y="8" width="11.5" height="10.5" rx="2.4" />

      {/* Regard / points de mire de l'écran */}
      <circle cx="10.3" cy="13.25" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="13.7" cy="13.25" r="0.9" fill="currentColor" stroke="none" />

      {/* Deux antennes rétro orientées vers le haut et l'extérieur */}
      <path d="M 9.2 8 L 7.4 4.2" />
      <path d="M 14.8 8 L 16.6 4.2" />
    </svg>
  );
};

/**
 * YonywoodDefinitiveLogo:
 * Logo officiel et définitif de YonyWood dessiné à la main avec les deux 'o' formant
 * le double écran TV vintage et les tiges élancées de Y, W et d.
 */
export const YonywoodDefinitiveLogo: React.FC<{ className?: string }> = ({ 
  className = 'h-8 w-auto' 
}) => {
  return (
    <svg 
      viewBox="75 130 835 258" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label="YonyWood"
    >
      <g stroke="currentColor" strokeWidth="17.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Y */}
        <path d="M 104 162 C 104 220, 114 242, 158 242 C 158 242, 158 190, 158 162" />
        <path d="M 158 220 L 158 266 C 158 304, 134 316, 108 316 C 96 316, 88 308, 92 296" />

        {/* o */}
        <path d="M 220 212 C 248 212, 260 234, 260 262 C 260 290, 248 308, 220 308 C 192 308, 180 290, 180 262 C 180 234, 192 212, 220 212 Z" />

        {/* n */}
        <path d="M 288 214 L 288 308" />
        <path d="M 288 244 C 298 218, 324 210, 344 210 C 358 210, 368 222, 368 244 L 368 308" />

        {/* y */}
        <path d="M 396 214 C 396 250, 406 268, 436 268 L 442 214" />
        <path d="M 442 250 L 442 334 C 442 368, 418 382, 388 380 C 372 379, 362 366, 374 358" />

        {/* W (tiges élancées) */}
        <path d="M 462 142 L 462 272 C 462 298, 484 310, 508 310 C 532 310, 546 288, 552 248 C 558 288, 574 310, 598 310 C 622 310, 638 296, 638 272 L 638 142" />

        {/* oo: Le double écran TV vintage */}
        <rect x="656" y="214" width="156" height="92" rx="22" ry="22" />
        <line x1="734" y1="214" x2="734" y2="306" />
        <path d="M 696 306 L 674 336" />
        <path d="M 772 306 L 794 336" />
      </g>

      {/* Yeux / témoins au centre des deux écrans */}
      <circle cx="709" cy="260" r="7.5" fill="currentColor" />
      <circle cx="759" cy="260" r="7.5" fill="currentColor" />

      {/* d */}
      <g stroke="currentColor" strokeWidth="17.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 894 290 C 884 306, 866 310, 850 310 C 824 310, 810 290, 810 262 C 810 234, 824 214, 850 214 C 866 214, 884 218, 894 234" />
        <line x1="894" y1="308" x2="894" y2="142" />
      </g>
    </svg>
  );
};

/**
 * DirectorChairIcon (StudioIcon / studio-contour):
 * Symbole officiel « Studio » de la barre de navigation :
 * Fauteuil de réalisateur épuré en contour fin (toile rectangulaire incurvée,
 * montants verticaux, traverse d'assise et piétement ciseau en X).
 * En mode actif : blanc pur (#FFFFFF) au cœur de la capsule terracotta (#A2482B).
 * En mode inactif : gris discret (#6E6254 / text-stone-600).
 */
export interface StudioChairIconProps extends IconProps {
  isActive?: boolean;
}

export const DirectorChairIcon: React.FC<StudioChairIconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive
}) => {
  const accentColor = isActive ? 'currentColor' : '#A2482B';
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${isActive === true ? 'text-white' : isActive === false ? 'text-[#6E6254]' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <title>Studio</title>
      {/* Dossier supérieur en toile terracotta au repos, blanc en mode actif */}
      <rect x="5" y="3.5" width="14" height="4.5" rx="1" stroke={accentColor} />
      {/* Structure et piétement ciseau en X */}
      <path d="M 6.5 8 L 6.5 14 M 17.5 8 L 17.5 14 M 4.5 14 L 19.5 14 M 7 14 L 17.5 21 M 17 14 L 6.5 21" />
    </svg>
  );
};

export const StudioChairIcon = DirectorChairIcon;
export const StudioIcon = DirectorChairIcon;

/**
 * ActionClapperboardIcon:
 * Symbole officiel « Action » de la barre de navigation :
 * Claquette de cinéma avec ses deux hachures caractéristiques sur le bras supérieur
 * (teintées en terracotta au repos, blanches en mode actif).
 */
export interface ActionClapperProps extends IconProps {
  isActive?: boolean;
}

export const ActionClapperboardIcon: React.FC<ActionClapperProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive
}) => {
  const accentColor = isActive ? 'currentColor' : '#A2482B';
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`${isActive === true ? 'text-white' : isActive === false ? 'text-[#6E6254]' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <title>Action</title>
      {/* Bras de claquette supérieur */}
      <path d="M 20.2 6 L 3 11 L 2.1 8.6 A 2.2 2.2 0 0 1 3.4 5.8 L 17.1 0.8 A 2.2 2.2 0 0 1 19.9 2.1 L 20.2 3 Z" />
      {/* Deux hachures de claquette en terracotta au repos, blanches en actif */}
      <path d="M 6.3 5.3 L 9.4 9.2" stroke={accentColor} />
      <path d="M 12.5 3.4 L 15.6 7.4" stroke={accentColor} />
      {/* Boîtier inférieur de la claquette */}
      <path d="M 3 11 H 21 V 19 A 2 2 0 0 1 19 21 H 5 A 2 2 0 0 1 3 19 Z" />
    </svg>
  );
};

export const ActionClapperIcon = ActionClapperboardIcon;

/**
 * FilmReelIcon:
 * Symbole « Héritage » : Bobine de film épurée et d'une clarté immédiate,
 * avec un grand cercle précis, son moyeu central, 4 perforations circulaires équilibrées
 * et bien visibles en petite taille (nord, est, sud, ouest), et une traîne horizontale
 * nette à la base symbolisant l'amorce de pellicule déroulée.
 */
export const FilmReelIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Grand cercle de la bobine de film (diamètre généreux pour lisibilité parfaite) */}
      <circle cx="11" cy="10.5" r="8.5" />
      
      {/* Moyeu / axe central */}
      <circle cx="11" cy="10.5" r="1.5" fill="currentColor" stroke="none" />
      
      {/* 4 perforations bien proportionnées et contrastées (4 points cardinaux) */}
      <circle cx="11" cy="5.7" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="15.8" cy="10.5" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="11" cy="15.3" r="1.5" fill="currentColor" stroke="none" />
      <circle cx="6.2" cy="10.5" r="1.5" fill="currentColor" stroke="none" />
      
      {/* Traîne de pellicule horizontale et nette à la base */}
      <line x1="10" y1="19" x2="21.5" y2="19" />
    </svg>
  );
};

/**
 * ClapCinemaIcon:
 * Symbole « Productions » : Clap de cinéma avec partie supérieure entrouverte,
 * bandes biseautées et ardoise de tournage inférieure.
 */
export const ClapCinemaIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.5 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      {/* Ardoise inférieure du clap */}
      <rect x="4" y="11" width="16" height="9.5" rx="1.5" />
      
      {/* Séparateur supérieur de l'ardoise */}
      <line x1="4" y1="14" x2="20" y2="14" />
      
      {/* Rayures du bandeau fixe de l'ardoise */}
      <line x1="8" y1="11" x2="10" y2="14" />
      <line x1="13" y1="11" x2="15" y2="14" />
      <line x1="18" y1="11" x2="20" y2="14" />

      {/* Bras supérieur entrouvert du clap (charnière à gauche en x=4) */}
      <path d="M 4 10.5 L 18.8 6.5 C 19.4 6.3 20.1 6.7 20.3 7.3 L 20.5 8.1 C 20.7 8.7 20.3 9.4 19.7 9.6 L 4.9 13.5" />
      
      {/* Rayures du bras mobile supérieur */}
      <line x1="8.5" y1="9.4" x2="7.5" y2="6.8" />
      <line x1="13.2" y1="8.1" x2="12.2" y2="5.5" />
      <line x1="17.9" y1="6.8" x2="16.9" y2="4.2" />
    </svg>
  );
};

/**
 * YonyWoodLogo:
 * Logo officiel YonyWood en SVG vectoriel pur et monochrome élégant.
 */
export interface YonyWoodLogoProps {
  className?: string;
  color?: string;
}

export const YonyWoodLogo: React.FC<YonyWoodLogoProps> = ({
  className = 'h-8 w-auto',
  color = '#1C1917',
}) => {
  return (
    <svg 
      viewBox="65 115 850 280" 
      fill="none" 
      className={className}
      aria-label="YonyWood"
    >
      <g stroke={color} strokeWidth="17.5" strokeLinecap="round" strokeLinejoin="round">
        {/* Y */}
        <path d="M 104 162 C 104 220, 114 242, 158 242 C 158 242, 158 190, 158 162" />
        <path d="M 158 220 L 158 266 C 158 304, 134 316, 108 316 C 96 316, 88 308, 92 296" />

        {/* o */}
        <path d="M 220 212 C 248 212, 260 234, 260 262 C 260 290, 248 308, 220 308 C 192 308, 180 290, 180 262 C 180 234, 192 212, 220 212 Z" />

        {/* n */}
        <path d="M 288 214 L 288 308" />
        <path d="M 288 244 C 298 218, 324 210, 344 210 C 358 210, 368 222, 368 244 L 368 308" />

        {/* y */}
        <path d="M 396 214 C 396 250, 406 268, 436 268 L 442 214" />
        <path d="M 442 250 L 442 334 C 442 368, 418 382, 388 380 C 372 379, 362 366, 374 358" />

        {/* W */}
        <path d="M 462 142 L 462 272 C 462 298, 484 310, 508 310 C 532 310, 546 288, 552 248 C 558 288, 574 310, 598 310 C 622 310, 638 296, 638 272 L 638 142" />

        {/* oo: Retro Dual-Screen TV */}
        <rect x="656" y="214" width="156" height="92" rx="22" ry="22" />
        <line x1="734" y1="214" x2="734" y2="306" />
        <path d="M 696 306 L 674 336" />
        <path d="M 772 306 L 794 336" />
      </g>

      {/* TV Eyes (Solid Dots) */}
      <circle cx="709" cy="260" r="7.5" fill={color} />
      <circle cx="759" cy="260" r="7.5" fill={color} />

      {/* d */}
      <g stroke={color} strokeWidth="17.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M 894 290 C 884 306, 866 310, 850 310 C 824 310, 810 290, 810 262 C 810 234, 824 214, 850 214 C 866 214, 884 218, 894 234" />
        <line x1="894" y1="308" x2="894" y2="142" />
      </g>
    </svg>
  );
};

/**
 * LumiereSunDotsIcon:
 * Symbole officiel « Lumière » (nouvelle icône transmise par l'utilisateur) :
 * Disque central entouré d'une couronne de huit petits points équidistants.
 * À l'état inactif, reprend la couleur courante (#6E6254 / text-stone-600).
 * À l'état actif, s'affiche en blanc pur (#FFFFFF) au cœur de la capsule terracotta (#A2482B / #9B4F36).
 */
export const LumiereSunDotsIcon: React.FC<IconProps & { isActive?: boolean }> = ({ 
  className = 'w-5 h-5',
  isActive = false
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={className}
      aria-hidden="true"
    >
      <title>Lumière</title>
      {/* Disque central */}
      <circle cx="12" cy="12" r="4.4" />
      {/* Couronne de 8 petits points */}
      <circle cx="12" cy="3.2" r="1.15" />
      <circle cx="18.22" cy="5.78" r="1.15" />
      <circle cx="20.8" cy="12" r="1.15" />
      <circle cx="18.22" cy="18.22" r="1.15" />
      <circle cx="12" cy="20.8" r="1.15" />
      <circle cx="5.78" cy="18.22" r="1.15" />
      <circle cx="3.2" cy="12" r="1.15" />
      <circle cx="5.78" cy="5.78" r="1.15" />
    </svg>
  );
};

// Rétrocompatibilité pour tous les imports existants
export const PortraitsViseurIcon = LumiereSunDotsIcon;

/**
 * LineageGenerationsIcon:
 * Symbole officiel « Lignée » (arbre généalogique & racines ancestrales).
 * Arbre stylisé avec houppier en nuage protecteur et tronc à ramifications profondes.
 */
export const LineageGenerationsIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <path d="M12 3C9.5 3 8 4.5 7.75 6C5.5 6.25 4 8 4 10C4 12.2 5.8 14 8 14H16C18.2 14 20 12.2 20 10C20 8 18.5 6.25 16.25 6C16 4.5 14.5 3 12 3Z" />
      <path d="M12 21V10.5M12 12L9.5 9.5M12 10.5L14.5 8M8 21H16" />
    </svg>
  );
};
export const LineageIcon = LineageGenerationsIcon;

/**
 * ParcoursDeVieIcon:
 * Symbole officiel « Parcours de vie » (cheminement & trajectoire).
 * Ligne sinueuse en S reliant le point de départ au point d'arrivée plein.
 */
export const ParcoursDeVieIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <circle cx="5" cy="19" r="1.75" />
      <path d="M6.75 19H14.5a3.25 3.25 0 0 0 0-6.5H9.5a3.25 3.25 0 0 1 0-6.5H17.25" />
      <circle cx="19" cy="6" r="1.75" fill="currentColor" />
    </svg>
  );
};
export const ParcoursIcon = ParcoursDeVieIcon;

/**
 * ProduitsServicesIcon:
 * Symbole officiel « Produits et services » (artisanat d'art, œuvres & consultations).
 * Sac cabas artisanal aux anses arrondies et contours nets.
 */
export const ProduitsServicesIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <path d="M8.5 9V6.5a3.5 3.5 0 0 1 7 0V9" />
      <path d="M4.5 9H19.5L18.6 19.5a1.5 1.5 0 0 1-1.5 1.5H6.9a1.5 1.5 0 0 1-1.5-1.5Z" />
    </svg>
  );
};
export const ProduitServiceIcon = ProduitsServicesIcon;
export const ProduitsServicesBagIcon = ProduitsServicesIcon;

/**
 * ProjetsIcon:
 * Symbole officiel « Projets » (initiatives, bâtisseurs & sommets à atteindre).
 * Deux sommets montagneux stylisés surmontés d'un drapeau au sommet.
 */
export const ProjetsIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <path d="M3 20.5L9.5 9.5L13.25 15.5L15.5 12.25L21 20.5Z" />
      <path d="M9.5 9.5V3.5M9.5 3.5L15 5.75L9.5 8" />
    </svg>
  );
};
export const ProjetIcon = ProjetsIcon;
export const ProjetsMountainFlagIcon = ProjetsIcon;

/**
 * BesoinsIcon:
 * Symbole officiel « Besoins » (besoins exprimés, appels & complémentarités).
 * Pièce de puzzle avec encoche et tenon symbolisant l'entraide et l'ajustement mutuel.
 */
export const BesoinsIcon: React.FC<IconProps> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <path d="M4 8H9.5a2.2 2.2 0 1 1 3 0H18v4.5a2.2 2.2 0 1 1 0 3V20H4Z" />
    </svg>
  );
};
export const BesoinsHandsIcon = BesoinsIcon;
export const BesoinsPuzzleIcon = BesoinsIcon;

/**
 * EntrepriseFilmDuoIcon:
 * Symbole officiel « Entreprise » de la barre de navigation :
 * La bande de pellicule cinéma tournée à 90°, présentant deux cadres verticaux
 * côte à côte (les deux écrans de tournage du Duo) avec les perforations
 * horizontales en haut et en bas.
 */
export const EntrepriseFilmDuoIcon: React.FC<IconProps & { isActive?: boolean }> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${isActive === true ? 'text-white' : isActive === false ? 'text-[#6E6254]' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <title>Focus</title>
      {/* Boîtier rectangulaire cinéma */}
      <rect x="3" y="4" width="18" height="16" rx="2.5" />
      {/* Partition centrale verticale séparant les deux écrans en miroir */}
      <line x1="12" y1="4" x2="12" y2="20" />
      {/* Pistes de perforations horizontales haut et bas */}
      <line x1="3" y1="8" x2="21" y2="8" />
      <line x1="3" y1="16" x2="21" y2="16" />
      {/* Dentelures haut */}
      <line x1="7" y1="4" x2="7" y2="8" />
      <line x1="17" y1="4" x2="17" y2="8" />
      {/* Dentelures bas */}
      <line x1="7" y1="16" x2="7" y2="20" />
      <line x1="17" y1="16" x2="17" y2="20" />
    </svg>
  );
};

/**
 * RoundedSwipeArrowsIcon:
 * Symbole officiel « Swipe » de YonyWood :
 * Flèches de défilement aux sommets délicatement arrondis (haut et bas)
 * et axe central fluide, harmonisé avec les autres icônes rondes de la plateforme.
 * Utilisé sur les cartes vidéo (Dialogue et Entreprise) pour indiquer la navigation gestuelle.
 */
export const RoundedSwipeArrowsIcon: React.FC<IconProps> = ({ 
  className = 'w-4 h-4',
  strokeWidth = 1.75 
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <title>Navigation par swipe</title>
      {/* Flèche supérieure arrondie (haut) */}
      <path d="M 7.5 8 C 9.5 5.2, 14.5 5.2, 16.5 8" />
      {/* Tige centrale verticale */}
      <line x1="12" y1="6.8" x2="12" y2="17.2" />
      {/* Flèche inférieure arrondie (bas) */}
      <path d="M 7.5 16 C 9.5 18.8, 14.5 18.8, 16.5 16" />
      {/* Cues horizontaux subtils arrondis pour le swipe 2D */}
      <circle cx="5" cy="12" r="0.9" fill="currentColor" stroke="none" />
      <circle cx="19" cy="12" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
};
export const SwipeIcon = RoundedSwipeArrowsIcon;
export const RoundedSwipeIcon = RoundedSwipeArrowsIcon;

/**
 * CameraLensFocusIcon:
 * Symbole officiel « Focus » de la barre de navigation :
 * Objectif de caméra avec diaphragme interne et anneaux de mise au point,
 * incarnant le zoom optique et la focalisation documentaire.
 */
export const CameraLensFocusIcon: React.FC<IconProps & { isActive?: boolean }> = ({ 
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={`${isActive === true ? 'text-white' : isActive === false ? 'text-[#6E6254]' : ''} ${className}`.trim()}
      aria-hidden="true"
    >
      <title>Focus</title>
      {/* 4 coins du viseur de caméra */}
      <path d="M 3.5 8 V 5.5 A 2 2 0 0 1 5.5 3.5 H 8" />
      <path d="M 16 3.5 H 18.5 A 2 2 0 0 1 20.5 5.5 V 8" />
      <path d="M 20.5 16 V 18.5 A 2 2 0 0 1 18.5 20.5 H 16" />
      <path d="M 8 20.5 H 5.5 A 2 2 0 0 1 3.5 18.5 V 16" />
      {/* Point au centre (viseur de caméra épuré avec point de focalisation terracotta au repos, blanc en actif) */}
      <circle cx="12" cy="12" r="1.65" fill={isActive ? 'currentColor' : '#A2482B'} stroke="none" />
    </svg>
  );
};

/**
 * PapyrusScrollIcon:
 * Symbole papyrus / parchemin antique officiel pour la présentation du sujet.
 */
export const PapyrusScrollIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.75
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <title>Présentation du sujet</title>
      {/* Parchemin déroulé avec enroulements supérieur et inférieur */}
      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
      <path d="M8 21h12a2 2 0 0 0 2-2v-2H10" />
      <path d="M4 3a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6" />
      {/* Lignes d'écriture manuscrites */}
      <line x1="8" y1="7" x2="16" y2="7" />
      <line x1="8" y1="11" x2="16" y2="11" />
      <line x1="8" y1="15" x2="13" y2="15" />
    </svg>
  );
};

/**
 * DoorArchIcon:
 * Symbole porte voûtée pour entrer dans les vidéos du sujet.
 */
export const DoorArchIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.75
}) => {
  return (
    <svg 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth={strokeWidth} 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
      aria-hidden="true"
    >
      <title>Entrer dans le sujet</title>
      {/* Cadre avec voûte arrondie en haut */}
      <path d="M5 21V9a7 7 0 0 1 14 0v12" />
      {/* Seuil au bas */}
      <line x1="3" y1="21" x2="21" y2="21" />
      {/* Ligne médiane de double porte */}
      <path d="M12 9v12" />
      {/* Poignée ronde de porte */}
      <circle cx="10" cy="14" r="0.8" fill="currentColor" />
    </svg>
  );
};

/**
 * DuosIntersectingCirclesIcon:
 * Symbole épuré « Duos » : deux cercles qui s'entrecroisent,
 * incarnant la rencontre et le dialogue entre deux cultures.
 */
export const DuosIntersectingCirclesIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive = false,
}) => {
  const uid = useId().replace(/:/g, '');

  if (isActive) {
    const leftGrad = `duos-left-${uid}`;
    const rightGrad = `duos-right-${uid}`;
    const clipLeft = `duos-clip-l-${uid}`;
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={leftGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A81E2A" />
            <stop offset="55%" stopColor="#D2492B" />
            <stop offset="100%" stopColor="#EA9A3A" />
          </linearGradient>
          <linearGradient id={rightGrad} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#4FA8D8" />
            <stop offset="100%" stopColor="#0B4FA8" />
          </linearGradient>
          <clipPath id={clipLeft}>
            <circle cx="8.8" cy="12" r="7.2" />
          </clipPath>
        </defs>
        <circle cx="8.8" cy="12" r="7.2" fill={`url(#${leftGrad})`} />
        <circle cx="15.2" cy="12" r="7.2" fill={`url(#${rightGrad})`} />
        {/* Lentille d'intersection dorée incarnant la rencontre et l'alliance */}
        <circle
          cx="15.2"
          cy="12"
          r="7.2"
          fill="#EBCB72"
          clipPath={`url(#${clipLeft})`}
        />
        <circle
          cx="8.8"
          cy="12"
          r="7.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
        <circle
          cx="15.2"
          cy="12"
          r="7.2"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.9"
          strokeOpacity="0.85"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="8.8" cy="12" r="6.9" />
      <circle cx="15.2" cy="12" r="6.9" />
    </svg>
  );
};

/**
 * DuoSplitEggIcon:
 * Symbole « Duos » : un œuf séparé par une cassure nette et droite
 * en deux moitiés face à face, prêtes à se réunir.
 * Proportions pleines (y: 3..21, x: 3.4..20.6) harmonisées avec Globe2 et Crown.
 */
export const DuoSplitEggIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.75,
}) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Moitié gauche de l'œuf avec cassure droite et nette */}
      <path d="M 10.2 3 C 5.6 3.5, 3.4 9.0, 3.4 13.8 C 3.4 18.3, 6.3 21, 10.2 21 L 10.2 3 Z" />
      {/* Moitié droite de l'œuf avec cassure droite et nette */}
      <path d="M 13.8 3 C 18.4 3.5, 20.6 9.0, 20.6 13.8 C 20.6 18.3, 17.7 21, 13.8 21 L 13.8 3 Z" />
    </svg>
  );
};

/**
 * VolteFaceIcon:
 * Symbole épuré de retournement / double visage : deux arcs circulaires fluides
 * et symétriques terminés par de fines pointes ouvertes.
 */
export const VolteFaceIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  strokeWidth = 1.65,
}) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Arc supérieur fluide */}
      <path d="M 5.0 10.12 A 7.25 7.25 0 0 1 18.72 9.28" />
      <path d="M 19.75 6.46 L 18.72 9.28 L 16.02 7.96" />
      {/* Arc inférieur symétrique */}
      <path d="M 19.0 13.88 A 7.25 7.25 0 0 1 5.28 14.72" />
      <path d="M 4.25 17.54 L 5.28 14.72 L 7.98 16.04" />
    </svg>
  );
};

/**
 * OpenBookIcon:
 * Symbole « Livre ouvert » net et immédiatement lisible au cœur des boutons circulaires
 * (cartes Amazones, Nations, profils Nation, individuels et organisations).
 */
export const OpenBookIcon: React.FC<IconProps> = ({
  className = 'w-4 h-4',
  strokeWidth = 2,
}) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M12 7v14" />
      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
    </svg>
  );
};

export const ElegantInfoIcon = OpenBookIcon;
export const PlumeIcon = OpenBookIcon;

/**
 * VoyageLineIcon:
 * Symbole épuré « Voyage » : une ligne reliant un point de départ ouvert
 * à un point d'arrivée plein, incarnant la traversée vers les 24 étapes.
 */
export const VoyageLineIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.75,
}) => {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="5" cy="12" r="2.4" />
      <line x1="7.6" y1="12" x2="16.4" y2="12" />
      <circle cx="19" cy="12" r="2.4" fill="currentColor" />
    </svg>
  );
};

/**
 * VoyageEggIcon:
 * Symbole « Voyage » reprenant en version monochrome simplifiée l'œuf-iris du projet :
 * contour ovoïde, cœur circulaire et 8 lames tangentielles rayonantes.
 */
export const VoyageEggIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.65,
  isActive = false,
}) => {
  const uid = useId().replace(/:/g, '');
  const numericStroke =
    typeof strokeWidth === 'number'
      ? strokeWidth
      : parseFloat(String(strokeWidth)) || 1.65;
  const bladeStroke = Math.max(1.05, +(numericStroke * 0.72).toFixed(2));

  if (isActive) {
    const eggClipId = `voyage-egg-clip-${uid}`;
    const eggPath =
      'M 12 1.8 C 16.8 1.8 20.1 8.0 20.1 13.7 C 20.1 19.0 16.7 22.3 12 22.3 C 7.3 22.3 3.9 19.0 3.9 13.7 C 3.9 8.0 7.2 1.8 12 1.8 Z';
    const wedges = [
      { d: 'M8.2,10.9 L13.0,1.6 L17.1,4.4 L9.7,9.2 Z', color: '#0B3D91' },
      { d: 'M9.7,9.2 L17.1,4.4 L19.3,8.2 L11.8,8.6 Z', color: '#1762B8' },
      { d: 'M11.8,8.6 L19.3,8.2 L20.3,12.3 L13.9,9.0 Z', color: '#3C9AD6' },
      { d: 'M13.9,9.0 L20.3,12.3 L19.9,17.2 L15.6,10.5 Z', color: '#7CC4DC' },
      { d: 'M15.6,10.5 L19.9,17.2 L16.7,21.3 L16.2,12.6 Z', color: '#E5DA9E' },
      { d: 'M16.2,12.6 L16.7,21.3 L11.7,22.7 L15.8,14.7 Z', color: '#E8BE52' },
      { d: 'M15.8,14.7 L11.7,22.7 L7.0,21.1 L14.3,16.4 Z', color: '#EA9A3A' },
      { d: 'M14.3,16.4 L7.0,21.1 L4.2,17.5 L12.2,17.0 Z', color: '#E0682A' },
      { d: 'M12.2,17.0 L4.2,17.5 L3.6,13.3 L10.1,16.6 Z', color: '#D2492B' },
      { d: 'M10.1,16.6 L3.6,13.3 L4.4,9.0 L8.4,15.1 Z', color: '#BC2B26' },
      { d: 'M8.4,15.1 L4.4,9.0 L7.3,4.0 L7.8,13.0 Z', color: '#A81E2A' },
      { d: 'M7.8,13.0 L7.3,4.0 L13.0,1.6 L8.2,10.9 Z', color: '#0B4FA8' },
    ];

    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <clipPath id={eggClipId}>
            <path d={eggPath} />
          </clipPath>
        </defs>
        <g clipPath={`url(#${eggClipId})`}>
          {wedges.map((w, idx) => (
            <path
              key={idx}
              d={w.d}
              fill={w.color}
              stroke="#FFFFFF"
              strokeWidth="0.65"
              strokeLinejoin="round"
            />
          ))}
        </g>
        {/* Cœur blanc épuré de l'œuf-iris */}
        <circle cx="12" cy="12.8" r="4.15" fill="#FFFFFF" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Contour ovoïde extérieur */}
      <path
        d="M 12 2.3 C 16.4 2.3 19.5 8.1 19.5 13.5 C 19.5 18.6 16.4 21.9 12 21.9 C 7.6 21.9 4.5 18.6 4.5 13.5 C 4.5 8.1 7.6 2.3 12 2.3 Z"
        strokeWidth={numericStroke}
      />
      {/* Cœur circulaire */}
      <circle cx="12" cy="12.9" r="4.1" strokeWidth={bladeStroke} />
      {/* 8 lames tangentielles inspirées de l'iris du logo */}
      <path
        d="M 12.0 8.8 L 18.6 8.8 M 14.9 10.0 L 19.3 14.4 M 16.1 12.9 L 16.1 20.4 M 14.9 15.8 L 9.5 21.2 M 12.0 17.0 L 5.2 17.0 M 9.1 15.8 L 4.8 11.5 M 7.9 12.9 L 7.9 4.8 M 9.1 10.0 L 15.2 3.8"
        strokeWidth={bladeStroke}
      />
    </svg>
  );
};

/**
 * NationsGlobeIcon:
 * Symbole « Nations » : globe minimaliste au repos,
 * et sphère polychrome pleine aux couleurs du mot Games en mode actif.
 */
export const NationsGlobeIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive = false,
}) => {
  const uid = useId().replace(/:/g, '');

  if (isActive) {
    const gradId = `nations-games-grad-${uid}`;
    const clipId = `nations-clip-${uid}`;
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#A81E2A" />
            <stop offset="22%" stopColor="#D2492B" />
            <stop offset="44%" stopColor="#EA9A3A" />
            <stop offset="62%" stopColor="#EBCB72" />
            <stop offset="80%" stopColor="#4FA8D8" />
            <stop offset="100%" stopColor="#0B4FA8" />
          </linearGradient>
          <clipPath id={clipId}>
            <circle cx="12" cy="12" r="9.6" />
          </clipPath>
        </defs>
        <circle cx="12" cy="12" r="9.6" fill={`url(#${gradId})`} />
        <g
          clipPath={`url(#${clipId})`}
          stroke="#FFFFFF"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeOpacity="0.92"
        >
          {/* Méridien et parallèles épurés */}
          <ellipse cx="12" cy="12" rx="4.2" ry="9.6" />
          <line x1="2.4" y1="12" x2="21.6" y2="12" />
          <path d="M 3.6 7.4 Q 12 9.4 20.4 7.4" />
          <path d="M 3.6 16.6 Q 12 14.6 20.4 16.6" />
        </g>
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9.5" />
      <ellipse cx="12" cy="12" rx="4" ry="9.5" />
      <line x1="2.5" y1="12" x2="21.5" y2="12" />
    </svg>
  );
};

/**
 * AmazonesCrownIcon:
 * Symbole « Amazones » : couronne épurée au repos,
 * et couronne pleine aux nuances du mot Games avec joyaux colorés en mode actif.
 */
export const AmazonesCrownIcon: React.FC<IconProps> = ({
  className = 'w-5 h-5',
  strokeWidth = 1.75,
  isActive = false,
}) => {
  const uid = useId().replace(/:/g, '');

  if (isActive) {
    const gradId = `amazones-games-grad-${uid}`;
    return (
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#A81E2A" />
            <stop offset="25%" stopColor="#D2492B" />
            <stop offset="48%" stopColor="#EA9A3A" />
            <stop offset="66%" stopColor="#EBCB72" />
            <stop offset="84%" stopColor="#4FA8D8" />
            <stop offset="100%" stopColor="#0B4FA8" />
          </linearGradient>
        </defs>
        <path
          d="M 3.2 17.4 L 2.2 8.2 C 2.1 7.6 2.8 7.2 3.3 7.6 L 7.4 11.2 C 7.9 11.6 8.6 11.4 8.9 10.9 L 11.3 6.2 C 11.6 5.6 12.4 5.6 12.7 6.2 L 15.1 10.9 C 15.4 11.4 16.1 11.6 16.6 11.2 L 20.7 7.6 C 21.2 7.2 21.9 7.6 21.8 8.2 L 20.8 17.4 C 20.7 18.4 19.9 19.2 18.9 19.2 L 5.1 19.2 C 4.1 19.2 3.3 18.4 3.2 17.4 Z"
          fill={`url(#${gradId})`}
        />
        {/* 3 joyaux au sommet */}
        <circle cx="2.7" cy="6.2" r="1.35" fill="#A81E2A" />
        <circle cx="12" cy="4.2" r="1.5" fill="#EBCB72" />
        <circle cx="21.3" cy="6.2" r="1.35" fill="#0B4FA8" />
        {/* Fine bande lumineuse à la base */}
        <line
          x1="4.8"
          y1="16.4"
          x2="19.2"
          y2="16.4"
          stroke="#FFFFFF"
          strokeWidth="1"
          strokeLinecap="round"
          strokeOpacity="0.6"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M 11.56 4.79 a .5 .5 0 0 1 .88 0 l 2.4 4.75 a 1.5 1.5 0 0 0 2.38 .47 l 3.12 -2.62 a .5 .5 0 0 1 .82 .45 l -1.2 9.48 A 2 2 0 0 1 17.98 19 H 6.02 a 2 2 0 0 1 -1.98 -1.68 L 2.84 7.84 a .5 .5 0 0 1 .82 -.45 l 3.12 2.62 a 1.5 1.5 0 0 0 2.38 -.47 Z" />
      <line x1="5" y1="21.5" x2="19" y2="21.5" />
    </svg>
  );
};



