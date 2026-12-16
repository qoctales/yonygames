import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Building2,
  ChevronLeft,
  ChevronRight,
  Play,
  Plus,
  Shield,
  Users,
  X,
} from 'lucide-react';
import {
  CanonicalPublication,
  DelegationOverview,
  NationSpace,
} from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import {
  ROLE_LABELS,
  SPECIALIST_CATEGORIES,
  canModerateNation,
  canPublishToNationSpace,
} from '../../../shared/competitionRules';
import { useAuth } from '../../services/authContext';
import { ViewScreen } from '../../types';
import { celestialAudio } from '../../utils/celestialAudio';

interface NationProfileScreenProps {
  nationId: string;
  initialSpace?: NationSpace;
  onNavigate: (screen: ViewScreen) => void;
}

const NATION_SPACES: Array<{ id: NationSpace; label: string }> = [
  { id: 'delegation', label: 'Délégation' },
  { id: 'culture', label: 'Culture' },
  { id: 'sponsors', label: 'Sponsors' },
  { id: 'projets', label: 'Projets' },
];

export const NationProfileScreen: React.FC<NationProfileScreenProps> = ({
  nationId,
  initialSpace = 'delegation',
  onNavigate,
}) => {
  const { competitionActor } = useAuth();
  const [overview, setOverview] = useState<DelegationOverview | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeSpace, setActiveSpace] = useState<NationSpace>(initialSpace);
  const [viewerIndex, setViewerIndex] = useState<number | null>(null);
  const [showPublishModal, setShowPublishModal] = useState(false);

  // Formulaire de publication contextuelle
  const [pubTitle, setPubTitle] = useState('');
  const [pubSpace, setPubSpace] = useState<NationSpace>(initialSpace);
  const [pubCategoryId, setPubCategoryId] = useState(
    competitionActor?.categoryId || SPECIALIST_CATEGORIES[0].id
  );
  const [pubSynopsis, setPubSynopsis] = useState('');
  const [pubError, setPubError] = useState<string | null>(null);
  const [publishing, setPublishing] = useState(false);

  const loadDetail = async () => {
    setLoading(true);
    try {
      const data = await yonyRepository.getNationDetail(nationId);
      setOverview(data);
    } catch {
      setOverview(null);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    setActiveSpace(initialSpace);
    void loadDetail();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nationId, initialSpace]);

  if (loading && !overview) {
    return (
      <div className="w-full h-full bg-white flex items-center justify-center text-xs text-stone-500">
        Chargement du profil national...
      </div>
    );
  }

  if (!overview) {
    return (
      <div className="w-full h-full bg-white flex flex-col items-center justify-center p-6 text-center space-y-3">
        <p className="text-sm font-medium text-stone-700">Nation introuvable.</p>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'nations' })}
          className="px-4 py-2 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
        >
          Retour aux Nations
        </button>
      </div>
    );
  }

  const { nation, publicationsBySpace, members, organizations } = overview;
  const activeItems: CanonicalPublication[] = publicationsBySpace[activeSpace] || [];

  const actorAuth = competitionActor
    ? {
        id: competitionActor.id,
        role: competitionActor.role,
        status: competitionActor.status,
        nationId: competitionActor.nationId,
        categoryId: competitionActor.categoryId,
        organizationId: competitionActor.organizationId,
      }
    : null;

  const canPublishHere = canPublishToNationSpace(actorAuth, nation.id, activeSpace).allowed;
  const canModerateHere = canModerateNation(actorAuth, nation.id).allowed;

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setPubError(null);
    setPublishing(true);
    try {
      await yonyRepository.createPublication({
        title: pubTitle.trim(),
        nationId: nation.id,
        space: pubSpace,
        categoryId: pubCategoryId,
        mediaType: 'image',
        mediaUrl: nation.coverUrl,
        posterUrl: nation.coverUrl,
        synopsis: pubSynopsis.trim(),
      });
      setPubTitle('');
      setPubSynopsis('');
      setShowPublishModal(false);
      setActiveSpace(pubSpace);
      await loadDetail();
    } catch (err: any) {
      setPubError(err?.message || 'Publication refusée par le serveur.');
    } finally {
      setPublishing(false);
    }
  };

  const handleArchivePublication = async (pubId: string) => {
    try {
      await yonyRepository.moderatePublication(pubId, 'ARCHIVED');
      setViewerIndex(null);
      await loadDetail();
    } catch {
      // handled silently
    }
  };

  const viewedItem =
    viewerIndex !== null && activeItems[viewerIndex] ? activeItems[viewerIndex] : null;

  return (
    <div className="w-full h-full overflow-y-auto bg-[#FFFFFF] text-[#1C1917] pb-24 sm:pb-28">
      {/* Couverture & Identité nationale */}
      <div className="relative w-full h-44 sm:h-56 bg-[#071538] overflow-hidden">
        <img
          src={nation.coverUrl}
          alt={nation.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05102E] via-[#05102E]/40 to-transparent" />

        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'nations' })}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 hover:bg-[#003399] text-white text-xs font-medium border border-white/20 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Nations</span>
          </button>

          <div className="px-3 py-1 rounded-xl bg-[#E8B13A] text-[#05102E] text-xs font-bold">
            Rang #{nation.stats.rank} · {nation.stats.points} pts
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4 max-w-4xl mx-auto flex items-end justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-13 h-13 sm:w-15 sm:h-15 rounded-2xl bg-white text-3xl flex items-center justify-center shadow-lg border-2 border-[#E8B13A] shrink-0">
              {nation.flag}
            </div>
            <div className="min-w-0 text-white">
              <p className="text-[11px] uppercase tracking-[0.14em] text-[#E8B13A] font-semibold">
                {nation.continent}
              </p>
              <h1 className="font-heading text-xl sm:text-2xl font-bold truncate">
                {nation.name}
              </h1>
            </div>
          </div>

          {canPublishHere && (
            <button
              type="button"
              onClick={() => {
                setPubSpace(activeSpace);
                setShowPublishModal(true);
              }}
              className="shrink-0 inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#003399] hover:bg-[#E8B13A] hover:text-[#05102E] text-white text-xs font-semibold border border-white/25 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Publier</span>
            </button>
          )}
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-5 space-y-6">
        {/* Présentation & Statistiques officielles */}
        <section className="space-y-4">
          <p className="text-xs sm:text-sm text-stone-700 leading-relaxed">
            {nation.presentation}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <div className="p-3 rounded-2xl bg-[#FAFAF9] border border-stone-200">
              <p className="text-[10px] uppercase tracking-wider text-stone-500">
                Amazones libérées
              </p>
              <p className="font-heading text-lg font-bold text-[#003399] mt-0.5">
                {nation.stats.liberatedAmazonesCount} / 360
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAFAF9] border border-stone-200">
              <p className="text-[10px] uppercase tracking-wider text-stone-500">
                Spécialistes (16 cat.)
              </p>
              <p className="font-heading text-lg font-bold text-stone-900 mt-0.5">
                {nation.delegation.specialistsActive} / {nation.delegation.specialistsQuota}
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAFAF9] border border-stone-200">
              <p className="text-[10px] uppercase tracking-wider text-stone-500">
                Jurés officiels
              </p>
              <p className="font-heading text-lg font-bold text-stone-900 mt-0.5">
                {nation.delegation.juriesActive} / {nation.delegation.juriesQuota}
              </p>
            </div>
            <div className="p-3 rounded-2xl bg-[#FAFAF9] border border-stone-200">
              <p className="text-[10px] uppercase tracking-wider text-stone-500">
                Animateurs
              </p>
              <p className="font-heading text-lg font-bold text-stone-900 mt-0.5">
                {nation.delegation.animatorsActive} / {nation.delegation.animatorsQuota}
              </p>
            </div>
          </div>
        </section>

        {/* LES 4 ESPACES STRICTS : DÉLÉGATION · CULTURE · SPONSORS · PROJETS */}
        <section className="space-y-4">
          <div className="flex items-center gap-1.5 border-b border-stone-200 pb-2 overflow-x-auto">
            {NATION_SPACES.map((space) => {
              const count = publicationsBySpace[space.id]?.length || 0;
              const isActive = activeSpace === space.id;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => {
                    setActiveSpace(space.id);
                    celestialAudio.playOrbSelect();
                  }}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#003399] text-white'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {space.label} ({count})
                </button>
              );
            })}
          </div>

          {activeItems.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[#FAFAF9] border border-stone-200 text-center space-y-2">
              <p className="text-xs text-stone-600">
                Aucune publication enregistrée dans l’espace « {NATION_SPACES.find((s) => s.id === activeSpace)?.label} » pour le moment.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {activeItems.map((item, idx) => (
                <div
                  key={item.id}
                  onClick={() => setViewerIndex(idx)}
                  className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-[#071538] text-white cursor-pointer border border-stone-200 shadow-sm"
                >
                  <img
                    src={item.posterUrl}
                    alt={item.title}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-[#05102E]/20 to-transparent" />

                  {item.mediaType === 'video' && (
                    <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 border border-white/25 flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 fill-white text-white" />
                    </div>
                  )}

                  <div className="absolute bottom-2.5 left-2.5 right-2.5 space-y-1">
                    {item.organizationName && (
                      <p className="text-[10px] font-semibold text-[#E8B13A] truncate">
                        {item.organizationName}
                      </p>
                    )}
                    <h3 className="font-heading text-xs font-semibold leading-snug line-clamp-2">
                      {item.title}
                    </h3>
                    <p className="text-[10px] text-white/75 truncate">
                      {item.authorName}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Membres de la délégation & Organisations partenaires */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-stone-200">
          <div className="space-y-2.5">
            <h2 className="font-heading text-sm font-semibold text-[#003399] flex items-center gap-1.5">
              <Users className="w-4 h-4 text-[#E8B13A]" />
              <span>Délégation accréditée ({members.length})</span>
            </h2>
            {members.length === 0 ? (
              <p className="text-xs text-stone-500">Aucun membre public listé.</p>
            ) : (
              <div className="space-y-2">
                {members.map((member) => (
                  <button
                    key={member.id}
                    type="button"
                    onClick={() => onNavigate({ type: 'profile', protagonistId: member.id })}
                    className="w-full p-2.5 rounded-2xl bg-[#FAFAF9] hover:bg-[#003399]/5 border border-stone-200 flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={member.avatarUrl}
                        alt={member.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-stone-900 truncate">
                          {member.name}
                        </p>
                        <p className="text-[11px] text-stone-500 truncate">
                          {ROLE_LABELS[member.role]}
                          {member.categoryLabel ? ` · ${member.categoryLabel}` : ''}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-md shrink-0 ${
                        member.status === 'ACTIVE'
                          ? 'bg-[#003399]/10 text-[#003399]'
                          : 'bg-stone-200 text-stone-600'
                      }`}
                    >
                      {member.status === 'ACTIVE' ? 'Actif' : 'Inactif'}
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-2.5">
            <h2 className="font-heading text-sm font-semibold text-[#003399] flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-[#E8B13A]" />
              <span>Sponsors & Organisations ({organizations.length})</span>
            </h2>
            {organizations.length === 0 ? (
              <p className="text-xs text-stone-500">Aucune organisation rattachée.</p>
            ) : (
              <div className="space-y-2">
                {organizations.map((org) => (
                  <button
                    key={org.id}
                    type="button"
                    onClick={() =>
                      onNavigate({
                        type: 'organization_profile',
                        organizationId: org.id,
                        returnToNationId: nation.id,
                      })
                    }
                    className="w-full p-2.5 rounded-2xl bg-[#FAFAF9] hover:bg-[#003399]/5 border border-stone-200 flex items-center justify-between gap-2.5 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <img
                        src={org.logoUrl}
                        alt={org.name}
                        referrerPolicy="no-referrer"
                        className="w-9 h-9 rounded-xl object-cover shrink-0"
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-stone-900 truncate">
                          {org.name}
                        </p>
                        <p className="text-[11px] text-stone-500 truncate">
                          {org.orgTypeLabel}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-semibold text-[#003399] shrink-0">
                      Profil →
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Visionneuse 9:16 individuelle des publications nationales */}
      {viewedItem && viewerIndex !== null && (
        <div
          onClick={() => setViewerIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85"
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setViewerIndex((viewerIndex - 1 + activeItems.length) % activeItems.length);
            }}
            className="hidden sm:flex mr-3 w-10 h-10 rounded-full bg-white text-stone-900 items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="relative aspect-[9/16] w-[min(calc(100vw-48px),320px)] rounded-3xl overflow-hidden bg-[#071538] text-white border border-[#E8B13A]/60 shadow-2xl flex flex-col justify-between"
          >
            {viewedItem.mediaType === 'video' ? (
              <video
                src={viewedItem.mediaUrl}
                poster={viewedItem.posterUrl}
                controls
                autoPlay
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
              />
            ) : (
              <img
                src={viewedItem.posterUrl}
                alt={viewedItem.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/60 pointer-events-none" />

            <div className="relative z-10 p-3 flex items-center justify-between">
              <span className="px-2.5 py-1 rounded-xl bg-[#003399]/90 text-[10px] font-semibold text-[#E8B13A] uppercase">
                {NATION_SPACES.find((s) => s.id === viewedItem.space)?.label}
              </span>
              <button
                type="button"
                onClick={() => setViewerIndex(null)}
                className="w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative z-10 p-4 space-y-2.5">
              <h3 className="font-heading text-base font-bold leading-snug">
                {viewedItem.title}
              </h3>
              <p className="text-xs text-white/85 leading-relaxed">
                {viewedItem.synopsis}
              </p>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/15">
                <button
                  type="button"
                  onClick={() => {
                    const orgId = viewedItem.organizationId;
                    const authId = viewedItem.authorId;
                    setViewerIndex(null);
                    if (orgId) {
                      onNavigate({
                        type: 'organization_profile',
                        organizationId: orgId,
                        returnToNationId: nation.id,
                      });
                    } else {
                      onNavigate({ type: 'profile', protagonistId: authId });
                    }
                  }}
                  className="text-xs font-semibold text-[#E8B13A] hover:underline cursor-pointer"
                >
                  {viewedItem.organizationName || viewedItem.authorName} →
                </button>

                {canModerateHere && (
                  <button
                    type="button"
                    onClick={() => handleArchivePublication(viewedItem.id)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-red-600/85 hover:bg-red-600 text-[10px] font-semibold text-white cursor-pointer"
                  >
                    <Shield className="w-3 h-3" />
                    <span>Archiver</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setViewerIndex((viewerIndex + 1) % activeItems.length);
            }}
            className="hidden sm:flex ml-3 w-10 h-10 rounded-full bg-white text-stone-900 items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      )}

      {/* Modale de publication dans la délégation */}
      {showPublishModal && (
        <div
          onClick={() => setShowPublishModal(false)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handlePublish}
            className="w-full max-w-md bg-white rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3.5 text-stone-900"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
              <h3 className="font-heading text-base font-semibold text-[#003399]">
                Publier pour {nation.name}
              </h3>
              <button
                type="button"
                onClick={() => setShowPublishModal(false)}
                className="w-8 h-8 rounded-full bg-stone-100 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {pubError && (
              <p className="p-2.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700">
                {pubError}
              </p>
            )}

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Espace cible
              </label>
              <select
                value={pubSpace}
                onChange={(e) => setPubSpace(e.target.value as NationSpace)}
                className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-300 text-xs outline-none focus:border-[#003399]"
              >
                {NATION_SPACES.map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Catégorie (16 disciplines)
              </label>
              <select
                value={pubCategoryId}
                onChange={(e) => setPubCategoryId(e.target.value)}
                className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-300 text-xs outline-none focus:border-[#003399]"
              >
                {SPECIALIST_CATEGORIES.map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.index}. {c.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Titre de la création
              </label>
              <input
                type="text"
                value={pubTitle}
                onChange={(e) => setPubTitle(e.target.value)}
                placeholder="Ex : Tissage royal en plein air..."
                className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-300 text-xs outline-none focus:border-[#003399]"
                required
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Présentation
              </label>
              <textarea
                rows={3}
                value={pubSynopsis}
                onChange={(e) => setPubSynopsis(e.target.value)}
                placeholder="Décrivez la création ou l’initiative..."
                className="w-full p-3 rounded-xl bg-stone-50 border border-stone-300 text-xs outline-none focus:border-[#003399]"
                required
              />
            </div>

            <button
              type="submit"
              disabled={publishing}
              className="w-full h-10 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
            >
              {publishing ? 'Validation serveur...' : 'Publier dans cet espace'}
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
