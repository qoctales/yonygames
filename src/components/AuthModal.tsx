import React, { useEffect, useState } from 'react';
import {
  X,
  Mail,
  Lock,
  ArrowRight,
  AlertCircle,
  ShieldCheck,
  UserPlus,
  KeyRound,
} from 'lucide-react';
import { useAuth } from '../services/authContext';
import { DemoAccountOption, yonyRepository } from '../domain/repository';
import { ROLE_LABELS, CompetitionRole } from '../../shared/competitionRules';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialMode?: 'login' | 'register';
  onSuccess?: () => void;
  onOpenFullRegister?: () => void;
  onOpenAdminClaim?: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({
  isOpen,
  onClose,
  initialMode = 'login',
  onSuccess,
  onOpenFullRegister,
  onOpenAdminClaim,
}) => {
  const { login } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [demoAccounts, setDemoAccounts] = useState<DemoAccountOption[]>([]);
  const [needsAdminClaim, setNeedsAdminClaim] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    if (initialMode === 'register' && onOpenFullRegister) {
      onClose();
      onOpenFullRegister();
      return;
    }
    yonyRepository
      .getDemoAccounts()
      .then(setDemoAccounts)
      .catch(() => setDemoAccounts([]));
    yonyRepository
      .getAdminStatus()
      .then((st) => setNeedsAdminClaim(st.needsClaim))
      .catch(() => {});
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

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
    if (!email.trim() || !password) {
      setError('Adresse e-mail et mot de passe requis.');
      return;
    }
    setIsLoading(true);
    try {
      const res = await login(email, password);
      if (res.success) {
        onSuccess?.();
        onClose();
      } else {
        setError(res.message || 'Identifiants invalides.');
      }
    } catch {
      setError('Une erreur est survenue lors de la connexion.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/50 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[360px] bg-white border border-stone-200 rounded-3xl shadow-[0_18px_48px_rgba(15,23,42,0.24)] overflow-hidden text-[#1C1917] my-auto max-h-[92dvh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative px-6 pt-5 pb-4 border-b border-stone-100 shrink-0">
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
            Se connecter
          </h3>
          <p className="text-xs text-stone-500 mt-1">
            Accédez à votre page personnelle ou candidatez pour représenter une nation.
          </p>
        </div>

        <div className="px-6 py-4 space-y-4 overflow-y-auto">
          {error && (
            <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-3">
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
                  placeholder="vous@gmail.com"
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
              <span>Se connecter</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Bouton principal vers le formulaire complet de création de compte */}
          {onOpenFullRegister && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenFullRegister();
              }}
              className="w-full py-2.5 px-4 rounded-xl bg-[#E8B13A]/15 hover:bg-[#E8B13A]/25 border border-[#E8B13A]/50 text-[#6e4c05] text-xs font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Créer un compte (Nation ou Amazones)</span>
            </button>
          )}

          {needsAdminClaim && onOpenAdminClaim && (
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAdminClaim();
              }}
              className="w-full py-2 px-3 rounded-xl bg-stone-50 hover:bg-stone-100 border border-stone-200 text-stone-700 text-[11px] font-semibold flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5 text-[#003399]" />
              <span>Activer le compte administrateur principal</span>
            </button>
          )}

          {demoAccounts.length > 0 && (
            <div className="pt-3 border-t border-stone-200 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500 flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#003399]" />
                  Comptes de démonstration
                </span>
              </div>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto pr-0.5">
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
