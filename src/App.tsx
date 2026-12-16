import React, { useState, useEffect, Suspense } from 'react';
import { ViewScreen } from './types';
import { BottomMenu } from './components/BottomMenu';
import { Navbar } from './components/Navbar';
import { AuthModal } from './components/AuthModal';
import { ChunkErrorBoundary } from './components/ChunkErrorBoundary';
import { lazyWithRetry } from './utils/lazyWithRetry';
import { io } from 'socket.io-client';

const loadNationsCarouselScreen = () =>
  import('./components/yony/NationsCarouselScreen').then((m) => ({
    default: m.NationsCarouselScreen,
  }));
const loadAmazonesCarouselScreen = () =>
  import('./components/yony/AmazonesCarouselScreen').then((m) => ({
    default: m.AmazonesCarouselScreen,
  }));
const loadNationProfileScreen = () =>
  import('./components/yony/NationProfileScreen').then((m) => ({
    default: m.NationProfileScreen,
  }));
const loadIndividualProfileScreen = () =>
  import('./components/yony/IndividualProfileScreen').then((m) => ({
    default: m.IndividualProfileScreen,
  }));
const loadOrganizationProfileScreen = () =>
  import('./components/yony/OrganizationProfileScreen').then((m) => ({
    default: m.OrganizationProfileScreen,
  }));
const loadDuoFeedScreen = () =>
  import('./components/DuoFeedScreen').then((m) => ({ default: m.DuoFeedScreen }));
const loadSubmitStoryScreen = () =>
  import('./components/SubmitStoryScreen').then((m) => ({ default: m.SubmitStoryScreen }));
const loadVideoPlayerScreen = () =>
  import('./components/VideoPlayerScreen').then((m) => ({ default: m.VideoPlayerScreen }));
const loadSettingsScreen = () =>
  import('./components/SettingsScreen').then((m) => ({ default: m.SettingsScreen }));
const loadNotificationsScreen = () =>
  import('./components/yony/NotificationsScreen').then((m) => ({
    default: m.NotificationsScreen,
  }));
const loadAdminDashboard = () =>
  import('./components/AdminDashboard').then((m) => ({ default: m.AdminDashboard }));

const NationsCarouselScreen = lazyWithRetry(loadNationsCarouselScreen);
const AmazonesCarouselScreen = lazyWithRetry(loadAmazonesCarouselScreen);
const NationProfileScreen = lazyWithRetry(loadNationProfileScreen);
const IndividualProfileScreen = lazyWithRetry(loadIndividualProfileScreen);
const OrganizationProfileScreen = lazyWithRetry(loadOrganizationProfileScreen);
const DuoFeedScreen = lazyWithRetry(loadDuoFeedScreen);
const SubmitStoryScreen = lazyWithRetry(loadSubmitStoryScreen);
const VideoPlayerScreen = lazyWithRetry(loadVideoPlayerScreen);
const SettingsScreen = lazyWithRetry(loadSettingsScreen);
const NotificationsScreen = lazyWithRetry(loadNotificationsScreen);
const AdminDashboard = lazyWithRetry(loadAdminDashboard);

const resolveScreenFromPath = (): { screen: ViewScreen | null } => {
  if (typeof window === 'undefined') return { screen: null };
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');

  if (
    path === '' ||
    path === '/nations' ||
    path === '/classement' ||
    path === '/ranking' ||
    path === '/focus' ||
    path === '/entreprises'
  ) {
    return { screen: { type: 'nations', mode: 'ranking' } };
  }
  if (path === '/duos' || path === '/dialogue' || path === '/dialogues') {
    return { screen: { type: 'duo_feed' } };
  }
  if (path === '/amazones') {
    return { screen: { type: 'amazones' } };
  }
  if (path === '/profil' || path === '/portrait') {
    return { screen: { type: 'profile' } };
  }
  if (path === '/notifications') {
    return { screen: { type: 'notifications' } };
  }
  if (path.startsWith('/nation/')) {
    const nationId = path.replace('/nation/', '').trim();
    if (nationId) return { screen: { type: 'nation_profile', nationId } };
  }
  if (path.startsWith('/organisation/')) {
    const orgId = path.replace('/organisation/', '').trim();
    if (orgId) return { screen: { type: 'organization_profile', organizationId: orgId } };
  }
  if (path === '/studio') {
    return { screen: { type: 'submit_story' } };
  }
  return { screen: null };
};

