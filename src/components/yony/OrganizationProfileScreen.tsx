import React, { useEffect, useState } from 'react';
import { ArrowLeft, Building2, CheckCircle2, Globe2, Play } from 'lucide-react';
import {
  CanonicalPublication,
  Nation,
  OrganizationProfile,
} from '../../domain/types';
import { yonyRepository } from '../../domain/repository';
import { ViewScreen } from '../../types';

interface OrganizationProfileScreenProps {
  organizationId: string;
  returnToNationId?: string;
  onNavigate: (screen: ViewScreen) => void;
}

export const OrganizationProfileScreen: React.FC<OrganizationProfileScreenProps> = ({
  organizationId,
  returnToNationId,
  onNavigate,
}) => {
  const [detail, setDetail] = useState<{
    organization: OrganizationProfile;
    publications: CanonicalPublication[];
    nations: Nation[];
  } | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    yonyRepository
      .getOrganizationProfile(organizationId)
      .then((res) => {
        if (active) setDetail(res);
      })
      .catch(() => {
        if (active) setDetail(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [organizationId]);

  if (loading && !detail) {
    return (
      <div className="w-full h-full bg-white flex items-center justify-center text-xs text-stone-500">
        Chargement du profil organisation...
      </div>
    );
  }

  if (!detail) {
    return (
      <div className="w-full h-full bg-white flex flex-col items-center justify-center p-6 text-center space-y-3">
        <p className="text-sm font-medium text-stone-700">Organisation introuvable.</p>
        <button
          type="button"
          onClick={() => onNavigate({ type: 'nations' })}
          className="px-4 py-2 rounded-xl bg-[#003399] text-white text-xs font-semibold cursor-pointer"
        >
          Retour aux Nations
        </button>
      </div>
    );
  }

  const { organization, publications, nations } = detail;

  return (
    <div className="w-full h-full overflow-y-auto bg-[#FFFFFF] text-[#1C1917] pb-24 sm:pb-28">
      {/* Couverture Organisation */}
      <div className="relative w-full h-44 sm:h-52 bg-[#071538] overflow-hidden">
        <img
          src={organization.coverUrl}
          alt={organization.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover opacity-80"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#05102E] via-[#05102E]/40 to-transparent" />

        <div className="absolute top-3 left-3">
          <button
            type="button"
            onClick={() =>
              returnToNationId
                ? onNavigate({ type: 'nation_profile', nationId: returnToNationId })
                : onNavigate({ type: 'nations' })
            }
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/60 hover:bg-[#003399] text-white text-xs font-medium border border-white/20 cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour</span>
          </button>
        </div>

        <div className="absolute bottom-4 left-4 right-4 max-w-4xl mx-auto flex items-end gap-3.5">
          <img
            src={organization.logoUrl}
            alt={organization.name}
            referrerPolicy="no-referrer"
            className="w-15 h-15 rounded-2xl object-cover border-2 border-[#E8B13A] bg-white shrink-0"
          />
          <div className="min-w-0 text-white">
            <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#E8B13A]">
              {organization.orgTypeLabel}
            </p>
            <h1 className="font-heading text-xl sm:text-2xl font-bold truncate">
              {organization.name}
            </h1>
            <p className="text-xs text-white/80">
              {organization.countryName} · {organization.city}
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 pt-5 space-y-6">
        {/* Activité & Engagements */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-3xl bg-[#FAFAF9] border border-stone-200 space-y-2">
            <h2 className="font-heading text-sm font-semibold text-[#003399] flex items-center gap-1.5">
              <Building2 className="w-4 h-4 text-[#E8B13A]" />
              <span>Activité & Mission</span>
            </h2>
            <p className="text-xs font-medium text-stone-900">{organization.activity}</p>
            <p className="text-xs text-stone-600 leading-relaxed">
              {organization.presentation}
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-[#FAFAF9] border border-stone-200 space-y-2.5">
            <h2 className="font-heading text-sm font-semibold text-[#003399]">
              Engagements ({organization.collaborationsCount} collaborations)
            </h2>
            <ul className="space-y-1.5">
              {organization.commitments.map((c) => (
                <li key={c} className="text-xs text-stone-700 flex items-start gap-2">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#003399] shrink-0 mt-0.5" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Nations partenaires (liens vers Profils nationaux) */}
        <section className="space-y-2">
          <h2 className="font-heading text-sm font-semibold text-[#003399] flex items-center gap-1.5">
            <Globe2 className="w-4 h-4 text-[#E8B13A]" />
            <span>Nations soutenues</span>
          </h2>
          <div className="flex flex-wrap gap-2">
            {nations.map((n) => (
              <button
                key={n.id}
                type="button"
                onClick={() =>
                  onNavigate({
                    type: 'nation_profile',
                    nationId: n.id,
                    initialSpace: 'sponsors',
                  })
                }
                className="px-3.5 py-2 rounded-xl bg-white hover:bg-[#003399] hover:text-white border border-stone-200 text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>{n.flag}</span>
                <span>{n.name}</span>
              </button>
            ))}
          </div>
        </section>

        {/* Publications canoniques partagées avec les profils nationaux (source unique) */}
        <section className="space-y-3">
          <h2 className="font-heading text-sm font-semibold text-[#003399]">
            Publications & Projets signés ({publications.length})
          </h2>

          {publications.length === 0 ? (
            <p className="text-xs text-stone-500">
              Aucune publication signée pour le moment.
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
              {publications.map((pub) => {
                const pubNation = nations.find((n) => n.id === pub.nationId);
                return (
                  <div
                    key={pub.id}
                    onClick={() =>
                      onNavigate({
                        type: 'nation_profile',
                        nationId: pub.nationId,
                        initialSpace: pub.space,
                      })
                    }
                    className="group relative aspect-[9/16] rounded-2xl overflow-hidden bg-[#071538] text-white cursor-pointer border border-stone-200 shadow-sm"
                  >
                    <img
                      src={pub.posterUrl}
                      alt={pub.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#05102E]/95 via-[#05102E]/20 to-transparent" />

                    {pub.mediaType === 'video' && (
                      <div className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-black/60 border border-white/25 flex items-center justify-center">
                        <Play className="w-3.5 h-3.5 fill-white text-white" />
                      </div>
                    )}

                    <div className="absolute bottom-2.5 left-2.5 right-2.5 space-y-1">
                      <p className="text-[10px] font-semibold text-[#E8B13A] truncate">
                        {pubNation ? `${pubNation.flag} ${pubNation.name}` : pub.nationId} ·{' '}
                        {pub.space}
                      </p>
                      <h3 className="font-heading text-xs font-semibold leading-snug line-clamp-2">
                        {pub.title}
                      </h3>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
