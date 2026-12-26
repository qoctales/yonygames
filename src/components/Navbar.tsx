import React, { useEffect, useRef, useState } from 'react';
import { Globe } from 'lucide-react';
import { ViewScreen } from '../types';
import { SUPPORTED_LANGS, useI18n } from '../i18n/i18nContext';

interface NavbarProps {
  currentScreen: ViewScreen;
  onNavigate: (screen: ViewScreen) => void;
  onOpenAuth?: (mode: 'login' | 'register') => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentScreen,
  onNavigate,
}) => {
  const { lang, setLang, t } = useI18n();
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!langMenuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [langMenuOpen]);

  if (currentScreen.type === 'video_player') {
    return null;
  }

  const isVisionActive = currentScreen.type === 'vision';
  const isJoinActive = currentScreen.type === 'join';

  return (
    <header className="shrink-0 z-40 w-full select-none bg-[#FFFFFF] border-b border-stone-100">
      <div className="w-full max-w-6xl mx-auto px-3 sm:px-6 py-2 sm:py-2.5 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-3 gap-y-1.5">
        {/* Logo officiel complet Yony Games aligné en haut à gauche */}
        <button
          type="button"
          onClick={() => onNavigate({ type: 'vision' })}
          className="order-1 flex items-center cursor-pointer group select-none shrink-0"
          id="nav-logo"
          title="Les Jeux de Yony"
          aria-label={t.nav.homeAria}
        >
          <img
            src="/Yony_Games_Complet.svg"
            alt="Yony Games"
            referrerPolicy="no-referrer"
            className="h-7 sm:h-9 w-auto object-contain group-hover:opacity-85 transition-opacity"
          />
        </button>

        {/* Zone centrale contextuelle selon l'onglet actif */}
        <div
          id="yony-header-center"
          className="order-3 md:order-2 w-full md:w-auto md:flex-1 min-w-0 flex items-center justify-center max-md:pt-1 max-md:pb-0.5 empty:hidden"
        />

        {/* Vitrine épurée : Vision + Rejoindre + sélecteur discret FR/EN/ES/PT */}
        <div className="order-2 md:order-3 flex items-center justify-end gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate({ type: 'vision' })}
            aria-current={isVisionActive ? 'page' : undefined}
            className={`px-2.5 sm:px-3 py-1 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
              isVisionActive
                ? 'bg-[#003399] text-white shadow-xs'
                : 'text-stone-700 hover:text-[#003399] hover:bg-stone-50'
            }`}
          >
            {t.nav.vision}
          </button>

          <button
            type="button"
            onClick={() =>
              onNavigate({ type: 'join', returnTo: currentScreen })
            }
            aria-current={isJoinActive ? 'page' : undefined}
            className={`inline-flex items-center justify-center px-2.5 sm:px-3 py-1 rounded-xl text-[11px] transition-colors cursor-pointer ${
              isJoinActive
                ? 'bg-[#003399] text-white font-semibold shadow-xs'
                : 'bg-white hover:bg-stone-50 border border-stone-300 hover:border-stone-400 font-bold'
            }`}
          >
            {isJoinActive ? (
              <span>{t.nav.join}</span>
            ) : (
              <span className="bg-clip-text text-transparent bg-[linear-gradient(90deg,#A81E2A_0%,#D2492B_28%,#D98826_55%,#2D86C4_82%,#0B4FA8_100%)]">
                {t.nav.join}
              </span>
            )}
          </button>

          {/* Sélecteur de langue minimaliste */}
          <div className="relative" ref={langRef}>
            <button
              type="button"
              onClick={() => setLangMenuOpen((o) => !o)}
              className="inline-flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-xl text-[10.5px] font-semibold text-stone-500 hover:text-[#003399] hover:bg-stone-100/80 transition-colors cursor-pointer uppercase"
              aria-label="Language"
              aria-expanded={langMenuOpen}
            >
              <Globe className="w-3.5 h-3.5 shrink-0" strokeWidth={1.75} />
              <span>{lang}</span>
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-1.5 w-20 rounded-2xl bg-white border border-stone-200 shadow-lg py-1 z-50">
                {SUPPORTED_LANGS.map((option) => (
                  <button
                    key={option.code}
                    type="button"
                    onClick={() => {
                      setLang(option.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full px-3 py-1.5 text-left text-[11px] font-semibold transition-colors cursor-pointer ${
                      lang === option.code
                        ? 'text-[#003399] bg-[#003399]/[0.06]'
                        : 'text-stone-700 hover:bg-stone-50'
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
