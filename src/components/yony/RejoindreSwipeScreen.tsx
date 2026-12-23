import React, { useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  Crown,
  Globe2,
  Handshake,
  Search,
  Send,
  Sparkles,
} from 'lucide-react';
import { ViewScreen } from '../../types';
import { useI18n } from '../../i18n/i18nContext';
import {
  AMAZONE_VALUE_KEYS,
  getLocalizedAmazoneValue,
} from '../../data/amazoneValuesI18n';
import {
  ApplicationRole,
  submitFounderApplication,
} from '../../services/founderApplications';
import { celestialAudio } from '../../utils/celestialAudio';
import { HeaderCenterPortal } from '../HeaderCenterPortal';

interface RejoindreSwipeScreenProps {
  onNavigate: (screen: ViewScreen) => void;
  initialRole?: ApplicationRole;
  initialAmazoneValue?: string;
  returnTo?: ViewScreen;
}

const COUNTRY_OPTIONS = [
  { id: 'benin', flag: '🇧🇯', label: 'Bénin' },
  { id: 'sao-tome-et-principe', flag: '🇸🇹', label: 'Sao Tomé-et-Principe' },
  { id: 'gabon', flag: '🇬🇦', label: 'Gabon' },
  { id: 'afrique-du-sud', flag: '🇿🇦', label: 'Afrique du Sud / South Africa' },
  { id: 'madagascar', flag: '🇲🇬', label: 'Madagascar' },
  { id: 'ethiopie', flag: '🇪🇹', label: 'Éthiopie / Ethiopia' },
  { id: 'egypte', flag: '🇪🇬', label: 'Égypte / Egypt' },
  { id: 'maroc', flag: '🇲🇦', label: 'Maroc / Morocco' },
  { id: 'france', flag: '🇫🇷', label: 'France' },
  { id: 'suede-sapmi', flag: '🇸🇪', label: 'Suède (Sápmi) / Sweden' },
  { id: 'turquie', flag: '🇹🇷', label: 'Turquie / Türkiye' },
  { id: 'inde', flag: '🇮🇳', label: 'Inde / India' },
  { id: 'vietnam', flag: '🇻🇳', label: 'Vietnam' },
  { id: 'japon', flag: '🇯🇵', label: 'Japon / Japan' },
  { id: 'indonesie', flag: '🇮🇩', label: 'Indonésie / Indonesia' },
  { id: 'australie', flag: '🇦🇺', label: 'Australie / Australia' },
  { id: 'vanuatu', flag: '🇻🇺', label: 'Vanuatu' },
  { id: 'aotearoa', flag: '🇳🇿', label: 'Aotearoa / New Zealand' },
  { id: 'rapa-nui', flag: '🇨🇱', label: 'Rapa Nui / Chile' },
  { id: 'perou', flag: '🇵🇪', label: 'Pérou / Perú' },
  { id: 'bresil', flag: '🇧🇷', label: 'Brésil / Brasil' },
  { id: 'colombie', flag: '🇨🇴', label: 'Colombie / Colombia' },
  { id: 'mexique', flag: '🇲🇽', label: 'Mexique / México' },
  { id: 'jamaique', flag: '🇯🇲', label: 'Jamaïque / Jamaica' },
  { id: 'etats-unis', flag: '🇺🇸', label: 'États-Unis / United States' },
  { id: 'senegal', flag: '🇸🇳', label: 'Sénégal' },
  { id: 'cote-divoire', flag: '🇨🇮', label: 'Côte d’Ivoire' },
  { id: 'cameroun', flag: '🇨🇲', label: 'Cameroun' },
  { id: 'portugal', flag: '🇵🇹', label: 'Portugal' },
  { id: 'espagne', flag: '🇪🇸', label: 'Espagne / España' },
  { id: 'royaume-uni', flag: '🇬🇧', label: 'United Kingdom' },
  { id: 'canada', flag: '🇨🇦', label: 'Canada' },
  { id: 'belgique', flag: '🇧🇪', label: 'Belgique' },
  { id: 'suisse', flag: '🇨🇭', label: 'Suisse' },
];

