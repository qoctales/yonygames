import React, { useState, useEffect } from 'react';
import { ShieldCheck, Lock, CheckCircle2 } from 'lucide-react';
import { celestialAudio } from '../utils/celestialAudio';
import { Protagonist } from '../types';
import { CompetitionDuoJurySummary } from '../domain/types';
import { canVoteOnDuo } from '../../shared/competitionRules';
import { useAuth } from '../services/authContext';
import { yonyRepository } from '../domain/repository';

interface ResonanceFaceToFaceCardProps {
  protagonistA: Protagonist;
  protagonistB: Protagonist;
  nationALabel?: string;
  nationBLabel?: string;
  categoryLabel?: string;
  sharedValue?: string;
  sharedValueFormula?: string;
  seriesTitle?: string;
  duoQuestion?: string;
  duoId?: string;
  juryStats?: CompetitionDuoJurySummary;
  isActive?: boolean;
  onNavigateToSlide?: (slideIndex: 0 | 1 | 2) => void;
  onNavigateToPortrait: (protagonistId: string) => void;
  onVoteSuccess?: (updatedStats: CompetitionDuoJurySummary) => void;
  onRequireAuth?: () => void;
}

interface CriteriaValues {
  resonance: number;
  authenticity: number;
  impact: number;
}

const CRITERIA_CONFIG = [
  { id: 'resonance' as const, label: 'Résonance' },
  { id: 'authenticity' as const, label: 'Authenticité' },
  { id: 'impact' as const, label: 'Impact' },
];

function getProtagonistDisplayName(fullName: string): string {
  if (!fullName) return '';
  const trimmed = fullName.trim();
  if (/^(Père|Soeur|Frère|Dr|Dre|Coach|Maître|Dah)\b/i.test(trimmed)) {
    const parts = trimmed.split(/\s+/);
    return parts.slice(0, 2).join(' ');
  }
  return trimmed.split(/\s+/)[0];
}

