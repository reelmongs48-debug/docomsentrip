import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import {
  DEFAULT_PUBLIC_ORIGIN,
  buildRobotsTxt,
  buildRssXml,
  buildSitemapXml,
  sanitizeOriginUrl,
} from '../src/seo/seoCatalog.ts';

const origin =
  sanitizeOriginUrl(process.env.SITE_URL) ||
  sanitizeOriginUrl(process.env.CANONICAL_URL) ||
  DEFAULT_PUBLIC_ORIGIN;

const publicDir = path.resolve(process.cwd(), 'public');
fs.mkdirSync(publicDir, { recursive: true });

fs.writeFileSync(path.join(publicDir, 'sitemap.xml'), buildSitemapXml(origin), 'utf8');
fs.writeFileSync(path.join(publicDir, 'robots.txt'), buildRobotsTxt(origin), 'utf8');
fs.writeFileSync(path.join(publicDir, 'rss.xml'), buildRssXml(origin), 'utf8');

console.log(`[seo-build] Generated public/sitemap.xml, public/robots.txt, public/rss.xml for origin: ${origin}`);
