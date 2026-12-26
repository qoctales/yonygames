import 'dotenv/config';
import express, { Request, Response } from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

import { DOCUMENTARIES, DUOS, PROTAGONISTS } from './src/data/mockData';
import { EXPLORER_CATEGORIES, EXPLORER_CATALOG } from './src/data/explorerTopicsData';
import { VISION_CHAPTERS } from './src/data/visionChaptersI18n';
import { JOIN_TRACKS } from './src/data/rejoindreDataI18n';
import { DELEGATION_QUOTAS, SPECIALIST_CATEGORIES } from './shared/competitionRules';
import {
  ServerUserRecord,
  signAuthToken,
  toPublicUser,
  verifyAuthToken,
  yonyStore,
} from './server/yonyStore';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const httpServer = createServer(app);

// Parse CLI arguments (--port 3000 --host 0.0.0.0) passed by AI Studio runner
const args = process.argv.slice(2);
function resolvePort(): number {
  const portIdx = args.indexOf('--port');
  if (portIdx !== -1 && args[portIdx + 1]) {
    const parsed = parseInt(args[portIdx + 1], 10);
    if (!isNaN(parsed) && parsed !== 8080) return parsed;
  }
  // Port 8080 is reserved for nginx reverse proxy in AI Studio.
  // The app dev server must always listen on port 3000.
  if (process.env.PORT && process.env.PORT !== '8080') {
    const parsed = parseInt(process.env.PORT, 10);
    if (!isNaN(parsed)) return parsed;
  }
  return 3000;
}

function resolveHost(): string {
  const hostIdx = args.indexOf('--host');
  if (hostIdx !== -1 && args[hostIdx + 1]) {
    return args[hostIdx + 1];
  }
  return process.env.HOST || '0.0.0.0';
}

const PORT = resolvePort();
const HOST = resolveHost();
const isProd = process.env.NODE_ENV === 'production';

// In-memory data store for live collaboration and messaging
const inMemoryPledges: any[] = [];
const inMemoryMessages: any[] = [];
const inMemoryThreads: any[] = [];

function resolveAuthenticatedUser(req: Request): ServerUserRecord | null {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const token = authHeader.slice(7).trim();
  const userId = verifyAuthToken(token);
  if (!userId) return null;
  return yonyStore.findUserById(userId);
}

// Socket.IO
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST'],
    credentials: true,
  },
});

const connectedUsers = new Map<string, string>();

io.on('connection', (socket) => {
  socket.on('authenticate', (token: string) => {
    connectedUsers.set(token, socket.id);
    socket.emit('authenticated', { token });
  });

  socket.on('join_thread', (threadId: string) => {
    socket.join(`thread:${threadId}`);
  });

  socket.on('leave_thread', (threadId: string) => {
    socket.leave(`thread:${threadId}`);
  });

  socket.on('typing', (data: { threadId: string; isTyping: boolean; userId?: string }) => {
    socket.to(`thread:${data.threadId}`).emit('user_typing', data);
  });

  socket.on('message', (msg: any) => {
    if (msg?.threadId) {
      socket.to(`thread:${msg.threadId}`).emit('message', msg);
    }
  });

  socket.on('disconnect', () => {
    for (const [userId, sId] of connectedUsers.entries()) {
      if (sId === socket.id) {
        connectedUsers.delete(userId);
        break;
      }
    }
  });
});

app.use(cors());
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true }));

// =============================================
// API ROUTES
// =============================================

// Health check
app.get('/api/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    service: 'Yonywood API',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
  });
});

// =============================================
// VISION AUDIO NARRATION (Gemini TTS v1beta, cache disque)
// =============================================
const TTS_ALLOWED_LANGS = new Set(['fr', 'en', 'es', 'pt']);
const TTS_LANG_LOCALE: Record<string, string> = {
  fr: 'fr-FR',
  en: 'en-US',
  es: 'es-ES',
  pt: 'pt-BR',
};
const TTS_CACHE_DIR = path.resolve(__dirname, 'cache', 'vision-tts');
const TTS_IN_FLIGHT = new Map<string, Promise<string>>();
let ttsCooldownUntilMs = 0;

