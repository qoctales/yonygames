import {
  collection,
  deleteDoc,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  Timestamp,
  updateDoc,
} from 'firebase/firestore';
import { auth, db, handleFirestoreError, OperationType } from './firebase';

export type ApplicationRole =
  | 'YONY_STAR'
  | 'NATION_MEMBER'
  | 'SPONSOR'
  | 'PARTNER_CULTURE';

export type ApplicationStatus = 'NEW' | 'CONTACTED' | 'VALIDATED';
export type SupportedLang = 'fr' | 'en' | 'es' | 'pt';

export const FOUNDER_EMAILS = [
  'akimnonvide@gmail.com',
  'qoctales@gmail.com',
  'nonvideromeo@gmail.com',
] as const;

export function isFounderEmail(email?: string | null): boolean {
  if (!email) return false;
  return (FOUNDER_EMAILS as readonly string[]).includes(email.trim().toLowerCase());
}

export interface FounderApplicationRecord {
  id: string;
  role: ApplicationRole;
  firstName: string;
  lastName: string;
  country: string;
  nationId?: string;
  amazoneValue?: string;
  organizationName?: string;
  socialLink?: string;
  bio: string;
  contact: string;
  lang: SupportedLang;
  status: ApplicationStatus;
  notes?: string;
  createdAtMs: number;
  updatedAtMs: number;
}

export interface CreateFounderApplicationInput {
  role: ApplicationRole;
  firstName: string;
  lastName: string;
  country: string;
  nationId?: string;
  amazoneValue?: string;
  organizationName?: string;
  socialLink?: string;
  bio: string;
  contact: string;
  lang: SupportedLang;
}

const COLLECTION_NAME = 'founder_applications';

function cleanStr(val: string | undefined, maxLen: number): string {
  return (val || '').trim().slice(0, maxLen);
}

function generateApplicationId(): string {
  const rand = Math.random().toString(36).slice(2, 10);
  return `app_${Date.now()}_${rand}`;
}

export async function submitFounderApplication(
  input: CreateFounderApplicationInput
): Promise<string> {
  const id = generateApplicationId();
  const payload: Record<string, unknown> = {
    role: input.role,
    firstName: cleanStr(input.firstName, 80),
    lastName: cleanStr(input.lastName, 80),
    country: cleanStr(input.country, 100),
    bio: cleanStr(input.bio, 600),
    contact: cleanStr(input.contact, 160),
    lang: input.lang,
    status: 'NEW' as ApplicationStatus,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  const nationId = cleanStr(input.nationId, 80);
  if (nationId) payload.nationId = nationId;

  const amazoneValue = cleanStr(input.amazoneValue, 80);
  if (amazoneValue) payload.amazoneValue = amazoneValue;

  const orgName = cleanStr(input.organizationName, 120);
  if (orgName) payload.organizationName = orgName;

  const socialLink = cleanStr(input.socialLink, 300);
  if (socialLink) payload.socialLink = socialLink;

  try {
    await setDoc(doc(db, COLLECTION_NAME, id), payload);
    return id;
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, `${COLLECTION_NAME}/${id}`);
  }
}

export async function listFounderApplications(): Promise<FounderApplicationRecord[]> {
  if (!auth.currentUser) {
    return [];
  }
  try {
    const q = query(
      collection(db, COLLECTION_NAME),
      orderBy('createdAt', 'desc'),
      limit(200)
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => {
      const data = d.data() as Record<string, unknown>;
      const created = data.createdAt instanceof Timestamp ? data.createdAt.toMillis() : Date.now();
      const updated = data.updatedAt instanceof Timestamp ? data.updatedAt.toMillis() : created;
      return {
        id: d.id,
        role: (data.role as ApplicationRole) || 'NATION_MEMBER',
        firstName: String(data.firstName || ''),
        lastName: String(data.lastName || ''),
        country: String(data.country || ''),
        nationId: data.nationId ? String(data.nationId) : undefined,
        amazoneValue: data.amazoneValue ? String(data.amazoneValue) : undefined,
        organizationName: data.organizationName ? String(data.organizationName) : undefined,
        socialLink: data.socialLink ? String(data.socialLink) : undefined,
        bio: String(data.bio || ''),
        contact: String(data.contact || ''),
        lang: (data.lang as SupportedLang) || 'fr',
        status: (data.status as ApplicationStatus) || 'NEW',
        notes: data.notes ? String(data.notes) : undefined,
        createdAtMs: created,
        updatedAtMs: updated,
      };
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, COLLECTION_NAME);
  }
}

export async function updateFounderApplicationStatus(
  id: string,
  status: ApplicationStatus,
  notes?: string
): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  const patch: Record<string, unknown> = {
    status,
    updatedAt: serverTimestamp(),
  };
  if (typeof notes === 'string') {
    patch.notes = cleanStr(notes, 1000);
  }
  try {
    await updateDoc(doc(db, COLLECTION_NAME, id), patch);
  } catch (error) {
    handleFirestoreError(error, OperationType.UPDATE, path);
  }
}

export async function deleteFounderApplication(id: string): Promise<void> {
  const path = `${COLLECTION_NAME}/${id}`;
  try {
    await deleteDoc(doc(db, COLLECTION_NAME, id));
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, path);
  }
}
