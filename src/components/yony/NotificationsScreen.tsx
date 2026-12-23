import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Bell,
  CheckCheck,
  ChevronRight,
  Crown,
  ShieldCheck,
  Sparkles,
  Sprout,
  Trophy,
  UserPlus,
} from 'lucide-react';
import { CompetitionNotification } from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import { ViewScreen } from '../../types';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { celestialAudio } from '../../utils/celestialAudio';

interface NotificationsScreenProps {
  onNavigate: (screen: ViewScreen) => void;
  returnTo?: ViewScreen;
}

type NotificationFilter = 'ALL' | 'SEEDS' | 'AMAZONES';

const READ_STORAGE_KEY = 'yony_read_notification_ids';

export function getStoredReadNotificationIds(): Set<string> {
  try {
    const raw = localStorage.getItem(READ_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? new Set(parsed.map(String)) : new Set();
  } catch {
    return new Set();
  }
}

function saveReadNotificationIds(ids: Set<string>) {
  try {
    localStorage.setItem(READ_STORAGE_KEY, JSON.stringify(Array.from(ids)));
  } catch {
    // ignore storage errors
  }
}

function formatRelativeTime(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const min = Math.max(1, Math.floor(diffMs / 60000));
  if (min < 2) return 'À l’instant';
  if (min < 60) return `Il y a ${min} min`;
  const hours = Math.floor(min / 60);
  if (hours < 24) return `Il y a ${hours} h`;
  const days = Math.floor(hours / 24);
  return `Il y a ${days} j`;
}

export const NotificationsScreen: React.FC<NotificationsScreenProps> = ({
  onNavigate,
  returnTo,
}) => {
  const [notifications, setNotifications] = useState<CompetitionNotification[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<NotificationFilter>('ALL');
  const [readIds, setReadIds] = useState<Set<string>>(() => getStoredReadNotificationIds());

  useEffect(() => {
    let active = true;
    setLoading(true);
    yonyRepository
      .getNotifications()
      .then((list) => {
        if (active) setNotifications(list);
      })
      .catch(() => {
        if (active) setNotifications([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    if (filter === 'SEEDS') {
      return notifications.filter((n) => n.kind === 'SEEDS' || n.kind === 'PUBLICATION');
    }
    if (filter === 'AMAZONES') {
      return notifications.filter((n) => n.kind === 'AMAZONE_LIBERATED');
    }
    return notifications;
  }, [notifications, filter]);

  const unreadCount = useMemo(
    () => notifications.filter((n) => !readIds.has(n.id)).length,
    [notifications, readIds]
  );

  const markAsRead = (id: string) => {
    setReadIds((prev) => {
      if (prev.has(id)) return prev;
      const next = new Set<string>(prev);
      next.add(id);
      saveReadNotificationIds(next);
      return next;
    });
  };

  const markAllRead = () => {
    celestialAudio.playOrbSelect();
    const next = new Set<string>(readIds);
    notifications.forEach((n) => next.add(n.id));
    setReadIds(next);
    saveReadNotificationIds(next);
  };

  const handleOpenNotification = (notif: CompetitionNotification) => {
    celestialAudio.playOrbSelect();
    markAsRead(notif.id);
    if (notif.kind === 'NEW_APPLICATION') {
      onNavigate({ type: 'admin_dashboard' });
    } else if (notif.kind === 'APPLICATION_DECISION' && notif.profileId) {
      onNavigate({ type: 'profile', protagonistId: notif.profileId });
    } else if (notif.amazoneId) {
      onNavigate({ type: 'amazones', initialAmazoneId: notif.amazoneId });
    } else if (notif.nationId) {
      onNavigate({
        type: 'nation_profile',
        nationId: notif.nationId,
        returnTo: { type: 'notifications', returnTo },
      });
    }
  };

  const renderIcon = (kind: CompetitionNotification['kind']) => {
    switch (kind) {
      case 'NEW_APPLICATION':
        return (
          <div className="w-9 h-9 rounded-2xl bg-[#003399]/10 text-[#003399] flex items-center justify-center shrink-0">
            <UserPlus className="w-4.5 h-4.5" />
          </div>
        );
      case 'APPLICATION_DECISION':
        return (
          <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <ShieldCheck className="w-4.5 h-4.5" />
          </div>
        );
      case 'AMAZONE_LIBERATED':
        return (
          <div className="w-9 h-9 rounded-2xl bg-[#003399]/10 text-[#003399] flex items-center justify-center shrink-0">
            <Crown className="w-4.5 h-4.5 text-[#E8B13A]" />
          </div>
        );
      case 'SEEDS':
        return (
          <div className="w-9 h-9 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center shrink-0">
            <Sprout className="w-4.5 h-4.5" />
          </div>
        );
      case 'PUBLICATION':
        return (
          <div className="w-9 h-9 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center shrink-0">
            <Sparkles className="w-4.5 h-4.5" />
          </div>
        );
      default:
        return (
          <div className="w-9 h-9 rounded-2xl bg-stone-100 text-[#003399] flex items-center justify-center shrink-0">
            <Trophy className="w-4.5 h-4.5" />
          </div>
        );
    }
  };

  return (
    <div className="w-full h-full max-h-full bg-[#FFFFFF] text-[#1C1917] flex flex-col overflow-hidden select-none">
      <HeaderCenterPortal>
        <div className="flex items-center justify-center gap-2 min-w-0 max-w-full px-1">
          <button
            type="button"
            onClick={() => {
              celestialAudio.playOrbSelect();
              onNavigate(returnTo || { type: 'profile' });
            }}
            className="w-8 h-8 rounded-full text-[#003399] hover:bg-stone-100/90 active:scale-95 flex items-center justify-center shrink-0 transition-all cursor-pointer"
            title="Retour"
            aria-label="Retour"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>

          <h1 className="font-heading text-[15px] sm:text-base font-semibold tracking-tight text-[#003399] truncate">
            Notifications
          </h1>

          {unreadCount > 0 && (
            <button
              type="button"
              onClick={markAllRead}
              className="inline-flex items-center gap-1 px-2.5 h-8 rounded-xl bg-[#FAF7F2] hover:bg-stone-100 border border-stone-200 text-[11px] font-semibold text-stone-700 shrink-0 transition-colors cursor-pointer"
              title="Tout marquer comme lu"
            >
              <CheckCheck className="w-3.5 h-3.5 text-[#003399]" />
              <span className="hidden sm:inline">Tout lire</span>
            </button>
          )}
        </div>
      </HeaderCenterPortal>

      <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 pt-4 pb-24 sm:pb-28">
        <div className="max-w-xl mx-auto space-y-4">
          {/* Barre de filtre compacte */}
          <div className="flex items-center justify-between gap-2 flex-wrap">
            <div className="bg-stone-100 border border-stone-200/90 rounded-2xl p-1 flex items-center gap-1">
              {[
                { id: 'ALL' as const, label: 'Toutes' },
                { id: 'SEEDS' as const, label: 'Graines & Points' },
                { id: 'AMAZONES' as const, label: 'Amazones' },
              ].map((tab) => {
                const isActive = filter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      celestialAudio.playOrbSelect();
                      setFilter(tab.id);
                    }}
                    className={`px-3 h-7.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      isActive
                        ? 'bg-[#003399] text-white shadow-xs'
                        : 'text-stone-700 hover:bg-white/70'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {unreadCount > 0 && (
              <span className="text-[11px] font-semibold text-[#003399]">
                {unreadCount} nouvelle{unreadCount > 1 ? 's' : ''}
              </span>
            )}
          </div>

          {loading ? (
            <div className="py-16 text-center text-xs text-stone-500">
              Chargement des évolutions...
            </div>
          ) : filtered.length === 0 ? (
            <div className="py-16 text-center space-y-2">
              <Bell className="w-8 h-8 text-stone-300 mx-auto" />
              <p className="text-sm font-medium text-stone-600">
                Aucune notification dans cette catégorie.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filtered.map((notif) => {
                const isRead = readIds.has(notif.id);
                const isInteractive = Boolean(
                  notif.amazoneId ||
                    notif.nationId ||
                    notif.kind === 'NEW_APPLICATION' ||
                    notif.profileId
                );

                return (
                  <div
                    key={notif.id}
                    onClick={() => {
                      if (isInteractive) handleOpenNotification(notif);
                      else markAsRead(notif.id);
                    }}
                    className={`relative rounded-2xl border p-3.5 sm:p-4 transition-all flex items-start gap-3 ${
                      isInteractive ? 'cursor-pointer hover:border-[#003399]/40 hover:shadow-xs' : ''
                    } ${
                      isRead
                        ? 'bg-white border-stone-200/80'
                        : 'bg-[#F8FAFF] border-[#003399]/25 shadow-2xs'
                    }`}
                  >
                    {renderIcon(notif.kind)}

                    <div className="flex-1 min-w-0 space-y-1">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="font-heading text-xs sm:text-sm font-semibold text-stone-900 leading-snug">
                          {notif.title}
                        </h2>
                        {!isRead && (
                          <span
                            className="w-2 h-2 rounded-full bg-[#003399] shrink-0 mt-1.5"
                            aria-label="Non lu"
                          />
                        )}
                      </div>

                      <p className="text-xs text-stone-600 leading-relaxed">
                        {notif.description}
                      </p>

                      <div className="pt-1 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          {notif.deltaLabel && (
                            <span className="px-2 py-0.5 rounded-lg bg-[#FAF7F2] border border-stone-200 text-[10.5px] font-semibold text-[#003399]">
                              {notif.deltaLabel}
                            </span>
                          )}
                          <span className="text-[10.5px] text-stone-400 font-medium">
                            {formatRelativeTime(notif.createdAt)}
                          </span>
                        </div>

                        {isInteractive && (
                          <ChevronRight className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