function formatVisionSpokenScript(rawScript: string): string {
  return rawScript
    .replace(/\bYanantin\b/gi, 'yananteen')
    .replace(/\bIkin\b/gi, 'ikain');
}

function isRateLimitError(err: any): boolean {
  const status = err?.status ?? err?.statusCode ?? err?.code;
  const msg = String(err?.message || err || '').toLowerCase();
  return status === 429 || msg.includes('429') || msg.includes('rate limit') || msg.includes('quota');
}

async function generateOrGetVisionWav(chapterId: string, lang: 'fr' | 'en' | 'es' | 'pt'): Promise<
  { ok: true; filePath: string } | { ok: false; status: number; error: string }
> {
  const chapterList = VISION_CHAPTERS[lang];
  const chapter = chapterList?.find((c) => c.id === chapterId);
  if (!chapter) {
    return { ok: false, status: 404, error: 'Chapitre introuvable.' };
  }

  const cacheKey = `v6_${lang}_${chapterId}`;
  const cacheFile = path.join(TTS_CACHE_DIR, `${cacheKey}.wav`);
  try {
    if (fs.existsSync(cacheFile) && fs.statSync(cacheFile).size > 1000) {
      return { ok: true, filePath: cacheFile };
    }
  } catch {
    // ignore cache stat errors
  }

  if (!audioAi) {
    return {
      ok: false,
      status: 503,
      error: 'Synthèse vocale studio indisponible (GEMINI_API_KEY manquante).',
    };
  }

  if (Date.now() < ttsCooldownUntilMs) {
    return {
      ok: false,
      status: 429,
      error: 'Quota temporairement atteint. Lecture basculée sur la voix locale.',
    };
  }

  let job = TTS_IN_FLIGHT.get(cacheKey);
  if (!job) {
    const spokenScript = formatVisionSpokenScript(chapter.voiceScript);
    job = (async () => {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: spokenScript,
            annotations: [
              {
                type: 'speech_metadata',
                style:
                  'Deep, low-pitched, resonant, warm, calm, dignified bass-baritone voice of a mature Black man storyteller with a grounded West African elder timbre, speaking slowly with soothing depth and quiet authority. Pronounce "yananteen" and "ikain" faithfully as written.',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: TTS_LANG_LOCALE[lang] || 'fr-FR',
              voice: 'Charon',
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        throw new Error('Aucun flux audio généré.');
      }

      const wavBuffer = Buffer.from(audio.data, 'base64');
      fs.mkdirSync(TTS_CACHE_DIR, { recursive: true });
      fs.writeFileSync(cacheFile, wavBuffer);
      return cacheFile;
    })().finally(() => {
      TTS_IN_FLIGHT.delete(cacheKey);
    });
    TTS_IN_FLIGHT.set(cacheKey, job);
  }

  try {
    const filePath = await job;
    return { ok: true, filePath };
  } catch (err: any) {
    if (isRateLimitError(err)) {
      // Évite les appels répétés et les délais de 10s quand le quota est épuisé
      ttsCooldownUntilMs = Date.now() + 10 * 60 * 1000;
      console.warn('[Vision TTS]: Quota atteint, bascule sur la voix locale.');
      return {
        ok: false,
        status: 429,
        error: 'Quota temporairement atteint. Lecture basculée sur la voix locale.',
      };
    }
    console.error('[Vision TTS Error]:', err?.message || err);
    return {
      ok: false,
      status: 502,
      error: 'Erreur lors de la génération de la narration audio.',
    };
  }
}

async function handleVisionTtsRequest(req: Request, res: Response, chapterId: unknown, lang: unknown) {
  if (
    typeof chapterId !== 'string' ||
    typeof lang !== 'string' ||
    !TTS_ALLOWED_LANGS.has(lang) ||
    !/^vision-\d{2}-[a-z0-9-]+$/.test(chapterId)
  ) {
    res.status(400).json({ error: 'Paramètres audio invalides.' });
    return;
  }

  const result = await generateOrGetVisionWav(chapterId, lang as 'fr' | 'en' | 'es' | 'pt');
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error, fallback: true });
    return;
  }

  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.setHeader('Content-Type', 'audio/wav');
  res.sendFile(result.filePath);
}

