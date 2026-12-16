import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Globe2,
  Pause,
  Play,
  Share,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  CanonicalPublication,
  Nation,
  OrganizationProfile,
} from '../../domain/types';
import { SPECIALIST_CATEGORIES } from '../../../shared/competitionRules';
import { yonyRepository } from '../../domain/repository';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { celestialAudio } from '../../utils/celestialAudio';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { ElegantInfoIcon } from '../YonywoodBrandIcons';

interface OrganizationProfileScreenProps {
  organizationId: string;
  returnToNationId?: string;
  returnTo?: ViewScreen;
  onNavigate: (screen: ViewScreen) => void;
}

interface SponsorProjectCard {
  id: string;
  title: string;
  categoryLabel: string;
  nationId: string;
  nationFlag: string;
  nationName: string;
  mediaType: 'video' | 'image';
  mediaUrl: string;
  posterUrl: string;
  synopsis: string;
  spaceLabel: string;
}

export const OrganizationProfileScreen: React.FC<OrganizationProfileScreenProps> = ({
  organizationId,
  returnToNationId,
  returnTo,
  onNavigate,
}) => {
  const [detail, setDetail] = useState<{
    organization: OrganizationProfile;
    publications: CanonicalPublication[];
    nations: Nation[];
  } | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeIndex, setActiveIndex] = useState(0);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);
  const [infoCard, setInfoCard] = useState<SponsorProjectCard | null>(null);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setPlayingId(null);
    setInfoCard(null);
    yonyRepository
      .getOrganizationProfile(organizationId)
      .then((res) => {
        if (active) {
          setDetail(res);
          setActiveIndex(0);
        }
      })
      .catch(() => {
        if (active) setDetail(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [organizationId]);

  useEffect(() => {
    setPlayingId(null);
  }, [activeIndex]);

  const projectCards: SponsorProjectCard[] = useMemo(() => {
    if (!detail) return [];
    const { organization, publications, nations } = detail;
    const primaryNation =
      nations.find((n) => n.id === organization.nationId) || nations[0];

    const cards: SponsorProjectCard[] = publications.map((pub) => {
      const pubNation = nations.find((n) => n.id === pub.nationId) || primaryNation;
      const catLabel =
        SPECIALIST_CATEGORIES.find((c) => c.id === pub.categoryId)?.label ||
        organization.orgTypeLabel;
      const spaceLabel =
        pub.space === 'sponsors'
          ? 'Sponsor officiel'
          : pub.space === 'projets'
          ? 'Projet soutenu'
          : pub.space === 'culture'
          ? 'Culture'
          : 'Délégation';

      return {
        id: pub.id,
        title: pub.title,
        categoryLabel: catLabel,
        nationId: pub.nationId,
        nationFlag: pubNation?.flag || '🌍',
        nationName: pubNation?.name || organization.countryName,
        mediaType: pub.mediaType,
        mediaUrl: pub.mediaUrl,
        posterUrl: pub.posterUrl || pub.mediaUrl,
        synopsis: pub.synopsis || organization.presentation,
        spaceLabel,
      };
    });

    // Complète avec les projets résumés de l'organisation s'ils ne figurent pas déjà en publication
    organization.projectsSummary.forEach((projTitle, idx) => {
      const normalized = projTitle.toLowerCase();
      const alreadyPresent = cards.some(
        (c) =>
          c.title.toLowerCase() === normalized ||
          normalized.includes(c.title.toLowerCase()) ||
          c.title.toLowerCase().includes(normalized)
      );
      if (!alreadyPresent) {
        cards.push({
          id: `org-proj-${organization.id}-${idx}`,
          title: projTitle,
          categoryLabel: organization.orgTypeLabel,
          nationId: primaryNation?.id || organization.nationId,
          nationFlag: primaryNation?.flag || '🌍',
          nationName: primaryNation?.name || organization.countryName,
          mediaType: 'image',
          mediaUrl: idx % 2 === 0 ? organization.coverUrl : organization.logoUrl,
          posterUrl: idx % 2 === 0 ? organization.coverUrl : organization.logoUrl,
          synopsis: organization.commitments[idx] || organization.presentation,
          spaceLabel: 'Initiative partenaire',
        });
      }
    });

    if (cards.length === 0) {
      cards.push({
        id: `org-intro-${organization.id}`,
        title: organization.name,
        categoryLabel: organization.orgTypeLabel,
        nationId: primaryNation?.id || organization.nationId,
        nationFlag: primaryNation?.flag || '🌍',
        nationName: primaryNation?.name || organization.countryName,
        mediaType: 'image',
        mediaUrl: organization.coverUrl || organization.logoUrl,
        posterUrl: organization.coverUrl || organization.logoUrl,
        synopsis: organization.presentation,
        spaceLabel: 'Présentation',
      });
    }

    return cards;
  }, [detail]);

  const handleBack = () => {
    celestialAudio.playOrbSelect();
    if (returnTo) {
      onNavigate(returnTo);
    } else if (returnToNationId) {
      onNavigate({
        type: 'nation_profile',
        nationId: returnToNationId,
        initialSpace: 'sponsors',
      });
    } else {
      onNavigate({ type: 'nations' });
    }
  };

  if (loading && !detail) {
    return (
      <div className="w-full h-full bg-[#FFFFFF] flex items-center justify-center text-xs text-stone-500">
        Chargement du profil sponsor...
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="w-full h-full bg-[#FFFFFF] flex flex-col items-center justify-center p-6 text-center space-y-3">
        <p className="text-sm font-medium text-stone-700">Sponsor introuvable.</p>
        <button
          type="button"
          onClick={handleBack}
          className="px-4 py-2 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
        >
          Retour
        </button>
      </div>
    );
  }

  const { organization, nations } = detail;
  const primaryNation =
    nations.find((n) => n.id === organization.nationId) || nations[0];

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      {/* En-tête minimal centré dans le header : Bouton Retour, Nom du Sponsor & Nation */}
      <HeaderCenterPortal>
        <div className="flex items-center justify-center gap-2 min-w-0 max-w-full">
          <button
            type="button"
            onClick={handleBack}
            className="inline-flex items-center gap-1.5 px-2.5 h-8 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold shrink-0 transition-colors cursor-pointer"
            title="Retour"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#003399]" />
            <span>Retour</span>
          </button>

          <h1 className="font-heading text-sm sm:text-base font-bold text-[#003399] truncate">
            {organization.name}
          </h1>

          {primaryNation && (
            <button
              type="button"
              onClick={() => {
                celestialAudio.playOrbSelect();
                onNavigate({
                  type: 'nation_profile',
                  nationId: primaryNation.id,
                  initialSpace: 'sponsors',
                  returnTo: {
                    type: 'organization_profile',
                    organizationId: organization.id,
                    returnToNationId,
                    returnTo,
                  },
                });
              }}
              className="text-xs text-stone-600 hover:text-[#003399] font-medium truncate cursor-pointer shrink-0 bg-stone-100 px-2.5 py-1 rounded-xl"
            >
              {primaryNation.flag} {primaryNation.name}
            </button>
          )}
        </div>
      </HeaderCenterPortal>

      {/* Vitrine 9:16 swipeable des projets et publications du sponsor */}
      <ImmersiveCarousel3D<SponsorProjectCard>
        items={projectCards}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        getKey={(card) => card.id}
        disabled={Boolean(infoCard) || Boolean(shareItem)}
        prevAriaLabel="Projet précédent"
        nextAriaLabel="Projet suivant"
        onCenterClick={(card) => {
          if (card.mediaType === 'video') {
            celestialAudio.playOrbSelect();
            setPlayingId((prev) => (prev === card.id ? null : card.id));
          } else {
            celestialAudio.playOrbSelect();
            setInfoCard(card);
          }
        }}
        renderCard={(card, { isCenter, diff }) => {
          const isVideo = card.mediaType === 'video';
          const isThisPlaying = isCenter && isVideo && playingId === card.id;

          return (
            <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-[#071538] text-white">
              {isThisPlaying ? (
                <video
                  src={card.mediaUrl}
                  poster={card.posterUrl}
                  autoPlay
                  loop
                  muted={isMuted}
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              ) : (
                <img
                  src={card.posterUrl}
                  alt={card.title}
                  loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                />
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-transparent to-[#05102E]/35 pointer-events-none" />

              {/* Haut : contrôles vidéo classiques à droite */}
              <div
                className="relative z-10 flex items-center justify-end gap-1.5"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                {isThisPlaying && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMuted((m) => !m);
                    }}
                    className="w-8 h-8 rounded-full bg-black/55 hover:bg-[#003399] text-white border border-white/25 flex items-center justify-center shrink-0 cursor-pointer"
                    aria-label={isMuted ? 'Activer le son' : 'Couper le son'}
                  >
                    {isMuted ? (
                      <VolumeX className="w-3.5 h-3.5" />
                    ) : (
                      <Volume2 className="w-3.5 h-3.5" />
                    )}
                  </button>
                )}

                {isVideo && isCenter && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      celestialAudio.playOrbSelect();
                      setPlayingId((prev) => (prev === card.id ? null : card.id));
                    }}
                    className={`w-8 h-8 rounded-full flex items-center justify-center shadow-md border transition-all cursor-pointer active:scale-95 ${
                      isThisPlaying
                        ? 'bg-[#003399] text-[#E8B13A] border-[#E8B13A]'
                        : 'bg-black/55 hover:bg-[#003399] border-white/25 text-white'
                    }`}
                    title={isThisPlaying ? 'Pause' : 'Lire'}
                    aria-label={isThisPlaying ? 'Mettre en pause' : 'Lire la vidéo'}
                  >
                    {isThisPlaying ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                    )}
                  </button>
                )}
              </div>

              {/* Milieu droite vertical : Information projet + Partage */}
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
                      setInfoCard(card);
                    }}
                    className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    title={`À propos de ${card.title}`}
                    aria-label={`À propos de ${card.title}`}
                  >
                    <ElegantInfoIcon className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      celestialAudio.playOrbSelect();
                      setShareItem({
                        title: `${card.title} · ${organization.name}`,
                        id: card.id,
                      });
                    }}
                    className="w-8.5 h-8.5 rounded-full bg-black/55 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    title="Partager"
                    aria-label="Partager"
                  >
                    <Share className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Bas : Catégorie, Titre du projet sur 1 ligne, Nom du sponsor & Pays */}
              {isCenter ? (
                <div
                  className="relative z-10 pt-3 space-y-1"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <p className="text-[10px] uppercase tracking-[0.14em] text-[#E8B13A] font-semibold truncate">
                    {card.categoryLabel}
                  </p>
                  <h2 className="font-heading text-base sm:text-[17px] font-semibold tracking-tight leading-snug truncate drop-shadow">
                    {card.title}
                  </h2>
                  <p className="text-[11.5px] sm:text-xs text-white/85 font-medium truncate">
                    {card.nationFlag} {organization.name} · {card.nationName}
                  </p>
                </div>
              ) : (
                <div className="relative z-10 pt-2 space-y-0.5">
                  <p className="text-[10px] uppercase tracking-wider text-[#E8B13A] font-semibold truncate">
                    {card.categoryLabel}
                  </p>
                  <p className="font-heading text-xs sm:text-sm font-semibold text-white/95 truncate">
                    {card.title}
                  </p>
                </div>
              )}
            </div>
          );
        }}
      />

      {/* Modale d'information détaillée sur le projet & le sponsor */}
      {infoCard && (
        <div
          onClick={() => setInfoCard(null)}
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
                <linearGradient id="orgModalTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="orgModalTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path d="M 0,0 L 70,0 C 56,40 32,64 0,76 Z" fill="url(#orgModalTopWarm)" />
              <path
                d="M 70,0 L 92,0 C 74,50 44,78 0,96 L 0,76 C 32,64 56,40 70,0 Z"
                fill="url(#orgModalTopBlue)"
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
                <linearGradient id="orgModalBotWarm" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
                  <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="orgModalBotBlue" x1="100%" y1="100%" x2="0%" y2="0%">
                  <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path d="M 120,120 L 50,120 C 64,80 88,56 120,44 Z" fill="url(#orgModalBotWarm)" />
              <path
                d="M 50,120 L 28,120 C 46,70 76,42 120,24 L 120,44 C 88,56 64,80 50,120 Z"
                fill="url(#orgModalBotBlue)"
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
              onClick={() => setInfoCard(null)}
              className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-stone-100/90 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
              aria-label="Fermer"
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="relative z-10 max-h-[82dvh] overflow-y-auto no-scrollbar p-5 space-y-3">
              <div className="pr-7 space-y-0.5">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#003399]">
                  {infoCard.spaceLabel}
                </p>
                <h3 className="font-heading text-lg font-bold text-stone-900 leading-tight">
                  {infoCard.title}
                </h3>
                <p className="text-xs text-stone-500 font-medium">
                  {infoCard.nationFlag} {organization.name} · {organization.city}
                </p>
              </div>

              <p className="text-xs text-stone-700 leading-relaxed">
                {infoCard.synopsis}
              </p>

              {organization.commitments.length > 0 && (
                <div className="p-2.5 rounded-2xl bg-[#FAF7F2]/90 border border-stone-200/80 space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#003399]">
                    Engagements
                  </p>
                  {organization.commitments.slice(0, 2).map((c) => (
                    <p key={c} className="text-[11px] text-stone-700 flex items-start gap-1.5 leading-snug">
                      <CheckCircle2 className="w-3 h-3 text-[#003399] shrink-0 mt-0.5" />
                      <span>{c}</span>
                    </p>
                  ))}
                </div>
              )}

              {nations.length > 0 && (
                <div className="space-y-1.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-stone-500 flex items-center gap-1">
                    <Globe2 className="w-3 h-3 text-[#E8B13A]" />
                    <span>Nations soutenues</span>
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {nations.map((n) => (
                      <button
                        key={n.id}
                        type="button"
                        onClick={() => {
                          setInfoCard(null);
                          onNavigate({
                            type: 'nation_profile',
                            nationId: n.id,
                            initialSpace: 'sponsors',
                            returnTo: {
                              type: 'organization_profile',
                              organizationId: organization.id,
                              returnToNationId,
                              returnTo,
                            },
                          });
                        }}
                        className="px-2.5 py-1 rounded-xl bg-stone-100 hover:bg-[#003399] hover:text-white text-[11px] font-semibold transition-colors cursor-pointer"
                      >
                        {n.flag} {n.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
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
