import React, { useState, useEffect } from 'react';
import { CheckCircle2, Share, Users } from 'lucide-react';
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
  onShare?: () => void;
}

function getProtagonistDisplayName(fullName: string): string {
  if (!fullName) return '';
  const trimmed = fullName.trim();
  if (/^(Père|Soeur|Frère|Dr|Dre|Coach|Maître|Dah)\b/i.test(trimmed)) {
    const parts = trimmed.split(/\s+/);
    return parts.slice(0, 2).join(' ');
  }
  return trimmed.split(/\s+/)[0];
}

function computeGlobalBalanceA(juryStats?: CompetitionDuoJurySummary): number {
  if (!juryStats) return 75;
  const weighted = Math.round(
    juryStats.resonanceAvg * 0.45 +
      juryStats.authenticityAvg * 0.35 +
      juryStats.impactAvg * 0.2
  );
  return Math.max(10, Math.min(90, weighted));
}

export const ResonanceFaceToFaceCard: React.FC<ResonanceFaceToFaceCardProps> = ({
  protagonistA,
  protagonistB,
  nationALabel,
  nationBLabel,
  sharedValue,
  sharedValueFormula,
  duoId = 'default-duo',
  juryStats,
  isActive = true,
  onNavigateToSlide,
  onNavigateToPortrait,
  onVoteSuccess,
  onShare,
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

  // Pour les jurés : démarre à 50 / 50 (ou leur vote déjà enregistré). Pour le public : note globale reçue.
  const globalScoreA = computeGlobalBalanceA(juryStats);
  const [juryCursorA, setJuryCursorA] = useState<number>(
    juryStats?.userVote?.resonance ?? 50
  );
  const [submitting, setSubmitting] = useState(false);
  const [voteFeedback, setVoteFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);

  useEffect(() => {
    setJuryCursorA(juryStats?.userVote?.resonance ?? 50);
    setVoteFeedback(null);
  }, [duoId, juryStats?.userVote?.resonance, voteEligibility.allowed]);

  const displayNameA = getProtagonistDisplayName(protagonistA.name);
  const displayNameB = getProtagonistDisplayName(protagonistB.name);

  const displayedA = voteEligibility.allowed ? juryCursorA : globalScoreA;
  const displayedB = 100 - displayedA;

  const handleSliderChange = (value: number) => {
    if (!voteEligibility.allowed) return;
    setJuryCursorA(value);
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
        resonance: juryCursorA,
        authenticity: juryCursorA,
        impact: juryCursorA,
      });
      celestialAudio.playOrbSelect();
      setVoteFeedback({
        type: 'ok',
        text: `Vote enregistré · ${result.liberatedCount} Amazones libérées`,
      });
      onVoteSuccess?.(result.duo.juryStats);
    } catch (err: any) {
      setVoteFeedback({
        type: 'err',
        text: err?.message || 'Impossible d’enregistrer le vote.',
      });
    } finally {
      setSubmitting(false);
    }
  };

  const votesCount = juryStats?.votesCount ?? 0;
  const thumbPercent = 100 - displayedA;
  const rightBarWidthPercent = Math.max(0, Math.min(100, 100 - thumbPercent));

  return (
    <div className="relative w-full h-full max-h-full rounded-2xl sm:rounded-3xl overflow-hidden bg-white text-[#0B2A66] px-3.5 py-3.5 sm:px-4.5 sm:py-5 flex flex-col select-none">
      {/* Courbes décoratives douces : deux arcs en haut à gauche et deux arcs en bas à droite */}
      <svg
        aria-hidden="true"
        viewBox="0 0 140 140"
        className="pointer-events-none absolute top-0 left-0 w-24 h-24 sm:w-28 sm:h-28 z-10"
      >
        <defs>
          <linearGradient id="duoArcTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="duoArcTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <path
          d="M 0,0 L 82,0 C 66,46 38,74 0,88 Z"
          fill="url(#duoArcTopWarm)"
        />
        <path
          d="M 82,0 L 106,0 C 86,58 50,92 0,112 L 0,88 C 38,74 66,46 82,0 Z"
          fill="url(#duoArcTopBlue)"
        />
        <path
          d="M 106,0 C 86,58 50,92 0,112"
          fill="none"
          stroke="#9CC0EE"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      </svg>

      <svg
        aria-hidden="true"
        viewBox="0 0 140 140"
        className="pointer-events-none absolute bottom-0 right-0 w-24 h-24 sm:w-28 sm:h-28 z-10"
      >
        <defs>
          <linearGradient id="duoArcBottomWarm" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id="duoArcBottomBlue" x1="100%" y1="100%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.14" />
          </linearGradient>
        </defs>
        <path
          d="M 140,140 L 58,140 C 74,94 102,66 140,52 Z"
          fill="url(#duoArcBottomWarm)"
        />
        <path
          d="M 58,140 L 34,140 C 54,82 90,48 140,28 L 140,52 C 102,66 74,94 58,140 Z"
          fill="url(#duoArcBottomBlue)"
        />
        <path
          d="M 34,140 C 54,82 90,48 140,28"
          fill="none"
          stroke="#9CC0EE"
          strokeOpacity="0.28"
          strokeWidth="1.2"
        />
      </svg>

      {/* Haut droite : Partage discret sans chevaucher les portraits */}
      {isActive && onShare && (
        <div
          className="absolute right-3 top-3 sm:right-3.5 sm:top-3.5 z-30"
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              celestialAudio.playOrbSelect();
              onShare();
            }}
            className="w-7.5 h-7.5 rounded-full bg-stone-100/90 hover:bg-[#003399] hover:text-white border border-stone-200/80 text-stone-700 shadow-xs flex items-center justify-center transition-colors cursor-pointer"
            title="Partager ce Duo"
            aria-label="Partager ce Duo"
          >
            <Share className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* 1. HAUT CENTRÉ : VALEUR & COMBINAISON */}
      <div className="relative z-20 w-full shrink-0 text-center pt-1.5 sm:pt-2.5 pb-3 sm:pb-4 px-7">
        <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#003399] tracking-tight leading-none">
          {sharedValue || 'Équité'}
        </h3>
        {sharedValueFormula && (
          <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs font-medium italic text-[#153570]/85 truncate">
            {sharedValueFormula}
          </p>
        )}
      </div>

      {/* 2. FACE À FACE DES DEUX PORTRAITS (PROPORTION 9/16 ÉLANCÉE) */}
      <div className="relative z-20 w-full flex items-start justify-between gap-2.5 sm:gap-3 min-h-0">
        <button
          type="button"
          onClick={() =>
            onNavigateToSlide ? onNavigateToSlide(0) : onNavigateToPortrait(protagonistA.id)
          }
          className="group flex-1 min-w-0 flex flex-col items-center cursor-pointer transition-transform active:scale-95"
          title={`Voir ${displayNameA}`}
        >
          <div className="relative w-full aspect-[9/14.8] sm:aspect-[9/15.5] rounded-xl sm:rounded-2xl overflow-hidden border border-stone-200/80 shadow-md bg-stone-100 group-hover:scale-[1.02] transition-transform">
            <img
              src={protagonistA.photoUrl}
              alt={displayNameA}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover pointer-events-none"
              loading="eager"
              decoding="async"
            />
          </div>
          <span className="mt-2 text-xs sm:text-[13.5px] font-heading font-bold text-[#003399] leading-tight truncate max-w-full">
            {displayNameA}
          </span>
          {nationALabel && (
            <span className="mt-0.5 sm:mt-1 text-[10px] sm:text-[10.5px] font-medium text-[#1D3970]/85 leading-tight truncate max-w-full">
              {nationALabel}
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={() =>
            onNavigateToSlide ? onNavigateToSlide(2) : onNavigateToPortrait(protagonistB.id)
          }
          className="group flex-1 min-w-0 flex flex-col items-center cursor-pointer transition-transform active:scale-95"
          title={`Voir ${displayNameB}`}
        >
          <div className="relative w-full aspect-[9/14.8] sm:aspect-[9/15.5] rounded-xl sm:rounded-2xl overflow-hidden border border-stone-200/80 shadow-md bg-stone-100 group-hover:scale-[1.02] transition-transform">
            <img
              src={protagonistB.photoUrl}
              alt={displayNameB}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover pointer-events-none"
              loading="eager"
              decoding="async"
            />
          </div>
          <span className="mt-2 text-xs sm:text-[13.5px] font-heading font-bold text-[#003399] leading-tight truncate max-w-full">
            {displayNameB}
          </span>
          {nationBLabel && (
            <span className="mt-0.5 sm:mt-1 text-[10px] sm:text-[10.5px] font-medium text-[#1D3970]/85 leading-tight truncate max-w-full">
              {nationBLabel}
            </span>
          )}
        </button>
      </div>

      {/* 3. CURSEUR ABAISSÉ + COMPTEUR DE VOTES */}
      <div className="relative z-20 w-full shrink-0 mt-auto pt-3 sm:pt-4">
        <div className="flex items-center justify-between text-xs sm:text-[13px] tabular-nums mb-1.5">
          <span
            className={
              displayedA >= displayedB
                ? 'font-bold text-[#003399]'
                : 'font-semibold text-stone-500'
            }
          >
            {displayedA}%
          </span>
          <span
            className={
              displayedB >= displayedA
                ? 'font-bold text-[#003399]'
                : 'font-semibold text-stone-500'
            }
          >
            {displayedB}%
          </span>
        </div>

        <div className="relative flex items-center py-1">
          <div className="relative w-full h-[3.5px] rounded-full overflow-hidden bg-[#E5E2DC] pointer-events-none">
            <div
              className="absolute top-0 bottom-0 bg-gradient-to-r from-[#003399] to-[#2B6CB8] transition-all duration-100 rounded-full"
              style={{
                left: `${thumbPercent}%`,
                width: `${rightBarWidthPercent}%`,
              }}
            />
          </div>

          {voteEligibility.allowed ? (
            <>
              <input
                type="range"
                min="0"
                max="100"
                value={100 - juryCursorA}
                onChange={(e) => handleSliderChange(100 - parseInt(e.target.value, 10))}
                className="absolute inset-0 z-20 w-full h-5 opacity-0 cursor-pointer"
                aria-label={`Répartition entre ${displayNameA} et ${displayNameB}`}
              />
              <div
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white border-2 border-[#003399] shadow-sm pointer-events-none z-10"
                style={{ left: `${thumbPercent}%` }}
              />
            </>
          ) : (
            <div
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-white border-2 border-[#003399] shadow-sm pointer-events-none z-10"
              style={{ left: `${thumbPercent}%` }}
            />
          )}
        </div>

        <p className="pt-2 sm:pt-2.5 flex items-center justify-center gap-1.5 text-[10.5px] sm:text-[11px] font-medium text-stone-500 tabular-nums">
          <Users className="w-3 h-3 text-stone-400 shrink-0" />
          <span>
            {votesCount} {votesCount > 1 ? 'votes' : 'vote'}
          </span>
        </p>
      </div>

      {/* 4. BOUTON VOTER EN BAS */}
      <div className="relative z-20 w-full shrink-0 mt-auto pt-2.5 sm:pt-3 pb-0.5 flex flex-col items-center gap-1">
        {voteFeedback && (
          <p
            className={`text-[10px] font-medium flex items-center justify-center gap-1 ${
              voteFeedback.type === 'ok' ? 'text-[#003399]' : 'text-red-600'
            }`}
          >
            <CheckCircle2 className="w-3 h-3 shrink-0" />
            <span className="truncate">{voteFeedback.text}</span>
          </p>
        )}

        {voteEligibility.allowed ? (
          <button
            type="button"
            disabled={submitting}
            onClick={handleSubmitVote}
            className="px-10 h-8 sm:h-9 rounded-full bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold shadow-sm transition-colors cursor-pointer disabled:opacity-50"
          >
            {submitting
              ? 'Envoi...'
              : juryStats?.userVote
              ? 'Mettre à jour'
              : 'Voter'}
          </button>
        ) : (
          <div
            aria-disabled="true"
            className="px-10 h-8 sm:h-9 rounded-full bg-[#D7D4CE] text-white text-xs font-semibold flex items-center justify-center select-none"
          >
            Voter
          </div>
        )}
      </div>
    </div>
  );
};