const audioAi = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      apiVersion: 'v1beta',
      httpOptions: {
        timeout: 12000,
        retryOptions: { attempts: 1 },
        headers: { 'User-Agent': 'aistudio-build' },
      },
    })
  : null;

app.get('/api/vision-tts/:lang/:chapterId.wav', (req: Request, res: Response) => {
  void handleVisionTtsRequest(req, res, req.params.chapterId, req.params.lang);
});

app.post('/api/vision-tts', (req: Request, res: Response) => {
  const { chapterId, lang } = req.body || {};
  void handleVisionTtsRequest(req, res, chapterId, lang);
});

// =============================================
// REJOINDRE AUDIO NARRATION (voix de femme noire chaude et grave, Kore)
// =============================================
const JOIN_TTS_CACHE_DIR = path.resolve(__dirname, 'cache', 'rejoindre-tts');

function findJoinExplanationCard(cardId: string, lang: 'fr' | 'en' | 'es' | 'pt') {
  const tracks = JOIN_TRACKS[lang] || [];
  for (const track of tracks) {
    if (track.audioId === cardId) {
      return { id: track.audioId, voiceScript: track.voiceScript };
    }
    const found = track.explanationCards.find((card) => card.id === cardId);
    if (found) return found;
  }
  return null;
}

async function generateOrGetRejoindreWav(
  cardId: string,
  lang: 'fr' | 'en' | 'es' | 'pt'
): Promise<{ ok: true; filePath: string } | { ok: false; status: number; error: string }> {
  const card = findJoinExplanationCard(cardId, lang);
  if (!card) {
    return { ok: false, status: 404, error: 'Carte introuvable.' };
  }

  const cacheKey = `r1_${lang}_${cardId}`;
  const cacheFile = path.join(JOIN_TTS_CACHE_DIR, `${cacheKey}.wav`);
  try {
    if (fs.existsSync(cacheFile) && fs.statSync(cacheFile).size > 1000) {
      return { ok: true, filePath: cacheFile };
    }
  } catch {
    // ignore cache stat errors
  }

  if (!audioAi) {
    return {
      ok: false,
      status: 503,
      error: 'Synthèse vocale studio indisponible (GEMINI_API_KEY manquante).',
    };
  }

  if (Date.now() < ttsCooldownUntilMs) {
    return {
      ok: false,
      status: 429,
      error: 'Quota temporairement atteint. Lecture basculée sur la voix locale.',
    };
  }

  let job = TTS_IN_FLIGHT.get(cacheKey);
  if (!job) {
    job = (async () => {
      const interaction = await audioAi.interactions.create({
        model: 'gemini-3.8-flash-lite-tts',
        input: [
          {
            type: 'text',
            text: card.voiceScript,
            annotations: [
              {
                type: 'speech_metadata',
                style:
                  'Warm, deep, resonant, calm, dignified alto voice of a mature Black woman storyteller, speaking smoothly with soothing warmth, welcoming poise, and quiet authority.',
              },
            ],
          },
        ],
        response_format: { type: 'audio' },
        generation_config: {
          speech_config: [
            {
              language: TTS_LANG_LOCALE[lang] || 'fr-FR',
              voice: 'Kore',
            },
          ],
        },
        store: false,
      });

      const audio = interaction.output_audio;
      if (!audio?.data) {
        throw new Error('Aucun flux audio généré.');
      }

      const wavBuffer = Buffer.from(audio.data, 'base64');
      fs.mkdirSync(JOIN_TTS_CACHE_DIR, { recursive: true });
      fs.writeFileSync(cacheFile, wavBuffer);
      return cacheFile;
    })().finally(() => {
      TTS_IN_FLIGHT.delete(cacheKey);
    });
    TTS_IN_FLIGHT.set(cacheKey, job);
  }

  try {
    const filePath = await job;
    return { ok: true, filePath };
  } catch (err: any) {
    if (isRateLimitError(err)) {
      ttsCooldownUntilMs = Date.now() + 10 * 60 * 1000;
      console.warn('[Rejoindre TTS]: Quota atteint, bascule sur la voix locale.');
      return {
        ok: false,
        status: 429,
        error: 'Quota temporairement atteint. Lecture basculée sur la voix locale.',
      };
    }
    console.error('[Rejoindre TTS Error]:', err?.message || err);
    return {
      ok: false,
      status: 502,
      error: 'Erreur lors de la génération de la narration audio.',
    };
  }
}

