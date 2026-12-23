import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Crown,
  Globe2,
  Instagram,
  Link2,
  Linkedin,
  Mail,
  ShieldCheck,
  Sparkles,
  UserPlus,
  X,
  Youtube,
} from 'lucide-react';
import { useAuth } from '../../services/authContext';
import { yonyRepository } from '../../domain/repository';
import {
  AffiliationTrack,
  CompetitionRole,
  Nation,
  ParticipationSpace,
} from '../../domain/types';
import {
  PARTICIPATION_SPACE_LABELS,
  SPECIALIST_CATEGORIES,
} from '../../../shared/competitionRules';

interface RegistrationModalProps {
  isOpen?: boolean;
  isPage?: boolean;
  onClose?: () => void;
  onSuccess?: (profileId?: string) => void;
}

const SPACE_OPTIONS: Array<{
  id: ParticipationSpace;
  title: string;
  desc: string;
  defaultRole: CompetitionRole;
}> = [
  {
    id: 'culture',
    title: 'Culture & Patrimoine',
    desc: 'Partager un art, une tradition, une création ou un savoir-faire.',
    defaultRole: 'SPECIALIST',
  },
  {
    id: 'delegation',
    title: 'Délégation (Spécialiste ou Arbitre)',
    desc: 'Représenter officiellement l’une des 16 disciplines ou évaluer les Duos.',
    defaultRole: 'SPECIALIST',
  },
  {
    id: 'sponsors',
    title: 'Sponsor & Mécène',
    desc: 'Soutenir une nation ou des créateurs à travers une organisation.',
    defaultRole: 'ORGANIZATION',
  },
  {
    id: 'projets',
    title: 'Projet à impact',
    desc: 'Présenter une initiative concrète et utile pour le territoire.',
    defaultRole: 'SPECIALIST',
  },
  {
    id: 'admin',
    title: 'Administrateur de nation',
    desc: 'Participer à la gestion et au comité de validation (24 places / nation).',
    defaultRole: 'ANIMATOR',
  },
];

