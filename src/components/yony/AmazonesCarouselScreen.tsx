import React, { useEffect, useState } from 'react';
import {
  Award,
  CheckCircle2,
  Compass,
  ExternalLink,
  Lock,
  Repeat2,
  Search,
  Sprout,
  UserCheck,
  X,
} from 'lucide-react';
import {
  AmazoneCatalogEntry,
  AmazoneDetail,
  IndividualProfile,
  SacredSeed,
} from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import { useAuth } from '../../services/authContext';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { ProfileSoloIcon } from '../YonywoodBrandIcons';
import { celestialAudio } from '../../utils/celestialAudio';

interface AmazonesCarouselScreenProps {
  onNavigate: (screen: ViewScreen) => void;
  initialAmazoneId?: string;
}

type AmazoneFilter = 'all' | 'LIBERATED' | 'PENDING';

const NATION_FLAGS: Record<string, string> = {
  benin: '🇧🇯',
  france: '🇫🇷',
  senegal: '🇸🇳',
  japon: '🇯🇵',
  perou: '🇵🇪',
  bresil: '🇧🇷',
  maroc: '🇲🇦',
  'cote-divoire': '🇨🇮',
  canada: '🇨🇦',
  inde: '🇮🇳',
  ghana: '🇬🇭',
  italie: '🇮🇹',
};

