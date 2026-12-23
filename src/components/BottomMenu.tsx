import React from 'react';
import { ViewScreen } from '../types';
import {
  AmazonesCrownIcon,
  DuosIntersectingCirclesIcon,
  NationsGlobeIcon,
  VoyageEggIcon,
} from './YonywoodBrandIcons';

import { useI18n } from '../i18n/i18nContext';

interface BottomMenuProps {
  currentScreen: ViewScreen;
  onNavigate: (screen: ViewScreen) => void;
}

export const BottomMenu: React.FC<BottomMenuProps> = ({ currentScreen, onNavigate }) => {
  const { t } = useI18n();

  if (currentScreen.type === 'video_player') {
    return null;
  }

  const isNationsActive =
    currentScreen.type === 'nations' ||
    currentScreen.type === 'ranking' ||
    currentScreen.type === 'nation_profile' ||
    currentScreen.type === 'focus' ||
    currentScreen.type === 'enterprise';

  const isDuosActive =
    currentScreen.type === 'duo_feed' ||
    currentScreen.type === 'duo_detail' ||
    currentScreen.type === 'landing' ||
    currentScreen.type === 'home';

  const isAmazonesActive = currentScreen.type === 'amazones';

  const isVoyageActive =
    currentScreen.type === 'voyage' ||
    currentScreen.type === 'voyage_destination';

  const menuItems = [
    {
      id: 'nations',
      label: t.nav.nations,
      icon: NationsGlobeIcon,
      isActive: isNationsActive,
      onClick: () => onNavigate({ type: 'nations' }),
      screenId: 'menu-item-nations',
    },
    {
      id: 'duos',
      label: t.nav.duos,
      icon: DuosIntersectingCirclesIcon,
      isActive: isDuosActive,
      onClick: () => onNavigate({ type: 'duo_feed' }),
      screenId: 'menu-item-duos',
    },
    {
      id: 'amazones',
      label: t.nav.amazones,
      icon: AmazonesCrownIcon,
      isActive: isAmazonesActive,
      onClick: () => onNavigate({ type: 'amazones' }),
      screenId: 'menu-item-amazones',
    },
    {
      id: 'voyage',
      label: t.nav.voyage,
      icon: VoyageEggIcon,
      isActive: isVoyageActive,
      onClick: () => onNavigate({ type: 'voyage' }),
      screenId: 'menu-item-voyage',
    },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 pointer-events-none pb-3 sm:pb-5 px-2 sm:px-6">
      <nav
        id="yonywood-main-menu"
        aria-label="Navigation principale Les Jeux de Yony"
        className="pointer-events-auto max-w-[380px] sm:max-w-[420px] mx-auto bg-white/95 border border-stone-200/90 rounded-full shadow-2xl shadow-stone-900/10 px-2 sm:px-3 py-1 sm:py-1.5 flex items-center justify-between gap-1"
      >
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={item.onClick}
              id={item.screenId}
              title={item.label}
              className={`relative flex-1 min-w-0 flex flex-col items-center justify-center px-1 sm:px-2 py-0.5 sm:py-1 rounded-full transition-colors duration-200 group cursor-pointer ${
                item.isActive ? 'text-[#003399]' : 'text-stone-500 hover:text-stone-900'
              }`}
            >
              <div
                className={`w-8 h-8 sm:w-10 sm:h-10 aspect-square shrink-0 rounded-full flex items-center justify-center transition-colors duration-200 ${
                  item.isActive
                    ? 'bg-transparent'
                    : 'bg-transparent text-stone-600 group-hover:bg-stone-100/80'
                }`}
              >
                <Icon
                  isActive={item.isActive}
                  className="w-5 h-5 sm:w-5.5 sm:h-5.5 shrink-0"
                  strokeWidth={1.75}
                />
              </div>

              <span
                className={`text-[9.5px] sm:text-[10.5px] leading-tight tracking-tight mt-0.5 sm:mt-1 whitespace-nowrap text-center ${
                  item.isActive
                    ? 'text-[#003399] font-semibold'
                    : 'text-stone-500 font-normal'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
};
