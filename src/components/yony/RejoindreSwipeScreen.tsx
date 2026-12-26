import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Loader2,
  Pause,
  Play,
  Search,
  Send,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { ViewScreen } from '../../types';
import { SupportedLang, useI18n } from '../../i18n/i18nContext';
import {
  ApplicationRole,
  submitFounderApplication,
} from '../../services/founderApplications';
import { celestialAudio } from '../../utils/celestialAudio';
import { OpenBookIcon } from '../YonywoodBrandIcons';
import { ImmersiveCarousel3D } from './ImmersiveCarousel3D';
import {
  JOIN_LABELS,
  JOIN_TRACKS,
  JoinExplanationCard,
  JoinTrackConfig,
  JoinTrackId,
} from '../../data/rejoindreDataI18n';

interface RejoindreSwipeScreenProps {
  onNavigate: (screen: ViewScreen) => void;
  initialRole?: ApplicationRole;
  initialAmazoneValue?: string;
  returnTo?: ViewScreen;
}

// Liste ISO 3166-1 complète (neutre et exhaustive, sans sélection préalable ni favoritisme)
const ISO_COUNTRY_CODES: string[] = [
  'AF','AX','AL','DZ','AS','AD','AO','AI','AQ','AG','AR','AM','AW','AU','AT','AZ',
  'BS','BH','BD','BB','BY','BE','BZ','BJ','BM','BT','BO','BQ','BA','BW','BV','BR',
  'IO','BN','BG','BF','BI','CV','KH','CM','CA','KY','CF','TD','CL','CN','CX','CC',
  'CO','KM','CG','CD','CK','CR','CI','HR','CU','CW','CY','CZ','DK','DJ','DM','DO',
  'EC','EG','SV','GQ','ER','EE','SZ','ET','FK','FO','FJ','FI','FR','GF','PF','TF',
  'GA','GM','GE','DE','GH','GI','GR','GL','GD','GP','GU','GT','GG','GN','GW','GY',
  'HT','HM','VA','HN','HK','HU','IS','IN','ID','IR','IQ','IE','IM','IL','IT','JM',
  'JP','JE','JO','KZ','KE','KI','KP','KR','KW','KG','LA','LV','LB','LS','LR','LY',
  'LI','LT','LU','MO','MG','MW','MY','MV','ML','MT','MH','MQ','MR','MU','YT','MX',
  'FM','MD','MC','MN','ME','MS','MA','MZ','MM','NA','NR','NP','NL','NC','NZ','NI',
  'NE','NG','NU','NF','MK','MP','NO','OM','PK','PW','PS','PA','PG','PY','PE','PH',
  'PN','PL','PT','PR','QA','RE','RO','RU','RW','BL','SH','KN','LC','MF','PM','VC',
  'WS','SM','ST','SA','SN','RS','SC','SL','SG','SX','SK','SI','SB','SO','ZA','GS',
  'SS','ES','LK','SD','SR','SJ','SE','CH','SY','TW','TJ','TZ','TH','TL','TG','TK',
  'TO','TT','TN','TR','TM','TC','TV','UG','UA','AE','GB','US','UM','UY','UZ','VU',
  'VE','VN','VG','VI','WF','EH','YE','ZM','ZW',
];