export const ResonanceFaceToFaceCard: React.FC<ResonanceFaceToFaceCardProps> = ({
  protagonistA,
  protagonistB,
  nationALabel,
  nationBLabel,
  categoryLabel,
  sharedValue,
  sharedValueFormula,
  duoId = 'default-duo',
  juryStats,
  onNavigateToSlide,
  onNavigateToPortrait,
  onVoteSuccess,
  onRequireAuth,
}) => {
  const { competitionActor } = useAuth();
  const voteEligibility = canVoteOnDuo(
    competitionActor
      ? {
          id: competitionActor.id,
          role: competitionActor.role,
          status: competitionActor.status,
          nationId: competitionActor.nationId,
          categoryId: competitionActor.categoryId,
        }
      : null
  );

  const [criteria, setCriteria] = useState<CriteriaValues>({
    resonance: juryStats?.userVote?.resonance ?? juryStats?.resonanceAvg ?? 78,
    authenticity: juryStats?.userVote?.authenticity ?? juryStats?.authenticityAvg ?? 82,
    impact: juryStats?.userVote?.impact ?? juryStats?.impactAvg ?? 76,
  });

  useEffect(() => {
    if (juryStats?.userVote) {
      setCriteria({
        resonance: juryStats.userVote.resonance,
        authenticity: juryStats.userVote.authenticity,
        impact: juryStats.userVote.impact,
      });
    } else if (juryStats) {
      setCriteria({
        resonance: juryStats.resonanceAvg,
        authenticity: juryStats.authenticityAvg,
        impact: juryStats.impactAvg,
      });
    }
  }, [duoId, juryStats]);

  const [activeTab, setActiveTab] = useState<'rencontre' | 'jury'>('rencontre');
  const [submitting, setSubmitting] = useState(false);
  const [voteFeedback, setVoteFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setActiveTab('rencontre');
    setVoteFeedback(null);
  }, [duoId]);

  const displayNameA = getProtagonistDisplayName(protagonistA.name);
  const displayNameB = getProtagonistDisplayName(protagonistB.name);

  const handleSliderChange = (criterionId: keyof CriteriaValues, value: number) => {
    if (!voteEligibility.allowed) return;
    setCriteria((prev) => ({ ...prev, [criterionId]: value }));
    if (value === 50 || value === 25 || value === 75) {
      celestialAudio.playOrbSelect();
    }
  };

  const handleSubmitVote = async () => {
    if (!voteEligibility.allowed || submitting) return;
    setSubmitting(true);
    setVoteFeedback(null);
    try {
      const result = await yonyRepository.submitJuryVote({
        duoId,
        resonance: criteria.resonance,
        authenticity: criteria.authenticity,
        impact: criteria.impact,
      });
      celestialAudio.playOrbSelect();
      setVoteFeedback({
        type: 'ok',
        text: `Vote officiel enregistré · ${result.liberatedCount} Amazones libérées`,
      });
      onVoteSuccess?.(result.duo.juryStats);
    } catch (err: any) {
      setVoteFeedback({
        type: 'err',
        text: err?.message || 'Impossible d’enregistrer le vote officiel.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const votesCount = juryStats?.votesCount ?? 0;

  return (
    <div className="relative w-full h-full max-h-full rounded-2xl sm:rounded-3xl overflow-hidden bg-gradient-to-b from-[#003399] via-[#00287A] to-[#001B54] text-white p-3 sm:p-4 flex flex-col justify-between select-none border border-[#E8B13A]/45 shadow-2xl">
      {/* 1. DEUX PARTICIPANTS FACE À FACE + LEUR NATION RESPECTIVE */}
      <div className="relative z-20 flex-1 flex items-center justify-between gap-1.5 px-1 my-auto min-h-0 py-2">
        {/* Participant A + Nation A */}
        <button
          type="button"
          onClick={() =>
            onNavigateToSlide ? onNavigateToSlide(0) : onNavigateToPortrait(protagonistA.id)
          }
          className="group flex-1 min-w-0 flex flex-col items-center cursor-pointer transition-transform active:scale-95"
          title={`Voir la rencontre côté ${displayNameA}`}
        >
          <div className="relative w-[82px] sm:w-[96px] md:w-[104px] aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-[#E8B13A]/90 shadow-lg bg-black/40 group-hover:scale-[1.03] transition-transform">
            <img
              src={protagonistA.photoUrl}
              alt={displayNameA}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover pointer-events-none"
              loading="eager"
              decoding="async"
            />
          </div>
          <span className="mt-2 text-xs sm:text-[13px] font-heading font-semibold text-white truncate max-w-full">
            {displayNameA}
          </span>
          {nationALabel && (
            <span className="text-[10.5px] font-medium text-white/80 truncate max-w-full">
              {nationALabel}
            </span>
          )}
        </button>

        <div className="shrink-0 flex items-center justify-center px-0.5 pb-6">
          <span className="font-heading text-lg sm:text-xl text-[#E8B13A] tracking-widest">
            ‹ ›
          </span>
        </div>

        {/* Participant B + Nation B */}
        <button
          type="button"
          onClick={() =>
            onNavigateToSlide ? onNavigateToSlide(2) : onNavigateToPortrait(protagonistB.id)
          }
          className="group flex-1 min-w-0 flex flex-col items-center cursor-pointer transition-transform active:scale-95"
          title={`Voir la rencontre côté ${displayNameB}`}
        >
          <div className="relative w-[82px] sm:w-[96px] md:w-[104px] aspect-[3/4] rounded-xl sm:rounded-2xl overflow-hidden border-2 border-white/95 shadow-lg bg-black/40 group-hover:scale-[1.03] transition-transform">
            <img
              src={protagonistB.photoUrl}
              alt={displayNameB}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover pointer-events-none"
              loading="eager"
              decoding="async"
            />
          </div>
          <span className="mt-2 text-xs sm:text-[13px] font-heading font-semibold text-white truncate max-w-full">
            {displayNameB}
          </span>
          {nationBLabel && (
            <span className="text-[10.5px] font-medium text-white/80 truncate max-w-full">
              {nationBLabel}
            </span>
          )}
        </button>
      </div>

      {/* 2. CARTE BLANCHE : VALEUR EN GRAS + FORMULE + CATÉGORIE / JURY OFFICIEL */}
      <div className="relative z-20 w-full shrink-0 pt-1">
        <div className="w-full min-h-[172px] sm:min-h-[190px] bg-white text-stone-900 rounded-2xl p-3 sm:p-3.5 shadow-xl flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-stone-100 pb-1.5 gap-2">
            <span className="text-[10.5px] font-semibold text-stone-500 tabular-nums truncate">
              {votesCount} {votesCount > 1 ? 'votes' : 'vote'}
            </span>

            <div className="flex items-center gap-1 text-[10.5px] font-semibold shrink-0">
              <button
                type="button"
                onClick={() => {
                  setActiveTab('rencontre');
                  celestialAudio.playOrbSelect();
                }}
                className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'rencontre'
                    ? 'bg-[#003399] text-white'
                    : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                Rencontre
              </button>
              <button
                type="button"
                onClick={() => {
                  setActiveTab('jury');
                  celestialAudio.playOrbSelect();
                }}
                className={`px-2 py-0.5 rounded-lg transition-colors cursor-pointer ${
                  activeTab === 'jury'
                    ? 'bg-[#003399] text-white'
                    : 'text-stone-500 hover:text-stone-900'
                }`}
              >
                Jury
              </button>
            </div>
          </div>

          {activeTab === 'rencontre' ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center py-2.5 px-2">
              <h3 className="font-heading text-lg sm:text-xl font-bold text-[#003399] tracking-tight leading-tight">
                {sharedValue || 'Équité'}
              </h3>
              {sharedValueFormula && (
                <p className="text-xs sm:text-[13px] font-medium text-stone-600 mt-1">
                  {sharedValueFormula}
                </p>
              )}
              <div className="w-8 h-px bg-[#E8B13A]/80 my-2.5" />
              <p className="font-heading text-[11px] sm:text-xs font-semibold uppercase tracking-[0.16em] text-[#B5841B]">
                {categoryLabel || 'Danse'}
              </p>
            </div>
          ) : (
            <div className="flex-1 flex flex-col justify-between pt-2 space-y-2">
              <div className="space-y-1.5">
                {CRITERIA_CONFIG.map((crit) => {
                  const val = criteria[crit.id];
                  return (
                    <div key={crit.id} className="space-y-0.5">
                      <div className="flex items-center justify-between text-[10.5px] leading-none">
                        <span className="text-stone-500 font-medium">{crit.label}</span>
                        <span className="font-semibold text-[#003399] tabular-nums">{val} / 100</span>
                      </div>

                      <div className="relative flex items-center py-1">
                        <div className="w-full h-1.5 rounded-full overflow-hidden bg-stone-200 pointer-events-none">
                          <div
                            className="h-full bg-[#003399] transition-all duration-75"
                            style={{ width: `${val}%` }}
                          />
                        </div>

                        {voteEligibility.allowed && (
                          <>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={val}
                              onChange={(e) =>
                                handleSliderChange(crit.id, parseInt(e.target.value, 10))
                              }
                              className="absolute inset-0 z-20 w-full h-4 opacity-0 cursor-pointer"
                              aria-label={`Note ${crit.label}`}
                            />
                            <div
                              className="absolute top-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-[#E8B13A] border-2 border-[#003399] shadow-xs pointer-events-none z-10"
                              style={{ left: `calc(${val}% - 7px)` }}
                            />
                          </>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {voteEligibility.allowed ? (
                <div className="pt-1 space-y-1">
                  {voteFeedback && (
                    <p
                      className={`text-[10px] font-medium flex items-center gap-1 ${
                        voteFeedback.type === 'ok' ? 'text-[#003399]' : 'text-red-600'
                      }`}
                    >
                      <CheckCircle2 className="w-3 h-3 shrink-0" />
                      <span className="truncate">{voteFeedback.text}</span>
                    </p>
                  )}
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSubmitVote}
                    className="w-full py-1.5 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-[11px] font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    <ShieldCheck className="w-3.5 h-3.5 text-[#E8B13A]" />
                    <span>
                      {submitting
                        ? 'Enregistrement...'
                        : juryStats?.userVote
                        ? 'Mettre à jour mon vote'
                        : 'Valider le vote officiel'}
                    </span>
                  </button>
                </div>
              ) : (
                <div className="pt-1 border-t border-stone-100 flex items-center justify-between gap-2">
                  <span className="text-[10px] text-stone-500 flex items-center gap-1 leading-tight">
                    <Lock className="w-3 h-3 text-[#003399] shrink-0" />
                    <span>Vote réservé aux Jurés</span>
                  </span>
                  {onRequireAuth && (
                    <button
                      type="button"
                      onClick={onRequireAuth}
                      className="text-[10px] font-semibold text-[#003399] hover:underline shrink-0 cursor-pointer"
                    >
                      Connexion
                    </button>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
