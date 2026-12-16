import React from 'react';

const PHOTO_HEROINE_MAP: Record<string, string> = {
  Patience: '/assets/images/amazone_heroine_patience_v2_1797415974718.jpg',
  Courage: '/assets/images/amazone_heroine_courage_v2_1797415975373.jpg',
  Équité: '/assets/images/amazone_heroine_equite_v2_1797415976570.jpg',
  Sagesse: '/assets/images/amazone_heroine_sagesse_v2_1797415976457.jpg',
  Harmonie: '/assets/images/amazone_heroine_harmonie_v2_1797415976084.jpg',
  Liberté: '/assets/images/amazone_heroine_liberte_v2_1797415978109.jpg',
  Justice: '/assets/images/amazone_heroine_justice_v2_1797416975666.jpg',
  Fraternité: '/assets/images/amazone_heroine_fraternite_v2_1797416975818.jpg',
  Espérance: '/assets/images/amazone_heroine_esperance_v2_1797416976224.jpg',
  Lucidité: '/assets/images/amazone_heroine_lucidite_v2_1797416977010.jpg',
  Honneur: '/assets/images/amazone_heroine_honneur_v2_1797416978456.jpg',
  Fidélité: '/assets/images/amazone_heroine_fidelite_v2_1797416977514.jpg',
};

export function hasHeroineArtwork(value: string): boolean {
  return Boolean(PHOTO_HEROINE_MAP[value]);
}

interface HeroineVisualSpec {
  bgTop: string;
  bgMid: string;
  bgBot: string;
  aura: string;
  skin: string;
  skinShade: string;
  hair: string;
  hairStyle: 'waves' | 'bun-pins' | 'braids' | 'bob' | 'crown-afro' | 'flowing';
  eyeColor: string;
  lipColor: string;
  armorPrimary: string;
  armorAccent: string;
  cape: string;
  headpiece: 'tiara' | 'lotus' | 'band' | 'wings' | 'pins' | 'circlet';
  emblem: 'balance' | 'star' | 'flame' | 'eye' | 'wave' | 'sun';
  cultureNote: string;
}