export const RegistrationModal: React.FC<RegistrationModalProps> = ({
  isOpen = true,
  isPage = false,
  onClose,
  onSuccess,
}) => {
  const { register } = useAuth();
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [nations, setNations] = useState<Nation[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [createdProfileId, setCreatedProfileId] = useState<string | undefined>();

  // Step 1
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [city, setCity] = useState('');

  // Step 2
  const [track, setTrack] = useState<AffiliationTrack>('NATION');
  const [nationId, setNationId] = useState('benin');
  const [requestedSpace, setRequestedSpace] = useState<ParticipationSpace>('culture');
  const [requestedRole, setRequestedRole] = useState<CompetitionRole>('SPECIALIST');
  const [categoryId, setCategoryId] = useState('danse');

  // Step 3
  const [bio, setBio] = useState('');
  const [motivation, setMotivation] = useState('');
  const [instagram, setInstagram] = useState('');
  const [tiktok, setTiktok] = useState('');
  const [youtube, setYoutube] = useState('');
  const [linkedin, setLinkedin] = useState('');
  const [website, setWebsite] = useState('');

  useEffect(() => {
    if (!isOpen && !isPage) return;
    yonyRepository
      .getNations('rank')
      .then((list) => {
        setNations(list);
        if (list.length > 0 && !list.some((n) => n.id === nationId)) {
          setNationId(list[0].id);
        }
      })
      .catch(() => {});
  }, [isOpen, isPage]);

  if (!isOpen && !isPage) return null;

  const selectedNation = nations.find((n) => n.id === nationId);

  const handleSpaceChange = (spaceId: ParticipationSpace) => {
    setRequestedSpace(spaceId);
    const opt = SPACE_OPTIONS.find((s) => s.id === spaceId);
    if (opt) setRequestedRole(opt.defaultRole);
  };

  const validateStep1 = () => {
    setError('');
    if (name.trim().length < 2) {
      setError('Indiquez votre nom complet.');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setError('Indiquez une adresse e-mail valide.');
      return false;
    }
    if (password.length < 6) {
      setError('Choisissez un mot de passe d’au moins 6 caractères.');
      return false;
    }
    return true;
  };

  const validateStep3 = () => {
    setError('');
    if (bio.trim().length < 15) {
      setError('Présentez brièvement votre activité (15 caractères minimum).');
      return false;
    }
    if (motivation.trim().length < 15) {
      setError('Expliquez pourquoi vous souhaitez rejoindre les Jeux de Yony (15 caractères minimum).');
      return false;
    }
    return true;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep3()) return;
    setSubmitting(true);
    setError('');
    const result = await register({
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      city: city.trim(),
      track,
      nationId,
      requestedSpace,
      requestedRole,
      categoryId:
        requestedRole === 'SPECIALIST' && requestedSpace !== 'sponsors' ? categoryId : undefined,
      bio: bio.trim(),
      motivation: motivation.trim(),
      socialLinks: {
        instagram: instagram.trim() || undefined,
        tiktok: tiktok.trim() || undefined,
        youtube: youtube.trim() || undefined,
        linkedin: linkedin.trim() || undefined,
        website: website.trim() || undefined,
      },
    });
    setSubmitting(false);
    if (!result.success) {
      setError(result.message || 'Impossible d’enregistrer la candidature.');
      return;
    }
    setCreatedProfileId(result.profileId);
    setStep(4);
  };

  const content = (
    <div
      className={`bg-white text-slate-900 ${
        isPage
          ? 'w-full max-w-2xl mx-auto min-h-screen sm:min-h-0 sm:my-8 sm:rounded-3xl sm:border sm:border-slate-200 sm:shadow-xl'
          : 'w-full max-w-xl max-h-[92vh] rounded-3xl shadow-2xl border border-slate-200'
      } flex flex-col overflow-hidden`}
    >
      {/* En-tête */}
      <div className="px-6 pt-5 pb-4 bg-[#003399] text-white relative shrink-0">
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="absolute right-4 top-4 w-8 h-8 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
        <div className="flex items-center gap-2 text-[#E8B13A] text-[11px] font-bold uppercase tracking-widest mb-1">
          <UserPlus className="w-3.5 h-3.5" />
          Rejoindre Les Jeux de Yony
        </div>
        <h1 className="text-xl sm:text-2xl font-serif font-bold tracking-tight">
          {step === 4 ? 'Candidature enregistrée' : 'Créer mon compte'}
        </h1>
        {step < 4 && (
          <p className="text-xs text-white/80 mt-1">
            Étape {step} sur 3 — Votre page personnelle est créée vide en attendant la validation.
          </p>
        )}
        {step < 4 && (
          <div className="mt-3 flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1 flex-1 rounded-full transition-colors ${
                  s <= step ? 'bg-[#E8B13A]' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Corps */}
      <div className="flex-1 overflow-y-auto px-6 py-5 space-y-5">
        {error && (
          <div className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
            {error}
          </div>
        )}

        {step === 1 && (
          <div className="space-y-4">
            <p className="text-xs text-slate-600 leading-relaxed">
              Tout le monde peut créer un compte avec son adresse e-mail pour soumettre sa
              candidature à une nation ou au Cercle des Amazones.
            </p>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Nom complet *
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Ex. Aïcha Kodjo"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/10"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Adresse e-mail (Gmail ou autre) *
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="vous@gmail.com"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/10"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Mot de passe *
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="6 caractères min."
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/10"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Ville / Pays de résidence
                </label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Ex. Cotonou, Bénin"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399] focus:ring-2 focus:ring-[#003399]/10"
                />
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-5">
            <div>
              <span className="block text-xs font-bold text-slate-700 mb-2">
                Quel parcours souhaitez-vous rejoindre ?
              </span>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setTrack('NATION')}
                  className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    track === 'NATION'
                      ? 'border-[#003399] bg-[#003399]/5'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Globe2
                    className={`w-5 h-5 mb-1.5 ${
                      track === 'NATION' ? 'text-[#003399]' : 'text-slate-400'
                    }`}
                  />
                  <div className="text-sm font-bold text-slate-900">Une Nation</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Représenter un pays parmi les 24 délégations.
                  </div>
                </button>
                <button
                  type="button"
                  onClick={() => setTrack('AMAZONES')}
                  className={`p-3.5 rounded-2xl border-2 text-left transition-all cursor-pointer ${
                    track === 'AMAZONES'
                      ? 'border-[#E8B13A] bg-[#E8B13A]/10'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Crown
                    className={`w-5 h-5 mb-1.5 ${
                      track === 'AMAZONES' ? 'text-[#b58115]' : 'text-slate-400'
                    }`}
                  />
                  <div className="text-sm font-bold text-slate-900">Les Amazones</div>
                  <div className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                    Candidater parmi les 360 ambassadrices.
                  </div>
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                {track === 'AMAZONES'
                  ? 'Nation d’origine ou de cœur'
                  : 'Nation que vous souhaitez représenter *'}
              </label>
              <select
                value={nationId}
                onChange={(e) => setNationId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#003399]"
              >
                {nations.map((n) => (
                  <option key={n.id} value={n.id}>
                    {n.flag} {n.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <span className="block text-xs font-bold text-slate-700 mb-2">
                Dans quel espace souhaitez-vous contribuer ?
              </span>
              <div className="space-y-2">
                {SPACE_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSpaceChange(opt.id)}
                    className={`w-full p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      requestedSpace === opt.id
                        ? 'border-[#003399] bg-[#003399]/5'
                        : 'border-slate-200 hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold text-slate-900">{opt.title}</span>
                      {requestedSpace === opt.id && (
                        <CheckCircle2 className="w-4 h-4 text-[#003399] shrink-0" />
                      )}
                    </div>
                    <p className="text-[11px] text-slate-500 mt-0.5">{opt.desc}</p>
                  </button>
                ))}
              </div>
            </div>

            {requestedSpace === 'delegation' && (
              <div>
                <span className="block text-xs font-bold text-slate-700 mb-1.5">
                  Rôle demandé dans la délégation
                </span>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setRequestedRole('SPECIALIST')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                      requestedRole === 'SPECIALIST'
                        ? 'border-[#003399] bg-[#003399] text-white'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    Spécialiste
                  </button>
                  <button
                    type="button"
                    onClick={() => setRequestedRole('JURY')}
                    className={`py-2 px-3 rounded-xl border text-xs font-bold cursor-pointer ${
                      requestedRole === 'JURY'
                        ? 'border-[#003399] bg-[#003399] text-white'
                        : 'border-slate-200 text-slate-700'
                    }`}
                  >
                    Arbitre / Jury
                  </button>
                </div>
              </div>
            )}

            {requestedRole === 'SPECIALIST' && requestedSpace !== 'sponsors' && (
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1.5">
                  Votre spécialité (16 disciplines officielles)
                </label>
                <select
                  value={categoryId}
                  onChange={(e) => setCategoryId(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm bg-white focus:outline-none focus:border-[#003399]"
                >
                  {SPECIALIST_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.index}. {cat.label}
                    </option>
                  ))}
                </select>
              </div>
            )}
          </div>
        )}

        {step === 3 && (
          <form id="yony-register-form" onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Ce que vous faites (présentation) *
              </label>
              <textarea
                rows={3}
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                placeholder="Décrivez votre métier, votre art, votre organisation ou votre projet..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399] resize-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1.5">
                Pourquoi souhaitez-vous participer et représenter{' '}
                {track === 'AMAZONES'
                  ? 'les Amazones'
                  : selectedNation?.name || 'votre nation'}{' '}
                ? *
              </label>
              <textarea
                rows={3}
                value={motivation}
                onChange={(e) => setMotivation(e.target.value)}
                placeholder="Expliquez vos motivations, vos engagements et ce que vous souhaitez apporter..."
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 text-sm focus:outline-none focus:border-[#003399] resize-none"
              />
            </div>

            <div className="pt-1 border-t border-slate-100 space-y-2.5">
              <div className="text-xs font-bold text-slate-700">
                Vos réseaux sociaux (liens optionnels)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <div className="relative">
                  <Instagram className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={instagram}
                    onChange={(e) => setInstagram(e.target.value)}
                    placeholder="instagram.com/votrecompte"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#003399]"
                  />
                </div>
                <div className="relative">
                  <Sparkles className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={tiktok}
                    onChange={(e) => setTiktok(e.target.value)}
                    placeholder="tiktok.com/@votrecompte"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#003399]"
                  />
                </div>
                <div className="relative">
                  <Youtube className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={youtube}
                    onChange={(e) => setYoutube(e.target.value)}
                    placeholder="youtube.com/@votrechaine"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#003399]"
                  />
                </div>
                <div className="relative">
                  <Linkedin className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={linkedin}
                    onChange={(e) => setLinkedin(e.target.value)}
                    placeholder="linkedin.com/in/votreprofil"
                    className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#003399]"
                  />
                </div>
              </div>
              <div className="relative">
                <Link2 className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={website}
                  onChange={(e) => setWebsite(e.target.value)}
                  placeholder="Site web ou portfolio (ex. monsite.org)"
                  className="w-full pl-9 pr-3 py-2 rounded-xl border border-slate-200 text-xs focus:outline-none focus:border-[#003399]"
                />
              </div>
            </div>

            <div className="p-3 rounded-xl bg-slate-50 border border-slate-200 flex items-start gap-2.5 text-[11px] text-slate-600 leading-relaxed">
              <ShieldCheck className="w-4 h-4 text-[#003399] shrink-0 mt-0.5" />
              <span>
                À l’étape suivante, votre demande pour{' '}
                <strong>
                  {track === 'AMAZONES'
                    ? 'les 360 Amazones'
                    : `${selectedNation?.flag || ''} ${selectedNation?.name || ''}`}
                </strong>{' '}
                ({PARTICIPATION_SPACE_LABELS[requestedSpace]}) sera transmise pour validation à
                l’administration. Votre page personnelle démarrera vide sans contenu imposé.
              </span>
            </div>
          </form>
        )}

        {step === 4 && (
          <div className="py-4 text-center space-y-4">
            <div className="w-14 h-14 mx-auto rounded-full bg-emerald-50 border border-emerald-200 flex items-center justify-center">
              <CheckCircle2 className="w-8 h-8 text-emerald-600" />
            </div>
            <div>
              <h2 className="text-lg font-serif font-bold text-slate-900">
                Merci {name.trim()} !
              </h2>
              <p className="text-xs text-slate-600 mt-1.5 max-w-md mx-auto leading-relaxed">
                Votre compte et votre page personnelle (actuellement vide) sont créés avec le
                statut <strong>En attente de validation</strong>.
              </p>
            </div>
            <div className="text-left p-4 rounded-2xl bg-[#003399]/5 border border-[#003399]/15 space-y-2 text-xs text-slate-700">
              <div className="flex items-center gap-2 font-bold text-[#003399]">
                <Mail className="w-4 h-4" />
                Notification envoyée à l’administration
              </div>
              <p className="text-[11px] text-slate-600 leading-relaxed">
                Une alerte e-mail a été enregistrée pour l’administrateur principal afin qu’il
                examine votre profil depuis le panneau d’administration. Un accusé de réception a
                également été généré pour <strong>{email}</strong>.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-2">
              <button
                type="button"
                onClick={() => onSuccess?.(createdProfileId)}
                className="px-5 py-2.5 rounded-full bg-[#003399] hover:bg-[#00287a] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Voir ma page personnelle
              </button>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  className="px-5 py-2.5 rounded-full border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-bold transition-colors cursor-pointer"
                >
                  Fermer
                </button>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Pied de navigation */}
      {step < 4 && (
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-3 shrink-0">
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setError('');
                setStep((prev) => (prev > 1 ? ((prev - 1) as 1 | 2 | 3) : 1));
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-slate-300 text-xs font-bold text-slate-700 hover:bg-white cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Retour
            </button>
          ) : (
            <span className="text-[11px] text-slate-400">Validation par l’administration</span>
          )}

          {step === 1 && (
            <button
              type="button"
              onClick={() => validateStep1() && setStep(2)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#003399] hover:bg-[#00287a] text-white text-xs font-bold cursor-pointer"
            >
              Continuer
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          {step === 2 && (
            <button
              type="button"
              onClick={() => setStep(3)}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#003399] hover:bg-[#00287a] text-white text-xs font-bold cursor-pointer"
            >
              Continuer
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
          {step === 3 && (
            <button
              type="submit"
              form="yony-register-form"
              disabled={submitting}
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E8B13A] hover:bg-[#d8a129] text-slate-900 text-xs font-bold cursor-pointer disabled:opacity-60"
            >
              {submitting ? 'Enregistrement...' : 'Envoyer ma candidature'}
              <CheckCircle2 className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      )}
    </div>
  );

  if (isPage) {
    return <div className="min-h-screen bg-[#F5F7FB] pb-20 sm:px-4">{content}</div>;
  }

  return (
    <div
      className="fixed inset-0 z-[120] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4"
      onClick={onClose}
    >
      <div onClick={(e) => e.stopPropagation()}>{content}</div>
    </div>
  );
};
