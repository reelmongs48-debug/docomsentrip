import {
  ABSOLUTE_CONTRAINDICATIONS,
  AUTHENTICITY_CHECKS,
  DOSAGE_STEPS,
  FAQS,
  HERO_STATS,
  OFFICIAL_AGENCIES,
  OFFICIAL_PURCHASE_URL,
  PACKAGES,
  SCIENTIFIC_TRAITS,
} from '../data/sentripContent.ts';

export interface SitemapImageEntry {
  path: string;
}

export interface SeoRouteMeta {
  path: '/' | '/guide' | '/authenticity' | '/packages' | '/faq' | '/terms' | '/policy';
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  lead: string;
  lastmod: string;
  ogImage: string;
  images: SitemapImageEntry[];
}

export const SITE_NAME = '센트립 제품 안내';
export const DEFAULT_PUBLIC_ORIGIN = 'https://docom.co.kr';
export const DEFAULT_OG_IMAGE_PATH = '/assets/aistudio/og-sentrip_a8dddb9f.png';

export const SEO_ROUTES: SeoRouteMeta[] = [
  {
    path: '/',
    navLabel: '홈',
    title: '센트립 | 구강용해필름 효과·복용 가이드',
    description:
      '센트립 구강용해필름의 효과, 복용법, 복용 시 주의사항을 한눈에 확인하세요. 구강에서 빠르게 녹아 간편하게 복용할 수 있으며, 올바른 사용법과 주의해야 할 사항을 숙지하는 것이 중요합니다. 제품 특성과 복용 가이드를 통해 안전하고 효과적인 사용에 도움을 받아보세요. #센트립 #구강용해필름 #센트립효과 #센트립복용법 #센트립주의사항 #남성건강 #건강정보 #구강용해필름효과 #복용가이드 #건강관리',
    h1: '센트립을 제대로 알아가는 기준',
    lead: '구강용해필름 제형의 과학적 특성부터 실물 정품 확인 기준, 올바른 복용·보관법과 절대 금기사항까지 안전 기준을 한 페이지에 정리했습니다.',
    lastmod: '2026-12-11',
    ogImage: '/assets/aistudio/og-sentrip_a8dddb9f.png',
    images: [
      { path: '/assets/aistudio/_______-20mg____464b0d62.webp' },
      { path: '/assets/sentrip/sentrip-portable.png' },
      { path: '/assets/aistudio/sentrip-aq2jjvbzkktgjv4q-haljwBacqnSjWEZt_1__2369733a.jpg' },
    ],
  },
  {
    path: '/guide',
    navLabel: '복용·안전 가이드',
    title: '센트립 복용·보관·금기 상세 가이드',
    description:
      '타다라필 20mg 구강용해필름의 최대 36시간 지속 특징, 물 없이 녹이는 복용법, 습기 보관 주의사항과 질산염 병용 금기·지속발기증 대처법을 안내합니다.',
    h1: '타다라필 20mg 복용·보관 및 안전 가이드',
    lead: '구강용해필름(ODF) 제형의 장단점과 올바른 복용 4단계, 습기 차단 보관법, 질산염 계열 절대 금기 및 지속발기증 응급 대처 기준을 확인하세요.',
    lastmod: '2026-12-11',
    ogImage: '/assets/aistudio/method-mv0jzpzm6eida0l3-68JBFzWJOZdt4Eaq_1__a239e2fc.webp',
    images: [
      { path: '/assets/aistudio/sentrip-5-mp4mberxvbubjx48-Z19iMAolW3wBTup0_850e2bc2.webp' },
      { path: '/assets/aistudio/method-mv0jzpzm6eida0l3-68JBFzWJOZdt4Eaq_1__a239e2fc.webp' },
      { path: '/assets/aistudio/33418124-c8f5-4afa-a08d-bdedd9b1d72f-yleqopaqxzf7qp4l-KSd0IwIrxisFnt7K_d35e6426.webp' },
    ],
  },
  {
    path: '/authenticity',
    navLabel: '정품 확인',
    title: '센트립 정품 확인 4가지 기준 안내',
    description:
      '센트립 구매 전 반드시 확인할 건강 상태, 제조사·제조번호·사용기한 대조 방법, 직구 주의사항 등 정품 확인 4단계 체크리스트를 제공합니다.',
    h1: '센트립 정품 확인 및 구매 전 점검 4가지 기준',
    lead: '광고 문구나 보안 연결만으로 의약품의 적법성을 판단할 수 없습니다. 실물 패키지 인쇄 표기와 유통 경로를 직접 대조해 보세요.',
    lastmod: '2026-12-11',
    ogImage: '/assets/sentrip/sentrip-hero-pack.png',
    images: [
      { path: '/assets/sentrip/sentrip-hero-pack.png' },
      { path: '/assets/aistudio/sentriph-m7vbx07bwecvqy1e-U2TQcyFpqLqdo8Bd_89b0aa02.webp' },
    ],
  },
  {
    path: '/packages',
    navLabel: '패키지 구성',
    title: '센트립 패키지 구성 2·4·6박스 비교',
    description:
      '센트립 2박스(20매), 4박스(40매), 6박스(60매) 패키지 단위별 구성과 1박스 10매 개별 포장 사양을 비교하고 공식 안내처를 확인하세요.',
    h1: '센트립 2박스·4박스·6박스 패키지 구성 비교',
    lead: '1박스 10매입 개별 포장 기준의 단위별 구성을 비교하고, 보관 기한과 습기 관리 기준을 함께 확인하세요.',
    lastmod: '2026-12-11',
    ogImage: '/assets/sentrip/sentrip-box-4.png',
    images: [
      { path: '/assets/sentrip/sentrip-box-2.png' },
      { path: '/assets/sentrip/sentrip-box-4.png' },
      { path: '/assets/sentrip/sentrip-box-6.png' },
    ],
  },
  {
    path: '/faq',
    navLabel: '자주 묻는 질문',
    title: '센트립 자주 묻는 질문 및 공식 기관',
    description:
      '센트립 허가 여부, 비아그라 병용 금지, 타다라필·실데나필 차이, 해외 직구 주의 등 자주 묻는 질문 7가지와 식약처·대한비뇨의학회 링크를 제공합니다.',
    h1: '센트립 자주 묻는 질문 7가지 및 공식 확인 기관',
    lead: '전문의약품 구분, 동일 계열 병용 금지, 실데나필과의 차이, 직구 유의사항 및 식약처 의약품안전나라 조회 안내를 모았습니다.',
    lastmod: '2026-12-11',
    ogImage: '/assets/aistudio/og-sentrip_a8dddb9f.png',
    images: [],
  },
  {
    path: '/terms',
    navLabel: '이용약관',
    title: '센트립 이용약관 및 의료 정보 안내',
    description:
      '센트립 제품 정보 및 안전 복용 가이드 페이지의 이용 범위, 전문의약품 관련 법적 안내, 의료 면책 조항 및 외부 판매처 연결 기준을 확인하세요.',
    h1: '이용약관 및 전문가 의료 면책 조항',
    lead: '본 정보 안내 페이지의 제공 목적과 의학적 판단 대체 불가 원칙, 약사법상 개인 수입 주의사항을 안내합니다.',
    lastmod: '2026-12-11',
    ogImage: '/assets/aistudio/og-sentrip_a8dddb9f.png',
    images: [],
  },
  {
    path: '/policy',
    navLabel: '개인정보처리방침',
    title: '센트립 개인정보처리방침 안내 페이지',
    description:
      '센트립 안내 페이지는 회원가입이나 민감한 건강 정보를 수집하지 않습니다. 브라우저 세션 내 체크리스트 동작 및 외부 링크 정책을 안내합니다.',
    h1: '개인정보처리방침',
    lead: '본 안내 페이지의 비수집 원칙과 브라우저 내 일시적 점검 상태 처리 및 외부 사이트 연결 시 유의사항을 확인하세요.',
    lastmod: '2026-12-11',
    ogImage: '/assets/aistudio/og-sentrip_a8dddb9f.png',
    images: [],
  },
];

