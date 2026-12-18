import { Link } from 'react-router-dom';

export interface ShowcaseGroup {
  title: string;
  items: string[];
}

export interface ShowcaseMeta {
  icon: string;
  label: string;
  value: string;
}

export interface ShowcaseProgram {
  slug: string;
  category: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  purpose: string[];
  targets: string[];
  meta?: ShowcaseMeta[];
  highlights?: string[];
  contentsHeading: string;
  contents: ShowcaseGroup[];
  detailBase?: string;
}

interface CourseShowcaseProps {
  label: string;
  heading: string;
  description: string;
  programs: ShowcaseProgram[];
}

function ProgramBlock({ program, no }: { program: ShowcaseProgram; no: string }) {
  return (
    <article id={program.slug} className="scroll-mt-28">
      <div className="overflow-hidden rounded-[2rem] border border-background-200 bg-background-100 shadow-sm">
        {/* 프로그램 번호 · 사업명 · 제목 */}
        <div className="px-6 md:px-10 pt-8 md:pt-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-primary-500 px-3.5 py-1.5 font-label text-[11px] md:text-xs font-bold tracking-widest text-background-50">
              PROGRAM {no}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-100 bg-primary-50 px-3 py-1.5 font-label text-[10px] md:text-[11px] font-semibold text-primary-700">
              <i className="ri-folder-3-line text-xs"></i>
              {program.category}
            </span>
          </div>
          <h3 className="mt-4 font-heading font-extrabold text-2xl md:text-3xl text-foreground-950 leading-tight">
            {program.title}
          </h3>
          <p className="mt-2 text-sm md:text-base font-semibold text-primary-600">{program.subtitle}</p>
        </div>

        {/* 이미지 + 사업 내용 · 목적 · 대상 */}
        <div className="px-6 md:px-10 mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
          <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-background-200 shadow-sm">
            <img
              src={program.image}
              alt={program.imageAlt}
              title={`${program.title} - ${program.category}`}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-5">
            <div>
              <h4 className="flex items-center gap-2 font-heading font-bold text-base md:text-lg text-foreground-950">
                <span className="inline-flex w-8 h-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <i className="ri-flag-line text-base"></i>
                </span>
                사업 내용 및 목적
              </h4>
              <div className="mt-3 space-y-2.5">
                {program.purpose.map((paragraph, i) => (
                  <p key={`${program.slug}-purpose-${i}`} className="text-sm md:text-[15px] text-foreground-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {program.meta && program.meta.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {program.meta.map((m) => (
                  <span
                    key={m.label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-background-200 bg-background-50 px-3 py-1.5 text-xs text-foreground-700"
                  >
                    <i className={`${m.icon} text-primary-500`}></i>
                    {m.label} · {m.value}
                  </span>
                ))}
              </div>
            ) : null}

            <div className="rounded-2xl bg-background-50 border border-background-200 p-5">
              <h4 className="flex items-center gap-2 font-heading font-bold text-sm md:text-base text-foreground-950">
                <span className="inline-flex w-7 h-7 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <i className="ri-group-line text-sm"></i>
                </span>
                교육 대상
              </h4>
              <ul className="mt-3 space-y-1.5">
                {program.targets.map((target) => (
                  <li key={target} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                    <i className="ri-checkbox-circle-line text-primary-500 mt-0.5 shrink-0"></i>
                    {target}
                  </li>
                ))}
              </ul>
            </div>

            {program.highlights && program.highlights.length > 0 ? (
              <ul className="space-y-1.5">
                {program.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                    <i className="ri-check-line text-primary-500 mt-0.5 shrink-0"></i>
                    {h}
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>

        {/* 주요 교육 내용 */}
        <div className="mt-8 md:mt-10 bg-background-50 border-t border-background-200 px-6 md:px-10 py-8 md:py-10">
          <h4 className="flex items-center gap-2 font-heading font-bold text-base md:text-lg text-foreground-950">
            <span className="inline-flex w-8 h-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
              <i className="ri-list-check-3 text-base"></i>
            </span>
            {program.contentsHeading}
          </h4>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {program.contents.map((group) => (
              <div key={group.title} className="rounded-2xl border border-background-200 bg-background-50 p-5 shadow-sm">
                <h5 className="font-heading font-bold text-sm md:text-base text-foreground-950 leading-snug">
                  <span className="mr-2 inline-flex w-1.5 h-1.5 rounded-full bg-primary-500 align-middle"></span>
                  {group.title}
                </h5>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                      <i className="ri-arrow-right-s-fill text-primary-400 mt-0.5 shrink-0"></i>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {program.detailBase ? (
              <Link
                to={`${program.detailBase}/${program.slug}`}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-background-50 shadow-lg shadow-primary-500/20 hover:bg-primary-600 whitespace-nowrap cursor-pointer"
              >
                자세히 보기 <i className="ri-arrow-right-line"></i>
              </Link>
            ) : null}
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-background-300 bg-background-50 px-6 py-3 text-sm font-semibold text-foreground-800 hover:border-primary-400 hover:text-primary-600 whitespace-nowrap cursor-pointer"
            >
              <i className="ri-chat-3-line"></i> 이 과정 상담하기
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export default function CourseShowcase({ label, heading, description, programs }: CourseShowcaseProps) {
  return (
    <section id="courses" className="w-full bg-background-50 px-4 md:px-10 lg:px-20 py-16 md:py-24 scroll-mt-24">
      <div className="max-w-3xl">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">{label}</p>
        <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 text-foreground-950 leading-[1.3]">
          {heading}
        </h2>
        <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">{description}</p>
      </div>

      <div className="mt-10 md:mt-14 space-y-10 md:space-y-16">
        {programs.map((program, index) => (
          <ProgramBlock key={program.slug} program={program} no={String(index + 1).padStart(2, '0')} />
        ))}
      </div>
    </section>
  );
}