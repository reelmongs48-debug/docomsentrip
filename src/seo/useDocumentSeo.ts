import { useEffect } from 'react';
import {
  DEFAULT_OG_IMAGE_PATH,
  NOT_FOUND_META,
  SITE_NAME,
  buildStructuredDataJson,
  getSeoRouteByPath,
} from './seoCatalog';

function setMetaTag(selector: string, attrName: string, attrValue: string, content: string) {
  let el = document.head.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useDocumentSeo(pathname: string) {
  useEffect(() => {
    const origin = window.location.origin;
    const route = getSeoRouteByPath(pathname);

    if (!route) {
      document.title = NOT_FOUND_META.title;
      setMetaTag('meta[name="description"]', 'name', 'description', NOT_FOUND_META.description);
      setMetaTag('meta[name="robots"]', 'name', 'robots', 'noindex,nofollow');
      setMetaTag('meta[property="og:title"]', 'property', 'og:title', NOT_FOUND_META.title);
      setMetaTag(
        'meta[property="og:description"]',
        'property',
        'og:description',
        NOT_FOUND_META.description,
      );
      setMetaTag(
        'meta[property="og:image"]',
        'property',
        'og:image',
        `${origin}${DEFAULT_OG_IMAGE_PATH}`,
      );

      const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
      if (canonical) canonical.remove();
      return;
    }

    const canonicalUrl = `${origin}${route.path === '/' ? '/' : route.path}`;
    const ogImageUrl = `${origin}${route.ogImage}`;

    document.title = route.title;
    setMetaTag('meta[name="description"]', 'name', 'description', route.description);
    setMetaTag('meta[name="robots"]', 'name', 'robots', 'index,follow');

    let canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.setAttribute('rel', 'canonical');
      document.head.appendChild(canonical);
    }
    canonical.setAttribute('href', canonicalUrl);

    setMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
    setMetaTag('meta[property="og:site_name"]', 'property', 'og:site_name', SITE_NAME);
    setMetaTag('meta[property="og:title"]', 'property', 'og:title', route.title);
    setMetaTag('meta[property="og:description"]', 'property', 'og:description', route.description);
    setMetaTag('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);
    setMetaTag('meta[property="og:image"]', 'property', 'og:image', ogImageUrl);

    setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', route.title);
    setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', route.description);
    setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', ogImageUrl);

    const existingScripts = document.head.querySelectorAll('script[type="application/ld+json"]');
    existingScripts.forEach((s) => s.remove());

    const jsonLdScript = document.createElement('script');
    jsonLdScript.setAttribute('type', 'application/ld+json');
    jsonLdScript.textContent = buildStructuredDataJson(origin, route);
    document.head.appendChild(jsonLdScript);
  }, [pathname]);
}