export const NOT_FOUND_META = {
  title: '페이지를 찾을 수 없습니다 | 센트립 안내',
  description: '요청하신 페이지가 존재하지 않거나 이동되었습니다. 센트립 메인 안내 페이지로 돌아가 주세요.',
  h1: '요청하신 페이지를 찾을 수 없습니다 (404)',
};

export function normalizePathname(pathname: string): string {
  const clean = pathname.split('?')[0].split('#')[0];
  if (clean.length > 1 && clean.endsWith('/')) {
    return clean.slice(0, -1);
  }
  return clean || '/';
}

export function getSeoRouteByPath(pathname: string): SeoRouteMeta | undefined {
  const normalized = normalizePathname(pathname);
  return SEO_ROUTES.find((route) => route.path === normalized);
}

export function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeOriginUrl(raw?: string): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || trimmed === 'MY_APP_URL') return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return null;
    }
    return parsed.origin;
  } catch {
    return null;
  }
}

export function buildSitemapXml(origin: string): string {
  const seenImages = new Set<string>();
  const urlNodes = SEO_ROUTES.map((route) => {
    const loc = `${origin}${route.path === '/' ? '/' : route.path}`;
    const imageNodes = route.images
      .filter((img) => {
        if (seenImages.has(img.path)) return false;
        seenImages.add(img.path);
        return true;
      })
      .map(
        (img) => `    <image:image>
      <image:loc>${escapeXml(`${origin}${img.path}`)}</image:loc>
    </image:image>`,
      )
      .join('\n');

    return `  <url>
    <loc>${escapeXml(loc)}</loc>
    <lastmod>${route.lastmod}</lastmod>${imageNodes ? `\n${imageNodes}` : ''}
  </url>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${urlNodes}
</urlset>
`;
}

export function buildRobotsTxt(origin: string): string {
  return `User-agent: *
Allow: /
Disallow: /api/

User-agent: Yeti
Allow: /
Disallow: /api/

Sitemap: ${origin}/sitemap.xml
`;
}

export function buildRssXml(origin: string): string {
  const pubDate = 'Fri, 11 Dec 2026 00:00:00 GMT';
  const items = SEO_ROUTES.filter((route) => route.path !== '/terms' && route.path !== '/policy')
    .map((route) => {
      const link = `${origin}${route.path === '/' ? '/' : route.path}`;
      return `    <item>
      <title>${escapeXml(route.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(route.description)}</description>
      <pubDate>${pubDate}</pubDate>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(SITE_NAME)}</title>
    <link>${escapeXml(`${origin}/`)}</link>
    <description>${escapeXml(SEO_ROUTES[0].description)}</description>
    <language>ko</language>
    <lastBuildDate>${pubDate}</lastBuildDate>
    <atom:link href="${escapeXml(`${origin}/rss.xml`)}" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
}

export function buildStructuredDataJson(origin: string, route: SeoRouteMeta): string {
  const pageUrl = `${origin}${route.path === '/' ? '/' : route.path}`;
  const schemas: unknown[] = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_NAME,
      alternateName: 'Sentrip Product Guide',
      url: `${origin}/`,
      inLanguage: 'ko-KR',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebPage',
      name: route.title,
      description: route.description,
      url: pageUrl,
      inLanguage: 'ko-KR',
      isPartOf: {
        '@type': 'WebSite',
        name: SITE_NAME,
        url: `${origin}/`,
      },
    },
  ];

  if (route.path !== '/') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: '홈',
          item: `${origin}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: route.navLabel,
          item: pageUrl,
        },
      ],
    });
  }

  if (route.path === '/faq') {
    schemas.push({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: FAQS.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: item.answer,
        },
      })),
    });
  }

  return JSON.stringify(schemas);
}