async function handleRejoindreTtsRequest(
  req: Request,
  res: Response,
  cardId: unknown,
  lang: unknown
) {
  if (
    typeof cardId !== 'string' ||
    typeof lang !== 'string' ||
    !TTS_ALLOWED_LANGS.has(lang) ||
    !/^[a-z]{2}-\d+$/.test(cardId)
  ) {
    res.status(400).json({ error: 'Paramètres audio invalides.' });
    return;
  }

  const result = await generateOrGetRejoindreWav(cardId, lang as 'fr' | 'en' | 'es' | 'pt');
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error, fallback: true });
    return;
  }

  res.setHeader('Cache-Control', 'public, max-age=86400');
  res.setHeader('Content-Type', 'audio/wav');
  res.sendFile(result.filePath);
}

app.get('/api/rejoindre-tts/:lang/:cardId.wav', (req: Request, res: Response) => {
  void handleRejoindreTtsRequest(req, res, req.params.cardId, req.params.lang);
});

app.post('/api/rejoindre-tts', (req: Request, res: Response) => {
  const { cardId, lang } = req.body || {};
  void handleRejoindreTtsRequest(req, res, cardId, lang);
});

// Series
app.get('/api/series', (_req: Request, res: Response) => {
  res.json(DOCUMENTARIES);
});

app.get('/api/series/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const doc = DOCUMENTARIES.find((d) => d.id === id || d.slug === id);
  if (!doc) {
    res.status(404).json({ error: 'Série non trouvée' });
    return;
  }
  const seriesProtagonists = PROTAGONISTS.filter((p) => p.documentaryId === doc.id);
  const seriesDuos = DUOS.filter((d) => d.documentaryId === doc.id);
  res.json({
    ...doc,
    protagonists: seriesProtagonists,
    duos: seriesDuos,
  });
});

// Duos
app.get('/api/duos', (req: Request, res: Response) => {
  const { series } = req.query;
  let result = DUOS;
  if (series && typeof series === 'string') {
    const filter = series.split(',').map((s) => s.trim()).filter(Boolean);
    if (filter.length > 0) {
      result = DUOS.filter((d) => filter.includes(d.documentaryId));
    }
  }
  res.json(result);
});

app.get('/api/duos/:id', (req: Request, res: Response) => {
  const { id } = req.params;
  const duo = DUOS.find((d) => d.id === id || d.slug === id);
  if (!duo) {
    res.status(404).json({ error: 'Duo non trouvé' });
    return;
  }
  res.json(duo);
});

// Explorer (Astrolabe)
app.get('/api/explorer/categories', (_req: Request, res: Response) => {
  res.json(EXPLORER_CATEGORIES);
});

