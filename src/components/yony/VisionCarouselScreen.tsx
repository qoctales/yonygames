import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Loader2, Pause, Play, Share, Volume2, VolumeX, X } from 'lucide-react';
import { ViewScreen } from '../../types';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import { OpenBookIcon } from '../YonywoodBrandIcons';
import { VideoCardShareModal } from '../VideoCardShareModal';
import { celestialAudio } from '../../utils/celestialAudio';
import { useI18n, SupportedLang } from '../../i18n/i18nContext';
import {
  VISION_CHAPTERS,
  VISION_UI_LABELS,
  VisionChapter,
} from '../../data/visionChaptersI18n';

interface VisionCarouselScreenProps {
  onNavigate?: (screen: ViewScreen) => void;
}

const SPEECH_LOCALE: Record<SupportedLang, string> = {
  fr: 'fr-FR',
  en: 'en-US',
  es: 'es-ES',
  pt: 'pt-BR',
};

const PREFERRED_DEEP_FEMALE_HINTS = [
  'amelie',
  'amélie',
  'audrey',
  'claire',
  'hortense',
  'julie',
  'marie',
  'samantha',
  'karen',
  'moira',
  'victoria',
  'monica',
  'mónica',
  'paulina',
  'luciana',
  'fernanda',
  'google français',
  'google us english',
  'google español',
  'google português',
];

function pickDeepFemaleVoice(lang: SupportedLang): SpeechSynthesisVoice | null {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const prefix = lang.toLowerCase();
  const matching = voices.filter((v) => v.lang.toLowerCase().startsWith(prefix));
  const pool = matching.length > 0 ? matching : voices;

  const hinted = pool.find((v) => {
    const name = v.name.toLowerCase();
    return PREFERRED_DEEP_FEMALE_HINTS.some((h) => name.includes(h));
  });
  return hinted || pool[0] || null;
}

function applyVisionPronunciation(text: string): string {
  return text
    .replace(/\bYanantin\b/gi, 'yananteen')
    .replace(/\bIkin\b/gi, 'ikain');
}