const SacredSeedsRow: React.FC<{ seeds: SacredSeed[] }> = ({ seeds }) => {
  const list =
    seeds && seeds.length === 4
      ? seeds
      : [
          { id: 'terre' as const, label: 'Terre', unlocked: false },
          { id: 'eau' as const, label: 'Eau', unlocked: false },
          { id: 'feu' as const, label: 'Feu', unlocked: false },
          { id: 'air' as const, label: 'Air', unlocked: false },
        ];

  return (
    <div
      className="flex items-center gap-1"
      aria-label="Quatre graines sacrées"
      onMouseDown={(e) => e.stopPropagation()}
      onTouchStart={(e) => e.stopPropagation()}
    >
      {list.map((seed) => (
        <span
          key={seed.id}
          title={
            seed.unlocked
              ? `Graine ${seed.label} · Libérée`
              : `Graine ${seed.label} · Cadenas fermé`
          }
          className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
            seed.unlocked
              ? 'bg-[#E8B13A] text-[#05102E] border-[#E8B13A] shadow-sm'
              : 'bg-black/45 text-white/65 border-white/25'
          }`}
        >
          {seed.unlocked ? (
            <Sprout className="w-3 h-3" strokeWidth={2.1} />
          ) : (
            <Lock className="w-2.5 h-2.5" strokeWidth={2} />
          )}
        </span>
      ))}
    </div>
  );
};

export const AmazonesCarouselScreen: React.FC<AmazonesCarouselScreenProps> = ({
  onNavigate,
  initialAmazoneId,
}) => {
  const { competitionActor } = useAuth();
  const [filter, setFilter] = useState<AmazoneFilter>('all');
  const [search, setSearch] = useState('');
  const [amazones, setAmazones] = useState<AmazoneCatalogEntry[]>([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  // Permet de jouer sur chaque carte entre l'ambassadrice et la valeur symbolique
  const [flippedValueMap, setFlippedValueMap] = useState<Record<string, boolean>>({});

  const [selectedDetail, setSelectedDetail] = useState<AmazoneDetail | null>(null);
  const [loadingDetail, setLoadingDetail] = useState(false);

  const [assignMode, setAssignMode] = useState(false);
  const [availableProfiles, setAvailableProfiles] = useState<IndividualProfile[]>([]);
  const [selectedProfileId, setSelectedProfileId] = useState('');
  const [assignRoleStatement, setAssignRoleStatement] = useState('');
  const [assignCommitment, setAssignCommitment] = useState('');
  const [assigning, setAssigning] = useState(false);
  const [assignError, setAssignError] = useState<string | null>(null);

  const loadAmazones = async (status: AmazoneFilter, q: string) => {
    setLoading(true);
    try {
      const data = await yonyRepository.getAmazones(status, q);
      setAmazones(data.items);
      if (initialAmazoneId && q === '' && status === 'all') {
        const idx = data.items.findIndex((a) => a.id === initialAmazoneId);
        setActiveIndex(idx >= 0 ? idx : 0);
      } else {
        setActiveIndex(0);
      }
    } catch {
      setAmazones([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void loadAmazones(filter, search);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter]);

  const handleSearch = (val: string) => {
    setSearch(val);
    void loadAmazones(filter, val);
  };

  const toggleFilter = (target: 'LIBERATED' | 'PENDING') => {
    celestialAudio.playOrbSelect();
    setFilter((prev) => (prev === target ? 'all' : target));
  };

  const openDetailFiche = async (entry: AmazoneCatalogEntry) => {
    celestialAudio.playOrbSelect();
    setAssignMode(false);
    setAssignError(null);
    setLoadingDetail(true);
    setSelectedDetail({
      amazone: entry,
      ambassador: entry.ambassador,
      profile: null,
      publications: [],
      nation: null,
    });
    try {
      const full = await yonyRepository.getAmazoneDetail(entry.id);
      if (full) setSelectedDetail(full);
    } catch {
      // Garde l'aperçu local
    } finally {
      setLoadingDetail(false);
    }
  };

  const canAppointAmbassador =
    competitionActor?.status === 'ACTIVE' &&
    selectedDetail &&
    (competitionActor.role === 'ADMIN' ||
      ((competitionActor.role === 'MODERATOR' || competitionActor.role === 'ANIMATOR') &&
        competitionActor.nationId === selectedDetail.amazone.linkedNationId));

  const openAssignForm = async () => {
    setAssignMode(true);
    setAssignError(null);
    if (availableProfiles.length === 0) {
      try {
        const list = await yonyRepository.listProfiles();
        setAvailableProfiles(list);
        if (list[0]) setSelectedProfileId(list[0].id);
      } catch {
        setAvailableProfiles([]);
      }
    }
  };

  const handleAssignSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedDetail || !selectedProfileId) return;
    setAssigning(true);
    setAssignError(null);
    try {
      const updated = await yonyRepository.assignAmazoneAmbassador(
        selectedDetail.amazone.number,
        {
          profileId: selectedProfileId,
          projectOrCommitment: assignCommitment.trim() || undefined,
          ambassadorRoleStatement: assignRoleStatement.trim() || undefined,
        }
      );
      setSelectedDetail(updated);
      setAssignMode(false);
      setAssignCommitment('');
      setAssignRoleStatement('');
      await loadAmazones(filter, search);
    } catch (err: any) {
      setAssignError(err?.message || 'Nomination refusée.');
    } finally {
      setAssigning(false);
    }
  };

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      {/* En-tête épuré : Uniquement Libérées / À libérer + Recherche sur la même ligne */}
      <div className="shrink-0 w-full max-w-2xl mx-auto px-4 pt-1 pb-1.5 flex items-center justify-between gap-2 flex-nowrap">
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => toggleFilter('LIBERATED')}
            className={`px-3 h-9 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              filter === 'LIBERATED'
                ? 'bg-[#003399] text-white shadow-sm'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            Libérées
          </button>
          <button
            type="button"
            onClick={() => toggleFilter('PENDING')}
            className={`px-3 h-9 rounded-xl text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              filter === 'PENDING'
                ? 'bg-[#003399] text-white shadow-sm'
                : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
            }`}
          >
            À libérer
          </button>
        </div>

        <div className="relative flex-1 min-w-0 max-w-[215px]">
          <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => handleSearch(e.target.value)}
            placeholder="Rechercher..."
            aria-label="Rechercher une valeur ou une ambassadrice"
            className="w-full h-9 pl-8 pr-7 rounded-xl bg-stone-100 border border-stone-200 focus:border-[#003399] focus:bg-white text-xs outline-none"
          />
          {search && (
            <button
              type="button"
              onClick={() => handleSearch('')}
              className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
              aria-label="Effacer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Carrousel 3D fenêtré des Amazones */}
      {loading && amazones.length === 0 ? (
        <div className="flex-1 flex items-center justify-center text-xs font-medium text-stone-500">
          Chargement des Amazones...
        </div>
      ) : (
        <ImmersiveCarousel3D<AmazoneCatalogEntry>
          items={amazones}
          activeIndex={activeIndex}
          onChangeIndex={setActiveIndex}
          getKey={(a: AmazoneCatalogEntry) => a.id}
          disabled={Boolean(selectedDetail)}
          prevAriaLabel="Amazone précédente"
          nextAriaLabel="Amazone suivante"
          onCenterClick={(entry) => {
            void openDetailFiche(entry);
          }}
          emptyState={
            <div className="text-center space-y-2">
              <p className="text-sm text-stone-600">Aucune Amazone correspondante.</p>
              <button
                type="button"
                onClick={() => {
                  setFilter('all');
                  handleSearch('');
                }}
                className="px-4 py-1.5 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
              >
                Tout afficher
              </button>
            </div>
          }
          renderCard={(entry, { isCenter, diff }) => {
            const amb = entry.ambassador;
            const showSymbolicFace = !amb || Boolean(flippedValueMap[entry.id]);
            const firstName = amb ? amb.fullName.split(/\s+/)[0] : '';
            const countryFlag = amb
              ? amb.countryFlag
              : NATION_FLAGS[entry.linkedNationId] || '🌍';
            const countryName = amb ? amb.countryName : entry.linkedNationName;

            return (
              <div className="relative w-full h-full flex flex-col justify-between p-4 sm:p-5 bg-gradient-to-b from-[#003399] via-[#00246B] to-[#05102E] text-white">
                {/* Jeu visuel entre portrait de l'ambassadrice et carte symbolique de la valeur */}
                {!showSymbolicFace && amb ? (
                  <>
                    <img
                      src={amb.portraitUrl}
                      alt={firstName}
                      loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-transparent to-[#05102E]/45 pointer-events-none" />
                  </>
                ) : (
                  <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-5">
                    <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-2 border-[#E8B13A]/65 bg-[#002B80]/75 flex items-center justify-center shadow-inner p-3 text-center">
                      <span className="font-heading text-base sm:text-lg font-bold tracking-wide text-[#E8B13A]">
                        {entry.value}
                      </span>
                    </div>
                  </div>
                )}

                {/* Haut : 4 graines sacrées / cadenas + bascule valeur & icône profil */}
                <div
                  className="relative z-10 flex items-center justify-between gap-2"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <SacredSeedsRow seeds={entry.sacredSeeds} />

                  <div className="flex items-center gap-1.5 shrink-0">
                    {amb && isCenter && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          celestialAudio.playOrbSelect();
                          setFlippedValueMap((prev) => ({
                            ...prev,
                            [entry.id]: !prev[entry.id],
                          }));
                        }}
                        className="w-8 h-8 rounded-full bg-black/50 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center transition-colors cursor-pointer"
                        title={
                          showSymbolicFace
                            ? `Voir ${firstName}`
                            : `Voir la valeur ${entry.value}`
                        }
                        aria-label="Basculer valeur et portrait"
                      >
                        <Repeat2 className="w-3.5 h-3.5" />
                      </button>
                    )}

                    {amb && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          celestialAudio.playOrbSelect();
                          onNavigate({
                            type: 'profile',
                            protagonistId: amb.profileId,
                          });
                        }}
                        className="w-8 h-8 rounded-full bg-white/95 hover:bg-[#E8B13A] text-[#003399] border border-white shadow-md flex items-center justify-center transition-colors cursor-pointer"
                        title={`Ouvrir le profil de ${firstName}`}
                        aria-label={`Ouvrir le profil de ${firstName}`}
                      >
                        <ProfileSoloIcon className="w-4 h-4" strokeWidth={1.9} />
                      </button>
                    )}
                  </div>
                </div>

                {/* Bas ultra-épuré : Valeur simple, Prénom, Drapeau + Pays */}
                {isCenter ? (
                  <div className="relative z-10 pt-3 space-y-0.5">
                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#E8B13A] font-semibold">
                      {entry.value}
                    </p>
                    {amb && (
                      <h3 className="font-heading text-xl sm:text-2xl font-bold leading-tight truncate">
                        {firstName}
                      </h3>
                    )}
                    <p className="text-xs sm:text-[13px] text-white/90 font-medium truncate">
                      {countryFlag} {countryName}
                    </p>
                  </div>
                ) : (
                  <div className="relative z-10 pt-2 space-y-0.5">
                    <p className="text-[10px] uppercase tracking-wider text-[#E8B13A] font-semibold truncate">
                      {entry.value}
                    </p>
                    <p className="font-heading text-xs sm:text-sm font-semibold text-white/95 truncate">
                      {countryFlag} {amb ? firstName : countryName}
                    </p>
                  </div>
                )}
              </div>
            );
          }}
        />
      )}

      {/* FICHE DÉTAILLÉE ÉPURÉE : VALEUR + 4 GRAINES SACRÉES + AMBASSADRICE */}
      {selectedDetail && (
        <div
          onClick={() => setSelectedDetail(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg max-h-[88dvh] overflow-y-auto bg-white rounded-3xl shadow-2xl border border-stone-200 text-stone-900"
          >
            <div className="sticky top-0 z-10 bg-white/95 border-b border-stone-100 px-5 py-4 flex items-start justify-between gap-3">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#003399]">
                  {selectedDetail.amazone.value}
                </p>
                <h3 className="font-heading text-lg sm:text-xl font-bold text-stone-900 mt-0.5">
                  {selectedDetail.ambassador
                    ? selectedDetail.ambassador.fullName.split(/\s+/)[0]
                    : selectedDetail.amazone.linkedNationName}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDetail(null)}
                className="w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center shrink-0 cursor-pointer"
                aria-label="Fermer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {loadingDetail && (
                <p className="text-[11px] text-stone-400">Mise à jour...</p>
              )}

              {/* Les 4 graines sacrées / cadenas */}
              <div className="p-3.5 rounded-2xl bg-[#003399] text-white space-y-2.5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#E8B13A] uppercase tracking-wider text-[10.5px]">
                    Quatre graines sacrées
                  </span>
                  <span className="text-white/85">
                    {(selectedDetail.amazone.sacredSeeds || []).filter((s) => s.unlocked).length} / 4
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {(selectedDetail.amazone.sacredSeeds || []).map((seed) => (
                    <div
                      key={seed.id}
                      className={`p-2 rounded-xl flex flex-col items-center gap-1 border text-center ${
                        seed.unlocked
                          ? 'bg-[#E8B13A] text-[#05102E] border-[#E8B13A]'
                          : 'bg-white/10 text-white/75 border-white/20'
                      }`}
                    >
                      {seed.unlocked ? (
                        <Sprout className="w-4 h-4" />
                      ) : (
                        <Lock className="w-3.5 h-3.5" />
                      )}
                      <span className="text-[10.5px] font-semibold">{seed.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              {selectedDetail.ambassador ? (
                <div className="space-y-4">
                  <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
                    <div className="w-28 sm:w-32 aspect-[3/4] rounded-2xl overflow-hidden border-2 border-[#E8B13A] shadow-md shrink-0 bg-stone-100">
                      <img
                        src={selectedDetail.ambassador.portraitUrl}
                        alt={selectedDetail.ambassador.fullName}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 space-y-2 text-center sm:text-left">
                      <p className="text-xs font-semibold text-[#003399]">
                        {selectedDetail.ambassador.countryFlag}{' '}
                        {selectedDetail.ambassador.countryName}
                      </p>
                      <p className="text-xs sm:text-[13px] text-stone-700 leading-relaxed">
                        {selectedDetail.ambassador.shortBio}
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-[#FAFAF9] border border-stone-200 space-y-2">
                    <h4 className="text-[11px] font-bold uppercase tracking-wider text-[#003399] flex items-center gap-1.5">
                      <Award className="w-3.5 h-3.5 text-[#E8B13A]" />
                      <span>Parcours & Réalisations</span>
                    </h4>
                    <ul className="space-y-1.5 text-xs text-stone-700">
                      {selectedDetail.ambassador.parcoursAndAchievements.map((item, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#003399] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="p-3.5 rounded-2xl bg-[#FAFAF9] border border-stone-200 space-y-1">
                      <h4 className="text-[10.5px] font-bold uppercase tracking-wider text-[#003399] flex items-center gap-1">
                        <Compass className="w-3.5 h-3.5 text-[#E8B13A]" />
                        <span>Engagement</span>
                      </h4>
                      <p className="text-xs text-stone-700 leading-relaxed">
                        {selectedDetail.ambassador.projectOrCommitment}
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-[#003399]/5 border border-[#003399]/20 space-y-1">
                      <h4 className="text-[10.5px] font-bold uppercase tracking-wider text-[#003399] flex items-center gap-1">
                        <UserCheck className="w-3.5 h-3.5 text-[#E8B13A]" />
                        <span>Rôle</span>
                      </h4>
                      <p className="text-xs text-stone-700 leading-relaxed">
                        {selectedDetail.ambassador.ambassadorRoleStatement}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-stone-100">
                    <button
                      type="button"
                      onClick={() => {
                        const nationId = selectedDetail.ambassador!.countryId;
                        setSelectedDetail(null);
                        onNavigate({ type: 'nation_profile', nationId });
                      }}
                      className="px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold cursor-pointer"
                    >
                      {selectedDetail.ambassador.countryFlag}{' '}
                      {selectedDetail.ambassador.countryName}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        const profileId = selectedDetail.ambassador!.profileId;
                        setSelectedDetail(null);
                        onNavigate({ type: 'profile', protagonistId: profileId });
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold cursor-pointer"
                    >
                      <span>Voir le profil</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-3.5">
                  <div className="p-3.5 rounded-2xl bg-[#FAFAF9] border border-stone-200 space-y-1.5">
                    <p className="text-xs text-stone-700 leading-relaxed">
                      {selectedDetail.amazone.meaningInGames}
                    </p>
                  </div>

                  {canAppointAmbassador && !assignMode && (
                    <button
                      type="button"
                      onClick={() => void openAssignForm()}
                      className="w-full py-2.5 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold cursor-pointer"
                    >
                      Désigner une ambassadrice
                    </button>
                  )}

                  {canAppointAmbassador && assignMode && (
                    <form
                      onSubmit={handleAssignSubmit}
                      className="p-3.5 rounded-2xl bg-[#FAFAF9] border border-stone-200 space-y-2.5"
                    >
                      <p className="text-xs font-semibold text-[#003399]">
                        Nommer une ambassadrice
                      </p>
                      {assignError && <p className="text-xs text-red-600">{assignError}</p>}
                      <select
                        value={selectedProfileId}
                        onChange={(e) => setSelectedProfileId(e.target.value)}
                        className="w-full h-9 px-2.5 rounded-xl bg-white border border-stone-300 text-xs"
                        required
                      >
                        {availableProfiles.map((p) => (
                          <option key={p.id} value={p.id}>
                            {p.countryFlag} {p.name} ({p.countryName})
                          </option>
                        ))}
                      </select>
                      <input
                        type="text"
                        value={assignCommitment}
                        onChange={(e) => setAssignCommitment(e.target.value)}
                        placeholder="Engagement (optionnel)"
                        className="w-full h-9 px-3 rounded-xl bg-white border border-stone-300 text-xs"
                      />
                      <input
                        type="text"
                        value={assignRoleStatement}
                        onChange={(e) => setAssignRoleStatement(e.target.value)}
                        placeholder="Rôle (optionnel)"
                        className="w-full h-9 px-3 rounded-xl bg-white border border-stone-300 text-xs"
                      />
                      <div className="flex items-center justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setAssignMode(false)}
                          className="px-3 py-1.5 rounded-xl bg-stone-200 text-stone-700 text-xs font-semibold cursor-pointer"
                        >
                          Annuler
                        </button>
                        <button
                          type="submit"
                          disabled={assigning}
                          className="px-3.5 py-1.5 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer disabled:opacity-50"
                        >
                          {assigning ? 'Enregistrement...' : 'Confirmer'}
                        </button>
                      </div>
                    </form>
                  )}

                  <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs">
                    <span className="font-semibold text-[#003399]">
                      {NATION_FLAGS[selectedDetail.amazone.linkedNationId] || ''}{' '}
                      {selectedDetail.amazone.linkedNationName}
                    </span>

                    <button
                      type="button"
                      onClick={() => {
                        const nId = selectedDetail.amazone.linkedNationId;
                        setSelectedDetail(null);
                        onNavigate({ type: 'nation_profile', nationId: nId });
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-[#003399] text-white font-semibold cursor-pointer"
                    >
                      Voir la nation
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
