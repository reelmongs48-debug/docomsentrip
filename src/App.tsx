import { useEffect, useState, type MouseEvent } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  ExternalLink,
  Menu,
  RotateCcw,
  ShieldAlert,
  X,
} from 'lucide-react';
import { ResilientImage } from './components/ResilientImage';
import { SubpageHeader } from './components/SubpageHeader';
import {
  ABSOLUTE_CONTRAINDICATIONS,
  AUTHENTICITY_CHECKS,
  CAUTION_GROUPS,
  DOSAGE_STEPS,
  EMERGENCY_SYMPTOMS,
  FAQS,
  HERO_STATS,
  ODF_CONS,
  ODF_PROS,
  OFFICIAL_AGENCIES,
  OFFICIAL_PURCHASE_URL,
  PACKAGES,
  SCIENTIFIC_TRAITS,
  SIDE_EFFECT_GROUPS,
  STORAGE_RULES,
} from './data/sentripContent';
import { NOT_FOUND_META, getSeoRouteByPath, normalizePathname } from './seo/seoCatalog';
import { useDocumentSeo } from './seo/useDocumentSeo';

type SafetyTab = 'science' | 'dosage' | 'contraindications';

const HERO_VIEWS = [
  {
    id: 'jungryukwon',
    label: '정력원',
    src: '/assets/aistudio/_______-20mg____464b0d62.webp',
    alt: '정력원 프리미엄 셀렉션 센트립-20mg 안내 배너',
    caption: '정력원 프리미엄 셀렉션 · 센트립 20mg 구강용해필름 안내',
    isBanner: true,
  },
  {
    id: 'pouch',
    label: '파우치',
    src: '/assets/sentrip/sentrip-hero-pack.png',
    alt: '센트립 타다라필 20mg 구강용해필름 개별 포장 앞면',
    caption: 'Tadalafil 20mg · (주)씨엘팜 표기 개별 파우치',
    isBanner: false,
  },
  {
    id: 'film',
    label: '필름',
    src: '/assets/aistudio/sentrip-5-mp4mberxvbubjx48-Z19iMAolW3wBTup0_850e2bc2.webp',
    alt: '센트립 개별 포장을 개봉한 노란색 구강용해필름 실물',
    caption: '습기에 민감하므로 복용 직전에만 개봉하는 ODF 필름',
    isBanner: false,
  },
  {
    id: 'box',
    label: '박스',
    src: '/assets/aistudio/sentriph-m7vbx07bwecvqy1e-U2TQcyFpqLqdo8Bd_89b0aa02.webp',
    alt: '센트립 10매입 박스 측면 영문 성분 및 보관 조건 표기',
    caption: '1박스 10매입 · 실온 1~30°C 차광 기밀 보관 표기',
    isBanner: false,
  },
] as const;