// Redirection permanente /memoires -> /sagesses
app.get('/memoires', (_req: Request, res: Response) => {
  res.redirect(301, '/sagesses');
});

// Redirection permanente /entreprises -> /focus
app.get(['/entreprises', '/entreprise', '/lumieres'], (_req: Request, res: Response) => {
  res.redirect(301, '/focus');
});

app.get('/api/explorer/topics/:category', (req: Request, res: Response) => {
  let { category } = req.params;
  if (category === 'memoires') {
    category = 'sagesses';
  }
  const topics = (EXPLORER_CATALOG as Record<string, any>)[category] || [];
  res.json(topics);
});

// Coproduction
app.post('/api/coproduction/pledge', (req: Request, res: Response) => {
  const { seriesId, sharesCount, amount } = req.body;
  const pledge = {
    id: `pledge-${Date.now()}`,
    seriesId,
    sharesCount: Number(sharesCount) || 1,
    amount: Number(amount) || 10,
    createdAt: new Date().toISOString(),
    status: 'confirmed',
  };
  inMemoryPledges.push(pledge);
  res.status(201).json({ message: 'Coproduction confirmée avec succès', pledge });
});

app.get('/api/coproduction/portfolio', (_req: Request, res: Response) => {
  const totalShares = inMemoryPledges.reduce((sum, p) => sum + p.sharesCount, 0);
  const totalAmount = inMemoryPledges.reduce((sum, p) => sum + p.amount, 0);
  res.json({
    pledges: inMemoryPledges,
    summary: {
      totalShares,
      totalAmount,
      seriesCount: new Set(inMemoryPledges.map((p) => p.seriesId)).size,
    },
  });
});

app.get('/api/coproduction/simulation', (req: Request, res: Response) => {
  const { seriesId, sharesCount = '10' } = req.query;
  const shares = parseInt(sharesCount as string, 10) || 10;
  const PRICE_PER_SHARE = 10;
  const investedAmount = shares * PRICE_PER_SHARE;

  const scenarios = [
    {
      label: 'Scénario conservateur',
      viewerCount: 100000,
      revenuePerViewer: 0.05,
      projectedRevenue: 5000,
      yourShare: (shares / 1000) * 5000,
      roi: (((shares / 1000) * 5000 - investedAmount) / investedAmount) * 100,
    },
    {
      label: 'Scénario modéré',
      viewerCount: 500000,
      revenuePerViewer: 0.08,
      projectedRevenue: 40000,
      yourShare: (shares / 1000) * 40000,
      roi: (((shares / 1000) * 40000 - investedAmount) / investedAmount) * 100,
    },
    {
      label: 'Scénario optimiste',
      viewerCount: 2000000,
      revenuePerViewer: 0.12,
      projectedRevenue: 240000,
      yourShare: (shares / 1000) * 240000,
      roi: (((shares / 1000) * 240000 - investedAmount) / investedAmount) * 100,
    },
  ];

  const series = DOCUMENTARIES.find((d) => d.id === seriesId);

  res.json({
    sharesCount: shares,
    pricePerShare: PRICE_PER_SHARE,
    investedAmount,
    series: series ? { id: series.id, title: series.title } : null,
    scenarios,
  });
});

// Messaging
const handleGetThreads = (_req: Request, res: Response) => {
  res.json(inMemoryThreads);
};
const handleGetInvitations = (_req: Request, res: Response) => {
  res.json([]);
};
const handlePostMessage = (req: Request, res: Response) => {
  const { id } = req.params;
  const { text } = req.body;
  const message = {
    id: `msg-${Date.now()}`,
    threadId: id,
    content: text,
    createdAt: new Date().toISOString(),
  };
  inMemoryMessages.push(message);
  io.to(`thread:${id}`).emit('message', message);
  res.status(201).json(message);
};