function getLocalizedCountries(lang: SupportedLang): string[] {
  const locale =
    lang === 'fr' ? 'fr' : lang === 'es' ? 'es' : lang === 'pt' ? 'pt' : 'en';
  try {
    const display = new Intl.DisplayNames([locale], { type: 'region' });
    return ISO_COUNTRY_CODES.map((code) => display.of(code) || '')
      .filter(Boolean)
      .sort((a, b) => a.localeCompare(b, locale));
  } catch {
    return [];
  }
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

type FlowPhase = 'tracks' | 'explain' | 'form' | 'done';
type FormStepId = 'identity' | 'socials' | 'contact';

const FORM_STEPS: FormStepId[] = ['identity', 'socials', 'contact'];

function resolveInitialTrackId(role?: ApplicationRole): JoinTrackId | null {
  if (!role) return null;
  if (role === 'YONY_STAR') return 'YONY_STAR';
  if (role === 'NATION_MEMBER') return 'NATION_MEMBER';
  if (role === 'SPONSOR') return 'SPONSOR';
  return 'CULTURE';
}

function isValidEmail(raw: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(raw.trim());
}

export const RejoindreSwipeScreen: React.FC<RejoindreSwipeScreenProps> = ({
  onNavigate,
  initialRole,
}) => {
  const { lang } = useI18n();
  const tracks = JOIN_TRACKS[lang];
  const labels = JOIN_LABELS[lang];

  const preselectedTrackId = resolveInitialTrackId(initialRole);
  const preselectedIdx = preselectedTrackId
    ? Math.max(
        0,
        tracks.findIndex((item) => item.id === preselectedTrackId)
      )
    : 0;

  const [phase, setPhase] = useState<FlowPhase>(() =>
    preselectedTrackId ? 'explain' : 'tracks'
  );
  const [trackCarouselIdx, setTrackCarouselIdx] = useState<number>(preselectedIdx);
  const [selectedTrackId, setSelectedTrackId] = useState<JoinTrackId | null>(
    preselectedTrackId
  );
  const [explainIdx, setExplainIdx] = useState<number>(0);
  const [infoIndex, setInfoIndex] = useState<number | null>(null);
  const [trackInfoIndex, setTrackInfoIndex] = useState<number | null>(null);
  const [formStepIdx, setFormStepIdx] = useState<number>(0);

  // Audio narration (voix de femme noire chaude et grave)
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

  // Stoppe proprement la lecture audio lors d'un changement de carte, parcours, étape ou langue
  useEffect(() => {
    stopPlayback();
  }, [trackCarouselIdx, explainIdx, selectedTrackId, phase, lang, stopPlayback]);

  const speakWithBrowserVoice = useCallback(
    (card: { id: string; voiceScript: string }, seq: number) => {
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
      const utterance = new SpeechSynthesisUtterance(card.voiceScript);
      utterance.lang = SPEECH_LOCALE[lang];
      // Timbre féminin chaud et posé
      utterance.rate = 0.89;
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
      setPlayingId(card.id);
      window.speechSynthesis.speak(utterance);
    },
    [lang]
  );

  const startPlayback = useCallback(
    async (card: { id: string; voiceScript: string }) => {
      stopPlayback();
      const seq = requestSeqRef.current;
      setLoadingAudioId(card.id);

      const streamUrl = `/api/rejoindre-tts/${lang}/${card.id}.wav?v=1`;
      const audio = audioRef.current || new Audio();
      audioRef.current = audio;
      audio.preload = 'auto';
      audio.muted = isMutedRef.current;

      let settled = false;
      const fallbackToLocalVoice = () => {
        if (settled || requestSeqRef.current !== seq) return;
        settled = true;
        window.clearTimeout(timeoutId);
        speakWithBrowserVoice(card, seq);
      };

      const timeoutId = window.setTimeout(fallbackToLocalVoice, 9000);

      audio.onplaying = () => {
        if (settled || requestSeqRef.current !== seq) return;
        settled = true;
        window.clearTimeout(timeoutId);
        setLoadingAudioId(null);
        setPlayingId(card.id);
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
          setPlayingId(card.id);
        }
      } catch (err: any) {
        if (requestSeqRef.current !== seq) {
          window.clearTimeout(timeoutId);
          return;
        }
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
    async (card: { id: string; voiceScript: string }) => {
      celestialAudio.playOrbSelect();
      if (playingId === card.id || loadingAudioId === card.id) {
        stopPlayback();
        return;
      }
      await startPlayback(card);
    },
    [loadingAudioId, playingId, startPlayback, stopPlayback]
  );

  // Formulaire (aucun choix de valeur à aucun moment)
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [country, setCountry] = useState('');
  const [countryDropdownOpen, setCountryDropdownOpen] = useState(false);
  const [city, setCity] = useState('');

  // Réseaux sociaux (au moins un requis)
  const [instagram, setInstagram] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [tiktok, setTiktok] = useState('');
  const [facebook, setFacebook] = useState('');
  const [youtube, setYoutube] = useState('');

  // Coordonnées
  const [email, setEmail] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [bio, setBio] = useState('');

  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const selectedTrack: JoinTrackConfig =
    tracks.find((item) => item.id === selectedTrackId) ||
    tracks[trackCarouselIdx] ||
    tracks[0];

  const allCountries = useMemo(() => getLocalizedCountries(lang), [lang]);

  // Suggestions affichées UNIQUEMENT pendant la saisie (aucun pays mis en avant d'office)
  const matchedCountries = useMemo(() => {
    const q = country.trim().toLowerCase();
    if (!q) return [];
    const exactMatch = allCountries.some((name) => name.toLowerCase() === q);
    if (exactMatch) return [];
    return allCountries
      .filter((name) => name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [allCountries, country]);

  const currentFormStep = FORM_STEPS[Math.min(formStepIdx, FORM_STEPS.length - 1)];

  const openTrackExplanation = (track: JoinTrackConfig, idx?: number) => {
    celestialAudio.playOrbSelect();
    stopPlayback();
    if (typeof idx === 'number') {
      setTrackCarouselIdx(idx);
    }
    setSelectedTrackId(track.id);
    setExplainIdx(0);
    setTrackInfoIndex(null);
    setInfoIndex(null);
    setPhase('explain');
    setError(null);
  };

  const confirmTrackAndStartForm = () => {
    celestialAudio.playOrbSelect();
    stopPlayback();
    setTrackInfoIndex(null);
    setInfoIndex(null);
    setSelectedTrackId(selectedTrack.id);
    setFormStepIdx(0);
    setError(null);
    setPhase('form');
  };

  const backToTracks = () => {
    celestialAudio.playOrbSelect();
    stopPlayback();
    setTrackInfoIndex(null);
    setInfoIndex(null);
    setError(null);
    setPhase('tracks');
  };

  const validateFormStep = (step: FormStepId): boolean => {
    setError(null);
    if (step === 'identity') {
      if (!firstName.trim() || !lastName.trim()) {
        setError(labels.errors.requiredName);
        return false;
      }
      if (!country.trim()) {
        setError(labels.errors.requiredCountry);
        return false;
      }
      if (!city.trim()) {
        setError(labels.errors.requiredCity);
        return false;
      }
    }
    if (step === 'socials') {
      const hasAnySocial = Boolean(
        instagram.trim() ||
          linkedin.trim() ||
          tiktok.trim() ||
          facebook.trim() ||
          youtube.trim()
      );
      if (!hasAnySocial) {
        setError(labels.errors.requiredSocial);
        return false;
      }
    }
    if (step === 'contact') {
      if (!isValidEmail(email)) {
        setError(labels.errors.requiredEmail);
        return false;
      }
    }
    return true;
  };

  const handleFormNext = () => {
    if (!validateFormStep(currentFormStep)) return;
    celestialAudio.playOrbSelect();
    if (formStepIdx < FORM_STEPS.length - 1) {
      setFormStepIdx((idx) => idx + 1);
    }
  };

  const handleFormPrev = () => {
    setError(null);
    celestialAudio.playOrbSelect();
    if (formStepIdx > 0) {
      setFormStepIdx((idx) => idx - 1);
    } else {
      setPhase('explain');
    }
  };

  const handleSubmit = async () => {
    if (!validateFormStep('identity')) {
      setFormStepIdx(0);
      return;
    }
    if (!validateFormStep('socials')) {
      setFormStepIdx(1);
      return;
    }
    if (!validateFormStep('contact')) {
      setFormStepIdx(2);
      return;
    }

    const finalCountry = country.trim();
    const countryWithCity = `${finalCountry} — ${city.trim()}`.slice(0, 100);

    const orgRaw = organizationName.trim();
    const orgPayload = selectedTrack.tagPrefix
      ? orgRaw
        ? `${selectedTrack.tagPrefix} ${orgRaw}`.slice(0, 120)
        : selectedTrack.tagPrefix
      : orgRaw || undefined;

    const socialSummary = [
      instagram.trim() ? `IG: ${instagram.trim()}` : '',
      linkedin.trim() ? `LI: ${linkedin.trim()}` : '',
      tiktok.trim() ? `TT: ${tiktok.trim()}` : '',
      facebook.trim() ? `FB: ${facebook.trim()}` : '',
      youtube.trim() ? `YT: ${youtube.trim()}` : '',
    ]
      .filter(Boolean)
      .join(' | ')
      .slice(0, 300);

    const contactPayload = whatsapp.trim()
      ? `${email.trim()} · WhatsApp: ${whatsapp.trim()}`.slice(0, 160)
      : email.trim().slice(0, 160);

    setSubmitting(true);
    setError(null);
    try {
      await submitFounderApplication({
        role: selectedTrack.firestoreRole,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        country: countryWithCity,
        nationId: undefined,
        organizationName: orgPayload,
        socialLink: socialSummary || undefined,
        bio: bio.trim(),
        contact: contactPayload,
        lang,
      });
      celestialAudio.playOrbSelect();
      setPhase('done');
    } catch {
      setError(labels.errors.submitFailed);
    } finally {
      setSubmitting(false);
    }
  };

  const handleFormCarouselChange = (nextIdx: number) => {
    if (nextIdx === formStepIdx) return;
    if (nextIdx > formStepIdx) {
      if (!validateFormStep(FORM_STEPS[formStepIdx])) return;
    } else {
      setError(null);
    }
    celestialAudio.playOrbSelect();
    setFormStepIdx(nextIdx);
  };

  const resetToAllTracks = () => {
    celestialAudio.playOrbSelect();
    stopPlayback();
    setInfoIndex(null);
    setPhase('tracks');
    setError(null);
  };

  // Phase 1 : Carrousel des 6 cartes de rôles (même expérience écrite + audio que la page Vision)
  if (phase === 'tracks') {
    const activeTrackInfo = trackInfoIndex !== null ? tracks[trackInfoIndex] : null;

    return (
      <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
        <ImmersiveCarousel3D<JoinTrackConfig>
          items={tracks}
          activeIndex={trackCarouselIdx}
          onChangeIndex={setTrackCarouselIdx}
          getKey={(item) => item.id}
          disabled={Boolean(activeTrackInfo)}
          prevAriaLabel={labels.prevAria}
          nextAriaLabel={labels.nextAria}
          onCenterClick={(item) => {
            void togglePlayback({ id: item.audioId, voiceScript: item.voiceScript });
          }}
          renderCard={(track, { isCenter, diff, index }) => {
            const isThisPlaying = isCenter && playingId === track.audioId;
            const isThisLoading = isCenter && loadingAudioId === track.audioId;

            return (
              <div className="relative w-full h-full overflow-hidden flex flex-col justify-between p-4 sm:p-5 bg-[#061233] text-white">
                <img
                  src={track.imageUrl}
                  alt={track.label}
                  loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-transform duration-[1800ms] ease-out ${
                    isThisPlaying ? 'animate-vision-ken-burns' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#05102E]/88 via-[#05102E]/10 to-[#05102E]/24" />

                {/* Haut : bouton Lecture / Pause / Mute à droite (identique à la page Vision) */}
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
                          aria-label={isMuted ? labels.audio.unmute : labels.audio.mute}
                          title={isMuted ? labels.audio.unmute : labels.audio.mute}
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
                          void togglePlayback({
                            id: track.audioId,
                            voiceScript: track.voiceScript,
                          });
                        }}
                        className={`w-8.5 h-8.5 rounded-full flex items-center justify-center shadow-md border transition-colors cursor-pointer ${
                          isThisPlaying
                            ? 'bg-[#003399] text-[#E8B13A] border-[#E8B13A]'
                            : 'bg-black/50 hover:bg-[#003399] border-white/25 text-white'
                        }`}
                        title={
                          isThisLoading
                            ? labels.audio.loadingAudio
                            : isThisPlaying
                            ? labels.audio.pause
                            : labels.audio.listen
                        }
                        aria-label={
                          isThisLoading
                            ? labels.audio.loadingAudio
                            : isThisPlaying
                            ? labels.audio.pause
                            : labels.audio.listen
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

                {/* Milieu droite : icône Livre (présentation écrite complète du rôle) */}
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
                        setTrackInfoIndex(index);
                      }}
                      className="w-8.5 h-8.5 rounded-full bg-black/50 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
                      title={labels.audio.readText}
                      aria-label={labels.audio.readText}
                    >
                      <OpenBookIcon className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {isCenter ? (
                  <div
                    className="relative z-20 w-full max-w-full min-w-0 overflow-hidden space-y-2.5 pt-4"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
                    <div className="space-y-0.5 min-w-0">
                      <div className="flex items-center gap-2 min-w-0">
                        <h2 className="font-heading text-[16px] sm:text-[18px] font-semibold tracking-tight leading-tight drop-shadow truncate">
                          {track.label}
                        </h2>
                        {isThisPlaying && (
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center gap-[2px] h-2.5 shrink-0"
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
                      <p className="text-[10.5px] sm:text-[11px] text-white/85 leading-snug line-clamp-2">
                        {track.shortDesc}
                      </p>
                    </div>

                    <div className="flex justify-start pt-0.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openTrackExplanation(track, index);
                        }}
                        className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-white/12 hover:bg-[#003399]/90 backdrop-blur-md border border-[#E8B13A]/60 hover:border-[#E8B13A] text-white text-[11px] font-medium tracking-[0.04em] shadow-sm transition-all cursor-pointer"
                      >
                        <span>{track.cta}</span>
                        <ArrowRight className="w-3 h-3 text-[#E8B13A]" />
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 w-full max-w-full min-w-0 overflow-hidden pt-2">
                    <p className="font-heading text-xs sm:text-sm font-medium text-white/95 truncate drop-shadow">
                      {track.label}
                    </p>
                  </div>
                )}
              </div>
            );
          }}
        />

        {/* Modale papyrus épurée pour la présentation écrite complète du rôle (identique à la page Vision) */}
        {activeTrackInfo && (
          <div
            onClick={() => setTrackInfoIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative overflow-hidden w-[min(calc(100vw-48px),316px)] max-h-[78dvh] overflow-y-auto no-scrollbar bg-white rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 px-5 py-6 text-center text-stone-900 space-y-3"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute top-0 left-0 w-20 h-20 z-0"
              >
                <defs>
                  <linearGradient id="trackModalTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="trackModalTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                  </linearGradient>
                </defs>
                <path d="M 0,0 L 70,0 C 56,40 32,64 0,76 Z" fill="url(#trackModalTopWarm)" />
                <path
                  d="M 70,0 L 92,0 C 74,50 44,78 0,96 L 0,76 C 32,64 56,40 70,0 Z"
                  fill="url(#trackModalTopBlue)"
                />
              </svg>

              <button
                type="button"
                onClick={() => setTrackInfoIndex(null)}
                className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-stone-100/90 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
                aria-label={labels.audio.close}
              >
                <X className="w-3.5 h-3.5" />
              </button>

              <div className="relative z-10 space-y-3">
                <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#B57B00] pt-1">
                  {labels.backToTracks}
                </p>

                <h3 className="font-heading text-lg font-bold text-[#003399] leading-tight">
                  {activeTrackInfo.label}
                </h3>

                <div className="w-10 h-px bg-gradient-to-r from-transparent via-[#E8B13A]/80 to-transparent mx-auto" />

                <p className="text-xs text-stone-700 leading-relaxed text-justify">
                  {activeTrackInfo.overview}
                </p>

                <div className="flex items-center justify-center gap-2 pt-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      void togglePlayback({
                        id: activeTrackInfo.audioId,
                        voiceScript: activeTrackInfo.voiceScript,
                      })
                    }
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-stone-100 hover:bg-[#003399] hover:text-white text-[#003399] text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    {loadingAudioId === activeTrackInfo.audioId ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : playingId === activeTrackInfo.audioId ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                    <span>
                      {playingId === activeTrackInfo.audioId
                        ? labels.audio.pause
                        : labels.audio.listen}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => openTrackExplanation(activeTrackInfo, trackInfoIndex ?? undefined)}
                    className="inline-flex items-center justify-center gap-1 px-4 py-1.5 rounded-full border border-[#C98E17]/70 bg-[#FAF3DF] hover:bg-[#E8B13A]/25 text-[#6F4E00] text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <span>{activeTrackInfo.cta}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Phase 2 : Cartes explicatives avec l'expérience exacte de la page Vision
  // (illustration plein cadre + icône Livre pour lire le résumé + bouton Lecture audio voix de femme noire chaude et grave)
  if (phase === 'explain') {
    const cards = selectedTrack.explanationCards;
    const activeInfoCard = infoIndex !== null ? cards[infoIndex] : null;

    return (
      <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
        <ImmersiveCarousel3D<JoinExplanationCard>
          items={cards}
          activeIndex={explainIdx}
          onChangeIndex={setExplainIdx}
          getKey={(card) => card.id}
          disabled={Boolean(activeInfoCard)}
          prevAriaLabel={labels.prevAria}
          nextAriaLabel={labels.nextAria}
          onCenterClick={(card) => {
            void togglePlayback(card);
          }}
          renderCard={(card, { isCenter, diff, index }) => {
            const isThisPlaying = isCenter && playingId === card.id;
            const isThisLoading = isCenter && loadingAudioId === card.id;

            return (
              <div className="relative w-full h-full overflow-hidden flex flex-col justify-between p-4 sm:p-5 bg-[#061233] text-white">
                <img
                  src={card.imageUrl}
                  alt={card.title}
                  loading={Math.abs(diff) <= 1 ? 'eager' : 'lazy'}
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover pointer-events-none transition-transform duration-[1800ms] ease-out ${
                    isThisPlaying ? 'animate-vision-ken-burns' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 pointer-events-none bg-gradient-to-t from-[#05102E]/88 via-[#05102E]/10 to-transparent" />

                {/* Haut : retour parcours à gauche + bouton Lecture/Mute à droite (comme Vision) */}
                <div
                  className="relative z-20 flex items-center justify-between gap-2"
                  onMouseDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                >
                  {isCenter ? (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        backToTracks();
                      }}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-black/45 hover:bg-[#003399] border border-white/20 text-[10.5px] font-medium text-white backdrop-blur-sm transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="w-3 h-3" />
                      <span>{labels.backToTracks}</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  {isCenter && (
                    <div className="flex items-center gap-1.5">
                      {isThisPlaying && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setIsMuted((m) => !m);
                          }}
                          className="w-8 h-8 rounded-full bg-black/50 hover:bg-[#003399] border border-white/25 text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                          aria-label={isMuted ? labels.audio.unmute : labels.audio.mute}
                          title={isMuted ? labels.audio.unmute : labels.audio.mute}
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
                          void togglePlayback(card);
                        }}
                        className={`w-8.5 h-8.5 rounded-full flex items-center justify-center shadow-md border transition-colors cursor-pointer ${
                          isThisPlaying
                            ? 'bg-[#003399] text-[#E8B13A] border-[#E8B13A]'
                            : 'bg-black/50 hover:bg-[#003399] border-white/25 text-white'
                        }`}
                        title={
                          isThisLoading
                            ? labels.audio.loadingAudio
                            : isThisPlaying
                            ? labels.audio.pause
                            : labels.audio.listen
                        }
                        aria-label={
                          isThisLoading
                            ? labels.audio.loadingAudio
                            : isThisPlaying
                            ? labels.audio.pause
                            : labels.audio.listen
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
                    </div>
                  )}
                </div>

                {/* Milieu droite : Livre (résumé écrit) comme sur Vision */}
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
                      title={labels.audio.readText}
                      aria-label={labels.audio.readText}
                    >
                      <OpenBookIcon className="w-4 h-4" />
                    </button>
                  </div>
                )}

                {/* Bas : kicker doré sans numérotation + titre + sous-titre + Suivant / Valider */}
                {isCenter ? (
                  <div
                    className="relative z-20 w-full max-w-full min-w-0 overflow-hidden space-y-2 pt-4"
                    onMouseDown={(e) => e.stopPropagation()}
                    onTouchStart={(e) => e.stopPropagation()}
                  >
                    <div className="space-y-0.5 pr-1 min-w-0 overflow-hidden">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#E8B13A] drop-shadow truncate">
                          {card.kicker}
                        </span>
                        {isThisPlaying && (
                          <span
                            aria-hidden="true"
                            className="inline-flex items-center gap-[2px] h-2.5 shrink-0"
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

                      <h2 className="font-heading text-[15.5px] sm:text-[17px] font-semibold tracking-tight leading-tight truncate drop-shadow">
                        {card.title}
                      </h2>

                      <p className="text-[10.5px] sm:text-[11px] text-white/85 leading-snug line-clamp-2">
                        {card.subtitle}
                      </p>
                    </div>

                    <div className="flex items-center justify-end pt-0.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          confirmTrackAndStartForm();
                        }}
                        className="px-4 py-1.5 rounded-full bg-white/10 hover:bg-[#E8B13A]/20 backdrop-blur-md border border-[#E8B13A]/70 hover:border-[#E8B13A] text-[#FBE7B2] hover:text-white text-[11px] font-medium tracking-[0.04em] whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-1 transition-all cursor-pointer"
                      >
                        <Check className="w-3 h-3 text-[#E8B13A]" strokeWidth={2.25} />
                        <span>{labels.validate}</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="relative z-10 w-full max-w-full min-w-0 overflow-hidden pt-2 space-y-0.5">
                    <p className="text-[9px] font-semibold uppercase tracking-[0.14em] text-[#E8B13A]/90 truncate">
                      {card.kicker}
                    </p>
                    <p className="font-heading text-xs sm:text-sm font-medium text-white/95 truncate">
                      {card.title}
                    </p>
                  </div>
                )}
              </div>
            );
          }}
        />

        {/* Modale papyrus épurée (identique à la page Vision) */}
        {activeInfoCard && (
          <div
            onClick={() => setInfoIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-transparent"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative overflow-hidden w-[min(calc(100vw-48px),316px)] max-h-[78dvh] overflow-y-auto no-scrollbar bg-white rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] border border-stone-200 px-5 py-6 text-center text-stone-900 space-y-3"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute top-0 left-0 w-20 h-20 z-0"
              >
                <defs>
                  <linearGradient id="joinModalTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id="joinModalTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.12" />
                  </linearGradient>
                </defs>
                <path d="M 0,0 L 70,0 C 56,40 32,64 0,76 Z" fill="url(#joinModalTopWarm)" />
                <path
                  d="M 70,0 L 92,0 C 74,50 44,78 0,96 L 0,76 C 32,64 56,40 70,0 Z"
                  fill="url(#joinModalTopBlue)"
                />
              </svg>

              <button
                type="button"
                onClick={() => setInfoIndex(null)}
                className="absolute top-3 right-3 z-20 w-7 h-7 rounded-full bg-stone-100/90 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
                aria-label={labels.audio.close}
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

                <ul className="space-y-2 text-left pt-0.5">
                  {activeInfoCard.points.map((pt, ptIdx) => (
                    <li
                      key={ptIdx}
                      className="flex items-start gap-2 text-[11.5px] text-stone-700 leading-snug"
                    >
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#E8B13A] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex items-center justify-center gap-2 pt-1.5">
                  <button
                    type="button"
                    onClick={() => void togglePlayback(activeInfoCard)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-1.5 rounded-full bg-stone-100 hover:bg-[#003399] hover:text-white text-[#003399] text-[11px] font-semibold transition-colors cursor-pointer"
                  >
                    {loadingAudioId === activeInfoCard.id ? (
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    ) : playingId === activeInfoCard.id ? (
                      <Pause className="w-3.5 h-3.5 fill-current" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current" />
                    )}
                    <span>
                      {playingId === activeInfoCard.id
                        ? labels.audio.pause
                        : labels.audio.listen}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={confirmTrackAndStartForm}
                    className="inline-flex items-center justify-center gap-1 px-4 py-1.5 rounded-full border border-[#C98E17]/70 bg-[#FAF3DF] hover:bg-[#E8B13A]/25 text-[#6F4E00] text-[11px] font-semibold whitespace-nowrap transition-colors cursor-pointer"
                  >
                    <Check className="w-3 h-3" strokeWidth={2.25} />
                    <span>{labels.validate}</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Phase 4 : Confirmation en carte 9:16 identique au reste de l'expérience
  if (phase === 'done') {
    const finalCountry = country.trim();
    return (
      <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col items-center justify-center bg-[#FFFFFF] text-[#1C1917] px-4 select-none">
        <div className="relative yony-card-916 rounded-2xl sm:rounded-3xl border border-[#E8B13A]/90 ring-2 ring-[#003399]/25 bg-white shadow-2xl overflow-hidden flex flex-col justify-between p-5 text-center">
          <svg
            aria-hidden="true"
            viewBox="0 0 120 120"
            className="pointer-events-none absolute top-0 left-0 w-24 h-24 z-0"
          >
            <defs>
              <linearGradient id="doneTopWarm" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
              </linearGradient>
              <linearGradient id="doneTopBlue" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.1" />
              </linearGradient>
            </defs>
            <path d="M 0,0 L 72,0 C 58,42 32,66 0,78 Z" fill="url(#doneTopWarm)" />
            <path
              d="M 72,0 L 96,0 C 76,52 46,80 0,98 L 0,78 C 32,66 58,42 72,0 Z"
              fill="url(#doneTopBlue)"
            />
          </svg>

          <div className="relative z-10 flex-1 flex flex-col items-center justify-center space-y-3 min-h-0 overflow-y-auto no-scrollbar">
            <div className="w-11 h-11 mx-auto flex items-center justify-center shrink-0">
              <img
                src="/yony-egg-emblem.svg"
                alt="Yony Games"
                referrerPolicy="no-referrer"
                className="w-full h-full object-contain"
              />
            </div>

            <p className="text-[9.5px] font-bold uppercase tracking-[0.18em] text-[#B57B00]">
              {labels.done.kicker}
            </p>
            <h2 className="font-heading text-lg font-bold text-[#003399] leading-tight">
              {labels.done.title}
            </h2>
            <div className="w-10 h-px bg-gradient-to-r from-transparent via-[#E8B13A]/80 to-transparent mx-auto" />
            <p className="text-[11px] text-stone-600 leading-relaxed">{labels.done.body}</p>

            <div className="w-full py-2 px-3 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 text-[10.5px] text-stone-700 space-y-0.5">
              <p className="font-semibold text-stone-900 truncate">
                {firstName} {lastName}
              </p>
              <p className="truncate">
                {selectedTrack.label}
                {finalCountry ? ` · ${finalCountry}` : ''}
                {city.trim() ? ` (${city.trim()})` : ''}
              </p>
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-1.5 pt-3 shrink-0">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'vision' })}
              className="w-full py-2 rounded-full bg-[#003399] hover:bg-[#002673] text-white text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {labels.done.exploreVision}
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'amazones' })}
              className="w-full py-2 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-800 text-[11px] font-semibold transition-colors cursor-pointer"
            >
              {labels.done.exploreAmazones}
            </button>
            <button
              type="button"
              onClick={resetToAllTracks}
              className="w-full py-1 text-[10.5px] font-semibold text-stone-500 hover:text-[#003399] transition-colors cursor-pointer"
            >
              {labels.done.exploreTracks}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Phase 3 : Formulaire en carrousel 3D strictement 9:16 (même expérience que Vision & Parcours)
  // Aucun choix de valeur ni liste de pays pré-suggérée.
  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col justify-between bg-[#FFFFFF] text-[#1C1917] select-none">
      <ImmersiveCarousel3D<FormStepId>
        items={FORM_STEPS}
        activeIndex={formStepIdx}
        onChangeIndex={handleFormCarouselChange}
        getKey={(s) => s}
        allowCircular={false}
        prevAriaLabel={labels.prevAria}
        nextAriaLabel={labels.nextAria}
        renderCard={(step, { isCenter, index }) => {
          const stepKicker =
            step === 'identity'
              ? labels.steps.identity.kicker
              : step === 'socials'
              ? labels.steps.socials.kicker
              : labels.steps.contact.kicker;

          return (
            <div
              className={`relative w-full h-full bg-white text-stone-900 flex flex-col justify-between overflow-hidden ${
                isCenter ? 'cursor-default' : 'cursor-pointer opacity-90'
              }`}
              onClick={() => {
                if (!isCenter) handleFormCarouselChange(index);
              }}
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 120 120"
                className="pointer-events-none absolute top-0 left-0 w-24 h-24 z-0"
              >
                <defs>
                  <linearGradient id={`formWarm-${step}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F5D99B" stopOpacity="0.3" />
                    <stop offset="100%" stopColor="#E6EFFB" stopOpacity="0.06" />
                  </linearGradient>
                  <linearGradient id={`formBlue-${step}`} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#9FC5F2" stopOpacity="0.25" />
                    <stop offset="100%" stopColor="#DCEBFB" stopOpacity="0.1" />
                  </linearGradient>
                </defs>
                <path d="M 0,0 L 72,0 C 58,42 32,66 0,78 Z" fill={`url(#formWarm-${step})`} />
                <path
                  d="M 72,0 L 96,0 C 76,52 46,80 0,98 L 0,78 C 32,66 58,42 72,0 Z"
                  fill={`url(#formBlue-${step})`}
                />
              </svg>

              {/* Bandeau supérieur compact rappelant le parcours choisi */}
              <div className="relative z-10 px-4 pt-3.5 pb-2 flex items-center justify-between gap-2 shrink-0 border-b border-stone-100">
                <div className="flex items-center gap-2 min-w-0">
                  <img
                    src={selectedTrack.imageUrl}
                    alt={selectedTrack.label}
                    referrerPolicy="no-referrer"
                    className="w-6.5 h-6.5 rounded-full object-cover shrink-0 border border-stone-200"
                  />
                  <div className="min-w-0">
                    <p className="text-[8.5px] font-bold uppercase tracking-[0.14em] text-[#003399] truncate">
                      {selectedTrack.label}
                    </p>
                    <p className="text-[9.5px] text-stone-500 truncate">{stepKicker}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
                  {FORM_STEPS.map((s, dotIdx) => (
                    <span
                      key={s}
                      className={`h-1 rounded-full transition-all ${
                        dotIdx === formStepIdx
                          ? 'w-4 bg-[#003399]'
                          : dotIdx < formStepIdx
                          ? 'w-1.5 bg-[#E8B13A]'
                          : 'w-1.5 bg-stone-200'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Corps de la carte 9:16 */}
              <div
                className="relative z-10 flex-1 min-h-0 overflow-y-auto no-scrollbar px-4 py-3 space-y-2.5"
                onMouseDown={(e) => {
                  if (isCenter) e.stopPropagation();
                }}
                onTouchStart={(e) => {
                  if (isCenter) e.stopPropagation();
                }}
              >
                {step === 'identity' && (
                  <>
                    <h2 className="font-heading text-[15px] sm:text-base font-bold text-[#003399] leading-snug">
                      {labels.steps.identity.title}
                    </h2>

                    <div className="space-y-2">
                      <input
                        type="text"
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        placeholder={labels.steps.identity.firstName}
                        maxLength={80}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11.5px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                      <input
                        type="text"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        placeholder={labels.steps.identity.lastName}
                        maxLength={80}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11.5px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />

                      {selectedTrack.showOrgField && (
                        <input
                          type="text"
                          value={organizationName}
                          onChange={(e) => setOrganizationName(e.target.value)}
                          placeholder={labels.steps.identity.orgLabel}
                          maxLength={100}
                          className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11.5px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                        />
                      )}

                      {/* Champ pays/territoire neutre : saisie libre + autocomplétion mondiale uniquement pendant la frappe */}
                      <div className="relative">
                        <Search className="w-3 h-3 text-stone-400 absolute left-2.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                          type="text"
                          value={country}
                          autoComplete="country-name"
                          onFocus={() => setCountryDropdownOpen(true)}
                          onBlur={() => {
                            window.setTimeout(() => setCountryDropdownOpen(false), 120);
                          }}
                          onChange={(e) => {
                            setCountry(e.target.value);
                            setCountryDropdownOpen(true);
                          }}
                          placeholder={labels.steps.identity.countrySearch}
                          maxLength={60}
                          className="w-full pl-7 pr-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11.5px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                        />
                        {countryDropdownOpen && matchedCountries.length > 0 && (
                          <div className="mt-1 max-h-28 overflow-y-auto no-scrollbar rounded-xl border border-stone-200 bg-white shadow-lg divide-y divide-stone-100">
                            {matchedCountries.map((name) => (
                              <button
                                key={name}
                                type="button"
                                onMouseDown={(e) => {
                                  e.preventDefault();
                                  setCountry(name);
                                  setCountryDropdownOpen(false);
                                }}
                                className="w-full text-left px-3 py-1.5 text-[11px] text-stone-700 hover:bg-[#003399]/8 hover:text-[#003399] transition-colors cursor-pointer"
                              >
                                {name}
                              </button>
                            ))}
                          </div>
                        )}
                      </div>

                      <input
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder={labels.steps.identity.city}
                        maxLength={60}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11.5px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                    </div>
                  </>
                )}

                {step === 'socials' && (
                  <>
                    <div className="space-y-0.5">
                      <h2 className="font-heading text-[15px] sm:text-base font-bold text-[#003399] leading-snug">
                        {labels.steps.socials.title}
                      </h2>
                      <p className="text-[10px] text-stone-500 leading-snug">
                        {labels.steps.socials.subtitle}
                      </p>
                    </div>

                    <div className="space-y-1.5">
                      <input
                        type="text"
                        value={instagram}
                        onChange={(e) => setInstagram(e.target.value)}
                        placeholder={labels.steps.socials.instagram}
                        maxLength={120}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                      <input
                        type="text"
                        value={linkedin}
                        onChange={(e) => setLinkedin(e.target.value)}
                        placeholder={labels.steps.socials.linkedin}
                        maxLength={120}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                      <input
                        type="text"
                        value={tiktok}
                        onChange={(e) => setTiktok(e.target.value)}
                        placeholder={labels.steps.socials.tiktok}
                        maxLength={120}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                      <input
                        type="text"
                        value={facebook}
                        onChange={(e) => setFacebook(e.target.value)}
                        placeholder={labels.steps.socials.facebook}
                        maxLength={120}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                      <input
                        type="text"
                        value={youtube}
                        onChange={(e) => setYoutube(e.target.value)}
                        placeholder={labels.steps.socials.youtube}
                        maxLength={120}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                    </div>
                  </>
                )}

                {step === 'contact' && (
                  <>
                    <div className="space-y-0.5">
                      <h2 className="font-heading text-[15px] sm:text-base font-bold text-[#003399] leading-snug">
                        {labels.steps.contact.title}
                      </h2>
                      <p className="text-[10px] text-stone-500 leading-snug">
                        {labels.steps.contact.subtitle}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder={labels.steps.contact.email}
                        maxLength={100}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                      <input
                        type="tel"
                        value={whatsapp}
                        onChange={(e) => setWhatsapp(e.target.value)}
                        placeholder={labels.steps.contact.whatsapp}
                        maxLength={40}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                      />
                      <textarea
                        rows={3}
                        value={bio}
                        onChange={(e) => setBio(e.target.value)}
                        placeholder={labels.steps.contact.bio}
                        maxLength={600}
                        className="w-full px-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-[11px] text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] resize-none leading-snug select-text"
                      />
                      <p className="text-[9.5px] text-stone-500 leading-snug">
                        {labels.steps.contact.privacy}
                      </p>
                    </div>
                  </>
                )}

                {isCenter && error && (
                  <p className="text-[10.5px] font-medium text-[#A81E2A] bg-red-50 border border-red-100 rounded-xl px-2.5 py-1.5 leading-snug">
                    {error}
                  </p>
                )}
              </div>

              {/* Pied de carte 9:16 */}
              <div
                className="relative z-10 px-4 py-2.5 border-t border-stone-100 flex items-center justify-between gap-2 shrink-0 bg-white"
                onMouseDown={(e) => e.stopPropagation()}
                onTouchStart={(e) => e.stopPropagation()}
              >
                <button
                  type="button"
                  onClick={handleFormPrev}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[11px] font-medium text-stone-600 hover:bg-stone-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <ArrowLeft className="w-3 h-3" />
                  <span>{labels.prev}</span>
                </button>

                {index < FORM_STEPS.length - 1 ? (
                  <button
                    type="button"
                    onClick={handleFormNext}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full border border-[#C98E17]/70 bg-[#FAF3DF] hover:bg-[#E8B13A]/25 text-[#6F4E00] text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <span>{labels.next}</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => void handleSubmit()}
                    disabled={submitting}
                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-full bg-[#003399] hover:bg-[#002673] text-white text-[11px] font-semibold disabled:opacity-60 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Send className="w-3 h-3" />
                    <span>{submitting ? labels.submitting : labels.submit}</span>
                  </button>
                )}
              </div>
            </div>
          );
        }}
      />
    </div>
  );
};