const getScreenRouteInfo = (screen: ViewScreen): { path: string; title: string } => {
  switch (screen.type) {
    case 'nations':
    case 'focus':
    case 'enterprise':
      return { path: '/nations', title: 'Nations — Les Jeux de Yony' };
    case 'ranking':
      return { path: '/classement', title: 'Classement — Les Jeux de Yony' };
    case 'duo_feed':
    case 'duo_detail':
    case 'landing':
    case 'home':
      return { path: '/duos', title: 'Duos — Les Jeux de Yony' };
    case 'amazones':
      return { path: '/amazones', title: '360 Amazones — Les Jeux de Yony' };
    case 'nation_profile':
      return {
        path: `/nation/${screen.nationId}`,
        title: `Délégation ${screen.nationId} — Les Jeux de Yony`,
      };
    case 'organization_profile':
      return {
        path: `/organisation/${screen.organizationId}`,
        title: `Organisation — Les Jeux de Yony`,
      };
    case 'notifications':
      return { path: '/notifications', title: 'Notifications — Les Jeux de Yony' };
    case 'profile':
    case 'protagonist_profile':
    case 'settings':
      return { path: '/profil', title: 'Profil — Les Jeux de Yony' };
    case 'submit_story':
      return { path: '/studio', title: 'Studio — Les Jeux de Yony' };
    default:
      return { path: '/nations', title: 'Les Jeux de Yony' };
  }
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ViewScreen>(() => {
    const fromPath = resolveScreenFromPath();
    if (fromPath.screen) return fromPath.screen;
    return { type: 'nations' };
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [language, setLanguage] = useState<string>(() => {
    if (typeof window === 'undefined') return 'fr';
    return localStorage.getItem('yony_language') || 'fr';
  });

  useEffect(() => {
    const handlePopState = () => {
      const { screen } = resolveScreenFromPath();
      if (screen) setCurrentScreen(screen);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const { path, title } = getScreenRouteInfo(currentScreen);
    document.title = title;
    if (typeof window !== 'undefined') {
      const currentPath = window.location.pathname.toLowerCase().replace(/\/+$/, '');
      if (currentPath !== path) {
        window.history.pushState({ screen: currentScreen }, '', path + window.location.search);
      }
    }
  }, [currentScreen]);

  // Socket.IO connection sans stockage de jeton en localStorage
  useEffect(() => {
    const socketEndpoint =
      import.meta.env.VITE_API_BASE_URL ||
      (typeof window !== 'undefined' ? window.location.origin : '');
    const socket = io(socketEndpoint, {
      path: '/socket.io',
      reconnectionAttempts: 3,
      timeout: 5000,
    });
    return () => {
      socket.disconnect();
    };
  }, []);

  // Préchargement séquentiel discret des 5 écrans principaux au repos
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const navConn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    if (
      navConn?.saveData ||
      navConn?.effectiveType === 'slow-2g' ||
      navConn?.effectiveType === '2g'
    ) {
      return;
    }

    let cancelled = false;
    const preloadSequential = async () => {
      const loaders = [
        loadNationsCarouselScreen,
        loadDuoFeedScreen,
        loadAmazonesCarouselScreen,
        loadIndividualProfileScreen,
      ];
      for (const load of loaders) {
        if (cancelled) break;
        await load().catch(() => {});
      }
    };

    const win = window as Window & {
      requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
      cancelIdleCallback?: (id: number) => void;
    };

    if (typeof win.requestIdleCallback === 'function') {
      const idleId = win.requestIdleCallback(() => void preloadSequential(), { timeout: 2500 });
      return () => {
        cancelled = true;
        win.cancelIdleCallback?.(idleId);
      };
    }

    const timerId = window.setTimeout(() => void preloadSequential(), 1200);
    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, []);

  const isVideoPlayer = currentScreen.type === 'video_player';

  return (
      <div
        className={`h-[100dvh] max-h-[100dvh] w-full overflow-hidden flex flex-col font-sans antialiased selection:bg-[#E8B13A]/25 selection:text-[#1C1917] relative ${
          isVideoPlayer ? 'bg-[#05102E] text-white' : 'bg-[#FFFFFF] text-[#1C1917]'
        }`}
      >
        {!isVideoPlayer && (
          <Navbar
            currentScreen={currentScreen}
            onNavigate={setCurrentScreen}
            onOpenAuth={(mode) => {
              setAuthMode(mode);
              setAuthModalOpen(true);
            }}
          />
        )}

        <main className="flex-1 min-h-0 relative z-10 overflow-hidden flex flex-col">
          <ChunkErrorBoundary resetKey={currentScreen.type}>
            <Suspense
              fallback={
                <div
                  className={`w-full h-full ${
                    isVideoPlayer ? 'bg-[#05102E]' : 'bg-[#FFFFFF]'
                  }`}
                />
              }
            >
            {(currentScreen.type === 'nations' ||
              currentScreen.type === 'ranking' ||
              currentScreen.type === 'focus' ||
              currentScreen.type === 'enterprise') && (
              <NationsCarouselScreen
                onNavigate={setCurrentScreen}
                initialMode={
                  currentScreen.type === 'nations' && currentScreen.mode
                    ? currentScreen.mode
                    : 'ranking'
                }
                initialNationId={
                  currentScreen.type === 'nations'
                    ? currentScreen.selectedNationId
                    : undefined
                }
              />
            )}

            {currentScreen.type === 'amazones' && (
              <AmazonesCarouselScreen
                onNavigate={setCurrentScreen}
                initialAmazoneId={currentScreen.initialAmazoneId}
                initialIndex={currentScreen.initialIndex}
              />
            )}

            {currentScreen.type === 'nation_profile' && (
              <NationProfileScreen
                nationId={currentScreen.nationId}
                initialSpace={currentScreen.initialSpace}
                initialIndex={currentScreen.initialIndex}
                returnTo={currentScreen.returnTo}
                onNavigate={setCurrentScreen}
              />
            )}

            {currentScreen.type === 'organization_profile' && (
              <OrganizationProfileScreen
                organizationId={currentScreen.organizationId}
                returnToNationId={currentScreen.returnToNationId}
                returnTo={currentScreen.returnTo}
                onNavigate={setCurrentScreen}
              />
            )}

            {(currentScreen.type === 'duo_feed' ||
              currentScreen.type === 'duo_detail' ||
              currentScreen.type === 'landing' ||
              currentScreen.type === 'home') && (
              <DuoFeedScreen
                onNavigate={setCurrentScreen}
                onOpenAuth={() => {
                  setAuthMode('login');
                  setAuthModalOpen(true);
                }}
                initialDuoId={
                  currentScreen.type === 'duo_detail' ? currentScreen.duoId : undefined
                }
                initialDuoIndex={
                  currentScreen.type === 'duo_feed'
                    ? currentScreen.currentDuoIndex
                    : 0
                }
                initialSlideIndex={
                  currentScreen.type === 'duo_feed'
                    ? currentScreen.initialSlideIndex
                    : undefined
                }
              />
            )}

            {(currentScreen.type === 'profile' ||
              currentScreen.type === 'protagonist_profile') && (
              <IndividualProfileScreen
                profileId={
                  currentScreen.type === 'profile' ||
                  currentScreen.type === 'protagonist_profile'
                    ? currentScreen.protagonistId
                    : undefined
                }
                returnTo={
                  currentScreen.type === 'profile' ||
                  currentScreen.type === 'protagonist_profile'
                    ? currentScreen.returnTo
                    : undefined
                }
                onNavigate={setCurrentScreen}
                onOpenAuth={(mode = 'login') => {
                  setAuthMode(mode);
                  setAuthModalOpen(true);
                }}
              />
            )}

            {currentScreen.type === 'notifications' && (
              <NotificationsScreen
                onNavigate={setCurrentScreen}
                returnTo={currentScreen.returnTo}
              />
            )}

            {currentScreen.type === 'submit_story' && (
              <SubmitStoryScreen onNavigate={setCurrentScreen} />
            )}

            {currentScreen.type === 'video_player' && (
              <VideoPlayerScreen
                story={currentScreen.story}
                protagonist={currentScreen.protagonist}
                duoId={currentScreen.duoId}
                documentaryTitle={currentScreen.documentaryTitle}
                onNavigate={setCurrentScreen}
              />
            )}

            {currentScreen.type === 'settings' && (
              <SettingsScreen
                onNavigate={setCurrentScreen}
                returnTo={currentScreen.returnTo}
                language={language}
                onUpdateLanguage={setLanguage}
              />
            )}

            {currentScreen.type === 'admin_dashboard' && (
              <AdminDashboard
                onNavigate={setCurrentScreen}
                initialTab={currentScreen.tab}
              />
            )}
          </Suspense>
        </ChunkErrorBoundary>
      </main>

      {!isVideoPlayer && (
        <BottomMenu currentScreen={currentScreen} onNavigate={setCurrentScreen} />
      )}

      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        initialMode={authMode}
        onSuccess={() => setAuthModalOpen(false)}
      />
    </div>
  );
}