app.get(['/api/messaging/threads', '/api/messages/threads'], handleGetThreads);
app.get(['/api/messaging/invitations', '/api/messages/invitations'], handleGetInvitations);
app.post(['/api/messaging/threads/:id/messages', '/api/messages/threads/:id/messages'], handlePostMessage);

app.post(['/api/messaging/invitations/:id/accept', '/api/messages/invitations/:id/accept'], (req: Request, res: Response) => {
  res.json({ success: true, invitationId: req.params.id, status: 'accepted' });
});

app.post(['/api/messaging/invitations/:id/decline', '/api/messages/invitations/:id/decline'], (req: Request, res: Response) => {
  res.json({ success: true, invitationId: req.params.id, status: 'declined' });
});

// =============================================
// AUTHENTICATION (SERVEUR AUTORITAIRE, SCRYPT + HMAC)
// =============================================
app.post('/api/auth/register', async (req: Request, res: Response) => {
  const result = await yonyStore.registerCandidate(req.body || {});
  if (result.error || !result.user) {
    res.status(result.status || 400).json({ error: result.error || 'Inscription impossible.' });
    return;
  }
  const token = signAuthToken(result.user.id);
  res.status(201).json({
    message: 'Candidature enregistrée et compte créé avec succès',
    token,
    user: toPublicUser(result.user),
    application: result.application,
  });
});

app.post('/api/auth/login', (req: Request, res: Response) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    res.status(400).json({ error: 'Adresse e-mail et mot de passe requis.' });
    return;
  }
  const user = yonyStore.authenticateUser(email, password);
  if (!user) {
    res.status(401).json({ error: 'Identifiants invalides.' });
    return;
  }
  const token = signAuthToken(user.id);
  res.json({
    message: 'Connexion réussie',
    token,
    user: toPublicUser(user),
  });
});

app.get('/api/auth/me', (req: Request, res: Response) => {
  const user = resolveAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Session non authentifiée' });
    return;
  }
  res.json(toPublicUser(user));
});

app.put('/api/auth/preferences', (req: Request, res: Response) => {
  const user = resolveAuthenticatedUser(req);
  if (!user) {
    res.status(401).json({ error: 'Authentification requise' });
    return;
  }
  res.json({ success: true, preferences: req.body });
});

// =============================================
// API « LES JEUX DE YONY » (COMPÉTITION, RÈGLES & RBAC SERVEUR)
// =============================================
app.get('/api/yony/rules', (_req: Request, res: Response) => {
  res.json({
    quotas: DELEGATION_QUOTAS,
    categories: SPECIALIST_CATEGORIES,
  });
});

app.get('/api/yony/auth/demo-accounts', (_req: Request, res: Response) => {
  res.json({ accounts: yonyStore.getDemoAccountsSummary() });
});

app.get('/api/yony/admin/status', (_req: Request, res: Response) => {
  res.json(yonyStore.getAdminClaimStatus());
});

app.post('/api/yony/admin/claim', (req: Request, res: Response) => {
  const { password, name } = req.body || {};
  const result = yonyStore.claimSuperAdmin(password, name);
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  const token = signAuthToken(result.user.id);
  res.status(201).json({
    message: 'Compte Super-Administrateur activé.',
    token,
    user: toPublicUser(result.user),
  });
});

app.get('/api/yony/admin/overview', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const result = yonyStore.getAdminOverview(actor);
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json(result.stats);
});

app.get('/api/yony/admin/applications', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const result = yonyStore.listApplications(actor, {
    status: typeof req.query.status === 'string' ? req.query.status : undefined,
    track: typeof req.query.track === 'string' ? req.query.track : undefined,
    nationId: typeof req.query.nationId === 'string' ? req.query.nationId : undefined,
    q: typeof req.query.q === 'string' ? req.query.q : undefined,
  });
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json({ applications: result.applications });
});

app.post('/api/yony/admin/applications/:id/review', async (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const { decision, assignedRole, adminNote } = req.body || {};
  const result = await yonyStore.reviewApplication(actor, req.params.id, {
    decision,
    assignedRole,
    adminNote,
  });
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json({ application: result.application });
});

