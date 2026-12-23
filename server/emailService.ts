/**
 * Service de notifications e-mail de « LES JEUX DE YONY ».
 * Enregistre chaque notification dans la boîte d'envoi persistée (mode simulé par défaut)
 * et expédie réellement l'e-mail via Resend lorsque `RESEND_API_KEY` est configuré.
 */
import crypto from 'crypto';
import type { EmailNotificationRecord, MembershipApplication } from '../src/domain/types';
import { PARTICIPATION_SPACE_LABELS, ROLE_LABELS } from '../shared/competitionRules';

export const DEFAULT_ADMIN_EMAIL = 'akimnonvide@gmail.com';

export function getAdminNotificationEmail(): string {
  const configured = process.env.ADMIN_NOTIFICATION_EMAIL?.trim();
  if (configured && configured.includes('@')) return configured;
  return DEFAULT_ADMIN_EMAIL;
}

export function isLiveEmailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

async function dispatchEmail(params: {
  to: string;
  subject: string;
  bodyText: string;
  kind: EmailNotificationRecord['kind'];
  relatedApplicationId?: string;
}): Promise<EmailNotificationRecord> {
  const id = `mail-${Date.now().toString(36)}-${crypto.randomBytes(3).toString('hex')}`;
  const createdAt = new Date().toISOString();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const fromAddress = process.env.RESEND_FROM_EMAIL?.trim() || 'Les Jeux de Yony <onboarding@resend.dev>';

  if (!apiKey) {
    return {
      id,
      to: params.to,
      subject: params.subject,
      bodyText: params.bodyText,
      kind: params.kind,
      relatedApplicationId: params.relatedApplicationId,
      mode: 'simulated',
      createdAt,
    };
  }

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromAddress,
        to: [params.to],
        subject: params.subject,
        text: params.bodyText,
      }),
    });

    const data = (await response.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!response.ok) {
      return {
        id,
        to: params.to,
        subject: params.subject,
        bodyText: params.bodyText,
        kind: params.kind,
        relatedApplicationId: params.relatedApplicationId,
        mode: 'failed',
        errorMessage: data?.message || `HTTP ${response.status}`,
        createdAt,
      };
    }

    return {
      id,
      to: params.to,
      subject: params.subject,
      bodyText: params.bodyText,
      kind: params.kind,
      relatedApplicationId: params.relatedApplicationId,
      mode: 'sent',
      providerMessageId: data?.id,
      createdAt,
    };
  } catch (err) {
    return {
      id,
      to: params.to,
      subject: params.subject,
      bodyText: params.bodyText,
      kind: params.kind,
      relatedApplicationId: params.relatedApplicationId,
      mode: 'failed',
      errorMessage: err instanceof Error ? err.message : 'Erreur réseau',
      createdAt,
    };
  }
}

export async function sendNewApplicationAdminEmail(
  app: MembershipApplication
): Promise<EmailNotificationRecord> {
  const adminTo = getAdminNotificationEmail();
  const trackLabel =
    app.track === 'AMAZONES'
      ? 'Cercle des 360 Amazones'
      : `Nation : ${app.nationFlag} ${app.nationName}`;
  const spaceLabel = PARTICIPATION_SPACE_LABELS[app.requestedSpace] || app.requestedSpace;
  const roleLabel = ROLE_LABELS[app.requestedRole] || app.requestedRole;
  const categoryLine = app.categoryLabel ? `\nSpécialité demandée : ${app.categoryLabel}` : '';
  const socials = Object.entries(app.socialLinks || {})
    .filter(([, value]) => Boolean(value))
    .map(([k, v]) => `- ${k}: ${v}`)
    .join('\n');

  const bodyText = [
    `Bonjour,`,
    ``,
    `Une nouvelle candidature vient d'être déposée sur Les Jeux de Yony.`,
    ``,
    `Candidat(e) : ${app.fullName}`,
    `E-mail : ${app.email}`,
    `Ville : ${app.city || 'Non précisée'}`,
    `Parcours : ${trackLabel}`,
    `Espace souhaité : ${spaceLabel}`,
    `Rôle demandé : ${roleLabel}${categoryLine}`,
    ``,
    `Présentation :\n${app.bio || 'Non renseignée'}`,
    ``,
    `Motivation :\n${app.motivation || 'Non renseignée'}`,
    socials ? `\nRéseaux sociaux :\n${socials}` : '',
    ``,
    `Ouvrez le panneau d'administration (/admin) pour examiner et valider ou refuser cette demande.`,
  ]
    .filter(Boolean)
    .join('\n');

  return dispatchEmail({
    to: adminTo,
    subject: `[Jeux de Yony] Nouvelle candidature : ${app.fullName} (${trackLabel})`,
    bodyText,
    kind: 'NEW_APPLICATION_ADMIN',
    relatedApplicationId: app.id,
  });
}

