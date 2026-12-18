import { Link } from 'react-router-dom';

export interface CourseItemBadge {
  icon: string;
  label: string;
  value: string;
}

export interface CourseItem {
  slug: string;
  title: string;
  target: string;
  hours: string;
  summary: string;
  points: string[];
  badges?: CourseItemBadge[];
  curriculum?: unknown;
  procedure?: unknown;
}

interface CourseGridProps {
  label: string;
  heading: string;
  footnote: string;
  courses: CourseItem[];
  detailBase?: string;
}

export default function CourseGrid({ label, heading, footnote, courses, detailBase }: CourseGridProps) {
  return (
    <section id="courses" className="w-full px-4 md:px-10 lg:px-20 py-16 md:py-20 scroll-mt-24">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">{label}</p>
          <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 text-foreground-950">{heading}</h2>
        </div>
        <p className="text-sm text-foreground-500">{footnote}</p>
      </div>

      <div className="flex flex-wrap gap-2 mb-10">
        {courses.map((c, i) => (
          <a
            key={c.slug}
            href={`#${c.slug}`}
            className="px-4 py-2 rounded-full bg-background-100 border border-background-200 text-xs md:text-sm text-foreground-700 hover:bg-primary-50 hover:border-primary-300 hover:text-primary-700 whitespace-nowrap cursor-pointer"
          >
            {String(i + 1).padStart(2, '0')} {c.title}
          </a>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {courses.map((c, i) => (
          <article
            key={c.slug}
            id={c.slug}
            className="scroll-mt-24 bg-background-50 rounded-3xl border border-background-200 p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 transition-shadow flex flex-col"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0">
                <p className="font-label font-bold text-primary-300 text-3xl">{String(i + 1).padStart(2, '0')}</p>
                <h3 className="font-heading font-extrabold text-xl md:text-2xl mt-1 text-foreground-950">{c.title}</h3>
              </div>
              <span className="w-11 h-11 shrink-0 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <i className="ri-book-open-line text-xl"></i>
              </span>
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background-100 text-xs text-foreground-700">
                <i className="ri-group-line text-primary-500"></i> 대상 · {c.target}
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background-100 text-xs text-foreground-700">
                <i className="ri-time-line text-primary-500"></i> 시간 · {c.hours}
              </span>
              {c.curriculum ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-accent-50 border border-accent-200 text-xs font-semibold text-accent-700">
                  <i className="ri-book-open-line"></i> 커리큘럼 포함
                </span>
              ) : null}
              {c.procedure ? (
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-secondary-50 border border-secondary-200 text-xs font-semibold text-secondary-700">
                  <i className="ri-route-line"></i> 신청 절차 안내
                </span>
              ) : null}
              {c.badges?.slice(2).map((b) => (
                <span
                  key={b.label}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-background-100 text-xs text-foreground-700"
                >
                  <i className={`${b.icon} text-primary-500`}></i> {b.label} · {b.value}
                </span>
              ))}
            </div>

            <p className="mt-4 text-sm text-foreground-600 leading-relaxed">{c.summary}</p>

            <ul className="mt-4 flex-1">
              {c.points.map((p) => (
                <li key={p} className="flex items-start gap-2 py-1.5 text-sm text-foreground-800">
                  <i className="ri-check-line text-primary-500 mt-0.5"></i>
                  {p}
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-4">
              {detailBase && (
                <Link to={`${detailBase}/${c.slug}`} className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary-600 hover:text-primary-700 whitespace-nowrap cursor-pointer">
                  자세히 보기 <i className="ri-arrow-right-line"></i>
                </Link>
              )}
              <a href="/#contact" className="inline-flex items-center gap-1.5 text-sm font-semibold text-foreground-600 hover:text-primary-700 whitespace-nowrap cursor-pointer">
                이 과정 상담하기 <i className="ri-arrow-right-up-line"></i>
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}