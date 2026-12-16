import React from 'react';
import { UserCheck, LogIn } from 'lucide-react';
import { ViewScreen } from '../types';
import { useAuth } from '../services/authContext';
import { ROLE_LABELS } from '../../shared/competitionRules';

interface NavbarProps {
  currentScreen: ViewScreen;
  onNavigate: (screen: ViewScreen) => void;
  onOpenAuth?: (mode: 'login' | 'register') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
  onOpenAuth,
}) => {
  const { competitionActor } = useAuth();

  if (currentScreen.type === 'video_player') {
    return null;
  }

  return (
    <header className="shrink-0 z-40 w-full select-none bg-[#FFFFFF] border-b border-stone-200/70">
      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-3 gap-y-2">
        {/* Logo officiel YonyGames aligné en haut à gauche */}
        <button
          type="button"
          onClick={() => onNavigate({ type: 'nations' })}
          className="order-1 flex items-center cursor-pointer group select-none shrink-0"
          id="nav-logo"
          title="Les Jeux de Yony"
          aria-label="Les Jeux de Yony — Accueil"
        >
          <img
            src="/YonyGames_final.svg"
            alt="Les Jeux de Yony"
            referrerPolicy="no-referrer"
            className="h-6 sm:h-7 w-auto object-contain group-hover:opacity-85 transition-opacity"
          />
        </button>

        {/* Zone centrale contextuelle selon l'onglet actif */}
        <div
          id="yony-header-center"
          className="order-3 md:order-2 w-full md:w-auto md:flex-1 min-w-0 flex items-center justify-center empty:hidden"
        />

        {/* Accès discret Compte à droite */}
        <div className="order-2 md:order-3 flex items-center justify-end shrink-0">
          {competitionActor ? (
            <button
              type="button"
              onClick={() => onNavigate({ type: 'profile' })}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#FAFAF9] hover:bg-[#003399]/5 border border-stone-200 text-stone-800 text-[11px] font-semibold transition-colors cursor-pointer"
              title={`${competitionActor.name} (${ROLE_LABELS[competitionActor.role]})`}
            >
              <UserCheck className="w-3.5 h-3.5 text-[#003399] shrink-0" />
              <span className="truncate hidden sm:inline">
                {competitionActor.firstName}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={() => onOpenAuth?.('login')}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-[11px] font-semibold transition-colors cursor-pointer"
              title="Se connecter ou choisir un rôle d'essai"
            >
              <LogIn className="w-3.5 h-3.5 text-[#E8B13A] shrink-0" />
              <span className="hidden sm:inline">Connexion</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
