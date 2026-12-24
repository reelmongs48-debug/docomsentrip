import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express, { type Request, type Response } from 'express';
import {
  DEFAULT_OG_IMAGE_PATH,
  DEFAULT_PUBLIC_ORIGIN,
  NOT_FOUND_META,
  SITE_NAME,
  buildRobotsTxt,
  buildSitemapXml,
  buildSsrSnapshotHtml,
  buildStructuredDataJson,
  escapeHtml,
  getSeoRouteByPath,
  normalizePathname,
  sanitizeOriginUrl,
} from './src/seo/seoCatalog.ts';

function resolveCanonicalOrigin(): string {
  return (
    sanitizeOriginUrl(process.env.SITE_URL) ||
    sanitizeOriginUrl(process.env.CANONICAL_URL) ||
    DEFAULT_PUBLIC_ORIGIN
  );
}

function renderSeoHeadTags(origin: string, pathname: string): { html: string; status: number } {
  const route = getSeoRouteByPath(pathname);

  if (!route) {
    return {
      status: 404,
      html: `<title>${escapeHtml(NOT_FOUND_META.title)}</title>
    <meta name="description" content="${escapeHtml(NOT_FOUND_META.description)}" />
    <meta name="robots" content="noindex,nofollow" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="ko_KR" />
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
    <meta property="og:title" content="${escapeHtml(NOT_FOUND_META.title)}" />
    <meta property="og:description" content="${escapeHtml(NOT_FOUND_META.description)}" />
    <meta property="og:image" content="${escapeHtml(`${origin}${DEFAULT_OG_IMAGE_PATH}`)}" />`,
    };
  }

  const canonicalUrl = `${origin}${route.path === '/' ? '/' : route.path}`;
  const ogImageUrl = `${origin}${route.ogImage}`;
  const jsonLd = buildStructuredDataJson(origin, route);

  return {
    status: 200,
    html: `<title>${escapeHtml(route.title)}</title>
    <meta name="description" content="${escapeHtml(route.description)}" />
    <meta name="robots" content="index,follow" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />
    <meta property="og:type" content="website" />
    <meta property="og:locale" content="ko_KR" />
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
    <meta property="og:title" content="${escapeHtml(route.title)}" />
    <meta property="og:description" content="${escapeHtml(route.description)}" />
    <meta property="og:url" content="${escapeHtml(canonicalUrl)}" />
    <meta property="og:image" content="${escapeHtml(ogImageUrl)}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(route.title)}" />
    <meta name="twitter:description" content="${escapeHtml(route.description)}" />
    <meta name="twitter:image" content="${escapeHtml(ogImageUrl)}" />
    <script type="application/ld+json">${jsonLd}</script>`,
  };
}

function injectSeoIntoHtml(template: string, origin: string, pathname: string): {
  html: string;
  status: number;
} {
  const { html: headTags, status } = renderSeoHeadTags(origin, pathname);
  const route = getSeoRouteByPath(pathname);
  const ssrSnapshot = buildSsrSnapshotHtml(origin, route);

  let output = template.replace(
    /<!--SEO_HEAD_START-->[\s\S]*?<!--SEO_HEAD_END-->/,
    `<!--SEO_HEAD_START-->\n    ${headTags}\n    <!--SEO_HEAD_END-->`,
  );

  output = output.replace('<!--SEO_SSR_ROOT-->', ssrSnapshot);
  return { html: output, status };
}

async function createServer() {
  const app = express();
  const isProd = process.env.NODE_ENV === 'production';
  const port = Number(process.env.PORT) || 3000;

  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // XML Sitemap strictly at /sitemap.xml
  app.get('/sitemap.xml', (req: Request, res: Response) => {
    if (req.path !== '/sitemap.xml') {
      return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
    }
    const origin = resolveCanonicalOrigin();
    const xml = buildSitemapXml(origin);
    res
      .status(200)
      .set({
        'Content-Type': 'application/xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      })
      .send(xml);
  });

  // Robots.txt aligned with configured canonical origin
  app.get('/robots.txt', (_req: Request, res: Response) => {
    const origin = resolveCanonicalOrigin();
    const robots = buildRobotsTxt(origin);
    res
      .status(200)
      .set({
        'Content-Type': 'text/plain; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      })
      .send(robots);
  });

  const rootDir = process.cwd();
  const distDir = path.resolve(rootDir, 'dist');

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });

    app.use(vite.middlewares);

    app.use(async (req: Request, res: Response, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return next();
      }
      const pathname = normalizePathname(req.path);
      if (path.extname(pathname)) {
        return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
      }

      try {
        const origin = resolveCanonicalOrigin();
        const rawTemplate = fs.readFileSync(path.resolve(rootDir, 'index.html'), 'utf8');
        const transformed = await vite.transformIndexHtml(req.originalUrl, rawTemplate);
        const { html, status } = injectSeoIntoHtml(transformed, origin, pathname);
        res
          .status(status)
          .set({
            'Content-Type': 'text/html; charset=utf-8',
            'X-Content-Type-Options': 'nosniff',
          })
          .send(html);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });
  } else {
    app.use(
      express.static(distDir, {
        index: false,
        maxAge: '1d',
      }),
    );

    const distTemplate = fs.readFileSync(path.resolve(distDir, 'index.html'), 'utf8');

    app.use((req: Request, res: Response, next) => {
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        return next();
      }
      const pathname = normalizePathname(req.path);
      if (path.extname(pathname)) {
        return res.status(404).type('text/plain; charset=utf-8').send('Not Found');
      }

      const origin = resolveCanonicalOrigin();
      const { html, status } = injectSeoIntoHtml(distTemplate, origin, pathname);
      res
        .status(status)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
          'X-Content-Type-Options': 'nosniff',
        })
        .send(html);
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port} (${isProd ? 'production' : 'development'})`);
  });
}

createServer();
