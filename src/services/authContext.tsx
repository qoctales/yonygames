import React, { createContext, useContext, useState } from 'react';
import { UserAccount, UserRole } from '../types';
import {
  AffiliationTrack,
  AuthenticatedSession,
  CompetitionRole,
  MemberStatus,
  ParticipationSpace,
  SocialLinks,
} from '../domain/types';
import {
  getSessionAuthToken,
  setSessionAuthToken,
  yonyRepository,
} from '../domain/repository';

export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  nationId?: string;
  track?: AffiliationTrack;
  requestedSpace?: ParticipationSpace;
  requestedRole?: CompetitionRole;
  categoryId?: string;
  city?: string;
  bio?: string;
  motivation?: string;
  socialLinks?: SocialLinks;
  accountType?: 'INDIVIDUAL' | 'ORGANIZATION';
  orgType?: 'ENTERPRISE' | 'ASSOCIATION' | 'COOPERATIVE' | 'INSTITUTION';
  sector?: string;
  legalRepresentative?: string;
  territory?: string;
  country?: string;
}

interface AuthContextType {
  currentUser: UserAccount | null;
  competitionActor: AuthenticatedSession['user'] | null;
  competitionRole: CompetitionRole;
  memberStatus: MemberStatus;
  authToken: string | null;
  usersList: UserAccount[];
  isAuthenticated: boolean;
  isAdmin: boolean;
  isNationAdmin: boolean;
  login: (email: string, password?: string) => Promise<{ success: boolean; message?: string }>;
  claimSuperAdmin: (password: string, name?: string) => Promise<{ success: boolean; message?: string }>;
  register: (
    payload: RegisterPayload | string,
    email?: string,
    password?: string
  ) => Promise<{ success: boolean; message?: string; profileId?: string }>;
  refreshUser: () => Promise<void>;
  updateProfile: (data: Partial<UserAccount>) => void;
  logout: () => void;
  updateUserRole: (userId: string, newRole: UserRole) => void;
  deleteUser: (userId: string) => void;
}

const defaultAuthContext: AuthContextType = {
  currentUser: null,
  competitionActor: null,
  competitionRole: 'PUBLIC',
  memberStatus: 'ACTIVE',
  authToken: null,
  usersList: [],
  isAuthenticated: false,
  isAdmin: false,
  isNationAdmin: false,
  login: async () => ({ success: false, message: 'Auth non initialisé' }),
  claimSuperAdmin: async () => ({ success: false, message: 'Auth non initialisé' }),
  register: async () => ({ success: false, message: 'Auth non initialisé' }),
  refreshUser: async () => {},
  updateProfile: () => {},
  logout: () => {},
  updateUserRole: () => {},
  deleteUser: () => {},
};

const AuthContext = createContext<AuthContextType>(defaultAuthContext);

