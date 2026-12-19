import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import zlib from 'zlib';
import dotenv from 'dotenv';
import { createServer as createViteServer } from 'vite';
import { ARTICLES, getArticleBySlug, getArticlesByCategory } from './src/data/articles.ts';
import { CATEGORIES, getCategoryBySlug } from './src/data/categories.ts';
import { SITE_CONFIG, STATIC_PAGES } from './src/data/siteConfig.ts';
import { getAllIndexableRoutes, getSeoForPath } from './src/utils/seo.ts';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = 3000;
const isProduction = process.env.NODE_ENV === 'production';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function getBaseUrl(req: express.Request): string {
  const configured = process.env.APP_URL;
  if (configured && configured.startsWith('http') && configured !== 'MY_APP_URL') {
    return configured.replace(/\/+$/, '');
  }
  const proto = (req.headers['x-forwarded-proto'] as string) || req.protocol || 'https';
  const host = req.get('host');
  if (host) {
    return `${proto}://${host}`;
  }
  return SITE_CONFIG.fallbackOrigin;
}

function renderCrawlerFallbackHtml(pathname: string): string {
  const cleanPath = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');

  if (cleanPath === '/') {
    return `
      <main>
        <h1>${escapeHtml(STATIC_PAGES['/'].h1)}</h1>
        <p>${escapeHtml(SITE_CONFIG.shortDescription)}</p>
        <section>
          <h2>Featured & Latest Articles</h2>
          <ul>
            ${ARTICLES.map(
              (a) =>
                `<li><a href="/articles/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.shortDescription)}</li>`
            ).join('')}
          </ul>
        </section>
        <section>
          <h2>Explore Categories</h2>
          <ul>
            ${CATEGORIES.map(
              (c) =>
                `<li><a href="/category/${escapeHtml(c.slug)}">${escapeHtml(c.name)}</a> — ${escapeHtml(c.description)}</li>`
            ).join('')}
          </ul>
        </section>
      </main>
    `;
  }

  if (cleanPath.startsWith('/category/')) {
    const slug = cleanPath.replace('/category/', '');
    const cat = getCategoryBySlug(slug);
    if (cat) {
      const catArticles = getArticlesByCategory(cat.slug);
      return `
        <main>
          <h1>${escapeHtml(cat.h1)}</h1>
          <p>${escapeHtml(cat.intro)}</p>
          <ul>
            ${catArticles
              .map(
                (a) =>
                  `<li><a href="/articles/${escapeHtml(a.slug)}">${escapeHtml(a.title)}</a> — ${escapeHtml(a.shortDescription)}</li>`
              )
              .join('')}
          </ul>
        </main>
      `;
    }
  }

  if (cleanPath.startsWith('/articles/')) {
    const slug = cleanPath.replace('/articles/', '');
    const article = getArticleBySlug(slug);
    if (article) {
      return `
        <main>
          <article>
            <h1>${escapeHtml(article.h1)}</h1>
            <p>${escapeHtml(article.introduction)}</p>
            ${article.sections
              .map(
                (sec) => `
                  <section id="${escapeHtml(sec.id)}">
                    <h${sec.level}>${escapeHtml(sec.heading)}</h${sec.level}>
                    ${sec.blocks
                      .map((b) => {
                        if (b.type === 'paragraph') return `<p>${escapeHtml(b.text)}</p>`;
                        if (b.type === 'callout')
                          return `<div><strong>${escapeHtml(b.title)}</strong><p>${escapeHtml(b.text)}</p></div>`;
                        if (b.type === 'list')
                          return `<ul>${b.items.map((i) => `<li>${i.lead ? `<strong>${escapeHtml(i.lead)}</strong> ` : ''}${escapeHtml(i.text)}</li>`).join('')}</ul>`;
                        return '';
                      })
                      .join('')}
                  </section>
                `
              )
              .join('')}
            <section>
              <h2>Conclusion</h2>
              <p>${escapeHtml(article.conclusion)}</p>
            </section>
          </article>
        </main>
      `;
    }
  }

  const staticMeta = STATIC_PAGES[cleanPath];
  if (staticMeta) {
    return `
      <main>
        <h1>${escapeHtml(staticMeta.h1)}</h1>
        <p>${escapeHtml(staticMeta.metaDescription)}</p>
      </main>
    `;
  }

  return `
    <main>
      <h1>404 – Page Not Found</h1>
      <p>The page you requested could not be found on TECHNEST.</p>
      <a href="/">Return to TECHNEST Homepage</a>
    </main>
  `;
}

function injectSeoIntoHtml(template: string, pathname: string, baseUrl: string): {
  html: string;
  status: number;
} {
  const seo = getSeoForPath(pathname, baseUrl);
  const canonicalUrl = `${baseUrl}${seo.canonicalPath === '/' ? '/' : seo.canonicalPath}`;

  let html = template;

  html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
  html = html.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${escapeHtml(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="robots"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="robots" content="${escapeHtml(seo.robots)}" />`
  );
  html = html.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${escapeHtml(canonicalUrl)}" />`
  );

  html = html.replace(
    /<meta\s+property="og:type"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:type" content="${seo.ogType}" />`
  );
  html = html.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${escapeHtml(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${escapeHtml(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${escapeHtml(canonicalUrl)}" />`
  );
  html = html.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${escapeHtml(seo.ogImage)}" />`
  );

  html = html.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${escapeHtml(seo.title)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`
  );
  html = html.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${escapeHtml(seo.ogImage)}" />`
  );

  const headExtras: string[] = [];
  if (seo.publishedTime) {
    headExtras.push(`<meta property="article:published_time" content="${escapeHtml(seo.publishedTime)}" />`);
  }
  if (seo.modifiedTime) {
    headExtras.push(`<meta property="article:modified_time" content="${escapeHtml(seo.modifiedTime)}" />`);
  }
  if (process.env.GSC_VERIFICATION_TOKEN) {
    headExtras.push(
      `<meta name="google-site-verification" content="${escapeHtml(process.env.GSC_VERIFICATION_TOKEN)}" />`
    );
  }
  const gaId = process.env.VITE_GA_MEASUREMENT_ID;
  if (gaId && /^G-[A-Z0-9]+$/i.test(gaId)) {
    headExtras.push(
      `<script async src="https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}"></script>`,
      `<script>window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${escapeHtml(gaId)}');</script>`
    );
  }
  let lcpImage = '';
  let lcpIsWide = false;
  const cleanRoute = pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
  if (cleanRoute === '/') {
    lcpImage = SITE_CONFIG.heroImage;
    lcpIsWide = true;
  } else if (cleanRoute === '/about') {
    lcpImage = '/src/assets/images/about_editorial_studio_1797650879225.webp';
    lcpIsWide = true;
  } else if (cleanRoute.startsWith('/category/')) {
    const cat = getCategoryBySlug(cleanRoute.replace('/category/', ''));
    if (cat?.image?.src) {
      lcpImage = cat.image.src;
      lcpIsWide = cat.slug === 'technology-tips';
    }
  } else if (cleanRoute.startsWith('/articles/')) {
    const art = getArticleBySlug(cleanRoute.replace('/articles/', ''));
    if (art?.image?.src) {
      lcpImage = art.image.src;
    }
  }

  if (lcpImage.endsWith('.webp')) {
    const thumb = lcpImage.replace(/\.webp$/, '_640.webp');
    const fullW = lcpIsWide ? 1200 : 960;
    const sizes = lcpIsWide ? '(max-width: 1024px) 100vw, 640px' : '(max-width: 1024px) 100vw, 960px';
    headExtras.unshift(
      `<link rel="preload" as="image" type="image/webp" href="${escapeHtml(lcpImage)}" imagesrcset="${escapeHtml(thumb)} 600w, ${escapeHtml(lcpImage)} ${fullW}w" imagesizes="${sizes}" fetchpriority="high" />`
    );
  }

  for (const schema of seo.jsonLd) {
    headExtras.push(`<script type="application/ld+json">${JSON.stringify(schema)}</script>`);
  }

  html = html.replace('<!--ssr-head-->', headExtras.join('\n    '));
  html = html.replace('<!--ssr-outlet-->', renderCrawlerFallbackHtml(pathname));

  return {
    html,
    status: seo.is404 ? 404 : 200,
  };
}

async function startServer() {
  const app = express();
  app.set('trust proxy', true);
  app.use(express.json());

  // Zero-dependency Brotli / Gzip response compression for text-based payloads
  app.use((req, res, next) => {
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    const supportsBr = acceptEncoding.includes('br');
    const supportsGzip = acceptEncoding.includes('gzip');
    if ((!supportsBr && !supportsGzip) || req.method === 'HEAD') {
      return next();
    }

    const originalSend = res.send.bind(res);
    res.send = function compressedSend(body: unknown): express.Response {
      const contentType = String(res.getHeader('Content-Type') || '');
      const isCompressible =
        /^(text\/|application\/(json|javascript|xml|xhtml\+xml)|image\/svg\+xml)/i.test(contentType);

      if (
        !isCompressible ||
        res.getHeader('Content-Encoding') ||
        (typeof body !== 'string' && !Buffer.isBuffer(body))
      ) {
        return originalSend(body);
      }

      const buf = Buffer.isBuffer(body) ? body : Buffer.from(body);
      if (buf.length < 512) {
        return originalSend(body);
      }

      res.setHeader('Vary', 'Accept-Encoding');
      if (supportsBr) {
        const compressed = zlib.brotliCompressSync(buf, {
          params: { [zlib.constants.BROTLI_PARAM_QUALITY]: 5 },
        });
        res.setHeader('Content-Encoding', 'br');
        res.setHeader('Content-Length', compressed.length);
        return originalSend(compressed);
      }

      const compressed = zlib.gzipSync(buf, { level: 6 });
      res.setHeader('Content-Encoding', 'gzip');
      res.setHeader('Content-Length', compressed.length);
      return originalSend(compressed);
    } as typeof res.send;

    next();
  });

  // Prevent caching on API responses
  app.use('/api', (_req, res, next) => {
    res.setHeader('Cache-Control', 'no-store');
    next();
  });

  // Dynamic robots.txt
  app.get('/robots.txt', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const body = [
      'User-agent: *',
      'Allow: /',
      'Disallow: /api/',
      'Disallow: /search',
      '',
      `Sitemap: ${baseUrl}/sitemap.xml`,
    ].join('\n');
    res.type('text/plain').send(body);
  });

  // Dynamic XML Sitemap
  app.get('/sitemap.xml', (req, res) => {
    const baseUrl = getBaseUrl(req);
    const routes = getAllIndexableRoutes();
    const urlsXml = routes
      .map((r) => {
        const loc = `${baseUrl}${r.path === '/' ? '/' : r.path}`;
        return [
          '  <url>',
          `    <loc>${escapeHtml(loc)}</loc>`,
          r.lastmod ? `    <lastmod>${escapeHtml(r.lastmod)}</lastmod>` : '',
          `    <changefreq>${r.changefreq}</changefreq>`,
          `    <priority>${r.priority}</priority>`,
          '  </url>',
        ]
          .filter(Boolean)
          .join('\n');
      })
      .join('\n');

    const xml = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      urlsXml,
      '</urlset>',
    ].join('\n');

    res.type('application/xml').send(xml);
  });

  // Newsletter API endpoint (forwards only when real provider env vars are configured)
  app.post('/api/newsletter', async (req, res) => {
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email)) {
      return res.status(400).json({
        ok: false,
        message: 'Please enter a valid email address.',
      });
    }

    const webhookUrl = process.env.NEWSLETTER_WEBHOOK_URL;
    const resendKey = process.env.RESEND_API_KEY;
    const fromEmail = process.env.NEWSLETTER_FROM_EMAIL;

    if (webhookUrl) {
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email, source: 'TECHNEST', subscribedAt: new Date().toISOString() }),
        });
        if (!response.ok) {
          throw new Error(`Webhook responded with ${response.status}`);
        }
        return res.json({
          ok: true,
          configured: true,
          delivered: true,
          message: 'Thank you for subscribing to TECHNEST.',
        });
      } catch {
        return res.status(502).json({
          ok: false,
          message: 'Newsletter service is temporarily unavailable. Please try again later.',
        });
      }
    }

    if (resendKey && fromEmail) {
      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [email],
            subject: 'Welcome to TECHNEST',
            text: 'Thanks for subscribing to TECHNEST technology guides and accessory comparisons.',
          }),
        });
        if (!response.ok) {
          throw new Error(`Resend responded with ${response.status}`);
        }
        return res.json({
          ok: true,
          configured: true,
          delivered: true,
          message: 'Thank you for subscribing. Check your inbox for confirmation.',
        });
      } catch {
        return res.status(502).json({
          ok: false,
          message: 'Unable to reach email provider right now. Please try again later.',
        });
      }
    }

    return res.json({
      ok: true,
      configured: false,
      delivered: false,
      message:
        'Your email address passed validation, but no live newsletter provider is connected yet. Configure NEWSLETTER_WEBHOOK_URL or RESEND_API_KEY on the server to store and send subscriptions.',
    });
  });

  // Contact API endpoint (transparently reports whether email provider is configured)
  app.post('/api/contact', async (req, res) => {
    const name = typeof req.body?.name === 'string' ? req.body.name.trim() : '';
    const email = typeof req.body?.email === 'string' ? req.body.email.trim() : '';
    const subject = typeof req.body?.subject === 'string' ? req.body.subject.trim() : '';
    const message = typeof req.body?.message === 'string' ? req.body.message.trim() : '';

    if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
      return res.status(400).json({
        ok: false,
        message: 'Please provide your name, a valid email address, and a message of at least 10 characters.',
      });
    }

    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    const resendKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_RECIPIENT_EMAIL;
    const fromEmail = process.env.NEWSLETTER_FROM_EMAIL;

    if (webhookUrl) {
      try {
        const response = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, subject, message, sentAt: new Date().toISOString() }),
        });
        if (!response.ok) {
          throw new Error(`Webhook responded with ${response.status}`);
        }
        return res.json({
          ok: true,
          configured: true,
          delivered: true,
          message: 'Your message has been sent to the TECHNEST editorial team.',
        });
      } catch {
        return res.status(502).json({
          ok: false,
          message: 'Message delivery failed. Please try again later.',
        });
      }
    }

    if (resendKey && recipient && fromEmail) {
      try {
        const response = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${resendKey}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [recipient],
            reply_to: email,
            subject: `[TECHNEST Contact] ${subject || 'General Inquiry'}`,
            text: `From: ${name} (${email})\n\n${message}`,
          }),
        });
        if (!response.ok) {
          throw new Error(`Resend responded with ${response.status}`);
        }
        return res.json({
          ok: true,
          configured: true,
          delivered: true,
          message: 'Your message has been sent to the TECHNEST editorial team.',
        });
      } catch {
        return res.status(502).json({
          ok: false,
          message: 'Unable to forward your message right now. Please try again later.',
        });
      }
    }

    return res.json({
      ok: true,
      configured: false,
      delivered: false,
      message:
        'Form validated successfully. Live email delivery is not configured on this environment yet—connect CONTACT_WEBHOOK_URL or RESEND_API_KEY + CONTACT_RECIPIENT_EMAIL to enable inbox forwarding.',
    });
  });

  if (!isProduction) {
    app.use(
      '/src/assets/images',
      express.static(path.resolve(__dirname, 'src/assets/images'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.get('*', async (req, res, next) => {
      const url = req.originalUrl;
      const pathname = req.path;

      // Let static asset requests pass through if unhandled
      if (/\.(js|css|jpg|jpeg|png|webp|avif|svg|ico|woff2?)$/i.test(pathname)) {
        return next();
      }

      try {
        const templatePath = path.resolve(__dirname, 'index.html');
        let template = fs.readFileSync(templatePath, 'utf-8');
        template = await vite.transformIndexHtml(url, template);
        const { html, status } = injectSeoIntoHtml(template, pathname, getBaseUrl(req));
        res
          .status(status)
          .set({
            'Content-Type': 'text/html; charset=utf-8',
            'Cache-Control': status === 200 ? 'public, max-age=60, stale-while-revalidate=300' : 'no-store',
          })
          .send(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(
      '/assets',
      express.static(path.join(distDir, 'assets'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(
      '/src/assets/images',
      express.static(path.join(distDir, 'src/assets/images'), {
        maxAge: '1y',
        immutable: true,
      })
    );
    app.use(express.static(distDir, { index: false, maxAge: '1h' }));

    app.get('*', (req, res) => {
      const templatePath = path.resolve(distDir, 'index.html');
      const template = fs.readFileSync(templatePath, 'utf-8');
      const { html, status } = injectSeoIntoHtml(template, req.path, getBaseUrl(req));
      res
        .status(status)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': status === 200 ? 'public, max-age=60, stale-while-revalidate=300' : 'no-store',
        })
        .send(html);
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`TECHNEST server listening on http://localhost:${PORT}`);
  });
}

startServer();
