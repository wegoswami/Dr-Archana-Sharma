import express, { Request, Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';
import { HOMEPAGE_FAQS } from './src/data/faqs';
import { TREATMENTS } from './src/data/treatments';
import { resolveRouteSeo } from './src/seo/routeMetadata';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;
const IS_PROD = process.env.NODE_ENV === 'production';
const SITE_DOMAIN = (process.env.PUBLIC_SITE_URL || 'https://drarchanasharma.in').replace(/\/+$/, '');

function escapeHtmlAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function injectRouteSeo(
  html: string,
  reqPath: string,
  siteDomain: string,
): { html: string; found: boolean } {
  const meta = resolveRouteSeo(reqPath, siteDomain);
  const canonicalUrl = `${siteDomain}${meta.canonicalPath}`;
  const ogImage = `${siteDomain}${meta.ogImagePath}`;
  const robots = meta.noindex
    ? 'noindex, nofollow'
    : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';

  const seoBlock = `<!-- SEO_META_START -->
    <title>${escapeHtmlAttr(meta.title)}</title>
    <meta name="description" content="${escapeHtmlAttr(meta.description)}" />
    <meta name="robots" content="${robots}" />
    <link rel="canonical" href="${escapeHtmlAttr(canonicalUrl)}" />
    <meta property="og:type" content="${meta.ogType}" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:site_name" content="Dr. Archana Sharma – Naraina Dental Centre" />
    <meta property="og:title" content="${escapeHtmlAttr(meta.title)}" />
    <meta property="og:description" content="${escapeHtmlAttr(meta.description)}" />
    <meta property="og:url" content="${escapeHtmlAttr(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtmlAttr(ogImage)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtmlAttr(meta.title)}" />
    <meta name="twitter:description" content="${escapeHtmlAttr(meta.description)}" />
    <meta name="twitter:image" content="${escapeHtmlAttr(ogImage)}" />
    <script id="clinic-structured-data" type="application/ld+json">${JSON.stringify(meta.structuredData)}</script>
    <!-- SEO_META_END -->`;

  return {
    html: html.replace(/<!-- SEO_META_START -->[\s\S]*?<!-- SEO_META_END -->/, seoBlock),
    found: meta.found,
  };
}

// Simple in-memory rate limiter for form endpoints (spam protection)
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 12;

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitMap.get(ip);
  if (!entry || now > entry.resetAt) {
    rateLimitMap.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  return entry.count > RATE_LIMIT_MAX_REQUESTS;
}

function getBackendConfigurationState() {
  const firebaseProjectId = (process.env.FIREBASE_PROJECT_ID || '').trim();
  const firebaseApiKey = (process.env.FIREBASE_WEB_API_KEY || '').trim();
  const firebaseAuthDomain = (process.env.FIREBASE_AUTH_DOMAIN || '').trim();

  const firestoreConfigured = Boolean(firebaseProjectId && firebaseApiKey);
  const firebaseAuthConfigured = Boolean(firebaseProjectId && firebaseApiKey && firebaseAuthDomain);

  const missingItems: string[] = [];
  if (!firebaseProjectId) missingItems.push('FIREBASE_PROJECT_ID');
  if (!firebaseApiKey) missingItems.push('FIREBASE_WEB_API_KEY');
  if (!firebaseAuthDomain) missingItems.push('FIREBASE_AUTH_DOMAIN');

  return {
    configured: firestoreConfigured && firebaseAuthConfigured,
    firestoreConfigured,
    firebaseAuthConfigured,
    whatsappConfigured: true,
    missingItems,
  };
}

function isNonEmptyString(val: unknown, maxLen: number): val is string {
  return typeof val === 'string' && val.trim().length > 0 && val.trim().length <= maxLen;
}

function isOptionalString(val: unknown, maxLen: number): boolean {
  return val === undefined || val === null || (typeof val === 'string' && val.trim().length <= maxLen);
}

function isValidPhone(phone: string): boolean {
  const cleaned = phone.replace(/[\s\-().]/g, '');
  return /^(\+?\d{10,15})$/.test(cleaned);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function getTodayIsoDate(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

const TREATMENT_SLUGS = [
  'general-dentistry',
  'root-canal-treatment',
  'dental-implants',
  'teeth-whitening',
  'dental-cleaning',
  'braces',
  'dental-crowns-bridges',
  'tooth-extraction',
  'childrens-dentistry',
  'gum-treatment',
];

const BLOG_SLUGS = [
  'importance-of-regular-dental-checkups',
  'how-to-maintain-good-oral-hygiene',
  'common-causes-of-tooth-pain',
  'what-to-know-before-a-root-canal-treatment',
  'daily-dental-care-tips-for-children',
  'why-professional-dental-cleaning-matters',
];

async function createServer() {
  const app = express();
  app.set('trust proxy', 1);
  app.use(express.json({ limit: '32kb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  app.get('/api/backend-status', (_req: Request, res: Response) => {
    res.json(getBackendConfigurationState());
  });

  app.post('/api/appointments', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many requests submitted recently. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, code: 'INVALID_PAYLOAD', message: 'Invalid request body.' });
      return;
    }

    // Honeypot spam check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ ok: false, code: 'SPAM_REJECTED', message: 'Submission rejected.' });
      return;
    }

    const errors: Record<string, string> = {};

    if (!isNonEmptyString(body.fullName, 120) || body.fullName.trim().length < 2) {
      errors.fullName = 'Patient full name is required (2–120 characters).';
    }

    if (!isNonEmptyString(body.phone, 24) || !isValidPhone(body.phone)) {
      errors.phone = 'A valid 10-to-15 digit phone number is required.';
    }

    if (!isOptionalString(body.email, 160)) {
      errors.email = 'Email format is invalid.';
    } else if (typeof body.email === 'string' && body.email.trim() && !isValidEmail(body.email)) {
      errors.email = 'Please provide a valid email address.';
    }

    if (!isNonEmptyString(body.branch, 160)) {
      errors.branch = 'Please select a clinic branch.';
    }

    if (!isNonEmptyString(body.treatment, 120)) {
      errors.treatment = 'Please select a treatment or enquiry category.';
    }

    if (!isNonEmptyString(body.preferredDate, 20) || !/^\d{4}-\d{2}-\d{2}$/.test(body.preferredDate)) {
      errors.preferredDate = 'A valid preferred date (YYYY-MM-DD) is required.';
    } else if (body.preferredDate < getTodayIsoDate()) {
      errors.preferredDate = 'Preferred appointment date cannot be in the past.';
    }

    if (!isNonEmptyString(body.preferredTime, 60)) {
      errors.preferredTime = 'Preferred time window is required.';
    }

    if (!isOptionalString(body.message, 1200)) {
      errors.message = 'Message must be under 1200 characters.';
    }

    if (body.consentGiven !== true) {
      errors.consentGiven = 'Explicit consent is required to submit an appointment enquiry.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please review the highlighted form fields.',
        errors,
      });
      return;
    }

    const backendState = getBackendConfigurationState();
    if (!backendState.firestoreConfigured) {
      res.status(503).json({
        ok: false,
        code: 'BACKEND_NOT_CONFIGURED',
        message:
          'Appointment storage (Firebase Firestore) is not configured yet. Your request could not be saved. Please configure Firebase credentials or contact the clinic directly once contact details are published.',
        missingItems: backendState.missingItems,
      });
      return;
    }

    res.status(503).json({
      ok: false,
      code: 'BACKEND_PERSISTENCE_UNAVAILABLE',
      message:
        'Database storage endpoint is awaiting verified Firestore project provisioning before accepting live patient enquiries.',
    });
  });

  app.post('/api/contact', (req: Request, res: Response) => {
    const clientIp = req.ip || 'unknown';
    if (isRateLimited(clientIp)) {
      res.status(429).json({
        ok: false,
        code: 'RATE_LIMITED',
        message: 'Too many requests submitted recently. Please wait a few minutes before trying again.',
      });
      return;
    }

    const body = req.body as Record<string, unknown>;
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      res.status(400).json({ ok: false, code: 'INVALID_PAYLOAD', message: 'Invalid request body.' });
      return;
    }

    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      res.status(400).json({ ok: false, code: 'SPAM_REJECTED', message: 'Submission rejected.' });
      return;
    }

    const errors: Record<string, string> = {};
    if (!isNonEmptyString(body.name, 120) || body.name.trim().length < 2) {
      errors.name = 'Name is required.';
    }
    if (!isNonEmptyString(body.phone, 24) || !isValidPhone(body.phone)) {
      errors.phone = 'Valid phone number is required.';
    }
    if (!isOptionalString(body.email, 160)) {
      errors.email = 'Invalid email.';
    } else if (typeof body.email === 'string' && body.email.trim() && !isValidEmail(body.email)) {
      errors.email = 'Please enter a valid email address.';
    }
    if (!isNonEmptyString(body.message, 1500) || body.message.trim().length < 10) {
      errors.message = 'Message must be at least 10 characters.';
    }
    if (body.consentGiven !== true) {
      errors.consentGiven = 'Consent is required.';
    }

    if (Object.keys(errors).length > 0) {
      res.status(400).json({
        ok: false,
        code: 'VALIDATION_ERROR',
        message: 'Please correct the errors in the contact form.',
        errors,
      });
      return;
    }

    const backendState = getBackendConfigurationState();
    if (!backendState.firestoreConfigured) {
      res.status(503).json({
        ok: false,
        code: 'BACKEND_NOT_CONFIGURED',
        message:
          'Contact enquiry storage is not configured yet. Please configure Firebase Firestore or clinic email delivery before accepting live messages.',
        missingItems: backendState.missingItems,
      });
      return;
    }

    res.status(503).json({
      ok: false,
      code: 'BACKEND_PERSISTENCE_UNAVAILABLE',
      message: 'Backend persistence is awaiting clinic database provisioning.',
    });
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    const staticPaths = [
      '/',
      '/about/',
      '/dental-treatments/',
      '/facilities/',
      '/gallery/',
      '/reviews/',
      '/blog/',
      '/appointment/',
      '/contact/',
      '/privacy-policy/',
      '/terms-and-conditions/',
    ];

    const allPaths = [
      ...staticPaths,
      ...TREATMENT_SLUGS.map((slug) => `/dental-treatments/${slug}/`),
      ...BLOG_SLUGS.map((slug) => `/blog/${slug}/`),
    ];

    const lastMod = new Date().toISOString().split('T')[0];
    const urlEntries = allPaths
      .map(
        (routePath) => `  <url>
    <loc>${SITE_DOMAIN}${routePath}</loc>
    <lastmod>${lastMod}</lastmod>
    <changefreq>${routePath === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${routePath === '/' ? '1.0' : routePath.startsWith('/dental-treatments/') ? '0.8' : '0.7'}</priority>
  </url>`,
      )
      .join('\n');

    res.header('Content-Type', 'application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urlEntries}
</urlset>`);
  });

  // Sitemap Index (prevents 404 when SEO tools check /sitemap_index.xml)
  app.get('/sitemap_index.xml', (_req: Request, res: Response) => {
    const lastMod = new Date().toISOString().split('T')[0];
    res.header('Content-Type', 'application/xml');
    res.send(`<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <sitemap>
    <loc>${SITE_DOMAIN}/sitemap.xml</loc>
    <lastmod>${lastMod}</lastmod>
  </sitemap>
</sitemapindex>`);
  });

  // Google Search Console HTML file verification
  app.get('/google20e306314b2c9da9.html', (_req: Request, res: Response) => {
    res.header('Content-Type', 'text/html; charset=utf-8');
    res.send('google-site-verification: google20e306314b2c9da9.html');
  });

  // Machine-readable clinic summary for AI Search / Answer Engines (llms.txt standard)
  app.get('/llms.txt', (_req: Request, res: Response) => {
    res.header('Content-Type', 'text/plain; charset=utf-8');
    res.send(`# Dr. Archana Sharma – Naraina Dental Centre

> Dental Clinic / Dental Surgeon serving Naraina Vihar, Naraina, and New Delhi, India.

## Doctor & Practice Overview
- Doctor: Dr. Archana Sharma (B.D.S., Dental Surgeon, DCI Reg. No. A 317)
- Established: 2001 (25+ years of clinical experience)
- Clinic Name: Dr. Archana Sharma – Naraina Dental Centre
- Primary Website: ${SITE_DOMAIN}/
- Phone & WhatsApp: +91-9811759289
- Email: drarchanasharma24@gmail.com
- Opening Hours: Monday to Saturday: 10:00 AM – 2:00 PM & 4:00 PM – 8:00 PM (Sunday: Closed at both branches)

## Clinic Branches
1. Primary Branch – Dr. Archana Sharma – Naraina Dental Centre
   Address: A-17 B2, Shindi Colony, Naraina Vihar, Naraina, New Delhi, Delhi – 110028, India
   Phone: +91-9811759289
2. Second Branch – Naraina Dental Center — Dr. Archana Sharma (Branch 2)
   Address: WZ-435 A, Naraina, New Delhi, Delhi – 110028, India
   Phone: +91-9811759289

## Dental Treatments & Services
- General Dentistry: ${SITE_DOMAIN}/dental-treatments/general-dentistry/
- Root Canal Treatment: ${SITE_DOMAIN}/dental-treatments/root-canal-treatment/
- Dental Implants: ${SITE_DOMAIN}/dental-treatments/dental-implants/
- Teeth Whitening: ${SITE_DOMAIN}/dental-treatments/teeth-whitening/
- Dental Cleaning (Scaling & Polishing): ${SITE_DOMAIN}/dental-treatments/dental-cleaning/
- Orthodontic Braces: ${SITE_DOMAIN}/dental-treatments/braces/
- Dental Crowns & Bridges: ${SITE_DOMAIN}/dental-treatments/dental-crowns-bridges/
- Tooth Extraction: ${SITE_DOMAIN}/dental-treatments/tooth-extraction/
- Children's Dentistry: ${SITE_DOMAIN}/dental-treatments/childrens-dentistry/
- Gum Treatment: ${SITE_DOMAIN}/dental-treatments/gum-treatment/

## Key Pages
- About Dr. Archana Sharma: ${SITE_DOMAIN}/about/
- Clinic Facilities & Equipment: ${SITE_DOMAIN}/facilities/
- Real Clinic Photo Gallery: ${SITE_DOMAIN}/gallery/
- Patient Reviews Summary: ${SITE_DOMAIN}/reviews/
- Oral Health Education Blog: ${SITE_DOMAIN}/blog/
- Book Appointment Enquiry: ${SITE_DOMAIN}/appointment/
- Contact & Directions: ${SITE_DOMAIN}/contact/
- Full AI Reference: ${SITE_DOMAIN}/llms-full.txt
- Sitemap: ${SITE_DOMAIN}/sitemap.xml
`);
  });

  // Extended AI Reference (llms-full.txt) with verified treatments & FAQs
  app.get('/llms-full.txt', (_req: Request, res: Response) => {
    res.header('Content-Type', 'text/plain; charset=utf-8');
    const treatmentLines = TREATMENTS.map(
      (t) => `- ${t.name} (${SITE_DOMAIN}/dental-treatments/${t.slug}/): ${t.shortDescription}`,
    ).join('\n');
    const faqLines = HOMEPAGE_FAQS.map((f) => `Q: ${f.question}\nA: ${f.answer}`).join('\n\n');

    res.send(`# Dr. Archana Sharma – Naraina Dental Centre (Complete Clinic Reference)

> Dental Surgeon (B.D.S., DCI Reg. No. A 317) established in 2001 with 25+ years of clinical experience serving Naraina Vihar, Naraina, and New Delhi, India.

## Verified Clinic Contact & Hours
- Clinic Name: Dr. Archana Sharma – Naraina Dental Centre
- Doctor: Dr. Archana Sharma (B.D.S., Dental Surgeon, DCI Reg. No. A 317, Estd. 2001)
- Phone & WhatsApp: +91-9811759289
- Email: drarchanasharma24@gmail.com
- Hours: Monday to Saturday: 10:00 AM – 2:00 PM & 4:00 PM – 8:00 PM (Sunday: Closed at both branches)
- Primary Branch Address: A-17 B2, Shindi Colony, Naraina Vihar, Naraina, New Delhi, Delhi – 110028, India
- Second Branch Address: WZ-435 A, Naraina, New Delhi, Delhi – 110028, India

## Dental Treatments
${treatmentLines}

## Frequently Asked Questions
${faqLines}
`);
  });

  // Robots.txt (allows standard search engines and AI answer/search crawlers)
  app.get('/robots.txt', (_req: Request, res: Response) => {
    res.header('Content-Type', 'text/plain; charset=utf-8');
    res.send(`User-agent: *
Allow: /
Disallow: /api/

User-agent: OAI-SearchBot
Allow: /
Disallow: /api/

User-agent: GPTBot
Allow: /
Disallow: /api/

User-agent: ChatGPT-User
Allow: /
Disallow: /api/

User-agent: PerplexityBot
Allow: /
Disallow: /api/

User-agent: Google-Extended
Allow: /
Disallow: /api/

User-agent: ClaudeBot
Allow: /
Disallow: /api/

User-agent: Bingbot
Allow: /
Disallow: /api/

Sitemap: ${SITE_DOMAIN}/sitemap.xml
Sitemap: ${SITE_DOMAIN}/sitemap_index.xml
`);
  });

  // Return 404 JSON for any unknown API endpoints (prevents HTML fallback)
  app.all('/api/*', (_req: Request, res: Response) => {
    res.status(404).json({ ok: false, error: 'API endpoint not found.' });
  });

  if (!IS_PROD) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.use(async (req, res, next) => {
      const reqPath = req.path;
      const isHtmlRoute =
        req.method === 'GET' &&
        !reqPath.startsWith('/api/') &&
        !reqPath.startsWith('/@') &&
        !reqPath.startsWith('/src/') &&
        !reqPath.startsWith('/node_modules/') &&
        !path.extname(reqPath);

      if (!isHtmlRoute) {
        return next();
      }

      try {
        const rawHtml = fs.readFileSync(path.resolve(__dirname, 'index.html'), 'utf-8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawHtml);
        const { html: withSeo, found } = injectRouteSeo(transformed, req.originalUrl, SITE_DOMAIN);
        res
          .status(found ? 200 : 404)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .end(withSeo);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath, { index: false }));
    app.get('*', (req: Request, res: Response) => {
      const indexHtmlPath = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtmlPath)) {
        const rawHtml = fs.readFileSync(indexHtmlPath, 'utf-8');
        const { html: withSeo, found } = injectRouteSeo(rawHtml, req.originalUrl, SITE_DOMAIN);
        res
          .status(found ? 200 : 404)
          .set({ 'Content-Type': 'text/html; charset=utf-8' })
          .send(withSeo);
      } else {
        res.status(404).send('Application build not found. Run npm run build first.');
      }
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Dr. Archana Sharma Dental Clinic server running on http://0.0.0.0:${PORT}`);
  });
}

createServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