const HEROINE_SPECS: Record<string, HeroineVisualSpec> = {
  Justice: {
    bgTop: '#081538',
    bgMid: '#183C8C',
    bgBot: '#050B21',
    aura: '#FCD34D',
    skin: '#C98A63',
    skinShade: '#9B5F3C',
    hair: '#1D1412',
    hairStyle: 'braids',
    eyeColor: '#2B1810',
    lipColor: '#9E4B45',
    armorPrimary: '#1E3A8A',
    armorAccent: '#F59E0B',
    cape: '#B91C1C',
    headpiece: 'tiara',
    emblem: 'balance',
    cultureNote: 'Andine / Latine',
  },
  Fraternité: {
    bgTop: '#0E2429',
    bgMid: '#1B5E5A',
    bgBot: '#061217',
    aura: '#6EE7B7',
    skin: '#8D5534',
    skinShade: '#62371D',
    hair: '#18100E',
    hairStyle: 'crown-afro',
    eyeColor: '#25140C',
    lipColor: '#7D3935',
    armorPrimary: '#0F766E',
    armorAccent: '#FBBF24',
    cape: '#D97706',
    headpiece: 'circlet',
    emblem: 'sun',
    cultureNote: 'Afro-Caribéenne',
  },
  Espérance: {
    bgTop: '#0A1944',
    bgMid: '#1D4ED8',
    bgBot: '#040A20',
    aura: '#7DD3FC',
    skin: '#F0C7B1',
    skinShade: '#CF9A7E',
    hair: '#8C4422',
    hairStyle: 'waves',
    eyeColor: '#1E6091',
    lipColor: '#B85A56',
    armorPrimary: '#3B82F6',
    armorAccent: '#E2E8F0',
    cape: '#1E40AF',
    headpiece: 'wings',
    emblem: 'star',
    cultureNote: 'Nordique / Celte',
  },
  Lucidité: {
    bgTop: '#120E36',
    bgMid: '#3730A3',
    bgBot: '#060418',
    aura: '#A5B4FC',
    skin: '#ECC4A8',
    skinShade: '#CA9A78',
    hair: '#14151E',
    hairStyle: 'bob',
    eyeColor: '#1E1B4B',
    lipColor: '#B35558',
    armorPrimary: '#312E81',
    armorAccent: '#38BDF8',
    cape: '#4338CA',
    headpiece: 'pins',
    emblem: 'eye',
    cultureNote: 'Asiatique / Coréenne',
  },
  Honneur: {
    bgTop: '#280A14',
    bgMid: '#881337',
    bgBot: '#100308',
    aura: '#FDA4AF',
    skin: '#F3D2BE',
    skinShade: '#D3A387',
    hair: '#1F1412',
    hairStyle: 'bun-pins',
    eyeColor: '#2B1B17',
    lipColor: '#B91C1C',
    armorPrimary: '#9F1239',
    armorAccent: '#FACC15',
    cape: '#1E293B',
    headpiece: 'pins',
    emblem: 'flame',
    cultureNote: 'Japonaise / Asiatique',
  },
  Fidélité: {
    bgTop: '#061B2E',
    bgMid: '#0E7490',
    bgBot: '#030C17',
    aura: '#67E8F9',
    skin: '#75442A',
    skinShade: '#4F2B17',
    hair: '#140C0A',
    hairStyle: 'braids',
    eyeColor: '#24140D',
    lipColor: '#6D322E',
    armorPrimary: '#155E75',
    armorAccent: '#FDE047',
    cape: '#083344',
    headpiece: 'circlet',
    emblem: 'wave',
    cultureNote: 'Ouest-Africaine',
  },
  Sérénité: {
    bgTop: '#0B1D36',
    bgMid: '#0284C7',
    bgBot: '#040C18',
    aura: '#BAE6FD',
    skin: '#EBC3A4',
    skinShade: '#C79570',
    hair: '#1A1311',
    hairStyle: 'flowing',
    eyeColor: '#2E1E16',
    lipColor: '#B96460',
    armorPrimary: '#0369A1',
    armorAccent: '#F8FAFC',
    cape: '#38BDF8',
    headpiece: 'lotus',
    emblem: 'wave',
    cultureNote: 'Vietnamienne / Asie du Sud-Est',
  },
  Persévérance: {
    bgTop: '#281108',
    bgMid: '#9A3412',
    bgBot: '#100603',
    aura: '#FDBA74',
    skin: '#B6774C',
    skinShade: '#88512D',
    hair: '#22120E',
    hairStyle: 'waves',
    eyeColor: '#2B170F',
    lipColor: '#8F3F38',
    armorPrimary: '#C2410C',
    armorAccent: '#FBBF24',
    cape: '#7C2D12',
    headpiece: 'band',
    emblem: 'flame',
    cultureNote: 'Mésoaméricaine / Mexicaine',
  },
  Bienveillance: {
    bgTop: '#260F2A',
    bgMid: '#701A75',
    bgBot: '#110614',
    aura: '#F9A8D4',
    skin: '#C4865C',
    skinShade: '#985E38',
    hair: '#1B1110',
    hairStyle: 'flowing',
    eyeColor: '#2D1A12',
    lipColor: '#A84852',
    armorPrimary: '#86198F',
    armorAccent: '#FDE68A',
    cape: '#A21CAF',
    headpiece: 'lotus',
    emblem: 'sun',
    cultureNote: 'Indienne / Sud-Asiatique',
  },
  Gratitude: {
    bgTop: '#211906',
    bgMid: '#A16207',
    bgBot: '#0E0A03',
    aura: '#FEF08A',
    skin: '#A56A43',
    skinShade: '#794828',
    hair: '#17100E',
    hairStyle: 'waves',
    eyeColor: '#29170F',
    lipColor: '#91433D',
    armorPrimary: '#CA8A04',
    armorAccent: '#FFFBEB',
    cape: '#854D0E',
    headpiece: 'tiara',
    emblem: 'sun',
    cultureNote: 'Polynésienne / Pacifique',
  },
  Humilité: {
    bgTop: '#16161A',
    bgMid: '#475569',
    bgBot: '#09090D',
    aura: '#E2E8F0',
    skin: '#E6BDA2',
    skinShade: '#BF9072',
    hair: '#3A2319',
    hairStyle: 'bun-pins',
    eyeColor: '#4A5D4E',
    lipColor: '#A85B56',
    armorPrimary: '#334155',
    armorAccent: '#E8B13A',
    cape: '#1E293B',
    headpiece: 'circlet',
    emblem: 'balance',
    cultureNote: 'Méditerranéenne',
  },
  Résilience: {
    bgTop: '#220A12',
    bgMid: '#9F1239',
    bgBot: '#0E0307',
    aura: '#FDA4AF',
    skin: '#6B3B22',
    skinShade: '#472311',
    hair: '#140B09',
    hairStyle: 'braids',
    eyeColor: '#24120B',
    lipColor: '#75312D',
    armorPrimary: '#881337',
    armorAccent: '#F59E0B',
    cape: '#B45309',
    headpiece: 'wings',
    emblem: 'flame',
    cultureNote: 'Éthiopienne / Est-Africaine',
  },
  Solidarité: {
    bgTop: '#082017',
    bgMid: '#15803D',
    bgBot: '#030E0A',
    aura: '#86EFAC',
    skin: '#C88E66',
    skinShade: '#9A633E',
    hair: '#22130F',
    hairStyle: 'flowing',
    eyeColor: '#362116',
    lipColor: '#9F4A44',
    armorPrimary: '#166534',
    armorAccent: '#FDE047',
    cape: '#0D9488',
    headpiece: 'band',
    emblem: 'balance',
    cultureNote: 'Brésilienne / Amazonienne',
  },
  Audace: {
    bgTop: '#1B0B32',
    bgMid: '#6D28D9',
    bgBot: '#090316',
    aura: '#D8B4FE',
    skin: '#E8B998',
    skinShade: '#C18B68',
    hair: '#B4441F',
    hairStyle: 'bob',
    eyeColor: '#0F766E',
    lipColor: '#B84448',
    armorPrimary: '#5B21B6',
    armorAccent: '#FBBF24',
    cape: '#DB2777',
    headpiece: 'wings',
    emblem: 'star',
    cultureNote: 'Européenne / Atlantique',
  },
  Clarté: {
    bgTop: '#061A36',
    bgMid: '#0369A1',
    bgBot: '#030A18',
    aura: '#7DD3FC',
    skin: '#F2CBB8',
    skinShade: '#CE9F89',
    hair: '#171722',
    hairStyle: 'bob',
    eyeColor: '#1E293B',
    lipColor: '#B5575B',
    armorPrimary: '#075985',
    armorAccent: '#E0F2FE',
    cape: '#1D4ED8',
    headpiece: 'tiara',
    emblem: 'eye',
    cultureNote: 'Chinoise / Est-Asiatique',
  },
  Dignité: {
    bgTop: '#160D2E',
    bgMid: '#4338CA',
    bgBot: '#070415',
    aura: '#C7D2FE',
    skin: '#824E30',
    skinShade: '#5A311A',
    hair: '#140C0B',
    hairStyle: 'crown-afro',
    eyeColor: '#26150E',
    lipColor: '#7E3532',
    armorPrimary: '#312E81',
    armorAccent: '#FCD34D',
    cape: '#6D28D9',
    headpiece: 'tiara',
    emblem: 'balance',
    cultureNote: 'Sud-Africaine',
  },
  Loyauté: {
    bgTop: '#081D24',
    bgMid: '#0F766E',
    bgBot: '#030D11',
    aura: '#5EEAD4',
    skin: '#DDA882',
    skinShade: '#B47C57',
    hair: '#241511',
    hairStyle: 'waves',
    eyeColor: '#3B2316',
    lipColor: '#9E4B49',
    armorPrimary: '#115E59',
    armorAccent: '#FBBF24',
    cape: '#1E3A8A',
    headpiece: 'circlet',
    emblem: 'star',
    cultureNote: 'Maghrébine / Orientale',
  },
  Transmission: {
    bgTop: '#1A0D29',
    bgMid: '#7E22CE',
    bgBot: '#090412',
    aura: '#FDE68A',
    skin: '#B87B54',
    skinShade: '#895330',
    hair: '#1B110E',
    hairStyle: 'braids',
    eyeColor: '#2E1A12',
    lipColor: '#8E433E',
    armorPrimary: '#581C87',
    armorAccent: '#F59E0B',
    cape: '#1E40AF',
    headpiece: 'band',
    emblem: 'sun',
    cultureNote: 'Amérindienne / Péruvienne',
  },
};

