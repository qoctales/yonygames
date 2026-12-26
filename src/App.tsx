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
const loadAdminValidationScreen = () =>
  import('./components/yony/AdminValidationScreen').then((m) => ({
    default: m.AdminValidationScreen,
  }));
const loadMembersDirectoryScreen = () =>
  import('./components/yony/MembersDirectoryScreen').then((m) => ({
    default: m.MembersDirectoryScreen,
  }));
const loadVoyageCarouselScreen = () =>
  import('./components/yony/VoyageCarouselScreen').then((m) => ({
    default: m.VoyageCarouselScreen,
  }));
const loadVoyageDestinationScreen = () =>
  import('./components/yony/VoyageDestinationScreen').then((m) => ({
    default: m.VoyageDestinationScreen,
  }));
const loadVisionCarouselScreen = () =>
  import('./components/yony/VisionCarouselScreen').then((m) => ({
    default: m.VisionCarouselScreen,
  }));
const loadRejoindreSwipeScreen = () =>
  import('./components/yony/RejoindreSwipeScreen').then((m) => ({
    default: m.RejoindreSwipeScreen,
  }));
const loadFounderSpaceScreen = () =>
  import('./components/yony/FounderSpaceScreen').then((m) => ({
    default: m.FounderSpaceScreen,
  }));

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
const AdminValidationScreen = lazyWithRetry(loadAdminValidationScreen);
const MembersDirectoryScreen = lazyWithRetry(loadMembersDirectoryScreen);
const VoyageCarouselScreen = lazyWithRetry(loadVoyageCarouselScreen);
const VoyageDestinationScreen = lazyWithRetry(loadVoyageDestinationScreen);
const VisionCarouselScreen = lazyWithRetry(loadVisionCarouselScreen);
const RejoindreSwipeScreen = lazyWithRetry(loadRejoindreSwipeScreen);
const FounderSpaceScreen = lazyWithRetry(loadFounderSpaceScreen);

const resolveScreenFromPath = (): { screen: ViewScreen | null } => {
  if (typeof window === 'undefined') return { screen: null };
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '');

  if (path === '' || path === '/vision') {
    return { screen: { type: 'vision' } };
  }
  if (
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
  const hash = window.location.hash.toLowerCase();
  if (path === '/fondateur' || path === '/founder' || hash === '#fondateur' || hash === '#founder') {
    return { screen: { type: 'founder' } };
  }
  if (path === '/rejoindre' || path === '/inscription' || path === '/register' || path === '/join') {
    return { screen: { type: 'join' } };
  }
  if (path === '/membres' || path === '/annuaire') {
    return { screen: { type: 'members' } };
  }
  if (path === '/admin' || path === '/administration') {
    return { screen: { type: 'admin_dashboard' } };
  }
  if (path === '/voyage' || path === '/oeuf') {
    return { screen: { type: 'voyage' } };
  }
  if (path.startsWith('/voyage/')) {
    const nationId = path.replace('/voyage/', '').trim();
    if (nationId) return { screen: { type: 'voyage_destination', nationId } };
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
    case 'vision':
      return { path: '/vision', title: 'Vision — Les Jeux de Yony' };
    case 'founder':
      return { path: '/fondateur', title: 'Espace Fondateur — Les Jeux de Yony' };
    case 'join':
      return { path: '/rejoindre', title: 'Rejoindre — Les Jeux de Yony' };
    case 'members':
      return { path: '/membres', title: 'Annuaire des membres — Les Jeux de Yony' };
    case 'voyage':
      return { path: '/voyage', title: 'Le Voyage de l’Œuf — Les Jeux de Yony' };
    case 'voyage_destination':
      return {
        path: `/voyage/${screen.nationId}`,
        title: `Voyage de l’Œuf · ${screen.nationId} — Les Jeux de Yony`,
      };
    case 'admin_dashboard':
      return { path: '/admin', title: 'Administration — Les Jeux de Yony' };
    case 'profile':
    case 'protagonist_profile':
    case 'settings':
      return { path: '/profil', title: 'Profil — Les Jeux de Yony' };
    case 'submit_story':
      return { path: '/studio', title: 'Studio — Les Jeux de Yony' };
    default:
      return { path: '/vision', title: 'Vision — Les Jeux de Yony' };
  }
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<ViewScreen>(() => {
    const fromPath = resolveScreenFromPath();
    if (fromPath.screen) return fromPath.screen;
    return { type: 'vision' };
  });

  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [language, setLanguage] = useState<string>(() => {
    if (typeof window === 'undefined') return 'fr';
    return localStorage.getItem('yony_language') || 'fr';
  });

  useEffect(() => {
    const handleLocationChange = () => {
      const { screen } = resolveScreenFromPath();
      if (screen) setCurrentScreen(screen);
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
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
        loadVisionCarouselScreen,
        loadRejoindreSwipeScreen,
        loadNationsCarouselScreen,
        loadDuoFeedScreen,
        loadAmazonesCarouselScreen,
        loadVoyageCarouselScreen,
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

            {currentScreen.type === 'vision' && (
              <VisionCarouselScreen onNavigate={setCurrentScreen} />
            )}

            {currentScreen.type === 'founder' && (
              <FounderSpaceScreen onNavigate={setCurrentScreen} />
            )}

            {currentScreen.type === 'join' && (
              <RejoindreSwipeScreen
                onNavigate={setCurrentScreen}
                initialRole={currentScreen.initialRole}
                initialAmazoneValue={currentScreen.initialAmazoneValue}
                returnTo={currentScreen.returnTo}
              />
            )}

            {currentScreen.type === 'members' && (
              <div className="w-full h-full overflow-y-auto">
                <MembersDirectoryScreen
                  onBack={() => setCurrentScreen(currentScreen.returnTo || { type: 'nations' })}
                  onOpenProfile={(profileId) =>
                    setCurrentScreen({
                      type: 'profile',
                      protagonistId: profileId,
                      returnTo: { type: 'members' },
                    })
                  }
                  onOpenRegister={() =>
                    setCurrentScreen({ type: 'join', returnTo: { type: 'members' } })
                  }
                />
              </div>
            )}

            {currentScreen.type === 'voyage' && (
              <VoyageCarouselScreen
                onNavigate={setCurrentScreen}
                initialNationId={currentScreen.initialNationId}
              />
            )}

            {currentScreen.type === 'voyage_destination' && (
              <VoyageDestinationScreen
                nationId={currentScreen.nationId}
                onNavigate={setCurrentScreen}
              />
            )}

            {currentScreen.type === 'admin_dashboard' && (
              <div className="w-full h-full overflow-y-auto">
                <AdminValidationScreen
                  onBack={() => setCurrentScreen({ type: 'nations' })}
                  onOpenProfile={(profileId) =>
                    setCurrentScreen({
                      type: 'profile',
                      protagonistId: profileId,
                      returnTo: { type: 'admin_dashboard' },
                    })
                  }
                />
              </div>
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
        onOpenFullRegister={() => setCurrentScreen({ type: 'join' })}
        onOpenAdminClaim={() => setCurrentScreen({ type: 'admin_dashboard' })}
      />
    </div>
  );
}
