import React, { useEffect, useState } from 'react';
import { ArrowLeft, Crown, Globe2, Search, UserPlus, Users } from 'lucide-react';
import { yonyRepository } from '../../domain/repository';
import { CommunityMemberSummary, Nation } from '../../domain/types';
import { ROLE_LABELS } from '../../../shared/competitionRules';

interface MembersDirectoryScreenProps {
  onBack: () => void;
  onOpenProfile: (profileId: string) => void;
  onOpenRegister: () => void;
}

export const MembersDirectoryScreen: React.FC<MembersDirectoryScreenProps> = ({
  onBack,
  onOpenProfile,
  onOpenRegister,
}) => {
  const [members, setMembers] = useState<CommunityMemberSummary[]>([]);
  const [nations, setNations] = useState<Nation[]>([]);
  const [track, setTrack] = useState<'ALL' | 'NATION' | 'AMAZONES'>('ALL');
  const [nationId, setNationId] = useState('ALL');
  const [origin, setOrigin] = useState<'ALL' | 'NEW' | 'SEEDED'>('ALL');
  const [q, setQ] = useState('');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    yonyRepository
      .getNations('rank')
      .then((list) => setNations(list))
      .catch(() => {});
  }, []);

  useEffect(() => {
    setLoading(true);
    yonyRepository
      .getMembersDirectory({ track, nationId, origin, q })
      .then((list) => setMembers(list))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [track, nationId, origin, q]);

  return (
    <div className="min-h-screen bg-[#F5F7FB] text-slate-900 pb-24">
      <div className="bg-[#003399] text-white px-5 pt-4 pb-6">
        <div className="max-w-5xl mx-auto">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-white/85 hover:text-white cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Retour
            </button>
            <button
              type="button"
              onClick={onOpenRegister}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#E8B13A] hover:bg-[#d8a129] text-slate-900 text-xs font-bold cursor-pointer"
            >
              <UserPlus className="w-3.5 h-3.5" />
              Rejoindre
            </button>
          </div>
          <h1 className="text-2xl font-serif font-bold mt-4 tracking-tight">
            Annuaire des membres
          </h1>
          <p className="text-xs text-white/80 mt-1">
            Découvrez tous les comptes actifs des nations, les ambassadrices Amazones et les
            nouveaux inscrits.
          </p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 mt-5 space-y-4">
        <div className="flex flex-wrap gap-2.5">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Rechercher une personne, ville, spécialité..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-slate-200 text-xs focus:outline-none focus:border-[#003399]"
            />
          </div>
          <select
            value={track}
            onChange={(e) => setTrack(e.target.value as 'ALL' | 'NATION' | 'AMAZONES')}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium"
          >
            <option value="ALL">Nations & Amazones</option>
            <option value="NATION">Nations</option>
            <option value="AMAZONES">Amazones</option>
          </select>
          <select
            value={nationId}
            onChange={(e) => setNationId(e.target.value)}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium"
          >
            <option value="ALL">Tous les pays</option>
            {nations.map((n) => (
              <option key={n.id} value={n.id}>
                {n.flag} {n.name}
              </option>
            ))}
          </select>
          <select
            value={origin}
            onChange={(e) => setOrigin(e.target.value as 'ALL' | 'NEW' | 'SEEDED')}
            className="px-3 py-2 rounded-xl bg-white border border-slate-200 text-xs font-medium"
          >
            <option value="ALL">Tous les comptes</option>
            <option value="NEW">Nouveaux inscrits</option>
            <option value="SEEDED">Délégations & Duos</option>
          </select>
        </div>

        {loading ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center text-xs text-slate-500">
            Chargement de l’annuaire...
          </div>
        ) : members.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center space-y-2">
            <Users className="w-8 h-8 text-slate-300 mx-auto" />
            <div className="text-sm font-bold text-slate-800">Aucun compte trouvé</div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {members.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => onOpenProfile(m.profileId)}
                className="text-left bg-white rounded-2xl border border-slate-200 hover:border-[#003399]/50 p-4 flex items-center gap-3 transition-colors cursor-pointer"
              >
                {m.avatarUrl ? (
                  <img
                    src={m.avatarUrl}
                    alt={m.name}
                    className="w-12 h-12 rounded-full object-cover shrink-0 border border-slate-200"
                  />
                ) : (
                  <div className="w-12 h-12 rounded-full bg-[#003399] text-white text-sm font-bold flex items-center justify-center shrink-0">
                    {m.name
                      .split(/\s+/)
                      .slice(0, 2)
                      .map((s) => s[0])
                      .join('')
                      .toUpperCase()}
                  </div>
                )}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-bold text-slate-900 truncate">{m.name}</span>
                    {m.track === 'AMAZONES' ? (
                      <Crown className="w-3.5 h-3.5 text-[#b58115] shrink-0" />
                    ) : (
                      <Globe2 className="w-3.5 h-3.5 text-[#003399] shrink-0 opacity-60" />
                    )}
                  </div>
                  <div className="text-[11px] text-slate-500 truncate mt-0.5">
                    {m.countryFlag} {m.countryName} · {ROLE_LABELS[m.role]}
                  </div>
                  <div className="text-[10px] text-slate-400 mt-1 flex items-center gap-2">
                    <span>
                      {m.categoryLabel || m.city}
                    </span>
                    {!m.isSeededAccount && (
                      <span
                        className={`font-bold ${
                          m.approvalStatus === 'APPROVED'
                            ? 'text-emerald-600'
                            : m.approvalStatus === 'REJECTED'
                              ? 'text-red-600'
                              : 'text-amber-700'
                        }`}
                      >
                        {m.approvalStatus === 'APPROVED'
                          ? 'Nouveau validé'
                          : m.approvalStatus === 'REJECTED'
                            ? 'Refusé'
                            : 'En attente'}
                      </span>
                    )}
                  </div>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