app.get('/api/yony/admin/emails', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const result = yonyStore.listEmailNotifications(actor);
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json({
    emails: result.emails,
    emailDeliveryConfigured: result.emailDeliveryConfigured,
    adminEmail: result.adminEmail,
  });
});

app.get('/api/yony/members', (req: Request, res: Response) => {
  const originParam = req.query.origin;
  const origin =
    originParam === 'NEW' || originParam === 'SEEDED' ? originParam : 'ALL';
  const members = yonyStore.getPublicMembersDirectory({
    track: typeof req.query.track === 'string' ? req.query.track : undefined,
    nationId: typeof req.query.nationId === 'string' ? req.query.nationId : undefined,
    origin,
    q: typeof req.query.q === 'string' ? req.query.q : undefined,
  });
  res.json({ members });
});

app.get('/api/yony/nations', (req: Request, res: Response) => {
  const sort = req.query.sort === 'random' ? 'random' : 'rank';
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  res.json({ nations: yonyStore.getNations(sort, q) });
});

app.get('/api/yony/nations/:id', (req: Request, res: Response) => {
  const overview = yonyStore.getNationDetail(req.params.id);
  if (!overview) {
    res.status(404).json({ error: 'Nation introuvable' });
    return;
  }
  res.json(overview);
});

app.get('/api/yony/amazones', (req: Request, res: Response) => {
  const statusParam = req.query.status;
  const filter =
    statusParam === 'WITH_AMBASSADOR' ||
    statusParam === 'LIBERATED' ||
    statusParam === 'PENDING'
      ? statusParam
      : 'all';
  const q = typeof req.query.q === 'string' ? req.query.q : '';
  res.json(yonyStore.getAmazones(filter, q));
});

app.get('/api/yony/amazones/:id', (req: Request, res: Response) => {
  const detail = yonyStore.getAmazoneDetail(req.params.id);
  if (!detail) {
    res.status(404).json({ error: 'Amazone introuvable' });
    return;
  }
  res.json(detail);
});

app.post('/api/yony/amazones/:number/assign-ambassador', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const num = parseInt(req.params.number, 10);
  if (Number.isNaN(num)) {
    res.status(400).json({ error: 'Numéro d’Amazone invalide.' });
    return;
  }
  const result = yonyStore.assignAmazoneAmbassador(actor, num, req.body || {});
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json(result.detail);
});

app.get('/api/yony/duos', (req: Request, res: Response) => {
  const user = resolveAuthenticatedUser(req);
  res.json({ duos: yonyStore.getDuosForUser(user) });
});

app.post('/api/yony/duos/:id/vote', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const { resonance, authenticity, impact } = req.body || {};
  const result = yonyStore.submitJuryVote(actor, req.params.id, {
    resonance,
    authenticity,
    impact,
  });
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json({
    duo: result.duo,
    updatedNations: result.updatedNations,
    liberatedCount: result.liberatedCount,
  });
});

app.get('/api/yony/profiles', (_req: Request, res: Response) => {
  res.json({ profiles: yonyStore.profiles });
});

app.patch('/api/yony/profiles/me', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const result = yonyStore.updateOwnProfile(actor, req.body || {});
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json({
    user: toPublicUser(result.user),
    profile: result.profile,
  });
});

app.get('/api/yony/profiles/:id', (req: Request, res: Response) => {
  const detail = yonyStore.getIndividualProfile(req.params.id);
  if (!detail) {
    res.status(404).json({ error: 'Profil individuel introuvable' });
    return;
  }
  res.json(detail);
});

app.patch('/api/yony/profiles/:id/status', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const { status } = req.body || {};
  if (status !== 'ACTIVE' && status !== 'INACTIVE') {
    res.status(400).json({ error: 'Statut invalide (ACTIVE ou INACTIVE requis).' });
    return;
  }
  const result = yonyStore.updateMemberStatus(actor, req.params.id, status);
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json({ profile: result.profile });
});

