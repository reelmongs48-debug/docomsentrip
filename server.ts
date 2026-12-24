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
  buildRssXml,
  buildSitemapXml,
  buildSsrSnapshotHtml,
  buildStructuredDataJson,
  escapeHtml,
  getSeoRouteByPath,
  normalizePathname,
  sanitizeOriginUrl,
} from './src/seo/seoCatalog.ts';

const HOST_HEADER_PATTERN = /^[a-z0-9.-]+(?::\d{1,5})?$/i;

function isTrustedLocalHost(hostWithPort: string): boolean {
  if (!HOST_HEADER_PATTERN.test(hostWithPort)) return false;
  const hostname = hostWithPort.split(':')[0].toLowerCase();
  return hostname === 'localhost' || hostname === '127.0.0.1';
}

function isPrimaryDomainHost(hostWithPort: string): boolean {
  if (!HOST_HEADER_PATTERN.test(hostWithPort)) return false;
  const hostname = hostWithPort.split(':')[0].toLowerCase();
  return hostname === 'docom.co.kr' || hostname === 'www.docom.co.kr';
}

function resolveSafeOrigin(req: Request): string {
  const explicitSiteOrigin =
    sanitizeOriginUrl(process.env.SITE_URL) || sanitizeOriginUrl(process.env.CANONICAL_URL);
  if (explicitSiteOrigin) {
    return explicitSiteOrigin;
  }

  const forwardedHostRaw = req.headers['x-forwarded-host'];
  const forwardedHost = Array.isArray(forwardedHostRaw)
    ? forwardedHostRaw[0]
    : forwardedHostRaw?.split(',')[0]?.trim();
  const hostHeader = req.get('host')?.trim();
  const candidateHost = forwardedHost || hostHeader || '';

  const forwardedProtoRaw = req.headers['x-forwarded-proto'];
  const forwardedProto = Array.isArray(forwardedProtoRaw)
    ? forwardedProtoRaw[0]
    : forwardedProtoRaw?.split(',')[0]?.trim().toLowerCase();
  const protocol = forwardedProto === 'http' || forwardedProto === 'https'
    ? forwardedProto
    : req.protocol === 'https'
      ? 'https'
      : 'http';

  if (candidateHost && isPrimaryDomainHost(candidateHost)) {
    return `https://${candidateHost}`;
  }

  if (candidateHost && isTrustedLocalHost(candidateHost)) {
    return `${protocol}://${candidateHost}`;
  }

  return DEFAULT_PUBLIC_ORIGIN;
}

function renderSeoHeadTags(origin: string, pathname: string): { html: string; status: number } {
  const route = getSeoRouteByPath(pathname);
  const naverToken = process.env.NAVER_SITE_VERIFICATION?.trim();
  const naverMeta = naverToken
    ? `\n    <meta name="naver-site-verification" content="${escapeHtml(naverToken)}" />`
    : '';

  if (!route) {
    return {
      status: 404,
      html: `<title>${escapeHtml(NOT_FOUND_META.title)}</title>
    <meta name="description" content="${escapeHtml(NOT_FOUND_META.description)}" />
    <meta name="robots" content="noindex,nofollow" />${naverMeta}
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
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />${naverMeta}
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

  // XML Sitemap (supports both /sitemap.xml and /sitemap.xml/ with HTTP 200)
  app.get(['/sitemap.xml', '/sitemap.xml/'], (req: Request, res: Response) => {
    const origin = resolveSafeOrigin(req);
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

  // Robots.txt aligned with resolved canonical origin
  app.get('/robots.txt', (req: Request, res: Response) => {
    const origin = resolveSafeOrigin(req);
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

  // RSS 2.0 Feed for Naver Search Advisor and feed readers
  app.get(['/rss.xml', '/rss.xml/'], (req: Request, res: Response) => {
    const origin = resolveSafeOrigin(req);
    const rss = buildRssXml(origin);
    res
      .status(200)
      .set({
        'Content-Type': 'application/rss+xml; charset=utf-8',
        'Cache-Control': 'public, max-age=3600',
        'X-Content-Type-Options': 'nosniff',
      })
      .send(rss);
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
        const origin = resolveSafeOrigin(req);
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

      const origin = resolveSafeOrigin(req);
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