function mapSessionUserToAccount(user: AuthenticatedSession['user']): UserAccount {
  const legacyRole: UserRole =
    user.role === 'ADMIN'
      ? 'ADMIN'
      : user.role === 'SPECIALIST' || user.role === 'ANIMATOR'
      ? 'CREATOR'
      : 'USER';

  return {
    id: user.id,
    email: user.email,
    name: user.name,
    role: legacyRole,
    competitionRole: user.role,
    status: user.status,
    nationId: user.nationId,
    categoryId: user.categoryId,
    organizationId: user.organizationId,
    profileId: user.profileId,
    accountType: user.role === 'ORGANIZATION' ? 'ORGANIZATION' : 'INDIVIDUAL',
    handle: `@${(user.firstName || 'membre').toLowerCase().replace(/[^a-z0-9]/g, '') || 'membre'}`,
    avatarUrl: user.avatarUrl || '',
    bio: user.bio || '',
    city: user.city || '',
    territory: user.city || '',
    country: user.country || '',
    createdAt: new Date().toISOString().split('T')[0],
    individualDetails: {
      firstName: user.firstName,
      lastName: user.lastName,
      profession: user.role,
    },
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [competitionActor, setCompetitionActor] = useState<AuthenticatedSession['user'] | null>(null);
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(null);
  const [usersList, setUsersList] = useState<UserAccount[]>([]);

  const applySession = (session: AuthenticatedSession) => {
    // Jeton conservé uniquement en mémoire JS (jamais en localStorage/sessionStorage)
    setSessionAuthToken(session.token);
    setCompetitionActor(session.user);
    const account = mapSessionUserToAccount(session.user);
    setCurrentUser(account);
    setUsersList((prev) => {
      const exists = prev.some((u) => u.id === account.id);
      return exists ? prev.map((u) => (u.id === account.id ? account : u)) : [account, ...prev];
    });
  };

  const login = async (email: string, password = ''): Promise<{ success: boolean; message?: string }> => {
    try {
      const session = await yonyRepository.login(email.trim().toLowerCase(), password);
      applySession(session);
      return { success: true };
    } catch (err: any) {
      return { success: false, message: err?.message || 'Identifiants invalides.' };
    }
  };

  const claimSuperAdmin = async (
    password: string,
    name?: string
  ): Promise<{ success: boolean; message?: string }> => {
    try {
      const session = await yonyRepository.claimSuperAdmin(password, name);
      applySession(session);
      return { success: true };
    } catch (err: any) {
      return { success: false, message: err?.message || 'Activation impossible.' };
    }
  };

  const register = async (
    payload: RegisterPayload | string,
    emailArg?: string,
    passwordArg?: string
  ): Promise<{ success: boolean; message?: string; profileId?: string }> => {
    const isObj = typeof payload === 'object';
    const cleanEmail = (isObj ? payload.email : emailArg || '').trim().toLowerCase();
    const cleanPassword = isObj ? payload.password : passwordArg || '';
    const cleanName = isObj ? payload.name : payload;

    try {
      const session = await yonyRepository.register({
        name: cleanName,
        email: cleanEmail,
        password: cleanPassword,
        nationId: isObj ? payload.nationId : undefined,
        track: isObj ? payload.track : 'NATION',
        requestedSpace: isObj ? payload.requestedSpace : 'culture',
        requestedRole: isObj ? payload.requestedRole : 'SPECIALIST',
        categoryId: isObj ? payload.categoryId : undefined,
        city: isObj ? payload.city || payload.territory : undefined,
        bio: isObj ? payload.bio : undefined,
        motivation: isObj ? payload.motivation : undefined,
        socialLinks: isObj ? payload.socialLinks : undefined,
        accountType: isObj ? payload.accountType : 'INDIVIDUAL',
      });
      applySession(session);
      return { success: true, profileId: session.user.profileId };
    } catch (err: any) {
      return { success: false, message: err?.message || 'Erreur lors de la création du compte.' };
    }
  };

  const refreshUser = async () => {
    const me = await yonyRepository.getMe();
    if (me) {
      setCompetitionActor(me);
      setCurrentUser(mapSessionUserToAccount(me));
    }
  };

  const updateProfile = (data: Partial<UserAccount>) => {
    setCurrentUser((prev) => (prev ? { ...prev, ...data } : null));
  };

  const logout = () => {
    setSessionAuthToken(null);
    setCompetitionActor(null);
    setCurrentUser(null);
  };

  const updateUserRole = () => {};
  const deleteUser = () => {};

  const isAuthenticated = Boolean(competitionActor);
  const competitionRole: CompetitionRole = competitionActor?.role || 'PUBLIC';
  const memberStatus: MemberStatus = competitionActor?.status || 'ACTIVE';
  const isAdmin =
    (competitionRole === 'ADMIN' || Boolean(competitionActor?.isSuperAdmin)) &&
    memberStatus === 'ACTIVE';
  const isNationAdmin =
    isAdmin ||
    ((competitionRole === 'ANIMATOR' || competitionRole === 'MODERATOR') &&
      memberStatus === 'ACTIVE');

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        competitionActor,
        competitionRole,
        memberStatus,
        authToken: getSessionAuthToken(),
        usersList,
        isAuthenticated,
        isAdmin,
        isNationAdmin,
        login,
        claimSuperAdmin,
        register,
        refreshUser,
        updateProfile,
        logout,
        updateUserRole,
        deleteUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  return context ?? defaultAuthContext;
};