export async function sendApplicantReceiptEmail(
  app: MembershipApplication
): Promise<EmailNotificationRecord> {
  const trackLabel =
    app.track === 'AMAZONES'
      ? 'Cercle des 360 Amazones'
      : `${app.nationFlag} ${app.nationName}`;

  const bodyText = [
    `Bonjour ${app.fullName},`,
    ``,
    `Votre demande de compte sur Les Jeux de Yony a bien été enregistrée.`,
    `Parcours demandé : ${trackLabel}`,
    `Statut actuel : En attente de validation`,
    ``,
    `Votre page personnelle est créée et vide. Dès que l'administration aura validé votre candidature, vous pourrez compléter votre profil et publier vos contenus.`,
    ``,
    `À très bientôt dans l'arène culturelle,`,
    `L'équipe des Jeux de Yony`,
  ].join('\n');

  return dispatchEmail({
    to: app.email,
    subject: `Votre candidature aux Jeux de Yony est enregistrée`,
    bodyText,
    kind: 'APPLICATION_RECEIVED',
    relatedApplicationId: app.id,
  });
}

export async function sendApplicationDecisionEmail(
  app: MembershipApplication,
  decision: 'APPROVED' | 'REJECTED',
  adminNote?: string
): Promise<EmailNotificationRecord> {
  const approved = decision === 'APPROVED';
  const roleLabel = ROLE_LABELS[app.assignedRole || app.requestedRole] || app.requestedRole;
  const trackLabel =
    app.track === 'AMAZONES'
      ? 'Cercle des 360 Amazones'
      : `${app.nationFlag} ${app.nationName}`;

  const bodyText = approved
    ? [
        `Bonjour ${app.fullName},`,
        ``,
        `Bonne nouvelle : votre candidature aux Jeux de Yony a été validée !`,
        `Parcours : ${trackLabel}`,
        `Statut attribué : ${roleLabel}`,
        adminNote ? `\nMessage de l'administration : ${adminNote}` : '',
        ``,
        `Connectez-vous à votre compte pour découvrir votre page et publier vos premières créations.`,
        ``,
        `Bienvenue officiellement,`,
        `L'équipe des Jeux de Yony`,
      ]
        .filter(Boolean)
        .join('\n')
    : [
        `Bonjour ${app.fullName},`,
        ``,
        `Après examen de votre dossier pour ${trackLabel}, votre demande n'a pas été retenue pour cette édition.`,
        adminNote ? `\nPrécision de l'administration : ${adminNote}` : '',
        ``,
        `Votre compte reste consultable en mode public et vous pouvez mettre à jour vos informations.`,
        ``,
        `Bien chaleureusement,`,
        `L'équipe des Jeux de Yony`,
      ]
        .filter(Boolean)
        .join('\n');

  return dispatchEmail({
    to: app.email,
    subject: approved
      ? `Bienvenue aux Jeux de Yony : votre compte est validé`
      : `Décision concernant votre candidature aux Jeux de Yony`,
    bodyText,
    kind: approved ? 'APPLICATION_APPROVED' : 'APPLICATION_REJECTED',
    relatedApplicationId: app.id,
  });
}
