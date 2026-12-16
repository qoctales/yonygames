import React, { useEffect, useState } from 'react';
import {
  X,
  Mail,
  Lock,
  User,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../services/authContext';
import { DemoAccountOption, yonyRepository } from '../domain/repository';
import { ROLE_LABELS, CompetitionRole } from '../../shared/competitionRules';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
  onSuccess?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
  onSuccess,
}) => {
  const { login, register } = useAuth();
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [nationId, setNationId] = useState('benin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [demoAccounts, setDemoAccounts] = useState<DemoAccountOption[]>([]);

  useEffect(() => {
    if (!isOpen) return;
    yonyRepository
      .getDemoAccounts()
      .then(setDemoAccounts)
      .catch(() => setDemoAccounts([]));
  }, [isOpen]);

  if (!isOpen) return null;

  // Connexion par compte de démonstration via véritable vérification mot de passe côté serveur
  const handleDemoAccountLogin = async (accountEmail: string) => {
    setError(null);
    setIsLoading(true);
    try {
      const res = await login(accountEmail, 'yony2026');
      if (res.success) {
        onSuccess?.();
        onClose();
      } else {
        setError(res.message || 'Impossible d’activer ce profil.');
      }
    } catch {
      setError('Erreur réseau lors de l’authentification.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);

    try {
      if (mode === 'login') {
        if (!email.trim() || !password) {
          setError('Adresse e-mail et mot de passe requis.');
          setIsLoading(false);
          return;
        }
        const res = await login(email, password);
        if (res.success) {
          onSuccess?.();
          onClose();
        } else {
          setError(res.message || 'Identifiants invalides.');
        }
      } else {
        if (!email.trim() || !name.trim() || password.length < 4) {
          setError('Nom, e-mail et mot de passe (4 caractères min.) requis.');
          setIsLoading(false);
          return;
        }
        const res = await register({
          name: name.trim(),
          email: email.trim(),
          password,
          nationId,
          accountType: 'INDIVIDUAL',
        });
        if (res.success) {
          onSuccess?.();
          onClose();
        } else {
          setError(res.message || 'Erreur lors de la création du compte.');
        }
      }
    } catch {
      setError('Une erreur est survenue lors de la connexion.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-transparent overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-[min(calc(100vw-64px),290px)] max-w-[228px] sm:max-w-[270px] md:max-w-[290px] bg-white border border-stone-200 rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] overflow-hidden text-[#1C1917] my-auto max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative px-6 pt-5 pb-3 border-b border-stone-100 shrink-0">
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 rounded-full bg-stone-100 hover:bg-stone-200 text-stone-600 flex items-center justify-center cursor-pointer"
            aria-label="Fermer"
          >
            <X className="w-4 h-4" />
          </button>

          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#003399]">
            Les Jeux de Yony
          </p>
          <h3 className="text-xl font-heading font-semibold text-stone-900 mt-0.5">
            {mode === 'login' ? 'Accès accrédité & Public' : 'Rejoindre le public'}
          </h3>

          <div className="flex items-center p-1 bg-stone-100 rounded-xl mt-3 border border-stone-200">
            <button
              type="button"
              onClick={() => {
                setMode('login');
                setError(null);
              }}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                mode === 'login'
                  ? 'bg-[#003399] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Se connecter
            </button>
            <button
              type="button"
              onClick={() => {
                setMode('register');
                setError(null);
              }}
              className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-all cursor-pointer ${
                mode === 'register'
                  ? 'bg-[#003399] text-white shadow-xs'
                  : 'text-stone-600 hover:text-stone-900'
              }`}
            >
              Créer un compte
            </button>
          </div>
        </div>

        <div className="px-6 py-4 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
            {mode === 'register' && (
              <>
                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    Nom complet
                  </label>
                  <div className="relative">
                    <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Ex : Awa Kéïta"
                      className="w-full h-10 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-300 focus:border-[#003399] focus:bg-white text-xs outline-none"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-stone-700 mb-1">
                    Nation suivie
                  </label>
                  <select
                    value={nationId}
                    onChange={(e) => setNationId(e.target.value)}
                    className="w-full h-10 px-3 rounded-xl bg-stone-50 border border-stone-300 focus:border-[#003399] text-xs outline-none"
                  >
                    <option value="benin">Bénin</option>
                    <option value="france">France</option>
                    <option value="senegal">Sénégal</option>
                    <option value="japon">Japon</option>
                    <option value="perou">Pérou</option>
                    <option value="bresil">Brésil</option>
                    <option value="maroc">Maroc</option>
                    <option value="cote-divoire">Côte d’Ivoire</option>
                    <option value="canada">Canada</option>
                    <option value="inde">Inde</option>
                    <option value="ghana">Ghana</option>
                    <option value="italie">Italie</option>
                  </select>
                </div>
              </>
            )}

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Adresse e-mail
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nom@jeuxdeyony.org"
                  className="w-full h-10 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-300 focus:border-[#003399] focus:bg-white text-xs outline-none"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-stone-700 mb-1">
                Mot de passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full h-10 pl-10 pr-3 rounded-xl bg-stone-50 border border-stone-300 focus:border-[#003399] focus:bg-white text-xs outline-none"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full h-10 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer disabled:opacity-50"
            >
              <span>{mode === 'login' ? 'Se connecter' : 'Créer un compte public'}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {mode === 'login' && demoAccounts.length > 0 && (
            <div className="pt-3 border-t border-stone-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#003399]" />
                  Comptes d’essai vérifiés par le serveur
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1.5">
                {demoAccounts.map((acc) => {
                  const roleLabel =
                    ROLE_LABELS[acc.role as CompetitionRole] || acc.role;
                  return (
                    <button
                      key={acc.email}
                      type="button"
                      disabled={isLoading}
                      onClick={() => handleDemoAccountLogin(acc.email)}
                      className="w-full px-3 py-2 rounded-xl border border-stone-200 hover:border-[#003399] hover:bg-[#003399]/5 text-left transition-colors cursor-pointer flex items-center justify-between gap-2"
                    >
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-stone-900 truncate">
                          {acc.label}
                        </p>
                        <p className="text-[11px] text-stone-500 truncate">
                          {roleLabel} · {acc.nationName}
                        </p>
                      </div>
                      <span
                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-md shrink-0 ${
                          acc.status === 'ACTIVE'
                            ? 'bg-[#003399]/10 text-[#003399]'
                            : 'bg-stone-200 text-stone-600'
                        }`}
                      >
                        {acc.status === 'ACTIVE' ? 'Actif' : 'Inactif'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