export default function App() {
  const [pathname, setPathname] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePathname(window.location.pathname) : '/',
  );
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroViewIdx, setHeroViewIdx] = useState(0);
  const [checkedIds, setCheckedIds] = useState<string[]>([]);
  const [activeSafetyTab, setActiveSafetyTab] = useState<SafetyTab>('science');
  const [openFaqId, setOpenFaqId] = useState<string>('faq-1');

  useDocumentSeo(pathname);

  useEffect(() => {
    const onPopState = () => {
      setPathname(normalizePathname(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = (targetPath: string, hashId?: string) => {
    const normalized = normalizePathname(targetPath);
    if (normalized !== pathname) {
      window.history.pushState({}, '', normalized + (hashId ? `#${hashId}` : ''));
      setPathname(normalized);
    } else if (hashId) {
      window.history.replaceState({}, '', `${normalized}#${hashId}`);
    }

    setMobileMenuOpen(false);

    if (hashId) {
      window.requestAnimationFrame(() => {
        const el = document.getElementById(hashId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, targetPath: string, hashId?: string) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      return;
    }
    e.preventDefault();
    navigate(targetPath, hashId);
  };

  const toggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const activeHeroView = HERO_VIEWS[heroViewIdx];
  const checkedCount = checkedIds.length;
  const matchedRoute = getSeoRouteByPath(pathname);
  const isHome = pathname === '/';

  const renderAuthenticitySection = (isDedicatedPage: boolean) => (
    <section id="auth" className="border-t border-line bg-mineral py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            {!isDedicatedPage && (
              <>
                <p className="font-mono text-xs font-semibold tabular-nums text-cyan-deep">
                  02. 정품 확인 기준
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">
                  구매·복용 전
                  <br />
                  반드시 확인할 4가지
                </h2>
              </>
            )}
            <p className={`${isDedicatedPage ? 'mt-0' : 'mt-4'} text-sm leading-relaxed text-muted`}>
              사업자 정보나 보안 연결(HTTPS), 광고 문구만으로는 의약품의 적법성과 정품 여부를
              보장할 수 없습니다. 아래 4가지 항목을 순서대로 직접 점검해 보세요.
            </p>

            {/* Interactive Verification Progress */}
            <div className="mt-7 rounded-sm border border-line bg-surface p-5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-medium text-muted">자가 점검 진행률</p>
                  <p className="mt-0.5 font-mono text-lg font-bold tabular-nums text-ink">
                    {checkedCount} / {AUTHENTICITY_CHECKS.length} 항목 확인됨
                  </p>
                </div>
                {checkedCount > 0 && (
                  <button
                    type="button"
                    onClick={() => setCheckedIds([])}
                    className="inline-flex items-center gap-1.5 rounded-sm border border-line px-3 py-1.5 text-xs font-bold text-muted transition-colors hover:bg-paper hover:text-ink whitespace-nowrap shrink-0"
                  >
                    <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>초기화</span>
                  </button>
                )}
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-mineral">
                <div
                  className="h-full bg-cyan transition-all duration-200"
                  style={{ width: `${(checkedCount / AUTHENTICITY_CHECKS.length) * 100}%` }}
                />
              </div>
              <p className="mt-3 text-xs text-muted">
                {checkedCount === AUTHENTICITY_CHECKS.length
                  ? '모든 확인 항목을 점검했습니다. 실제 복용 여부는 의료진과 상담하세요.'
                  : '오른쪽 카드를 클릭해 직접 확인한 기준을 체크할 수 있습니다.'}
              </p>
            </div>

            {!isDedicatedPage && (
              <div className="mt-6">
                <a
                  href="/authenticity"
                  onClick={(e) => handleLinkClick(e, '/authenticity')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-deep transition-colors hover:text-ink"
                >
                  <span>정품 확인 기준 전용 페이지로 보기</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          <div className="space-y-4 lg:col-span-7">
            {AUTHENTICITY_CHECKS.map((item) => {
              const isChecked = checkedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => toggleCheck(item.id)}
                  aria-pressed={isChecked}
                  className={`w-full rounded-sm border p-5 text-left transition-colors sm:p-6 ${
                    isChecked
                      ? 'border-cyan bg-surface shadow-xs'
                      : 'border-line bg-surface/85 hover:border-ink/30 hover:bg-surface'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <span
                      className={`mt-0.5 inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-bold tabular-nums transition-colors ${
                        isChecked
                          ? 'bg-cyan text-white'
                          : 'bg-signal text-slate-deep'
                      }`}
                    >
                      {isChecked ? <Check className="h-4 w-4" aria-hidden="true" /> : item.index}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-3">
                        <h3 className="text-base font-extrabold text-ink sm:text-lg">
                          {item.title}
                        </h3>
                        <span className="text-xs font-bold text-cyan-deep whitespace-nowrap shrink-0">
                          {isChecked ? '확인 완료' : '클릭하여 체크'}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-muted">{item.summary}</p>
                      <ul className="mt-3 space-y-1.5 border-t border-line pt-3 text-xs leading-relaxed text-ink/80">
                        {item.bullets.map((bullet) => (
                          <li key={bullet} className="flex items-start gap-2">
                            <span aria-hidden="true" className="text-cyan-deep">·</span>
                            <span>{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );

  const renderSafetySection = (isDedicatedPage: boolean) => (
    <section id="safety" className="border-t border-line bg-slate-deep py-20 text-white lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            {!isDedicatedPage && (
              <>
                <p className="font-mono text-xs font-semibold tabular-nums text-cyan">
                  03. 임상 특징 · 복용 · 안전 가이드
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-white sm:text-4xl">
                  복용보다 먼저, 정확한 안전 기준
                </h2>
              </>
            )}
            <p className={`${isDedicatedPage ? 'mt-0' : 'mt-3'} text-sm leading-relaxed text-white/75`}>
              타다라필의 약리학적 특징부터 올바른 복용·보관법, 생명 위협적 금기사항과 부작용까지
              카테고리별로 확인하세요.
            </p>
            {!isDedicatedPage && (
              <div className="mt-4">
                <a
                  href="/guide"
                  onClick={(e) => handleLinkClick(e, '/guide')}
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-signal transition-colors hover:text-white"
                >
                  <span>복용·금기 상세 가이드 전체 페이지 보기</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Segmented Control Tabs */}
          <div
            role="tablist"
            aria-label="안전 가이드 섹션 선택"
            className="inline-flex flex-wrap gap-1 rounded-sm border border-white/15 bg-white/5 p-1"
          >
            {[
              { id: 'science' as const, label: '과학적 특징 · 장단점' },
              { id: 'dosage' as const, label: '올바른 복용법 · 보관' },
              { id: 'contraindications' as const, label: '절대 금기 · 부작용' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={activeSafetyTab === tab.id}
                onClick={() => setActiveSafetyTab(tab.id)}
                className={`rounded-xs px-4 py-2.5 text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                  activeSafetyTab === tab.id
                    ? 'bg-signal text-slate-deep'
                    : 'text-white/80 hover:bg-white/10 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab 1: Science & Pros/Cons */}
        {activeSafetyTab === 'science' && (
          <div className="mt-10 space-y-8">
            <div className="grid gap-4 md:grid-cols-3">
              {SCIENTIFIC_TRAITS.map((trait) => (
                <article
                  key={trait.index}
                  className="rounded-sm border border-white/15 bg-white/[0.04] p-6"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs tabular-nums text-cyan">{trait.index}</span>
                    <span className="text-xs font-bold text-signal">{trait.metric}</span>
                  </div>
                  <h3 className="mt-3 text-lg font-extrabold text-white">{trait.title}</h3>
                  <p className="mt-1 text-xs font-semibold text-white/90">{trait.summary}</p>
                  <p className="mt-3 text-sm leading-relaxed text-white/70">{trait.detail}</p>
                </article>
              ))}
            </div>

            {/* Pros & Cons 2-Column Split */}
            <div className="grid gap-6 lg:grid-cols-2">
              <div className="rounded-sm border border-white/15 bg-white/[0.04] p-6">
                <h3 className="text-base font-extrabold text-cyan">필름형(ODF)의 장점</h3>
                <div className="mt-4 divide-y divide-white/10">
                  {ODF_PROS.map((pro, i) => (
                    <div key={pro.title} className={i === 0 ? 'pb-4' : 'py-4 last:pb-0'}>
                      <p className="text-sm font-bold text-white">{pro.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">{pro.description}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-sm border border-white/15 bg-white/[0.04] p-6">
                <h3 className="text-base font-extrabold text-signal">필름형(ODF)의 단점 및 유의점</h3>
                <div className="mt-4 divide-y divide-white/10">
                  {ODF_CONS.map((con, i) => (
                    <div key={con.title} className={i === 0 ? 'pb-4' : 'py-4 last:pb-0'}>
                      <p className="text-sm font-bold text-white">{con.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/75">{con.description}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Comparison Table: Tadalafil vs Sildenafil */}
            <div className="overflow-x-auto rounded-sm border border-white/15 bg-white/[0.03]">
              <table className="w-full min-w-[540px] text-left text-sm">
                <thead className="border-b border-white/15 bg-white/[0.04] text-xs font-bold text-white/85">
                  <tr>
                    <th className="px-5 py-3.5">비교 항목</th>
                    <th className="px-5 py-3.5 text-cyan">타다라필 (센트립 · ODF)</th>
                    <th className="px-5 py-3.5">실데나필 (일반 정제형 참고)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10 text-xs sm:text-sm text-white/80">
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-white">작용 지속 시간</td>
                    <td className="px-5 py-3.5 font-mono tabular-nums text-signal">최대 24~36시간</td>
                    <td className="px-5 py-3.5 font-mono tabular-nums">보통 4~6시간</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-white">음식 섭취 영향</td>
                    <td className="px-5 py-3.5">식사 영향이 적은 편</td>
                    <td className="px-5 py-3.5">고지방 식사 시 흡수 지연 가능</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-white">복용 방법</td>
                    <td className="px-5 py-3.5">물 없이 혀 위에서 구강 용해</td>
                    <td className="px-5 py-3.5">물과 함께 정제 삼킴</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Tab 2: Dosage Steps & Storage */}
        {activeSafetyTab === 'dosage' && (
          <div className="mt-10 grid gap-8 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="divide-y divide-white/15 rounded-sm border border-white/15 bg-white/[0.04] px-6">
                {DOSAGE_STEPS.map((step) => (
                  <div key={step.index} className="grid grid-cols-[44px_1fr] gap-4 py-5">
                    <span className="font-mono text-sm font-bold tabular-nums text-cyan">
                      {step.index}
                    </span>
                    <div>
                      <h3 className="text-base font-bold text-white">{step.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-white/75">
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="rounded-sm border border-white/15 bg-white/[0.04] p-6">
                <h3 className="text-base font-extrabold text-signal">보관 및 관리 원칙 (1~30°C)</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-white/80">
                  {STORAGE_RULES.map((rule) => (
                    <li key={rule} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-cyan">·</span>
                      <span>{rule}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Visual Usage & Caution Illustrations */}
            <div className="flex flex-col gap-6 lg:col-span-5">
              <figure className="overflow-hidden rounded-sm border border-white/15 bg-surface text-ink">
                <div className="flex items-center justify-center bg-paper p-6">
                  <ResilientImage
                    src="/assets/aistudio/method-mv0jzpzm6eida0l3-68JBFzWJOZdt4Eaq_1__a239e2fc.webp"
                    alt="센트립 필름을 혀 위에 올려 녹여 복용하는 일러스트"
                    className="h-52 w-auto object-contain"
                  />
                </div>
                <figcaption className="border-t border-line p-4">
                  <p className="text-sm font-bold text-ink">올바른 필름 용해 방식</p>
                  <p className="mt-1 text-xs text-muted">
                    개별 파우치를 복용 직전에 뜯어 혀 위에 올리고, 물 없이 침으로 완전히 녹여 복용합니다.
                  </p>
                </figcaption>
              </figure>

              <figure className="overflow-hidden rounded-sm border border-white/15 bg-surface text-ink">
                <div className="flex items-center justify-center bg-paper p-6">
                  <ResilientImage
                    src="/assets/aistudio/33418124-c8f5-4afa-a08d-bdedd9b1d72f-yleqopaqxzf7qp4l-KSd0IwIrxisFnt7K_d35e6426.webp"
                    alt="과식 및 과도한 음주 주의 안내 아이콘"
                    className="h-44 w-auto object-contain"
                  />
                </div>
                <figcaption className="border-t border-line p-4">
                  <p className="text-sm font-bold text-ink">과도한 음주·고지방 과식 주의</p>
                  <p className="mt-1 text-xs text-muted">
                    타다라필은 식사 영향이 적은 편이나, 과도한 음주는 어지럼증과 혈압 저하 위험을 높입니다.
                  </p>
                </figcaption>
              </figure>
            </div>
          </div>
        )}

        {/* Tab 3: Contraindications, Side Effects, Priapism Emergency */}
        {activeSafetyTab === 'contraindications' && (
          <div className="mt-10 space-y-8">
            <div className="grid gap-6 lg:grid-cols-12">
              {/* Absolute Contraindications */}
              <div className="rounded-sm border border-red-400/40 bg-red-950/30 p-6 lg:col-span-7">
                <div className="flex items-center gap-2.5 text-red-300">
                  <ShieldAlert className="h-5 w-5 shrink-0" aria-hidden="true" />
                  <h3 className="text-base font-extrabold">절대 복용 금지 (생명 위협적 금기)</h3>
                </div>
                <div className="mt-4 divide-y divide-white/10">
                  {ABSOLUTE_CONTRAINDICATIONS.map((item, i) => (
                    <div key={item.title} className={i === 0 ? 'pb-4' : 'py-4 last:pb-0'}>
                      <p className="text-sm font-bold text-white">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-white/80">{item.detail}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Caution Groups */}
              <div className="rounded-sm border border-white/15 bg-white/[0.04] p-6 lg:col-span-5">
                <h3 className="text-base font-extrabold text-signal">
                  전문의 상담 필수 주의 대상
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-white/85">
                  {CAUTION_GROUPS.map((group) => (
                    <li key={group} className="flex items-start gap-2.5">
                      <span aria-hidden="true" className="text-cyan">·</span>
                      <span>{group}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Side Effects by Frequency */}
            <div className="grid gap-4 md:grid-cols-3">
              {SIDE_EFFECT_GROUPS.map((group) => (
                <div
                  key={group.id}
                  className="rounded-sm border border-white/15 bg-white/[0.04] p-6"
                >
                  <p className="font-mono text-xs font-semibold text-cyan">
                    {group.frequencyLabel}
                  </p>
                  <ul className="mt-4 space-y-2 text-sm text-white/85">
                    {group.items.map((symptom) => (
                      <li key={symptom} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-white/50">·</span>
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* 4-Hour Priapism & Emergency Action */}
            <div className="rounded-sm border border-signal/60 bg-signal/10 p-6 sm:p-8">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <p className="font-mono text-xs font-bold text-signal">
                    긴급 대처 기준 · 4시간 이상 지속 시 즉시 응급실
                  </p>
                  <h3 className="mt-2 text-xl font-extrabold text-white">
                    지속발기증(Priapism) 및 즉각 중단 증상
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/85">
                    발기 상태가 <strong>4시간 이상</strong> 지속되면 음경 조직의 산소 공급이 차단되어
                    영구적 손상이 발생할 수 있습니다. “효과가 좋다”고 방치하지 말고 즉시 119 또는
                    가까운 응급의료기관을 방문하세요.
                  </p>
                </div>
                <div className="rounded-sm border border-white/15 bg-slate-deep/80 p-5 lg:col-span-5">
                  <p className="text-xs font-bold text-signal">복용 중단 후 즉시 의료기관 방문 증상</p>
                  <ul className="mt-3 space-y-1.5 text-xs text-white/90">
                    {EMERGENCY_SYMPTOMS.map((s) => (
                      <li key={s} className="flex items-start gap-2">
                        <span aria-hidden="true" className="text-signal">·</span>
                        <span>{s}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );

  const renderPackagesSection = (isDedicatedPage: boolean) => (
    <section id="packages" className="border-t border-line bg-surface py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        {!isDedicatedPage && (
          <div className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-5">
              <p className="font-mono text-xs font-semibold tabular-nums text-cyan-deep">
                04. 패키지 구성 안내
              </p>
              <h2 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">
                패키지 단위 비교
              </h2>
            </div>
            <div className="md:col-span-7">
              <p className="text-sm leading-relaxed text-muted">
                1박스당 10매 개별 포장 기준의 단위 구성입니다. 실제 재고, 최신 판매 조건 및 배송·포장
                안내는 공식 판매 페이지에서 최종 확인하세요.
              </p>
              <a
                href="/packages"
                onClick={(e) => handleLinkClick(e, '/packages')}
                className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-cyan-deep transition-colors hover:text-ink"
              >
                <span>패키지 비교 전용 페이지 보기</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        )}

        <div className={`${isDedicatedPage ? 'mt-0' : 'mt-12'} grid gap-6 md:grid-cols-3`}>
          {PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col overflow-hidden rounded-sm bg-white transition-transform duration-200 hover:-translate-y-1 ${
                pkg.highlighted
                  ? 'border-2 border-cyan shadow-md'
                  : 'border border-line'
              }`}
            >
              <div className="flex h-56 items-center justify-center bg-paper/70 p-6">
                <ResilientImage
                  src={pkg.image}
                  alt={pkg.imageAlt}
                  className="h-full w-auto object-contain"
                />
              </div>
              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center gap-2 text-xs font-medium text-cyan-deep">
                    <span>{pkg.tier}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-mono tabular-nums text-muted">{pkg.stripsCount}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-extrabold text-ink">{pkg.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{pkg.description}</p>
                </div>
                <a
                  href={OFFICIAL_PURCHASE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full bg-slate-deep px-6 py-3.5 text-lg font-extrabold text-white transition-colors hover:bg-cyan-deep whitespace-nowrap shrink-0"
                >
                  <span>센트립 판매처 확인</span>
                  <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );

  const renderFaqSection = (isDedicatedPage: boolean) => (
    <section id="faq" className="border-t border-line bg-paper py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            {!isDedicatedPage && (
              <>
                <p className="font-mono text-xs font-semibold tabular-nums text-cyan-deep">
                  05. 자주 묻는 질문
                </p>
                <h2 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">
                  자주 확인하는
                  <br />
                  핵심 Q&A
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-muted">
                  제형, 허가 여부, 타 제품 병용 및 해외 직구 주의사항 등 가장 자주 묻는 질문 7가지를
                  정리했습니다.
                </p>
                <div className="mt-3">
                  <a
                    href="/faq"
                    onClick={(e) => handleLinkClick(e, '/faq')}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-cyan-deep transition-colors hover:text-ink"
                  >
                    <span>FAQ 전체 페이지 보기</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              </>
            )}

            {/* Official Agency Links */}
            <div className={`${isDedicatedPage ? 'mt-0' : 'mt-8'} rounded-sm border border-line bg-surface p-6`}>
              <p className="text-xs font-bold text-ink">공식 확인 기관 바로가기</p>
              <div className="mt-4 divide-y divide-line">
                {OFFICIAL_AGENCIES.map((agency) => (
                  <a
                    key={agency.name}
                    href={agency.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-3 py-3 text-left transition-colors hover:text-cyan-deep"
                  >
                    <div>
                      <p className="text-sm font-bold text-ink">{agency.name}</p>
                      <p className="text-xs text-muted">{agency.role}</p>
                    </div>
                    <ExternalLink className="h-4 w-4 shrink-0 text-muted" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="divide-y divide-line border-y border-line lg:col-span-7">
            {FAQS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div key={item.id} className="py-1">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-extrabold text-ink transition-colors hover:text-cyan-deep sm:text-base"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-cyan-deep transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <p className="pb-5 pr-6 text-sm leading-relaxed text-muted">
                      {item.answer}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );

  return (
    <div className="min-h-screen bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-slate-deep focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:text-white"
      >
        본문 바로가기
      </a>

      {/* Top Navigation Bar: Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-6 lg:h-[72px]">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan"
            aria-label="Sentrip 홈"
          >
            <ResilientImage
              src="/assets/sentrip/sentrip-logo.png"
              alt="센트립 제품 안내"
              className="h-6 w-auto sm:h-7"
              fallbackLabel="SENTRIP"
            />
          </a>

          {/* Zone 2: 5 single-line navigation links */}
          <nav className="hidden md:flex items-center gap-7 text-[13px] font-bold text-ink" aria-label="주요 섹션">
            <a
              href={isHome ? '#about' : '/'}
              onClick={(e) => handleLinkClick(e, '/', 'about')}
              className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:border-cyan hover:text-cyan-deep"
            >
              제품 정보
            </a>
            <a
              href="/authenticity"
              onClick={(e) => (isHome ? handleLinkClick(e, '/', 'auth') : handleLinkClick(e, '/authenticity'))}
              className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors hover:border-cyan hover:text-cyan-deep ${
                pathname === '/authenticity' ? 'border-cyan text-cyan-deep' : 'border-transparent'
              }`}
            >
              정품 확인
            </a>
            <a
              href="/guide"
              onClick={(e) => (isHome ? handleLinkClick(e, '/', 'safety') : handleLinkClick(e, '/guide'))}
              className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors hover:border-cyan hover:text-cyan-deep ${
                pathname === '/guide' ? 'border-cyan text-cyan-deep' : 'border-transparent'
              }`}
            >
              복용·안전
            </a>
            <a
              href="/packages"
              onClick={(e) => (isHome ? handleLinkClick(e, '/', 'packages') : handleLinkClick(e, '/packages'))}
              className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors hover:border-cyan hover:text-cyan-deep ${
                pathname === '/packages' ? 'border-cyan text-cyan-deep' : 'border-transparent'
              }`}
            >
              패키지
            </a>
            <a
              href="/faq"
              onClick={(e) => (isHome ? handleLinkClick(e, '/', 'faq') : handleLinkClick(e, '/faq'))}
              className={`whitespace-nowrap shrink-0 border-b-2 py-1 transition-colors hover:border-cyan hover:text-cyan-deep ${
                pathname === '/faq' ? 'border-cyan text-cyan-deep' : 'border-transparent'
              }`}
            >
              FAQ
            </a>
          </nav>

          {/* Zone 3: 1 primary action + mobile menu button */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={OFFICIAL_PURCHASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-slate-deep px-6 py-2.5 text-base font-extrabold text-white transition-colors hover:bg-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan whitespace-nowrap shrink-0"
            >
              <span>판매처 확인</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? '메뉴 닫기' : '메뉴 열기'}
              className="inline-flex h-11 w-11 items-center justify-center rounded-sm border border-ink/15 text-ink md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" aria-hidden="true" /> : <Menu className="h-5 w-5" aria-hidden="true" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="모바일 메뉴"
            className="border-t border-ink/10 bg-surface px-5 py-4 md:hidden"
          >
            <div className="flex flex-col gap-1">
              {[
                { path: '/', hash: 'about', label: '제품 정보' },
                { path: '/authenticity', hash: isHome ? 'auth' : undefined, label: '정품 확인' },
                { path: '/guide', hash: isHome ? 'safety' : undefined, label: '복용·안전' },
                { path: '/packages', hash: isHome ? 'packages' : undefined, label: '패키지 구성' },
                { path: '/faq', hash: isHome ? 'faq' : undefined, label: '자주 묻는 질문' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.path}
                  onClick={(e) => handleLinkClick(e, isHome && link.hash ? '/' : link.path, link.hash)}
                  className="rounded-sm px-2 py-2.5 text-sm font-bold text-ink hover:bg-paper"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={OFFICIAL_PURCHASE_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-cyan px-6 py-4 text-lg font-extrabold text-white"
              >
                <span>센트립 판매처 확인</span>
                <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
              </a>
            </div>
          </nav>
        )}
      </header>

      <main id="main">
        {isHome && (
          <>
            {/* Hero Section */}
            <section id="top" className="pb-16 pt-12 sm:pt-16 lg:pb-24 lg:pt-20">
              <div className="mx-auto max-w-6xl px-5 sm:px-6">
                <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-10">
                  {/* Left Focal Narrative */}
                  <div className="flex flex-col justify-between lg:col-span-6">
                    <div>
                      <p className="text-xs font-bold tracking-wide text-cyan-deep">
                        전문의약품 정보 안내 · 타다라필 20mg 구강용해필름(ODF)
                      </p>
                      <h1 className="mt-4 text-4xl font-black leading-[1.08] tracking-tight text-ink sm:text-5xl lg:text-[62px]">
                        센트립을 <span className="text-cyan-deep">제대로</span>
                        <br />
                        알아가는 기준
                      </h1>
                      <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-[17px]">
                        구강용해필름 제형의 과학적 특성부터 실물 정품 확인 4가지 기준,
                        올바른 복용·보관법과 절대 금기사항까지. 광고 문구가 아닌 정확한
                        안전 기준을 한 페이지에 정리했습니다.
                      </p>

                      <div className="mt-8 flex flex-wrap items-center gap-3.5">
                        <a
                          href={OFFICIAL_PURCHASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[58px] items-center justify-center gap-2.5 rounded-full bg-cyan px-8 py-4 text-lg font-black text-white shadow-sm transition-transform duration-150 hover:-translate-y-0.5 hover:bg-cyan-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan sm:text-xl whitespace-nowrap shrink-0"
                        >
                          <span>센트립 판매처 확인</span>
                          <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
                        </a>
                        <a
                          href="/guide"
                          onClick={(e) => handleLinkClick(e, '/', 'safety')}
                          className="inline-flex min-h-[58px] items-center justify-center rounded-full border border-ink/25 bg-surface px-7 py-4 text-base font-bold text-ink transition-colors hover:border-ink/50 hover:bg-white whitespace-nowrap shrink-0"
                        >
                          복용·안전 가이드 보기
                        </a>
                      </div>
                    </div>

                    {/* Essential Medical Caution Notice */}
                    <div className="mt-10 rounded-sm border border-line bg-surface p-5">
                      <div className="flex items-start gap-3">
                        <AlertTriangle
                          className="mt-0.5 h-5 w-5 shrink-0 text-cyan-deep"
                          aria-hidden="true"
                        />
                        <div className="text-xs leading-relaxed text-muted sm:text-[13px]">
                          <strong className="font-bold text-ink">전문의약품 안내:</strong>{' '}
                          센트립은 건강기능식품이 아닌 타다라필 성분 전문의약품이며, 국내 미허가 해외 제조 제품의
                          개인 수입(직구)은 약사법상 제한과 위조 위험이 있습니다. 복용 전 반드시 비뇨의학과 전문의와 상담하세요.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Right Visual Product Showcase */}
                  <div className="flex flex-col justify-between rounded-sm border border-slate-deep bg-slate-deep p-5 text-white sm:p-6 lg:col-span-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="font-mono text-[11px] font-medium tracking-wider text-cyan whitespace-nowrap shrink-0">
                        ODF / 20MG
                      </span>
                      <div
                        role="tablist"
                        aria-label="제품 실물 보기 전환"
                        className="flex items-center gap-1 rounded-sm bg-white/10 p-1"
                      >
                        {HERO_VIEWS.map((view, idx) => (
                          <button
                            key={view.id}
                            type="button"
                            role="tab"
                            aria-selected={heroViewIdx === idx}
                            onClick={() => setHeroViewIdx(idx)}
                            className={`rounded-xs px-2.5 py-1 text-[11px] font-bold transition-colors whitespace-nowrap shrink-0 ${
                              heroViewIdx === idx
                                ? 'bg-signal text-slate-deep'
                                : 'text-white/75 hover:text-white'
                            }`}
                          >
                            {view.label}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div
                      className={`my-5 flex flex-1 items-center justify-center overflow-hidden rounded-sm bg-white/5 ${
                        activeHeroView.isBanner ? 'p-2' : 'p-6'
                      }`}
                    >
                      {activeHeroView.isBanner ? (
                        <a
                          href={OFFICIAL_PURCHASE_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label="정력원 공식 판매처 바로가기"
                          className="block w-full overflow-hidden rounded-xs transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
                        >
                          <ResilientImage
                            src={activeHeroView.src}
                            alt={activeHeroView.alt}
                            className="h-auto w-full object-contain"
                          />
                        </a>
                      ) : (
                        <ResilientImage
                          src={activeHeroView.src}
                          alt={activeHeroView.alt}
                          className="max-h-[320px] w-auto object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.45)]"
                        />
                      )}
                    </div>

                    <p className="border-t border-white/10 pt-3 text-xs text-white/75">
                      {activeHeroView.caption}
                    </p>
                  </div>
                </div>

                {/* Full-Width 4-Column Specification Strip */}
                <div className="mt-10 grid grid-cols-1 border border-line bg-surface sm:grid-cols-2 lg:grid-cols-4">
                  {HERO_STATS.map((stat, idx) => (
                    <div
                      key={stat.index}
                      className={`p-5 ${
                        idx !== 0 ? 'border-t border-line sm:border-t-0 sm:border-l' : ''
                      } ${idx === 2 ? 'sm:border-t lg:border-t-0 sm:border-l-0 lg:border-l' : ''} ${
                        idx === 3 ? 'sm:border-t lg:border-t-0' : ''
                      }`}
                    >
                      <span className="font-mono text-xs font-semibold tabular-nums text-cyan-deep">
                        {stat.index}
                      </span>
                      <p className="mt-1 text-xs font-medium text-muted">{stat.label}</p>
                      <p className="mt-1 text-sm font-bold text-ink">{stat.value}</p>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* Section 01: Product Identity & Formulation */}
            <section id="about" className="border-t border-line bg-surface py-20 lg:py-24">
              <div className="mx-auto max-w-6xl px-5 sm:px-6">
                <div className="grid gap-6 md:grid-cols-12 md:items-end">
                  <div className="md:col-span-5">
                    <p className="font-mono text-xs font-semibold tabular-nums text-cyan-deep">
                      01. 제품 개요
                    </p>
                    <h2 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl">
                      센트립은 어떤 제형인가요?
                    </h2>
                  </div>
                  <p className="text-sm leading-relaxed text-muted md:col-span-7 md:text-base">
                    센트립(Sentrip)은 타다라필(Tadalafil) 20mg 성분을 물 없이 녹여 복용하는 구강붕해필름(ODF)
                    제형으로 설계된 발기부전 치료제입니다. 성적 자극이 있을 때 음경 해면체의 혈류를 원활하게 해
                    자연스러운 반응을 돕습니다.
                  </p>
                </div>

                <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
                  <div className="flex flex-col justify-between gap-6 lg:col-span-6">
                    <div>
                      <h3 className="text-xl font-extrabold tracking-tight text-ink">
                        얇은 필름 한 장, 구강 점막을 통한 간편한 복용
                      </h3>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        정제(알약)를 물과 함께 삼키는 기존 방식과 달리, 개별 포장된 얇은 필름을 혀 위에 올려
                        침과 함께 자연스럽게 녹여 복용합니다. 단, 동일한 제품명으로 유통되더라도 제조사와
                        유통 경로에 따라 성분이 다를 수 있어 포장의 성분·함량·허가 정보를 우선 확인해야 합니다.
                      </p>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      <figure className="overflow-hidden rounded-sm border border-line bg-paper">
                        <ResilientImage
                          src="/assets/sentrip/sentrip-portable.png"
                          alt="주머니에 들어가는 센트립 휴대용 박스"
                          className="h-48 w-full object-cover"
                        />
                        <figcaption className="border-t border-line px-4 py-2.5 text-xs text-muted">
                          카드·주머니 크기 박스 패키징
                        </figcaption>
                      </figure>
                      <figure className="overflow-hidden rounded-sm border border-line bg-paper">
                        <ResilientImage
                          src="/assets/aistudio/sentrip-aq2jjvbzkktgjv4q-haljwBacqnSjWEZt_1__2369733a.jpg"
                          alt="센트립 박스 및 개별 낱개 파우치 구성"
                          className="h-48 w-full object-cover"
                        />
                        <figcaption className="border-t border-line px-4 py-2.5 text-xs text-muted">
                          1박스 10매 · 낱개 밀봉 파우치
                        </figcaption>
                      </figure>
                    </div>
                  </div>

                  <div className="flex flex-col justify-between rounded-sm border border-line bg-paper p-6 sm:p-8 lg:col-span-6">
                    <div>
                      <p className="font-mono text-xs font-semibold text-cyan-deep">
                        제형이 만드는 세 가지 사용 경험
                      </p>
                      <div className="mt-5 divide-y divide-line">
                        <div className="pb-5">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs font-bold tabular-nums text-cyan-deep">01</span>
                            <h4 className="text-base font-bold text-ink">지갑·카드케이스 휴대성</h4>
                          </div>
                          <p className="mt-1.5 pl-7 text-sm text-muted">
                            얇고 가벼운 파우치 형태로 외출이나 출장·여행 시 부피 부담 없이 보관할 수 있습니다.
                          </p>
                        </div>
                        <div className="py-5">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs font-bold tabular-nums text-cyan-deep">02</span>
                            <h4 className="text-base font-bold text-ink">물 없이 녹이는 편의성</h4>
                          </div>
                          <p className="mt-1.5 pl-7 text-sm text-muted">
                            혀 위에서 침으로 빠르게 녹아 물이 없는 상황에서도 간편하게 복용할 수 있습니다.
                          </p>
                        </div>
                        <div className="pt-5">
                          <div className="flex items-baseline gap-3">
                            <span className="font-mono text-xs font-bold tabular-nums text-cyan-deep">03</span>
                            <h4 className="text-base font-bold text-ink">실물 표시사항 대조 필수</h4>
                          </div>
                          <p className="mt-1.5 pl-7 text-sm text-muted">
                            제조원((주)씨엘팜), 성분(Tadalafil 20mg), 제조번호 및 사용기한 인쇄 상태를 반드시 대조하세요.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {renderAuthenticitySection(false)}
            {renderSafetySection(false)}
            {renderPackagesSection(false)}
            {renderFaqSection(false)}
          </>
        )}

        {pathname === '/authenticity' && matchedRoute && (
          <>
            <SubpageHeader
              sectionIndex="02. 정품 확인 기준"
              breadcrumbLabel="정품 확인"
              title={matchedRoute.h1}
              description={matchedRoute.lead}
              onNavigate={(p) => navigate(p)}
            />
            {renderAuthenticitySection(true)}
          </>
        )}

        {pathname === '/guide' && matchedRoute && (
          <>
            <SubpageHeader
              sectionIndex="03. 임상 특징 · 복용 · 안전 가이드"
              breadcrumbLabel="복용·안전 가이드"
              title={matchedRoute.h1}
              description={matchedRoute.lead}
              onNavigate={(p) => navigate(p)}
            />
            {renderSafetySection(true)}
          </>
        )}

        {pathname === '/packages' && matchedRoute && (
          <>
            <SubpageHeader
              sectionIndex="04. 패키지 구성 안내"
              breadcrumbLabel="패키지 구성"
              title={matchedRoute.h1}
              description={matchedRoute.lead}
              onNavigate={(p) => navigate(p)}
            />
            {renderPackagesSection(true)}
          </>
        )}

        {pathname === '/faq' && matchedRoute && (
          <>
            <SubpageHeader
              sectionIndex="05. 자주 묻는 질문"
              breadcrumbLabel="자주 묻는 질문"
              title={matchedRoute.h1}
              description={matchedRoute.lead}
              onNavigate={(p) => navigate(p)}
            />
            {renderFaqSection(true)}
          </>
        )}

        {pathname === '/terms' && matchedRoute && (
          <>
            <SubpageHeader
              sectionIndex="LEGAL & MEDICAL NOTICE"
              breadcrumbLabel="이용약관"
              title={matchedRoute.h1}
              description={matchedRoute.lead}
              onNavigate={(p) => navigate(p)}
            />
            <section className="bg-surface py-16 lg:py-20">
              <div className="mx-auto max-w-4xl space-y-6 px-5 text-sm leading-relaxed text-muted sm:px-6 sm:text-base">
                <div className="rounded-sm border border-line bg-paper p-6">
                  <h2 className="text-lg font-extrabold text-ink">1. 정보 제공 목적 및 의료 면책</h2>
                  <p className="mt-2">
                    본 사이트는 센트립(타다라필 20mg 구강용해필름)의 제형 정보, 정품 확인 기준, 올바른
                    복용 방법과 금기·부작용 주의사항을 읽기 쉽게 정리한 정보 제공용 페이지입니다. 제공되는
                    모든 내용은 의학적 진단이나 전문의의 진료·처방을 대신할 수 없습니다.
                  </p>
                </div>
                <div className="rounded-sm border border-line bg-paper p-6">
                  <h2 className="text-lg font-extrabold text-ink">2. 전문의약품 및 약사법 안내</h2>
                  <p className="mt-2">
                    타다라필 제제는 건강기능식품이 아닌 전문의약품이며, 국내 미허가 해외 제조 의약품의
                    개인 수입(직구)은 약사법상 제한될 수 있습니다. 복용 전 반드시 비뇨의학과 전문의 또는
                    약사와 상담하시기 바랍니다.
                  </p>
                </div>
                <div className="rounded-sm border border-line bg-paper p-6">
                  <h2 className="text-lg font-extrabold text-ink">3. 외부 판매 페이지 연결 안내</h2>
                  <p className="mt-2">
                    본 페이지 내 판매처 확인 링크는 외부 안내 사이트({OFFICIAL_PURCHASE_URL})로 연결됩니다.
                    실제 구매, 배송, 포장 방식 및 가격 조건은 해당 외부 페이지의 최신 약관을 직접
                    확인하시기 바랍니다.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {pathname === '/policy' && matchedRoute && (
          <>
            <SubpageHeader
              sectionIndex="PRIVACY POLICY"
              breadcrumbLabel="개인정보처리방침"
              title={matchedRoute.h1}
              description={matchedRoute.lead}
              onNavigate={(p) => navigate(p)}
            />
            <section className="bg-surface py-16 lg:py-20">
              <div className="mx-auto max-w-4xl space-y-6 px-5 text-sm leading-relaxed text-muted sm:px-6 sm:text-base">
                <div className="rounded-sm border border-line bg-paper p-6">
                  <h2 className="text-lg font-extrabold text-ink">1. 개인정보 비수집 원칙</h2>
                  <p className="mt-2">
                    본 정보 안내 페이지는 별도의 회원가입, 로그인, 결제 처리, 주문서 입력 또는 민감한
                    건강·진료 정보를 서버에 수집하거나 저장하지 않습니다.
                  </p>
                </div>
                <div className="rounded-sm border border-line bg-paper p-6">
                  <h2 className="text-lg font-extrabold text-ink">2. 브라우저 세션 내 인터랙션</h2>
                  <p className="mt-2">
                    정품 확인 체크리스트, 안전 가이드 탭 선택, FAQ 아코디언 상태는 방문자의 브라우저
                    메모리 내에서만 일시적으로 동작하며 외부 서버로 전송되지 않습니다.
                  </p>
                </div>
                <div className="rounded-sm border border-line bg-paper p-6">
                  <h2 className="text-lg font-extrabold text-ink">3. 외부 링크 이동 시 안내</h2>
                  <p className="mt-2">
                    외부 공식 판매 페이지나 정부·학회 사이트(식약처 의약품안전나라, 대한비뇨의학회 등)로
                    이동하는 경우, 각 운영 주체의 개인정보처리방침이 적용됩니다.
                  </p>
                </div>
              </div>
            </section>
          </>
        )}

        {!matchedRoute && (
          <section className="py-24 lg:py-32">
            <div className="mx-auto max-w-3xl px-5 text-center sm:px-6">
              <p className="font-mono text-xs font-bold text-cyan-deep">HTTP 404 · NOT FOUND</p>
              <h1 className="mt-3 text-3xl font-black tracking-tight text-ink sm:text-5xl">
                {NOT_FOUND_META.h1}
              </h1>
              <p className="mt-4 text-base text-muted">{NOT_FOUND_META.description}</p>
              <div className="mt-8 flex flex-wrap justify-center gap-3">
                <a
                  href="/"
                  onClick={(e) => handleLinkClick(e, '/')}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-slate-deep px-7 py-3.5 text-base font-extrabold text-white transition-colors hover:bg-cyan-deep"
                >
                  센트립 메인 안내로 돌아가기
                </a>
                <a
                  href="/guide"
                  onClick={(e) => handleLinkClick(e, '/guide')}
                  className="inline-flex min-h-[52px] items-center justify-center rounded-full border border-ink/25 bg-surface px-7 py-3.5 text-base font-bold text-ink transition-colors hover:bg-white"
                >
                  복용·안전 가이드 보기
                </a>
              </div>
            </div>
          </section>
        )}

        {/* Closing Action Banner */}
        <section className="border-t border-ink/10 bg-signal py-16">
          <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:px-6 md:flex-row md:items-center">
            <div>
              <h2 className="text-2xl font-black tracking-tight text-slate-deep sm:text-3xl lg:text-4xl">
                확인은 공식 페이지에서, 판단은 전문의와 함께.
              </h2>
              <p className="mt-2 text-sm font-medium text-slate-deep/80">
                건강한 선택을 위해 제품의 정식 유통 경로와 성분·허가사항을 먼저 확인하세요.
              </p>
            </div>
            <a
              href={OFFICIAL_PURCHASE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[58px] items-center justify-center gap-2.5 rounded-full bg-slate-deep px-8 py-4 text-lg font-black text-white transition-colors hover:bg-ink sm:text-xl whitespace-nowrap shrink-0"
            >
              <span>센트립 공식 판매처 확인</span>
              <ArrowUpRight className="h-5 w-5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-slate-deep py-12 text-xs text-white/75">
        <div className="mx-auto max-w-6xl px-5 sm:px-6">
          <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-start">
            <div className="max-w-lg space-y-3">
              <ResilientImage
                src="/assets/aistudio/logo-dwxozmv7q3ukxe7j-hSrPKvJEXd8h0eOE_68e248f0.webp"
                alt=""
                className="h-7 w-auto"
                fallbackLabel="Sentrip"
              />
              <p className="leading-relaxed text-white/70">
                본 페이지는 센트립(타다라필 20mg 구강용해필름)의 제품 정보, 정품 확인 기준 및 안전 복용
                주의사항을 안내하는 정보용 페이지이며, 전문의의 진료나 처방을 대체하지 않습니다.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-bold text-white">
              <a
                href="/authenticity"
                onClick={(e) => handleLinkClick(e, '/authenticity')}
                className="transition-colors hover:text-signal whitespace-nowrap shrink-0"
              >
                정품 확인
              </a>
              <a
                href="/guide"
                onClick={(e) => handleLinkClick(e, '/guide')}
                className="transition-colors hover:text-signal whitespace-nowrap shrink-0"
              >
                복용·안전
              </a>
              <a
                href="/packages"
                onClick={(e) => handleLinkClick(e, '/packages')}
                className="transition-colors hover:text-signal whitespace-nowrap shrink-0"
              >
                패키지
              </a>
              <a
                href="/faq"
                onClick={(e) => handleLinkClick(e, '/faq')}
                className="transition-colors hover:text-signal whitespace-nowrap shrink-0"
              >
                FAQ
              </a>
              <a
                href="/terms"
                onClick={(e) => handleLinkClick(e, '/terms')}
                className="transition-colors hover:text-signal whitespace-nowrap shrink-0"
              >
                이용약관
              </a>
              <a
                href="/policy"
                onClick={(e) => handleLinkClick(e, '/policy')}
                className="transition-colors hover:text-signal whitespace-nowrap shrink-0"
              >
                개인정보처리방침
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-3 text-[11px] text-white/55 sm:flex-row sm:items-center">
            <p>
              전문의약품 안내 · 건강기능식품이 아니며 개인별 복용은 비뇨의학과 전문의와 상담하세요.
            </p>
            <p className="font-mono tabular-nums">© 2026 SENTRIP PRODUCT GUIDE</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
