import React from 'react';
import { Globe2, Shield, User } from 'lucide-react';
import { ViewScreen } from '../types';
import { DuocumentairesTvIcon } from './YonywoodBrandIcons';

interface BottomMenuProps {
  currentScreen: ViewScreen;
  onNavigate: (screen: ViewScreen) => void;
}

export const BottomMenu: React.FC<BottomMenuProps> = ({ currentScreen, onNavigate }) => {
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

  const isProfileActive =
    currentScreen.type === 'profile' ||
    currentScreen.type === 'protagonist_profile' ||
    currentScreen.type === 'organization_profile' ||
    currentScreen.type === 'settings' ||
    currentScreen.type === 'submit_story' ||
    currentScreen.type === 'admin_dashboard';

  const menuItems = [
    {
      id: 'nations',
      label: 'Nations',
      icon: Globe2,
      isActive: isNationsActive,
      onClick: () => onNavigate({ type: 'nations' }),
      screenId: 'menu-item-nations',
    },
    {
      id: 'duos',
      label: 'Duos',
      icon: DuocumentairesTvIcon,
      isActive: isDuosActive,
      onClick: () => onNavigate({ type: 'duo_feed' }),
      screenId: 'menu-item-duos',
    },
    {
      id: 'amazones',
      label: 'Amazones',
      icon: Shield,
      isActive: isAmazonesActive,
      onClick: () => onNavigate({ type: 'amazones' }),
      screenId: 'menu-item-amazones',
    },
    {
      id: 'profile',
      label: 'Profil',
      icon: User,
      isActive: isProfileActive,
      onClick: () => onNavigate({ type: 'profile' }),
      screenId: 'menu-item-profile',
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
          const Icon = item.icon as any;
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
                className={`w-8 h-8 sm:w-10 sm:h-10 aspect-square shrink-0 rounded-full flex items-center justify-center transition-all duration-200 ${
                  item.isActive
                    ? 'bg-[#003399] text-[#E8B13A] shadow-sm'
                    : 'bg-transparent text-stone-600 group-hover:bg-stone-100/80'
                }`}
              >
                {item.id === 'duos' ? (
                  <DuocumentairesTvIcon
                    className="w-4.5 h-4.5 sm:w-5 sm:h-5 shrink-0"
                    strokeWidth={1.75}
                    isActive={item.isActive}
                  />
                ) : (
                  <Icon
                    className="w-4.5 h-4.5 sm:w-5 sm:h-5 shrink-0"
                    strokeWidth={1.75}
                  />
                )}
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
