import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import morgan from 'morgan';
import mongoSanitize from 'express-mongo-sanitize';
import path from 'path';
import fs from 'fs';

import { generalLimiter } from './middlewares/rateLimiter.js';
import { errorHandler, notFoundHandler } from './middlewares/errorHandler.js';
import { sendSuccess } from './utils/apiResponse.js';
import apiRouter from './routes/index.js';
import { seoController } from './controllers/seoController.js';
import { crawlerPrerender } from './middlewares/crawlerPrerender.js';

const app = express();

// 1. Headers de sécurité HTTP avec Helmet
app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' }, // Autorise le chargement des images par le frontend
    contentSecurityPolicy: process.env.NODE_ENV === 'production' ? undefined : false,
  })
);

// 2. Configuration CORS (Cross-Origin Resource Sharing)
const clientUrls = (process.env.CLIENT_URL || '')
  .split(',')
  .map((u) => u.trim().replace(/\/+$/, ''))
  .filter(Boolean);

const isOriginAllowed = (origin) => {
  if (!origin) return true; // Requêtes sans Origin (curl, server-to-server, SSR, Postman)

  // Si CORS_ORIGIN=* ou CORS_ALLOW_ALL=true ou en développement
  if (
    process.env.CORS_ORIGIN === '*' ||
    process.env.CORS_ALLOW_ALL === 'true' ||
    process.env.NODE_ENV !== 'production'
  ) {
    return true;
  }

  // Liste exacte configurée
  if (clientUrls.includes(origin)) return true;

  try {
    const url = new URL(origin);
    const host = url.hostname;

    // Autoriser localhost et machines locales sur n'importe quel port
    if (host === 'localhost' || host === '127.0.0.1' || host === '0.0.0.0') {
      return true;
    }

    // Autoriser l'IP du serveur VPS sur n'importe quel port (ex: 8080, 5005, 80, 443)
    if (host === '37.60.253.8') {
      return true;
    }

    // Autoriser les domaines officiels du projet et leurs sous-domaines
    if (
      host === 'bca-tiare.net' ||
      host.endsWith('.bca-tiare.net') ||
      host === 'bca-school.dz' ||
      host.endsWith('.bca-school.dz') ||
      host === 'nounoutelecom.com' ||
      host.endsWith('.nounoutelecom.com') ||
      host.endsWith('.vercel.app') ||
      host.endsWith('.onrender.com')
    ) {
      return true;
    }
  } catch (e) {
    // URL invalide
  }

  return false;
};

app.use(
  cors({
    origin: (origin, callback) => {
      if (isOriginAllowed(origin)) {
        callback(null, true);
      } else {
        console.warn(`[CORS] Requête bloquée pour l'origine : ${origin}`);
        callback(new Error(`Origine CORS non autorisée : ${origin}`));
      }
    },
    credentials: true, // Autorise l'envoi de cookies HTTP-Only
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With', 'Accept', 'x-recaptcha-token'],
    exposedHeaders: ['Set-Cookie'],
  })
);

// 3. Journalisation des requêtes HTTP (Morgan)
if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
} else {
  app.use(morgan('combined'));
}

// 4. Compression des réponses HTTP (Gzip)
app.use(compression());

// 5. Parsers de corps de requêtes & cookies
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));
app.use(cookieParser(process.env.COOKIE_SECRET || 'bca_cookie_secret_tiaret_2026'));

// 6. Nettoyage contre les injections NoSQL (Sanitization)
app.use(mongoSanitize());

// 7. Servir les fichiers médias uploadés de manière statique
const uploadsPath = path.join(process.cwd(), 'uploads');
if (!fs.existsSync(uploadsPath)) {
  fs.mkdirSync(uploadsPath, { recursive: true });
}
app.use('/uploads', express.static(uploadsPath));

// 8. Prérendu pour robots de réseaux sociaux (WhatsApp, Facebook, LinkedIn, Twitter)
app.use(crawlerPrerender);

// 9. Routes SEO dynamiques (sitemap.xml et robots.txt)
app.get('/sitemap.xml', seoController.generateSitemap);
app.get('/robots.txt', seoController.generateRobotsTxt);

// 10. Limiteur de requêtes général sur toutes les routes API
const apiRoutePrefixes = [
  '/api',
  '/auth',
  '/users',
  '/categories',
  '/formations',
  '/prestations',
  '/articles',
  '/events',
  '/annonceurs',
  '/ads',
  '/gallery',
  '/albums',
  '/contact',
  '/settings',
  '/dashboard',
  '/upload',
];
app.use(apiRoutePrefixes, generalLimiter);

// 11. Route de diagnostic / santé (Health Check)
app.get(['/health', '/api/health'], (req, res) => {
  return sendSuccess(res, 200, 'Serveur API B.C.A. opérationnel', {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: Math.floor(process.uptime()),
    environment: process.env.NODE_ENV || 'development',
  });
});

// 12. Montage de l'ensemble des routes API REST (sur /api et en racine directe sans /api)
app.use('/api', apiRouter);
app.use('/', apiRouter);

// 13. Gestion des erreurs 404 (Route non trouvée)
app.use(notFoundHandler);

// 14. Middleware global d'interception et de formatage des erreurs
app.use(errorHandler);

export default app;
