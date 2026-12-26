import React, { useEffect, useMemo, useRef, useState } from 'react';
import { User } from 'firebase/auth';
import { onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  ExternalLink,
  LogOut,
  Mail,
  MessageCircle,
  RefreshCw,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import { ViewScreen } from '../../types';
import { useI18n } from '../../i18n/i18nContext';
import { auth, googleProvider } from '../../services/firebase';
import {
  ApplicationRole,
  ApplicationStatus,
  deleteFounderApplication,
  FounderApplicationRecord,
  isFounderEmail,
  listFounderApplications,
  updateFounderApplicationStatus,
} from '../../services/founderApplications';
import { getLocalizedAmazoneValue } from '../../data/amazoneValuesI18n';
import { HeaderCenterPortal } from '../HeaderCenterPortal';
import { celestialAudio } from '../../utils/celestialAudio';

interface FounderSpaceScreenProps {
  onNavigate: (screen: ViewScreen) => void;
}

type StatusFilter = 'ALL' | ApplicationStatus;
type RoleFilter = 'ALL' | ApplicationRole;

function getContactHref(contact: string): {
  href: string;
  kind: 'email' | 'whatsapp' | 'other';
} | null {
  const c = contact.trim();
  if (!c) return null;
  const emailPart = c.split('·')[0].trim();
  if (emailPart.includes('@') && !emailPart.includes(' ')) {
    return { href: `mailto:${encodeURIComponent(emailPart)}`, kind: 'email' };
  }
  const digits = c.replace(/[^\d+]/g, '');
  if (digits.replace(/\D/g, '').length >= 7) {
    const waDigits = digits.replace(/^\+/, '');
    return { href: `https://wa.me/${waDigits}`, kind: 'whatsapp' };
  }
  return null;
}

function getSafeSocialUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed.includes(' | ')) return null;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  if (trimmed.startsWith('@')) {
    return `https://instagram.com/${trimmed.slice(1)}`;
  }
  if (/^[a-z0-9.-]+\.[a-z]{2,}/i.test(trimmed)) {
    return `https://${trimmed}`;
  }
  return null;
}

