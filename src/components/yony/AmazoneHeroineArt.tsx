import React from 'react';

/**
 * Toutes les 24 valeurs principales des Amazones disposent d'une illustration
 * cohérente en style roman graphique / bande dessinée.
 */
const HEROINE_ARTWORK_MAP: Record<string, string> = {
  Patience: '/assets/images/amazone_heroine_patience_v2_1797415974718.jpg', // Japonaise en kimono
  Courage: '/assets/images/amazone_heroine_courage_v2_1797415975373.jpg', // Africaine / Danxomè
  Transmission: '/assets/images/amazone_heroine_equite_v2_1797415976570.jpg', // Andine / Pérou
  Justice: '/assets/images/amazone_heroine_justice_v2_1797416975666.jpg', // Ouest-Africaine / Akan-Adinkra
  Grâce: '/assets/images/amazone_heroine_harmonie_v2_1797415976084.jpg', // Amazighe / Maroc
  Espérance: '/assets/images/amazone_heroine_esperance_v2_1797416976224.jpg', // Nordique / Sápmi
  Lucidité: '/assets/images/amazone_heroine_lucidite_v2_1797416977010.jpg', // Est-Asiatique céleste
  Bienveillance: '/assets/images/amazone_heroine_sagesse_v2_1797415976457.jpg', // Sud-Asiatique / Inde
  Liberté: '/assets/images/amazone_heroine_liberte_v2_1797415978109.jpg', // Caribéenne / Atlantique
  Puissance: '/assets/images/amazone_heroine_fraternite_v2_1797416975818.jpg', // Afro-Brésilienne / Bahia
  Intelligence: '/assets/images/amazone_heroine_honneur_v2_1797416978456.jpg', // Méditerranéenne / Anatolie
  Reliance: '/assets/images/amazone_heroine_fidelite_v2_1797416977514.jpg', // Lagunaire / Golfe de Guinée
  Intuition: '/assets/images/amazone_intuition_v4_1797954939807.jpg', // Super-héroïne éthiopienne lumineuse en armure céleste
  Sincérité: '/assets/images/amazone_sincerite_heroine_1797484232127.jpg', // Vietnamienne en áo dài céleste
  Respect: '/assets/images/amazone_respect_v4_1797954937888.jpg', // Super-héroïne océane d'émeraude sans masque
  Écoute: '/assets/images/amazone_ecoute_v4_1797954941725.jpg', // Super-héroïne aux ondes musicales et armure azur
  Gratitude: '/assets/images/amazone_gratitude_v4_1797954941982.jpg', // Super-héroïne rayonnante au cœur solaire
  Créativité: '/assets/images/amazone_creativite_heroine_1797484233506.jpg', // Mésoaméricaine en huipil solaire
  Audace: '/assets/images/amazone_heroine_liberte_1797409159990.jpg', // Héroïne ailée nord-américaine
  Souplesse: '/assets/images/amazone_souplesse_v3_1797954083513.jpg', // Danseuse acrobate aux rubans de soie
  Volonté: '/assets/images/amazone_volonte_v3_1797954080882.jpg', // Héroïne solaire au lever du jour
  Beauté: '/assets/images/amazone_beaute_v4_1797954941820.jpg', // Super-héroïne d'émeraude et d'or au-dessus des nuages
  Vérité: '/assets/images/amazone_verite_v3_1797954084213.jpg', // Héroïne aux balances de lumière sans masque
  Béatitude: '/assets/images/amazone_beatitude_heroine_1797484232921.jpg', // Héroïne Rapa Nui aux ailes blanches
};

const FALLBACK_HEROINE_IMAGE =
  '/assets/images/amazone_heroine_patience_v2_1797415974718.jpg';

export function hasHeroineArtwork(value: string): boolean {
  return Boolean(HEROINE_ARTWORK_MAP[value]);
}

interface AmazoneHeroineArtProps {
  value: string;
  className?: string;
}

export const AmazoneHeroineArt: React.FC<AmazoneHeroineArtProps> = ({
  value,
  className = '',
}) => {
  const artworkUrl = HEROINE_ARTWORK_MAP[value] || FALLBACK_HEROINE_IMAGE;

  return (
    <img
      src={artworkUrl}
      alt={`Super-héroïne ${value}`}
      referrerPolicy="no-referrer"
      className={`absolute inset-0 w-full h-full object-cover pointer-events-none ${className}`.trim()}
    />
  );
};