export const VisionCarouselScreen: React.FC<VisionCarouselScreenProps> = () => {
  const { lang } = useI18n();
  const chapters = VISION_CHAPTERS[lang];
  const labels = VISION_UI_LABELS[lang];

  const [activeIndex, setActiveIndex] = useState(0);
  const [infoIndex, setInfoIndex] = useState<number | null>(null);
  const [shareItem, setShareItem] = useState<{ title: string; id: string } | null>(null);

  const [playingId, setPlayingId] = useState<string | null>(null);
  const [loadingAudioId, setLoadingAudioId] = useState<string | null>(null);
  const [isMuted, setIsMuted] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const requestSeqRef = useRef(0);
  const isMutedRef = useRef(isMuted);

  useEffect(() => {
    isMutedRef.current = isMuted;
  }, [isMuted]);

  const stopPlayback = useCallback(() => {
    requestSeqRef.current += 1;
    if (audioRef.current) {
      audioRef.current.onplaying = null;
      audioRef.current.onended = null;
      audioRef.current.onerror = null;
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setPlayingId(null);
    setLoadingAudioId(null);
  }, []);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.onplaying = null;
        audioRef.current.onended = null;
        audioRef.current.onerror = null;
        audioRef.current.pause();
      }
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
    if (isMuted && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  }, [isMuted]);

  const speakWithBrowserVoice = useCallback(
    (chapter: VisionChapter, seq: number) => {
      if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
        if (requestSeqRef.current === seq) {
          setPlayingId(null);
          setLoadingAudioId(null);
        }
        return;
      }

      if (isMutedRef.current) {
        if (requestSeqRef.current === seq) {
          setPlayingId(null);
          setLoadingAudioId(null);
        }
        return;
      }

      window.speechSynthesis.cancel();
      const spokenText = applyVisionPronunciation(chapter.voiceScript);
      const utterance = new SpeechSynthesisUtterance(spokenText);
      utterance.lang = SPEECH_LOCALE[lang];
      // Cadence posée et timbre plus grave pour évoquer une voix féminine mûre et sage
      utterance.rate = 0.88;
      utterance.pitch = 0.78;
      utterance.volume = 1;

      const voice = pickDeepFemaleVoice(lang);
      if (voice) {
        utterance.voice = voice;
      }

      utterance.onend = () => {
        if (requestSeqRef.current === seq) {
          setPlayingId(null);
        }
      };
      utterance.onerror = () => {
        if (requestSeqRef.current === seq) {
          setPlayingId(null);
        }
      };

      setLoadingAudioId(null);
      setPlayingId(chapter.id);
      window.speechSynthesis.speak(utterance);
    },
    [lang]
  );

  const startPlayback = useCallback(
    async (chapter: VisionChapter) => {
      stopPlayback();
      const seq = requestSeqRef.current;
      setLoadingAudioId(chapter.id);

      const streamUrl = `/api/vision-tts/${lang}/${chapter.id}.wav?v=3`;
      const audio = audioRef.current || new Audio();
      audioRef.current = audio;
      audio.preload = 'auto';
      audio.muted = isMutedRef.current;

      let settled = false;
      const fallbackToLocalVoice = () => {
        if (settled || requestSeqRef.current !== seq) return;
        settled = true;
        window.clearTimeout(timeoutId);
        speakWithBrowserVoice(chapter, seq);
      };

      const timeoutId = window.setTimeout(fallbackToLocalVoice, 9000);

      audio.onplaying = () => {
        if (settled || requestSeqRef.current !== seq) return;
        settled = true;
        window.clearTimeout(timeoutId);
        setLoadingAudioId(null);
        setPlayingId(chapter.id);
      };
      audio.onended = () => {
        window.clearTimeout(timeoutId);
        if (requestSeqRef.current === seq) setPlayingId(null);
      };
      audio.onerror = fallbackToLocalVoice;

      audio.src = streamUrl;
      audio.load();

      try {
        await audio.play();
        if (!settled && requestSeqRef.current === seq) {
          settled = true;
          window.clearTimeout(timeoutId);
          setLoadingAudioId(null);
          setPlayingId(chapter.id);
        }
      } catch (err: any) {
        if (requestSeqRef.current !== seq) {
          window.clearTimeout(timeoutId);
          return;
        }
        // Si le flux studio renvoie 429/503/502, bascule immédiatement sur la voix locale
        if (err?.name !== 'AbortError') {
          fallbackToLocalVoice();
        } else {
          window.clearTimeout(timeoutId);
        }
      }
    },
    [lang, speakWithBrowserVoice, stopPlayback]
  );

  const togglePlayback = useCallback(
    async (chapter: VisionChapter) => {
      celestialAudio.playOrbSelect();
      if (playingId === chapter.id || loadingAudioId === chapter.id) {
        stopPlayback();
        return;
      }
      await startPlayback(chapter);
    },
    [loadingAudioId, playingId, startPlayback, stopPlayback]
  );

  // Stoppe proprement la lecture lors d'un changement de carte, de langue ou d'ouverture du partage
  useEffect(() => {
    stopPlayback();
  }, [activeIndex, lang, shareItem, stopPlayback]);

  const activeInfoCard = infoIndex !== null ? chapters[infoIndex] : null;

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      <ImmersiveCarousel3D<VisionChapter>
        items={chapters}
        activeIndex={activeIndex}
        onChangeIndex={setActiveIndex}
        getKey={(c) => c.id}
        disabled={Boolean(activeInfoCard) || Boolean(shareItem)}
        prevAriaLabel={labels.prevAria}
        nextAriaLabel={labels.nextAria}
        onCenterClick={(chapter) => {
          void togglePlayback(chapter);
        }}
        renderCard={(chapter, { isCenter, diff, index }) => {
          const isThisPlaying = isCenter && playingId === chapter.id;
          const isThisLoading = isCenter && loadingAudioId === chapter.id;

          return (
            <div className="relative w-full h-full overflow-hidden flex flex-col justify-between p-4 sm:p-5 bg-[#061233] text-white">
              <img
                src={chapter.imageUrl}
                alt={chapter.title}
                loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                decoding="async"
                referrerPolicy="no-referrer"
                className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-transform duration-[1800ms] ease-out ${
                  isThisPlaying ? 'animate-vision-ken-burns' : 'scale-100'
                }`}
              />

              <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#05102E]/92 via-[#05102E]/10 to-[#05102E]/35" />

              {/* Haut : uniquement bouton Lecture à droite (sans logo ni « La Vision ») */}
              <div
                className="relative z-20 flex items-center justify-end gap-1.5"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                {isCenter && (
                  <>
                    {isThisPlaying && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setIsMuted((m) => !m);
                        }}
                        className="w-8 h-8 rounded-full bg-black/50 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                        aria-label={isMuted ? labels.unmute : labels.mute}
                        title={isMuted ? labels.unmute : labels.mute}
                      >
                        {isMuted ? (
                          <VolumeX className="w-3.5 h-3.5" />
                        ) : (
                          <Volume2 className="w-3.5 h-3.5" />
                        )}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        void togglePlayback(chapter);
                      }}
                      className={`w-8.5 h-8.5 rounded-full flex items-center justify-center shadow-md border transition-colors cursor-pointer ${
                        isThisPlaying
                          ? 'bg-[#003399] text-[#E8B13A] border-[#E8B13A]'
                          : 'bg-black/50 hover:bg-[#003399] border-white/25 text-white'
                      }`}
                      title={
                        isThisLoading
                          ? labels.loadingAudio
                          : isThisPlaying
                          ? labels.pause
                          : labels.listen
                      }
                      aria-label={
                        isThisLoading
                          ? labels.loadingAudio
                          : isThisPlaying
                          ? labels.pause
                          : labels.listen
                      }
                    >
                      {isThisLoading ? (
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                      ) : isThisPlaying ? (
                        <Pause className="w-3.5 h-3.5 fill-current" />
                      ) : (
                        <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
                      )}
                    </button>
                  </>
                )}
              </div>

              {/* Milieu droite : Livre (résumé écrit) + Partage */}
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
                      setInfoIndex(index);
                    }}
                    className="w-8.5 h-8.5 rounded-full bg-black/50 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    title={labels.readText}
                    aria-label={labels.readText}
                  >
                    <OpenBookIcon className="w-4 h-4" />
                  </button>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      celestialAudio.playOrbSelect();
                      setShareItem({ title: chapter.title, id: chapter.id });
                    }}
                    className="w-8.5 h-8.5 rounded-full bg-black/50 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                    title={labels.share}
                    aria-label={labels.share}
                  >
                    <Share className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}

              {/* Bas : Chapitre subtil en doré + titre sur une ligne + sous-titre sur une ligne */}
              {isCenter ? (
                <div
                  className="relative z-10 space-y-0.5 pt-4 pr-2 min-w-0"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#E8B13A] drop-shadow">
                      {chapter.kicker}
                    </span>
                    {isThisPlaying && (
                      <span
                        aria-hidden="true"
                        className="inline-flex items-center gap-[2px] h-2.5"
                      >
                        <span className="w-[2px] h-2.5 rounded-full bg-[#E8B13A] animate-modern-wave" />
                        <span
                          className="w-[2px] h-2.5 rounded-full bg-[#E8B13A] animate-modern-wave"
                          style={{ animationDelay: '0.18s' }}
                        />
                        <span
                          className="w-[2px] h-2.5 rounded-full bg-[#E8B13A] animate-modern-wave"
                          style={{ animationDelay: '0.36s' }}
                        />
                      </span>
                    )}
                  </div>

                  <h2 className="font-heading text-[16px] sm:text-[17px] font-semibold tracking-tight leading-tight whitespace-nowrap truncate drop-shadow">
                    {chapter.title}
                  </h2>

                  <p className="text-[10.5px] sm:text-[11px] text-white/85 leading-snug whitespace-nowrap truncate">
                    {chapter.subtitle}
                  </p>
                </div>
              ) : (
                <div className="relative z-10 pt-2 min-w-0 space-y-0.5">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#E8B13A]/90 truncate">
                    {chapter.kicker}
                  </p>
                  <p className="font-heading text-xs sm:text-sm font-medium text-white/95 truncate">
                    {chapter.title}
                  </p>
                </div>
              )}
            </div>
          );
        }}
      />

      {/* Modale papyrus épurée : texte justifié sans tirets + écoute audio */}
      {activeInfoCard && (
        <div
          onClick={() => setInfoIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative overflow-hidden w-[min(calc(100vw-48px),304px)] max-h-[78dvh] overflow-y-auto no-scrollbar bg-white rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 px-5 py-6 text-center text-stone-900 space-y-3"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 120 120"
              className="pointer-events-none absolute top-0 left-0 w-20 h-20 z-0"
            >
              <defs>
                <linearGradient id="visModalTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                </linearGradient>
                <linearGradient id="visModalTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                  <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                </linearGradient>
              </defs>
              <path d="M 0,0 L 70,0 C 56,40 32,64 0,76 Z" fill="url(#visModalTopWarm)" />
              <path
                d="M 70,0 L 92,0 C 74,50 44,78 0,96 L 0,76 C 32,64 56,40 70,0 Z"
                fill="url(#visModalTopBlue)"
              />
            </svg>

            <button
              type="button"
              onClick={() => setInfoIndex(null)}
              className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-stone-100/90 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
              aria-label={labels.close}
            >
              <X className="w-3.5 h-3.5" />
            </button>

            <div className="relative z-10 space-y-3">
              <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B57B00] pt-1">
                {activeInfoCard.kicker}
              </p>

              <h3 className="font-heading text-lg font-bold text-[#003399] leading-tight">
                {activeInfoCard.title}
              </h3>

              <div className="w-10 h-px bg-gradient-to-r from-transparent via-[#E8B13A]/80 to-transparent mx-auto" />

              <p className="text-xs text-stone-700 leading-relaxed text-justify">
                {activeInfoCard.summary}
              </p>

              {activeInfoCard.number === 12 && (
                <p className="text-[11px] italic text-stone-500 pt-1 text-center">
                  {labels.closingNote}
                </p>
              )}

              <button
                type="button"
                onClick={() => void togglePlayback(activeInfoCard)}
                className="inline-flex items-center justify-center gap-1.5 mx-auto mt-1 px-4 py-1.5 rounded-full bg-stone-100 hover:bg-[#003399] hover:text-white text-[#003399] text-[11px] font-semibold transition-colors cursor-pointer"
              >
                {loadingAudioId === activeInfoCard.id ? (
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                ) : playingId === activeInfoCard.id ? (
                  <Pause className="w-3.5 h-3.5 fill-current" />
                ) : (
                  <Play className="w-3.5 h-3.5 fill-current" />
                )}
                <span>
                  {playingId === activeInfoCard.id ? labels.pause : labels.listen}
                </span>
              </button>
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