function renderRouteBodySnapshot(origin: string, route: SeoRouteMeta): string {
  switch (route.path) {
    case '/':
      return `<section>
      <h2>제품 핵심 사양</h2>
      <ul>${HERO_STATS.map((s) => `<li>${escapeHtml(s.label)}: ${escapeHtml(s.value)}</li>`).join('')}</ul>
      <img src="${escapeHtml(`${origin}/assets/aistudio/_______-20mg____464b0d62.webp`)}" alt="정력원 프리미엄 셀렉션 센트립-20mg 안내 배너" />
      <img src="${escapeHtml(`${origin}/assets/sentrip/sentrip-portable.png`)}" alt="주머니에 들어가는 센트립 휴대용 박스" />
      <img src="${escapeHtml(`${origin}/assets/aistudio/sentrip-aq2jjvbzkktgjv4q-haljwBacqnSjWEZt_1__2369733a.jpg`)}" alt="센트립 박스 및 개별 낱개 파우치 구성" />
    </section>
    <section>
      <h2>세부 안내 바로가기</h2>
      <ul>
        <li><a href="/authenticity">센트립 정품 확인 및 구매 전 점검 4가지 기준</a></li>
        <li><a href="/guide">타다라필 20mg 복용·보관·절대 금기 상세 가이드</a></li>
        <li><a href="/packages">센트립 2박스·4박스·6박스 패키지 구성 비교</a></li>
        <li><a href="/faq">센트립 자주 묻는 질문 7가지 및 공식 확인 기관</a></li>
      </ul>
    </section>`;

    case '/authenticity':
      return `<section>
      <h2>정품 확인 4단계 체크리스트</h2>
      <ol>${AUTHENTICITY_CHECKS.map(
        (c) => `<li><h3>${escapeHtml(c.title)}</h3><p>${escapeHtml(c.summary)}</p><ul>${c.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join('')}</ul></li>`,
      ).join('')}</ol>
      <img src="${escapeHtml(`${origin}/assets/sentrip/sentrip-hero-pack.png`)}" alt="센트립 타다라필 20mg 구강용해필름 개별 포장 앞면" />
      <img src="${escapeHtml(`${origin}/assets/aistudio/sentriph-m7vbx07bwecvqy1e-U2TQcyFpqLqdo8Bd_89b0aa02.webp`)}" alt="센트립 10매입 박스 측면 영문 성분 및 보관 조건 표기" />
    </section>`;

    case '/guide':
      return `<section>
      <h2>타다라필 과학적 특징</h2>
      <ul>${SCIENTIFIC_TRAITS.map((t) => `<li><strong>${escapeHtml(t.title)} (${escapeHtml(t.metric)})</strong>: ${escapeHtml(t.detail)}</li>`).join('')}</ul>
      <h2>올바른 복용 4단계</h2>
      <ol>${DOSAGE_STEPS.map((s) => `<li><strong>${escapeHtml(s.title)}</strong>: ${escapeHtml(s.description)}</li>`).join('')}</ol>
      <h2>절대 복용 금지 대상</h2>
      <ul>${ABSOLUTE_CONTRAINDICATIONS.map((a) => `<li><strong>${escapeHtml(a.title)}</strong>: ${escapeHtml(a.detail)}</li>`).join('')}</ul>
      <img src="${escapeHtml(`${origin}/assets/aistudio/method-mv0jzpzm6eida0l3-68JBFzWJOZdt4Eaq_1__a239e2fc.webp`)}" alt="센트립 필름을 혀 위에 올려 녹여 복용하는 일러스트" />
      <img src="${escapeHtml(`${origin}/assets/aistudio/33418124-c8f5-4afa-a08d-bdedd9b1d72f-yleqopaqxzf7qp4l-KSd0IwIrxisFnt7K_d35e6426.webp`)}" alt="과식 및 과도한 음주 주의 안내" />
    </section>`;

    case '/packages':
      return `<section>
      <h2>단위별 패키지 구성</h2>
      <ul>${PACKAGES.map(
        (p) => `<li><h3>${escapeHtml(p.title)} (${escapeHtml(p.stripsCount)})</h3><p>${escapeHtml(p.description)}</p><img src="${escapeHtml(`${origin}${p.image}`)}" alt="${escapeHtml(p.imageAlt)}" /></li>`,
      ).join('')}</ul>
    </section>`;

    case '/faq':
      return `<section>
      <h2>자주 묻는 질문</h2>
      <dl>${FAQS.map((f) => `<dt>${escapeHtml(f.question)}</dt><dd>${escapeHtml(f.answer)}</dd>`).join('')}</dl>
      <h2>공식 확인 기관</h2>
      <ul>${OFFICIAL_AGENCIES.map((a) => `<li><a href="${escapeHtml(a.url)}" rel="noopener noreferrer">${escapeHtml(a.name)}</a> - ${escapeHtml(a.role)}</li>`).join('')}</ul>
    </section>`;

    case '/terms':
      return `<section>
      <h2>1. 정보 제공 목적 및 의료 면책</h2>
      <p>본 사이트는 센트립(타다라필 20mg 구강용해필름)의 제형 정보, 정품 확인 기준, 올바른 복용 방법과 금기·부작용 주의사항을 정리한 안내 페이지이며 의학적 진단이나 처방을 대신하지 않습니다.</p>
      <h2>2. 전문의약품 및 약사법 안내</h2>
      <p>타다라필 제제는 전문의약품이며 국내 미허가 해외 제조 의약품의 개인 수입은 약사법상 제한될 수 있습니다.</p>
    </section>`;

    case '/policy':
      return `<section>
      <h2>1. 개인정보 비수집 원칙</h2>
      <p>본 안내 페이지는 회원가입, 로그인, 결제 정보 또는 민감한 건강 정보를 서버에 수집·저장하지 않습니다.</p>
      <h2>2. 브라우저 세션 내 인터랙션</h2>
      <p>체크리스트 및 탭 상태는 브라우저 메모리 내에서만 동작하며 외부로 전송되지 않습니다.</p>
    </section>`;
  }
}