const DEFAULT_SPEC = HEROINE_SPECS.Justice;

interface AmazoneHeroineArtProps {
  value: string;
  className?: string;
}

export const AmazoneHeroineArt: React.FC<AmazoneHeroineArtProps> = ({
  value,
  className = '',
}) => {
  const photoUrl = PHOTO_HEROINE_MAP[value];

  if (photoUrl) {
    return (
      <img
        src={photoUrl}
        alt={`Super-héroïne ${value}`}
        referrerPolicy="no-referrer"
        className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${className}`.trim()}
      />
    );
  }

  const s = HEROINE_SPECS[value] || DEFAULT_SPEC;
  const uid = value.replace(/[^a-zA-Z0-9]/g, '').toLowerCase() || 'heroine';

  return (
    <svg
      viewBox="0 0 360 640"
      preserveAspectRatio="xMidYMid slice"
      xmlns="http://www.w3.org/2000/svg"
      className={`absolute inset-0 w-full h-full pointer-events-none ${className}`.trim()}
      aria-label={`Super-héroïne ${value} (${s.cultureNote})`}
    >
      <defs>
        <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={s.bgTop} />
          <stop offset="52%" stopColor={s.bgMid} />
          <stop offset="100%" stopColor={s.bgBot} />
        </linearGradient>

        <radialGradient id={`${uid}-halo`} cx="50%" cy="35%" r="48%">
          <stop offset="0%" stopColor={s.aura} stopOpacity="0.62" />
          <stop offset="55%" stopColor={s.aura} stopOpacity="0.16" />
          <stop offset="100%" stopColor={s.aura} stopOpacity="0" />
        </radialGradient>

        <linearGradient id={`${uid}-skin`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={s.skin} />
          <stop offset="100%" stopColor={s.skinShade} />
        </linearGradient>

        <linearGradient id={`${uid}-armor`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor={s.armorPrimary} />
          <stop offset="100%" stopColor={s.bgBot} />
        </linearGradient>
      </defs>

      {/* Ciel héroïque */}
      <rect width="360" height="640" fill={`url(#${uid}-bg)`} />
      <circle cx="180" cy="224" r="190" fill={`url(#${uid}-halo)`} />

      {/* Halo céleste derrière la super-héroïne */}
      <g stroke={s.armorAccent} strokeOpacity="0.34" fill="none">
        <circle cx="180" cy="215" r="132" strokeWidth="1.5" strokeDasharray="5 5" />
        <circle cx="180" cy="215" r="108" strokeWidth="1.8" />
        {Array.from({ length: 12 }).map((_, idx) => {
          const angle = (idx * 30 * Math.PI) / 180;
          return (
            <line
              key={idx}
              x1={180 + Math.cos(angle) * 108}
              y1={215 + Math.sin(angle) * 108}
              x2={180 + Math.cos(angle) * 142}
              y2={215 + Math.sin(angle) * 142}
              strokeWidth={idx % 2 === 0 ? '2' : '1'}
            />
          );
        })}
      </g>

      {/* Particules lumineuses */}
      <g fill={s.aura} opacity="0.72">
        <circle cx="46" cy="140" r="2.4" />
        <circle cx="310" cy="155" r="2.8" />
        <circle cx="62" cy="335" r="2.5" />
        <circle cx="302" cy="318" r="2.2" />
        <circle cx="88" cy="108" r="1.9" />
        <circle cx="272" cy="112" r="2.1" />
      </g>

      {/* Cape flottante derrière les épaules */}
      <path
        d="M22 640 L42 425 Q70 368 135 352 L225 352 Q290 368 318 425 L338 640 Z"
        fill={s.cape}
        stroke={s.armorAccent}
        strokeWidth="2"
        strokeOpacity="0.8"
      />

      {/* Chevelure arrière selon l'origine */}
      {s.hairStyle === 'waves' && (
        <path
          d="M104 205 Q84 268 92 355 Q122 365 142 330 L218 330 Q238 365 268 355 Q276 268 256 205 Q244 128 180 124 Q116 128 104 205 Z"
          fill={s.hair}
        />
      )}
      {s.hairStyle === 'flowing' && (
        <path
          d="M108 195 Q76 270 74 378 Q115 390 138 345 L222 345 Q245 390 286 378 Q284 270 252 195 Q240 124 180 122 Q120 124 108 195 Z"
          fill={s.hair}
        />
      )}
      {s.hairStyle === 'crown-afro' && (
        <circle cx="180" cy="186" r="84" fill={s.hair} />
      )}
      {s.hairStyle === 'braids' && (
        <g fill={s.hair}>
          <path d="M114 210 Q100 295 108 385 Q122 390 132 375 Q126 290 134 215 Z" />
          <path d="M246 210 Q260 295 252 385 Q238 390 228 375 Q234 290 226 215 Z" />
          <circle cx="180" cy="186" r="68" />
        </g>
      )}
      {s.hairStyle === 'bob' && (
        <path
          d="M110 200 Q102 268 124 298 L236 298 Q258 268 250 200 Q242 130 180 128 Q118 130 110 200 Z"
          fill={s.hair}
        />
      )}
      {s.hairStyle === 'bun-pins' && (
        <g fill={s.hair}>
          <circle cx="180" cy="126" r="30" />
          <ellipse cx="180" cy="196" rx="64" ry="62" />
        </g>
      )}

      {/* Armure héroïque & épaulières */}
      <path
        d="M54 640 L74 440 Q94 378 148 362 L212 362 Q266 378 286 440 L306 640 Z"
        fill={`url(#${uid}-armor)`}
        stroke={s.armorAccent}
        strokeWidth="2.4"
      />
      <path
        d="M110 388 L180 462 L250 388 L236 474 L180 532 L124 474 Z"
        fill={s.armorPrimary}
        stroke={s.armorAccent}
        strokeWidth="2"
      />
      {/* Épaulières sculptées */}
      <path
        d="M66 426 Q86 364 134 368 Q122 404 94 432 Z"
        fill={s.armorAccent}
        opacity="0.9"
      />
      <path
        d="M294 426 Q274 364 226 368 Q238 404 266 432 Z"
        fill={s.armorAccent}
        opacity="0.9"
      />

      {/* Cou & collier culturel */}
      <path
        d="M156 296 L152 368 Q180 388 208 368 L204 296 Z"
        fill={`url(#${uid}-skin)`}
      />
      <path
        d="M148 358 Q180 384 212 358"
        fill="none"
        stroke={s.armorAccent}
        strokeWidth="4.2"
        strokeLinecap="round"
      />

      {/* VISAGE VISIBLE EXPRESSIF (AUCUN MASQUE) */}
      <path
        d="M124 198 Q124 144 180 144 Q236 144 236 198 Q236 254 216 286 Q198 314 180 316 Q162 314 144 286 Q124 254 124 198 Z"
        fill={`url(#${uid}-skin)`}
        stroke={s.skinShade}
        strokeWidth="1.5"
      />

      {/* Ombres douces des joues et mâchoire */}
      <ellipse cx="144" cy="242" rx="11" ry="6" fill={s.lipColor} opacity="0.16" />
      <ellipse cx="216" cy="242" rx="11" ry="6" fill={s.lipColor} opacity="0.16" />

      {/* Boucles d'oreilles culturelles */}
      <circle cx="122" cy="238" r="5" fill={s.armorAccent} />
      <circle cx="238" cy="238" r="5" fill={s.armorAccent} />

      {/* Sourcils expressifs */}
      <path
        d="M138 202 Q154 194 170 201"
        fill="none"
        stroke={s.hair}
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <path
        d="M222 202 Q206 194 190 201"
        fill="none"
        stroke={s.hair}
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Yeux visibles lumineux */}
      <g>
        <path
          d="M139 216 Q155 206 170 216 Q155 224 139 216 Z"
          fill="#FFFFFF"
          stroke={s.hair}
          strokeWidth="1.4"
        />
        <circle cx="155" cy="215" r="5.5" fill={s.eyeColor} />
        <circle cx="155" cy="215" r="2.7" fill="#0B0B0F" />
        <circle cx="157" cy="213" r="1.6" fill="#FFFFFF" />

        <path
          d="M190 216 Q205 206 221 216 Q205 224 190 216 Z"
          fill="#FFFFFF"
          stroke={s.hair}
          strokeWidth="1.4"
        />
        <circle cx="205" cy="215" r="5.5" fill={s.eyeColor} />
        <circle cx="205" cy="215" r="2.7" fill="#0B0B0F" />
        <circle cx="207" cy="213" r="1.6" fill="#FFFFFF" />
      </g>

      {/* Nez délicat */}
      <path
        d="M180 212 L177 246 Q180 250 185 247"
        fill="none"
        stroke={s.skinShade}
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Sourire serein / déterminé */}
      <path
        d="M164 274 Q180 268 196 274 Q180 286 164 274 Z"
        fill={s.lipColor}
      />
      <path
        d="M165 274 Q180 279 195 274"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="1.2"
      />

      {/* Mèches frontales de chevelure encadrant le front */}
      <path
        d="M122 192 Q132 146 180 140 Q228 146 238 192 Q220 164 180 162 Q140 164 122 192 Z"
        fill={s.hair}
      />

      {/* Attributs culturels de super-héroïne (couronnes, épingles, bandeaux, diadèmes) */}
      {s.headpiece === 'tiara' && (
        <path
          d="M132 162 L152 138 L180 120 L208 138 L228 162 Q180 150 132 162 Z"
          fill={s.armorAccent}
          stroke={s.bgBot}
          strokeWidth="1.4"
        />
      )}
      {s.headpiece === 'lotus' && (
        <g fill={s.armorAccent} stroke={s.bgBot} strokeWidth="1.2">
          <path d="M180 118 Q192 138 180 156 Q168 138 180 118 Z" />
          <path d="M158 130 Q174 142 170 156 Q152 148 158 130 Z" />
          <path d="M202 130 Q186 142 190 156 Q208 148 202 130 Z" />
          <circle cx="180" cy="176" r="3" fill={s.armorAccent} stroke="none" />
        </g>
      )}
      {s.headpiece === 'band' && (
        <g>
          <path
            d="M124 176 Q180 156 236 176 L236 164 Q180 144 124 164 Z"
            fill={s.armorAccent}
          />
          <polygon points="180,152 188,162 180,172 172,162" fill={s.cape} />
        </g>
      )}
      {s.headpiece === 'pins' && (
        <g stroke={s.armorAccent} strokeWidth="2.8" strokeLinecap="round">
          <line x1="140" y1="110" x2="176" y2="146" />
          <line x1="220" y1="110" x2="184" y2="146" />
          <circle cx="138" cy="108" r="4.5" fill={s.armorAccent} />
          <circle cx="222" cy="108" r="4.5" fill={s.armorAccent} />
        </g>
      )}
      {s.headpiece === 'wings' && (
        <g fill={s.armorAccent} stroke={s.bgBot} strokeWidth="1.2">
          <path d="M126 178 Q92 152 84 124 Q112 136 134 164 Z" />
          <path d="M234 178 Q268 152 276 124 Q248 136 226 164 Z" />
        </g>
      )}
      {s.headpiece === 'circlet' && (
        <g>
          <path
            d="M126 172 Q180 154 234 172"
            fill="none"
            stroke={s.armorAccent}
            strokeWidth="4.5"
          />
          <circle cx="180" cy="162" r="6" fill={s.aura} stroke={s.armorAccent} strokeWidth="1.5" />
        </g>
      )}

      {/* Emblème héroïque lumineux sur le plastron */}
      <circle
        cx="180"
        cy="432"
        r="19"
        fill={s.bgBot}
        stroke={s.armorAccent}
        strokeWidth="2.5"
      />
      {s.emblem === 'star' && (
        <polygon
          points="180,418 184,428 194,432 184,436 180,446 176,436 166,432 176,428"
          fill={s.aura}
        />
      )}
      {s.emblem === 'sun' && <circle cx="180" cy="432" r="8" fill={s.aura} />}
      {s.emblem === 'flame' && (
        <path d="M180 418 Q190 432 180 445 Q170 432 180 418 Z" fill={s.aura} />
      )}
      {s.emblem === 'balance' && (
        <g stroke={s.aura} strokeWidth="2" fill="none">
          <line x1="180" y1="421" x2="180" y2="443" />
          <line x1="169" y1="427" x2="191" y2="427" />
          <circle cx="169" cy="434" r="3" />
          <circle cx="191" cy="434" r="3" />
        </g>
      )}
      {s.emblem === 'eye' && (
        <g>
          <path
            d="M167 432 Q180 422 193 432 Q180 442 167 432 Z"
            fill="none"
            stroke={s.aura}
            strokeWidth="2"
          />
          <circle cx="180" cy="432" r="3.5" fill={s.aura} />
        </g>
      )}
      {s.emblem === 'wave' && (
        <path
          d="M167 432 Q174 424 180 432 Q186 440 193 432"
          fill="none"
          stroke={s.aura}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      )}
    </svg>
  );
};
