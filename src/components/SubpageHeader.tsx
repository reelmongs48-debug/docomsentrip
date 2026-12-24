import { ArrowLeft, ChevronRight } from 'lucide-react';

interface SubpageHeaderProps {
  sectionIndex: string;
  breadcrumbLabel: string;
  title: string;
  description: string;
  onNavigate: (path: string) => void;
}

export function SubpageHeader({
  sectionIndex,
  breadcrumbLabel,
  title,
  description,
  onNavigate,
}: SubpageHeaderProps) {
  return (
    <section className="border-b border-line bg-paper py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <nav aria-label="브레드크럼" className="flex items-center gap-2 text-xs font-medium text-muted">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="transition-colors hover:text-cyan-deep"
          >
            홈
          </a>
          <ChevronRight className="h-3.5 w-3.5 text-muted/60" aria-hidden="true" />
          <span className="font-bold text-ink">{breadcrumbLabel}</span>
        </nav>

        <p className="mt-5 font-mono text-xs font-semibold tabular-nums text-cyan-deep">
          {sectionIndex}
        </p>
        <h1 className="mt-2 text-3xl font-black tracking-tight text-ink sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">{description}</p>

        <div className="mt-6">
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              onNavigate('/');
            }}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-cyan-deep transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>전체 안내 메인으로 돌아가기</span>
          </a>
        </div>
      </div>
    </section>
  );
}