export function buildSsrSnapshotHtml(origin: string, route: SeoRouteMeta | undefined): string {
  const navLinks = SEO_ROUTES.map(
    (r) => `<a href="${escapeHtml(r.path)}">${escapeHtml(r.navLabel)}</a>`,
  ).join(' · ');

  if (!route) {
    return `<div class="seo-ssr-shell" style="max-width:960px;margin:48px auto;padding:0 20px;font-family:sans-serif;color:#152029">
  <header><nav aria-label="주요 메뉴">${navLinks}</nav></header>
  <main>
    <h1>${escapeHtml(NOT_FOUND_META.h1)}</h1>
    <p>${escapeHtml(NOT_FOUND_META.description)}</p>
    <p><a href="/">센트립 메인 안내로 돌아가기</a></p>
  </main>
</div>`;
  }

  return `<div class="seo-ssr-shell" style="max-width:960px;margin:48px auto;padding:0 20px;font-family:sans-serif;color:#152029">
  <header><nav aria-label="주요 메뉴">${navLinks}</nav></header>
  <main>
    <h1>${escapeHtml(route.h1)}</h1>
    <p>${escapeHtml(route.lead)}</p>
    ${renderRouteBodySnapshot(origin, route)}
    <p><a href="${escapeHtml(OFFICIAL_PURCHASE_URL)}" rel="noopener noreferrer">센트립 공식 판매처 확인</a></p>
  </main>
  <footer>
    <p>전문의약품 안내 · 본 페이지는 정보 제공 목적이며 비뇨의학과 전문의의 진료를 대체하지 않습니다.</p>
    <nav aria-label="하단 메뉴">${navLinks}</nav>
  </footer>
</div>`;
}