type StepId = 'role' | 'value' | 'identity' | 'country' | 'bio' | 'contact';

export const RejoindreSwipeScreen: React.FC<RejoindreSwipeScreenProps> = ({
  onNavigate,
  initialRole,
  initialAmazoneValue,
  returnTo,
}) => {
  const { lang, t } = useI18n();
  const [role, setRole] = useState<ApplicationRole>(initialRole || 'YONY_STAR');
  const [amazoneValue, setAmazoneValue] = useState<string>(initialAmazoneValue || '');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [organizationName, setOrganizationName] = useState('');
  const [socialLink, setSocialLink] = useState('');
  const [selectedNationId, setSelectedNationId] = useState('');
  const [countryLabel, setCountryLabel] = useState('');
  const [countrySearch, setCountrySearch] = useState('');
  const [customCountry, setCustomCountry] = useState('');
  const [bio, setBio] = useState('');
  const [contact, setContact] = useState('');
  const [stepIdx, setStepIdx] = useState<number>(() => {
    if (initialRole === 'YONY_STAR' && initialAmazoneValue) return 2;
    return 0;
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const touchStartX = useRef<number | null>(null);

  const steps: StepId[] = useMemo(() => {
    return role === 'YONY_STAR'
      ? ['role', 'value', 'identity', 'country', 'bio', 'contact']
      : ['role', 'identity', 'country', 'bio', 'contact'];
  }, [role]);

  const safeIdx = Math.min(stepIdx, steps.length - 1);
  const currentStep = steps[safeIdx];

  const filteredCountries = useMemo(() => {
    const q = countrySearch.trim().toLowerCase();
    if (!q) return COUNTRY_OPTIONS;
    return COUNTRY_OPTIONS.filter((c) => c.label.toLowerCase().includes(q));
  }, [countrySearch]);

  const selectedValueInfo = amazoneValue
    ? getLocalizedAmazoneValue(amazoneValue, lang)
    : null;

  const validateCurrentStep = (): boolean => {
    setError(null);
    if (currentStep === 'identity') {
      if (!firstName.trim() || !lastName.trim()) {
        setError(t.join.errors.requiredName);
        return false;
      }
    }
    if (currentStep === 'country') {
      const finalCountry = (customCountry.trim() || countryLabel.trim());
      if (!finalCountry) {
        setError(t.join.errors.requiredCountry);
        return false;
      }
    }
    if (currentStep === 'contact') {
      const c = contact.trim();
      if (c.length < 4) {
        setError(t.join.errors.requiredContact);
        return false;
      }
    }
    return true;
  };

  const goNext = () => {
    if (!validateCurrentStep()) return;
    celestialAudio.playOrbSelect();
    if (safeIdx < steps.length - 1) {
      setStepIdx(safeIdx + 1);
    }
  };

  const goPrev = () => {
    setError(null);
    celestialAudio.playOrbSelect();
    if (safeIdx > 0) {
      setStepIdx(safeIdx - 1);
    }
  };

  const handleSubmit = async () => {
    if (!validateCurrentStep()) return;
    const finalCountry = customCountry.trim() || countryLabel.trim();
    if (!firstName.trim() || !lastName.trim()) {
      setError(t.join.errors.requiredName);
      setStepIdx(steps.indexOf('identity'));
      return;
    }
    if (!finalCountry) {
      setError(t.join.errors.requiredCountry);
      setStepIdx(steps.indexOf('country'));
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      await submitFounderApplication({
        role,
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        country: finalCountry,
        nationId: customCountry.trim() ? undefined : selectedNationId || undefined,
        amazoneValue: role === 'YONY_STAR' && amazoneValue ? amazoneValue : undefined,
        organizationName: organizationName.trim() || undefined,
        socialLink: socialLink.trim() || undefined,
        bio: bio.trim(),
        contact: contact.trim(),
        lang,
      });
      celestialAudio.playOrbSelect();
      setSubmitted(true);
    } catch {
      setError(t.join.errors.submitFailed);
    } finally {
      setSubmitting(false);
    }
  };

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) < 60) return;
    if (delta < 0 && safeIdx < steps.length - 1) goNext();
    if (delta > 0 && safeIdx > 0) goPrev();
  };

  const roleCards: Array<{
    id: ApplicationRole;
    icon: React.FC<{ className?: string }>;
    accent: string;
  }> = [
    { id: 'YONY_STAR', icon: Crown, accent: 'text-[#D2492B]' },
    { id: 'NATION_MEMBER', icon: Globe2, accent: 'text-[#003399]' },
    { id: 'SPONSOR', icon: Sparkles, accent: 'text-[#B57B00]' },
    { id: 'PARTNER_CULTURE', icon: Handshake, accent: 'text-[#1E7A67]' },
  ];

  return (
    <div className="w-full h-full max-h-full pb-20 sm:pb-24 pt-safe overflow-hidden flex flex-col items-center justify-center bg-[#FFFFFF] text-[#1C1917] px-4 select-none">
      <HeaderCenterPortal>
        <div className="flex items-center justify-center gap-2 min-w-0 max-w-full px-1">
          <button
            type="button"
            onClick={() => {
              celestialAudio.playOrbSelect();
              onNavigate(returnTo || { type: 'vision' });
            }}
            className="w-8 h-8 rounded-full text-[#003399] hover:bg-stone-100/90 active:scale-95 flex items-center justify-center shrink-0 transition-all cursor-pointer"
            aria-label={t.join.backAria}
            title={t.join.backAria}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <h1 className="font-heading text-[15px] sm:text-base font-semibold tracking-tight text-[#003399] truncate">
            {t.nav.join}
          </h1>
        </div>
      </HeaderCenterPortal>

      {submitted ? (
        <div className="w-full max-w-[330px] sm:max-w-[360px] rounded-[28px] border border-stone-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] p-6 sm:p-7 text-center space-y-4">
          <div className="w-12 h-12 mx-auto flex items-center justify-center">
            <img
              src="/yony-egg-emblem.svg"
              alt="Yony Games"
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain"
            />
          </div>

          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#003399]">
            {t.join.done.kicker}
          </p>
          <h2 className="font-heading text-xl font-bold text-stone-900 leading-tight">
            {t.join.done.title}
          </h2>
          <p className="text-xs text-stone-600 leading-relaxed">
            {t.join.done.body}
          </p>

          <div className="py-2 px-3 rounded-2xl bg-[#FAF8F5] border border-stone-200/80 text-[11px] text-stone-700 space-y-0.5">
            <p className="font-semibold text-stone-900">
              {firstName} {lastName}
            </p>
            <p>
              {t.join.roles[role].label}
              {selectedValueInfo ? ` · ${selectedValueInfo.label}` : ''}
              {(customCountry.trim() || countryLabel) ? ` · ${customCountry.trim() || countryLabel}` : ''}
            </p>
          </div>

          <div className="flex flex-col gap-2 pt-1">
            <button
              type="button"
              onClick={() => onNavigate({ type: 'amazones' })}
              className="w-full py-2.5 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.join.done.exploreAmazones}
            </button>
            <button
              type="button"
              onClick={() => onNavigate({ type: 'vision' })}
              className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.join.done.exploreVision}
            </button>
          </div>
        </div>
      ) : (
        <div
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
          className="w-full max-w-[330px] sm:max-w-[360px] max-h-[calc(100dvh-190px)] flex flex-col rounded-[28px] border border-stone-200 bg-white shadow-[0_20px_50px_rgba(15,23,42,0.12)] overflow-hidden"
        >
          {/* En-tête de la carte : progression minimaliste */}
          <div className="px-5 pt-4 pb-2 flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2 min-w-0">
              <img
                src="/yony-egg-emblem.svg"
                alt="Yony Games"
                referrerPolicy="no-referrer"
                className="w-4.5 h-4.5 object-contain shrink-0"
              />
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#003399] truncate">
                {currentStep === 'role'
                  ? t.join.stepRole.kicker
                  : currentStep === 'value'
                  ? t.join.stepValue.kicker
                  : currentStep === 'identity'
                  ? t.join.stepIdentity.kicker
                  : currentStep === 'country'
                  ? t.join.stepCountry.kicker
                  : currentStep === 'bio'
                  ? t.join.stepBio.kicker
                  : t.join.stepContact.kicker}
              </span>
            </div>

            <div className="flex items-center gap-1 shrink-0" aria-hidden="true">
              {steps.map((s, idx) => (
                <span
                  key={s}
                  className={`h-1.5 rounded-full transition-all ${
                    idx === safeIdx
                      ? 'w-5 bg-[#003399]'
                      : idx < safeIdx
                      ? 'w-1.5 bg-[#E8B13A]'
                      : 'w-1.5 bg-stone-200'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Contenu de l'étape active (1 seule question claire par carte) */}
          <div className="flex-1 min-h-0 overflow-y-auto px-5 py-3 space-y-3">
            {currentStep === 'role' && (
              <>
                <div className="space-y-1">
                  <h2 className="font-heading text-lg font-bold text-stone-900 leading-snug">
                    {t.join.stepRole.title}
                  </h2>
                  <p className="text-xs text-stone-500">{t.join.stepRole.subtitle}</p>
                </div>

                <div className="space-y-2 pt-1">
                  {roleCards.map((item) => {
                    const Icon = item.icon;
                    const active = role === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          celestialAudio.playOrbSelect();
                          setRole(item.id);
                        }}
                        className={`w-full text-left p-3 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                          active
                            ? 'border-[#003399] bg-[#003399]/[0.04] ring-1 ring-[#003399]/20'
                            : 'border-stone-200 hover:border-stone-300 bg-white'
                        }`}
                      >
                        <span
                          className={`w-8 h-8 rounded-xl bg-stone-50 flex items-center justify-center shrink-0 ${item.accent}`}
                        >
                          <Icon className="w-4 h-4" />
                        </span>
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-bold text-stone-900 leading-tight">
                            {t.join.roles[item.id].label}
                          </p>
                          <p className="text-[11px] text-stone-500 leading-snug mt-0.5">
                            {t.join.roles[item.id].desc}
                          </p>
                        </div>
                        {active && (
                          <span className="w-5 h-5 rounded-full bg-[#003399] text-white flex items-center justify-center shrink-0 mt-0.5">
                            <Check className="w-3 h-3" />
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {currentStep === 'value' && (
              <>
                <div className="space-y-1">
                  <h2 className="font-heading text-lg font-bold text-stone-900 leading-snug">
                    {t.join.stepValue.title}
                  </h2>
                  <p className="text-xs text-stone-500">{t.join.stepValue.subtitle}</p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {AMAZONE_VALUE_KEYS.map((key) => {
                    const info = getLocalizedAmazoneValue(key, lang);
                    const active = amazoneValue === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => {
                          celestialAudio.playOrbSelect();
                          setAmazoneValue(active ? '' : key);
                        }}
                        className={`px-2.5 py-1.5 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#003399] text-white border-[#003399]'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#003399]/40'
                        }`}
                      >
                        {info.label}
                      </button>
                    );
                  })}
                </div>
              </>
            )}

            {currentStep === 'identity' && (
              <>
                <div className="space-y-1">
                  <h2 className="font-heading text-lg font-bold text-stone-900 leading-snug">
                    {t.join.stepIdentity.title}
                  </h2>
                  {selectedValueInfo && role === 'YONY_STAR' && (
                    <p className="text-[11px] font-semibold text-[#B57B00]">
                      Yony Star · {selectedValueInfo.label}
                    </p>
                  )}
                </div>

                <div className="space-y-2.5 pt-1">
                  <input
                    type="text"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    placeholder={t.join.stepIdentity.firstName}
                    maxLength={80}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                  />
                  <input
                    type="text"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    placeholder={t.join.stepIdentity.lastName}
                    maxLength={80}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                  />
                  {(role === 'SPONSOR' || role === 'PARTNER_CULTURE') && (
                    <input
                      type="text"
                      value={organizationName}
                      onChange={(e) => setOrganizationName(e.target.value)}
                      placeholder={t.join.stepIdentity.orgName}
                      maxLength={120}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                    />
                  )}
                  <input
                    type="text"
                    value={socialLink}
                    onChange={(e) => setSocialLink(e.target.value)}
                    placeholder={t.join.stepIdentity.socialPlaceholder}
                    maxLength={300}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                  />
                </div>
              </>
            )}

            {currentStep === 'country' && (
              <>
                <div className="space-y-1">
                  <h2 className="font-heading text-lg font-bold text-stone-900 leading-snug">
                    {t.join.stepCountry.title}
                  </h2>
                </div>

                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    placeholder={t.join.stepCountry.search}
                    className="w-full pl-8.5 pr-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                  />
                </div>

                <div className="max-h-36 overflow-y-auto flex flex-wrap gap-1.5 pr-1">
                  {filteredCountries.map((c) => {
                    const active = !customCountry.trim() && selectedNationId === c.id;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => {
                          celestialAudio.playOrbSelect();
                          setSelectedNationId(c.id);
                          setCountryLabel(c.label.split(' / ')[0]);
                          setCustomCountry('');
                        }}
                        className={`px-2.5 py-1.5 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#003399] text-white border-[#003399]'
                            : 'bg-stone-50 text-stone-700 border-stone-200 hover:border-[#003399]/40'
                        }`}
                      >
                        {c.flag} {c.label.split(' / ')[0]}
                      </button>
                    );
                  })}
                </div>

                <input
                  type="text"
                  value={customCountry}
                  onChange={(e) => {
                    setCustomCountry(e.target.value);
                    if (e.target.value.trim()) setSelectedNationId('');
                  }}
                  placeholder={t.join.stepCountry.otherPlaceholder}
                  maxLength={100}
                  className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                />
              </>
            )}

            {currentStep === 'bio' && (
              <>
                <div className="space-y-1">
                  <h2 className="font-heading text-lg font-bold text-stone-900 leading-snug">
                    {t.join.stepBio.title}
                  </h2>
                  <p className="text-xs text-stone-500">{t.join.stepBio.subtitle}</p>
                </div>

                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder={t.join.stepBio.placeholder}
                  maxLength={600}
                  className="w-full px-3.5 py-2.5 rounded-2xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] resize-none leading-relaxed select-text"
                />
                <p className="text-[10px] text-stone-400 text-right">
                  {bio.length}/600
                </p>
              </>
            )}

            {currentStep === 'contact' && (
              <>
                <div className="space-y-1">
                  <h2 className="font-heading text-lg font-bold text-stone-900 leading-snug">
                    {t.join.stepContact.title}
                  </h2>
                  <p className="text-xs text-stone-500">{t.join.stepContact.subtitle}</p>
                </div>

                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={t.join.stepContact.placeholder}
                  maxLength={160}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-[#003399] select-text"
                />

                <p className="text-[10.5px] text-stone-500 leading-snug">
                  {t.join.stepContact.privacyNote}
                </p>
              </>
            )}

            {error && (
              <p className="text-[11px] font-medium text-[#A81E2A] bg-red-50 border border-red-100 rounded-xl px-3 py-2">
                {error}
              </p>
            )}
          </div>

          {/* Pied de carte : navigation douce Précédent / Suivant ou Envoyer */}
          <div className="px-5 py-3.5 border-t border-stone-100 flex items-center justify-between gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrev}
              disabled={safeIdx === 0}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-semibold text-stone-600 hover:bg-stone-100 disabled:opacity-30 disabled:pointer-events-none transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{t.join.prev}</span>
            </button>

            {safeIdx < steps.length - 1 ? (
              <button
                type="button"
                onClick={goNext}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{t.join.next}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => void handleSubmit()}
                disabled={submitting}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold disabled:opacity-60 transition-colors cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{submitting ? t.join.submitting : t.join.submit}</span>
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