export const FounderSpaceScreen: React.FC<FounderSpaceScreenProps> = ({
  onNavigate,
}) => {
  const { lang, t } = useI18n();
  const [authReady, setAuthReady] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [apps, setApps] = useState<FounderApplicationRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('ALL');
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('ALL');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const loadedOnce = useRef(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setAuthReady(true);
    });
    return unsub;
  }, []);

  const authorized = Boolean(user && user.emailVerified && isFounderEmail(user.email));

  const fetchApplications = async () => {
    if (!authorized) return;
    setLoading(true);
    setError(null);
    try {
      const list = await listFounderApplications();
      setApps(list);
    } catch {
      setError('Impossible de charger les candidatures pour le moment.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (authReady && authorized && !loadedOnce.current) {
      loadedOnce.current = true;
      void fetchApplications();
    }
    if (!authorized) {
      loadedOnce.current = false;
      setApps([]);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [authReady, authorized]);

  const handleGoogleSignIn = async () => {
    setError(null);
    try {
      await signInWithPopup(auth, googleProvider);
    } catch {
      setError('Connexion annulée ou impossible.');
    }
  };

  const handleSignOut = async () => {
    await signOut(auth);
  };

  const handleStatusChange = async (id: string, status: ApplicationStatus) => {
    setBusyId(id);
    try {
      await updateFounderApplicationStatus(id, status);
      setApps((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status, updatedAtMs: Date.now() } : item
        )
      );
      celestialAudio.playOrbSelect();
    } catch {
      setError('Mise à jour impossible.');
    } finally {
      setBusyId(null);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm(t.founder.deleteConfirm)) return;
    setBusyId(id);
    try {
      await deleteFounderApplication(id);
      setApps((prev) => prev.filter((item) => item.id !== id));
    } catch {
      setError('Suppression impossible.');
    } finally {
      setBusyId(null);
    }
  };

  const handleCopyAnnouncement = async (item: FounderApplicationRecord) => {
    const roleLabel = t.join.roles[item.role].label;
    const valuePart = item.amazoneValue
      ? ` · ${getLocalizedAmazoneValue(item.amazoneValue, lang).label}`
      : '';
    const snippet = [
      `Bienvenue à ${item.firstName} ${item.lastName} (${item.country}) !`,
      `Rôle : ${roleLabel}${valuePart}`,
      item.organizationName ? `Organisation : ${item.organizationName}` : '',
      item.bio ? `« ${item.bio} »` : '',
      '#LesJeuxDeYony #YonyGames #YonyStar',
    ]
      .filter(Boolean)
      .join('\n');

    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedId(item.id);
      window.setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2000);
    } catch {
      // clipboard blocked silently
    }
  };

  const stats = useMemo(() => {
    return {
      total: apps.length,
      newCount: apps.filter((a) => a.status === 'NEW').length,
      contacted: apps.filter((a) => a.status === 'CONTACTED').length,
      validated: apps.filter((a) => a.status === 'VALIDATED').length,
    };
  }, [apps]);

  const filteredApps = useMemo(() => {
    return apps.filter((item) => {
      if (statusFilter !== 'ALL' && item.status !== statusFilter) return false;
      if (roleFilter !== 'ALL' && item.role !== roleFilter) return false;
      return true;
    });
  }, [apps, statusFilter, roleFilter]);

  const statusMeta: Record<
    ApplicationStatus,
    { label: string; badgeClass: string }
  > = {
    NEW: {
      label: t.founder.statusNew,
      badgeClass: 'bg-[#003399]/10 text-[#003399] border-[#003399]/20',
    },
    CONTACTED: {
      label: t.founder.statusContacted,
      badgeClass: 'bg-[#E8B13A]/20 text-[#7A5400] border-[#E8B13A]/40',
    },
    VALIDATED: {
      label: t.founder.statusValidated,
      badgeClass: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    },
  };

  return (
    <div className="w-full h-full max-h-full pb-24 sm:pb-28 bg-[#FFFFFF] text-[#1C1917] flex flex-col overflow-hidden">
      <HeaderCenterPortal>
        <div className="flex items-center justify-center gap-2 min-w-0 max-w-full px-1">
          <button
            type="button"
            onClick={() => {
              celestialAudio.playOrbSelect();
              onNavigate({ type: 'vision' });
            }}
            className="w-8 h-8 rounded-full text-[#003399] hover:bg-stone-100/90 active:scale-95 flex items-center justify-center shrink-0 transition-all cursor-pointer"
            aria-label={t.join.backAria}
            title={t.join.backAria}
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} />
          </button>
          <h1 className="font-heading text-[15px] sm:text-base font-semibold tracking-tight text-[#003399] truncate">
            {t.founder.title}
          </h1>
        </div>
      </HeaderCenterPortal>

      {!authReady ? (
        <div className="flex-1 flex items-center justify-center text-xs text-stone-500">
          ...
        </div>
      ) : !user ? (
        <div className="flex-1 flex items-center justify-center px-5">
          <div className="w-full max-w-sm rounded-3xl border border-stone-200 bg-white shadow-lg p-7 text-center space-y-4">
            <div className="w-11 h-11 mx-auto rounded-2xl bg-[#003399]/8 text-[#003399] flex items-center justify-center">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <h2 className="font-heading text-lg font-bold text-stone-900">
              {t.founder.signInTitle}
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              {t.founder.signInBody}
            </p>
            {error && (
              <p className="text-[11px] text-[#A81E2A] bg-red-50 rounded-xl px-3 py-2">
                {error}
              </p>
            )}
            <button
              type="button"
              onClick={() => void handleGoogleSignIn()}
              className="w-full py-2.5 rounded-xl bg-[#003399] hover:bg-[#002673] text-white text-xs font-semibold transition-colors cursor-pointer"
            >
              {t.founder.signInBtn}
            </button>
          </div>
        </div>
      ) : !authorized ? (
        <div className="flex-1 flex items-center justify-center px-5">
          <div className="w-full max-w-sm rounded-3xl border border-stone-200 bg-white shadow-lg p-7 text-center space-y-4">
            <h2 className="font-heading text-lg font-bold text-stone-900">
              {t.founder.deniedTitle}
            </h2>
            <p className="text-xs text-stone-600 leading-relaxed">
              {t.founder.deniedBody}
            </p>
            <p className="text-[11px] text-stone-400">{user.email}</p>
            <button
              type="button"
              onClick={() => void handleSignOut()}
              className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>{t.founder.signOut}</span>
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 min-h-0 overflow-y-auto px-4 sm:px-6 pt-4 pb-10">
          <div className="max-w-3xl mx-auto space-y-4">
            {/* Actions rapides & compte */}
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <p className="text-[11px] text-stone-500 truncate">{user.email}</p>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void fetchApplications()}
                  disabled={loading}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-semibold cursor-pointer"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
                  <span>{t.founder.refresh}</span>
                </button>
                <button
                  type="button"
                  onClick={() => void handleSignOut()}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-[11px] font-semibold cursor-pointer"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>{t.founder.signOut}</span>
                </button>
              </div>
            </div>

            {/* Compteurs compacts */}
            <div className="grid grid-cols-4 gap-2">
              {[
                { label: t.founder.statsTotal, value: stats.total, color: 'text-stone-900' },
                { label: t.founder.statsNew, value: stats.newCount, color: 'text-[#003399]' },
                { label: t.founder.statsContacted, value: stats.contacted, color: 'text-[#B57B00]' },
                { label: t.founder.statsValidated, value: stats.validated, color: 'text-emerald-700' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-stone-200 bg-white px-2.5 py-2.5 text-center"
                >
                  <p className={`font-heading text-lg font-bold leading-none ${stat.color}`}>
                    {stat.value}
                  </p>
                  <p className="text-[10px] text-stone-500 mt-1 truncate">{stat.label}</p>
                </div>
              ))}
            </div>

            {/* Filtres */}
            <div className="flex flex-wrap items-center gap-1.5">
              {(['ALL', 'NEW', 'CONTACTED', 'VALIDATED'] as StatusFilter[]).map((st) => {
                const label =
                  st === 'ALL' ? t.founder.filterAll : statusMeta[st].label;
                const active = statusFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    className={`px-3 py-1 rounded-full text-[11px] font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#003399] text-white border-[#003399]'
                        : 'bg-white text-stone-700 border-stone-200 hover:border-stone-300'
                    }`}
                  >
                    {label}
                  </button>
                );
              })}

              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value as RoleFilter)}
                className="ml-auto px-2.5 py-1 rounded-full text-[11px] font-medium bg-stone-50 border border-stone-200 text-stone-700 focus:outline-none"
                aria-label="Filtrer par rôle"
              >
                <option value="ALL">{t.founder.filterAll}</option>
                <option value="YONY_STAR">{t.join.roles.YONY_STAR.label}</option>
                <option value="NATION_MEMBER">{t.join.roles.NATION_MEMBER.label}</option>
                <option value="SPONSOR">{t.join.roles.SPONSOR.label}</option>
                <option value="PARTNER_CULTURE">{t.join.roles.PARTNER_CULTURE.label}</option>
              </select>
            </div>

            {error && (
              <p className="text-xs text-[#A81E2A] bg-red-50 border border-red-100 rounded-xl px-3 py-2">
                {error}
              </p>
            )}

            {/* Liste des candidatures */}
            {filteredApps.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-stone-200 p-10 text-center text-xs text-stone-500">
                {t.founder.empty}
              </div>
            ) : (
              <div className="space-y-3">
                {filteredApps.map((item) => {
                  const contactLink = getContactHref(item.contact);
                  const socialUrl = getSafeSocialUrl(item.socialLink);
                  const valInfo = item.amazoneValue
                    ? getLocalizedAmazoneValue(item.amazoneValue, lang)
                    : null;
                  const meta = statusMeta[item.status];
                  const isBusy = busyId === item.id;

                  return (
                    <article
                      key={item.id}
                      className="rounded-2xl border border-stone-200 bg-white p-4 space-y-2.5 shadow-2xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h3 className="font-heading text-sm sm:text-[15px] font-bold text-stone-900 truncate">
                            {item.firstName} {item.lastName}
                          </h3>
                          <p className="text-[11px] text-stone-600 mt-0.5">
                            {t.join.roles[item.role].label}
                            {valInfo ? ` · ${valInfo.label}` : ''} · {item.country}
                            {item.organizationName ? ` · ${item.organizationName}` : ''}
                          </p>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <span className="text-[9.5px] font-bold uppercase text-stone-400">
                            {item.lang}
                          </span>
                          <span
                            className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${meta.badgeClass}`}
                          >
                            {meta.label}
                          </span>
                        </div>
                      </div>

                      {item.bio && (
                        <p className="text-xs text-stone-700 leading-relaxed bg-stone-50/80 rounded-xl px-3 py-2">
                          {item.bio}
                        </p>
                      )}

                      <div className="flex flex-wrap items-center gap-2 pt-0.5 text-[11px]">
                        {contactLink ? (
                          <a
                            href={contactLink.href}
                            target={contactLink.kind === 'whatsapp' ? '_blank' : undefined}
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-[#003399]/10 text-stone-800 hover:text-[#003399] font-medium"
                          >
                            {contactLink.kind === 'email' ? (
                              <Mail className="w-3.5 h-3.5" />
                            ) : (
                              <MessageCircle className="w-3.5 h-3.5" />
                            )}
                            <span>{item.contact}</span>
                          </a>
                        ) : (
                          <span className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700">
                            {item.contact}
                          </span>
                        )}

                        {socialUrl ? (
                          <a
                            href={socialUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium"
                          >
                            <ExternalLink className="w-3 h-3" />
                            <span>Social</span>
                          </a>
                        ) : item.socialLink ? (
                          <span className="px-2.5 py-1 rounded-lg bg-stone-100 text-stone-700 font-medium break-all">
                            {item.socialLink}
                          </span>
                        ) : null}

                        <button
                          type="button"
                          onClick={() => void handleCopyAnnouncement(item)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium cursor-pointer"
                        >
                          <Copy className="w-3 h-3" />
                          <span>
                            {copiedId === item.id
                              ? t.founder.copied
                              : t.founder.copyAnnouncement}
                          </span>
                        </button>
                      </div>

                      {/* Actions statut + suppression */}
                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-stone-100 flex-wrap">
                        <div className="flex items-center gap-1.5">
                          {(['NEW', 'CONTACTED', 'VALIDATED'] as ApplicationStatus[]).map(
                            (st) => {
                              const active = item.status === st;
                              return (
                                <button
                                  key={st}
                                  type="button"
                                  disabled={isBusy || active}
                                  onClick={() => void handleStatusChange(item.id, st)}
                                  className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10.5px] font-semibold transition-colors cursor-pointer disabled:cursor-default ${
                                    active
                                      ? 'bg-[#003399] text-white'
                                      : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                                  }`}
                                >
                                  {st === 'VALIDATED' && (
                                    <CheckCircle2 className="w-3 h-3" />
                                  )}
                                  <span>{statusMeta[st].label}</span>
                                </button>
                              );
                            }
                          )}
                        </div>

                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void handleDelete(item.id)}
                          className="p-1.5 rounded-lg text-stone-400 hover:text-[#A81E2A] hover:bg-red-50 transition-colors cursor-pointer"
                          aria-label="Supprimer"
                          title="Supprimer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