app.get('/api/yony/notifications', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  res.json({ notifications: yonyStore.getNotifications(actor) });
});

app.get('/api/yony/organizations', (_req: Request, res: Response) => {
  res.json({ organizations: yonyStore.organizations });
});

app.get('/api/yony/organizations/:id', (req: Request, res: Response) => {
  const detail = yonyStore.getOrganizationProfile(req.params.id);
  if (!detail) {
    res.status(404).json({ error: 'Organisation introuvable' });
    return;
  }
  res.json(detail);
});

app.post('/api/yony/publications', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const result = yonyStore.createPublication(actor, req.body || {});
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.status(201).json({ publication: result.publication });
});

app.patch('/api/yony/publications/:id/moderate', (req: Request, res: Response) => {
  const actor = resolveAuthenticatedUser(req);
  const { status } = req.body || {};
  if (status !== 'PUBLISHED' && status !== 'PENDING' && status !== 'ARCHIVED') {
    res.status(400).json({ error: 'Statut de publication invalide.' });
    return;
  }
  const result = yonyStore.moderatePublication(actor, req.params.id, status);
  if (!result.ok) {
    const errRes = result as { ok: false; status: number; error: string };
    res.status(errRes.status).json({ error: errRes.error });
    return;
  }
  res.json({ publication: result.publication });
});

// Vite & Static Server
async function startServer() {
  app.use('/archive', (_req: Request, res: Response) => {
    res.status(404).end();
  });

  if (!isProd) {
    app.use(express.static(path.resolve(__dirname, 'public'), { maxAge: '1h' }));
    app.use('/src/assets', express.static(path.resolve(__dirname, 'src/assets'), { maxAge: '1h' }));

    const vite = await createViteServer({
      server: { 
        middlewareMode: true,
        hmr: false,
        ws: false,
        watch: null,
      },
      appType: 'spa',
    });
    app.use(vite.middlewares);

    app.use('*', async (req: Request, res: Response, next) => {
      if (req.originalUrl.startsWith('/api') || req.originalUrl.startsWith('/socket.io')) {
        return next();
      }
      if (req.originalUrl.match(/\.(jpg|jpeg|png|gif|svg|webp|avif|ico|mp4|webm|woff|woff2|ttf|eot)$/i)) {
        res.status(404).end();
        return;
      }
      try {
        const url = req.originalUrl;
        const template = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const html = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e: any) {
        vite.ssrFixStacktrace(e);
        next(e);
      }
    });

    // Express error handler
    app.use((err: any, _req: Request, res: Response, _next: any) => {
      console.error('[YonyWood Server Error]:', err);
      if (!res.headersSent) {
        res.status(500).json({ error: 'Internal Server Error', message: err?.message || String(err) });
      }
    });
  } else {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  }

  httpServer.on('error', (err: any) => {
    if (err.code === 'EADDRINUSE') {
      console.error(`Port ${PORT} is already in use. Exiting cleanly.`);
    } else {
      console.error('HTTP Server error:', err);
    }
    process.exit(1);
  });

  httpServer.listen(PORT, HOST, () => {
    console.log(`🚀 YonyWood server running at http://${HOST}:${PORT}`);
  });
}

// Global safety guards
process.on('uncaughtException', (err) => {
  console.error('[YonyWood] Uncaught Exception:', err);
});

process.on('unhandledRejection', (reason, promise) => {
  console.error('[YonyWood] Unhandled Rejection at:', promise, 'reason:', reason);
});

const gracefulShutdown = () => {
  httpServer.close(() => process.exit(0));
  setTimeout(() => process.exit(0), 2000).unref();
};

process.on('SIGTERM', gracefulShutdown);
process.on('SIGINT', gracefulShutdown);

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
