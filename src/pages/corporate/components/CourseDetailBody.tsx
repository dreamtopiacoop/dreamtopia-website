import { Link } from 'react-router-dom';
import type { CorporateCourse, CourseCaseTable, CourseInfoTable } from '@/mocks/corporateCourses';
import { corporateCourses } from '@/mocks/corporateCourses';

interface CourseDetailBodyProps {
  course: CorporateCourse;
  index: number;
}

const SERVE_LETTER_COLORS = [
  'text-primary-500',
  'text-accent-500',
  'text-secondary-600',
  'text-primary-600',
  'text-accent-600',
];

function InfoTableBlock({ table }: { table: CourseInfoTable }) {
  return (
    <div className="rounded-3xl border border-background-200 bg-background-50 shadow-sm overflow-hidden">
      <div className="px-5 md:px-7 py-5 border-b border-background-200">
        <h4 className="font-heading font-bold text-base md:text-lg text-foreground-950">{table.heading}</h4>
        {table.description && (
          <p className="mt-2 text-sm text-foreground-600 leading-relaxed">{table.description}</p>
        )}
      </div>
      <dl className="divide-y divide-background-200">
        {table.rows.map((row) => (
          <div key={row.category} className="grid grid-cols-1 sm:grid-cols-[180px_1fr]">
            <dt className="bg-background-100 px-5 py-4 font-heading font-bold text-sm text-foreground-950 sm:border-r sm:border-background-200 whitespace-nowrap">
              {row.category}
            </dt>
            <dd className="px-5 py-4 text-sm text-foreground-700 leading-relaxed">{row.content}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

function CaseTableBlock({ table }: { table: CourseCaseTable }) {
  return (
    <div className="mt-6 rounded-3xl border border-background-200 bg-background-50 shadow-sm overflow-hidden">
      <div className="px-5 md:px-7 py-5 border-b border-background-200">
        <div className="flex items-center gap-3">
          <span className="w-10 h-10 shrink-0 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
            <i className="ri-building-2-line text-lg"></i>
          </span>
          <h4 className="font-heading font-extrabold text-base md:text-lg text-foreground-950">{table.heading}</h4>
        </div>
        {table.description && (
          <p className="mt-2 text-sm text-foreground-600 leading-relaxed">{table.description}</p>
        )}
      </div>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[560px] border-collapse text-sm">
          <thead>
            <tr className="bg-background-100">
              <th className="px-5 py-3.5 w-[38%] text-left font-heading font-bold text-foreground-950 border-b border-background-200 whitespace-nowrap">
                {table.columns[0]}
              </th>
              <th className="px-5 py-3.5 text-left font-heading font-bold text-foreground-950 border-b border-background-200">
                {table.columns[1]}
              </th>
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row) => (
              <tr
                key={row.org}
                className="border-b border-background-200 last:border-0 hover:bg-primary-50/40 transition-colors align-top"
              >
                <td className="px-5 py-3.5 font-semibold text-foreground-950 leading-relaxed">{row.org}</td>
                <td className="px-5 py-3.5 text-foreground-700 leading-relaxed">{row.program}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default function CourseDetailBody({ course, index }: CourseDetailBodyProps) {
  const related = corporateCourses.filter((c) => c.slug !== course.slug).slice(0, 3);
  const isServiceBasic = course.slug === 'service-basic';

  return (
    <main>
      {/* Hero */}
      <section className="relative w-full bg-gradient-to-b from-primary-100 via-background-50 to-background-50 overflow-hidden">
        <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-accent-200/50 blur-3xl"></div>
        <div className="absolute top-10 -left-24 w-[320px] h-[320px] rounded-full bg-secondary-200/40 blur-3xl"></div>
        <div className="relative px-4 md:px-10 lg:px-20 py-12 md:py-16">
          <nav className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-foreground-500">
            <a href="/" className="hover:text-primary-600 cursor-pointer">홈</a>
            <i className="ri-arrow-right-s-line"></i>
            <a href="/corporate" className="hover:text-primary-600 cursor-pointer">기업교육</a>
            <i className="ri-arrow-right-s-line"></i>
            <span className="text-primary-600 font-semibold">{course.title}</span>
          </nav>

          <div className="mt-6 flex items-center gap-3">
            <span className="font-label font-extrabold text-primary-300 text-2xl md:text-3xl">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-px flex-1 max-w-[80px] bg-primary-200"></span>
            <span className="text-xs md:text-sm text-foreground-500">기업교육 과정</span>
          </div>

          <h1 className="mt-3 font-heading font-extrabold text-2xl md:text-4xl leading-[1.3] text-foreground-950 max-w-3xl">
            {course.title}
          </h1>
          <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed max-w-3xl">
            {course.summary}
          </p>

          {/* 과정 요약 배지 + 안내형 배지 */}
          <div className="mt-6 flex flex-wrap gap-2.5 md:gap-3">
            {course.badges.map((b) => (
              <div
                key={b.label}
                className="inline-flex items-center gap-2.5 rounded-2xl bg-background-50/90 backdrop-blur border border-background-200 px-3.5 py-2.5 md:px-4 md:py-3 shadow-sm"
              >
                <span className="w-8 h-8 shrink-0 rounded-lg bg-primary-50 text-primary-600 flex items-center justify-center">
                  <i className={`${b.icon} text-base`}></i>
                </span>
                <span className="flex flex-col min-w-0">
                  <span className="font-label text-[11px] text-foreground-500 leading-none">{b.label}</span>
                  <span className="mt-1 font-heading font-bold text-xs md:text-sm text-foreground-950 whitespace-nowrap">
                    {b.value}
                  </span>
                </span>
              </div>
            ))}

            {course.curriculum && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-accent-200 bg-accent-50 px-3.5 py-2.5 md:px-4 md:py-3 shadow-sm">
                <span className="w-8 h-8 shrink-0 rounded-lg bg-accent-500 text-background-50 flex items-center justify-center">
                  <i className="ri-book-open-line text-base"></i>
                </span>
                <span className="font-heading font-bold text-xs md:text-sm text-accent-800 whitespace-nowrap">
                  커리큘럼 포함
                </span>
              </div>
            )}
            {course.procedure && (
              <div className="inline-flex items-center gap-2 rounded-2xl border border-secondary-200 bg-secondary-50 px-3.5 py-2.5 md:px-4 md:py-3 shadow-sm">
                <span className="w-8 h-8 shrink-0 rounded-lg bg-secondary-500 text-background-50 flex items-center justify-center">
                  <i className="ri-route-line text-base"></i>
                </span>
                <span className="font-heading font-bold text-xs md:text-sm text-secondary-800 whitespace-nowrap">
                  신청 절차 안내
                </span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 1. 이런 점을 함께 다룹니다 */}
      <section className="w-full px-4 md:px-10 lg:px-20 py-12 md:py-16">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">KEY POINT</p>
        <h2 className="font-heading font-extrabold text-xl md:text-3xl mt-2 text-foreground-950">
          이런 점을 함께 다룹니다
        </h2>
        <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {course.points.map((p) => (
            <li
              key={p}
              className="flex items-start gap-3 bg-background-50 rounded-2xl border border-background-200 p-4 md:p-5 text-sm md:text-base text-foreground-800 leading-relaxed"
            >
              <i className="ri-check-line text-primary-500 text-lg mt-0.5 shrink-0"></i>
              {p}
            </li>
          ))}
        </ul>
      </section>

      {/* 2. 교육 대상 / 교육 시간 */}
      <section className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          <div className="rounded-3xl bg-background-50 border border-background-200 p-6 md:p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <i className="ri-group-line text-xl"></i>
              </span>
              <h3 className="font-heading font-bold text-lg text-foreground-950">교육 대상</h3>
            </div>
            <p className="mt-4 text-sm md:text-base text-foreground-800 leading-relaxed">{course.target}</p>
          </div>
          <div className="rounded-3xl bg-background-50 border border-background-200 p-6 md:p-7 shadow-sm">
            <div className="flex items-center gap-3">
              <span className="w-11 h-11 shrink-0 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <i className="ri-time-line text-xl"></i>
              </span>
              <h3 className="font-heading font-bold text-lg text-foreground-950">교육 시간</h3>
            </div>
            <p className="mt-4 text-sm md:text-base text-foreground-800 leading-relaxed">{course.hours}</p>
          </div>
        </div>
      </section>

      {/* 3. 과정 특징 — 서비스 역량 모델 (SERVE) */}
      {course.features.length > 0 && (
        <section className="w-full px-4 md:px-10 lg:px-20 py-12 md:py-16">
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">FEATURES</p>
          <h2 className="font-heading font-extrabold text-xl md:text-3xl mt-2 text-foreground-950">
            {isServiceBasic ? '서비스 역량 모델 (SERVE)' : '과정의 특징'}
          </h2>

          {course.definition && (
            <div className="relative mt-6 overflow-hidden rounded-3xl border border-primary-200 bg-gradient-to-br from-primary-50 via-background-50 to-accent-50 p-6 md:p-8">
              <div className="absolute -top-10 -right-10 w-32 h-32 rounded-full bg-primary-200/40 blur-2xl"></div>
              <div className="relative flex items-center gap-3">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-primary-500 text-background-50 flex items-center justify-center">
                  <i className="ri-book-marked-line text-lg"></i>
                </span>
                <h3 className="font-heading font-extrabold text-lg md:text-xl text-foreground-950">
                  {course.definition.heading}
                </h3>
              </div>
              <div className="relative mt-4 space-y-3 text-sm md:text-base text-foreground-700 leading-relaxed">
                {course.definition.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          )}

          {isServiceBasic ? (
            <div className="mt-6 overflow-hidden rounded-3xl border border-background-200 bg-background-50 shadow-sm">
              <div className="flex items-center gap-3 px-6 md:px-8 py-5 border-b border-background-200 bg-gradient-to-r from-primary-50 to-background-50">
                <span className="w-1.5 h-6 rounded-full bg-primary-500"></span>
                <h3 className="font-heading font-extrabold text-base md:text-xl text-foreground-950">
                  서비스 역량 모델
                </h3>
              </div>
              <ul className="divide-y divide-background-200">
                {course.features.map((f, i) => {
                  const [letter, ...restParts] = f.title.split(' · ');
                  const word = restParts.length > 0 ? restParts.join(' · ') : letter;
                  return (
                    <li
                      key={f.title}
                      className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 px-6 md:px-8 py-5 md:py-6 hover:bg-primary-50/40 transition-colors"
                    >
                      <div className="flex items-baseline gap-1.5 shrink-0 sm:w-[200px]">
                        <span
                          className={`font-heading font-extrabold text-[40px] md:text-5xl leading-none ${
                            SERVE_LETTER_COLORS[i % SERVE_LETTER_COLORS.length]
                          }`}
                        >
                          {letter}
                        </span>
                        <span className="font-heading font-bold text-lg md:text-2xl text-foreground-900">
                          {word}
                        </span>
                      </div>
                      <span className="hidden sm:block flex-1 border-b border-dotted border-foreground-300"></span>
                      <p className="sm:max-w-[62%] text-sm md:text-base text-foreground-700 leading-relaxed">
                        {f.text}
                      </p>
                    </li>
                  );
                })}
              </ul>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {course.features.map((f) => (
                <div
                  key={f.title}
                  className="bg-background-50 rounded-3xl border border-background-200 p-6 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 transition-shadow"
                >
                  <span className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center">
                    <i className={`${f.icon} text-2xl`}></i>
                  </span>
                  <h3 className="mt-4 font-heading font-bold text-base md:text-lg text-foreground-950">{f.title}</h3>
                  <p className="mt-1.5 text-sm text-foreground-600 leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      )}

      {/* 4. 교육 내용 (첨부 자료에 있는 경우만) */}
      {course.curriculum && (
        <section className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-12 md:py-16">
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">CURRICULUM</p>
          <h2 className="font-heading font-extrabold text-xl md:text-3xl mt-2 text-foreground-950">
            {course.curriculum.heading}
          </h2>
          {course.curriculum.description && (
            <p className="mt-3 text-sm md:text-base text-foreground-600 leading-relaxed max-w-3xl">
              {course.curriculum.description}
            </p>
          )}

          {course.curriculum.groups && course.curriculum.groups.length > 0 && (
            <div className="mt-8 space-y-4">
              {course.curriculum.groups.map((m, i) => (
                <div
                  key={m.title}
                  className="rounded-3xl border border-background-200 bg-background-50 p-6 md:p-7 shadow-sm"
                >
                  <div className="flex items-center gap-3">
                    <span className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-primary-50 text-primary-600 font-heading font-extrabold">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="font-heading font-bold text-lg md:text-xl text-foreground-950">{m.title}</h3>
                  </div>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1">
                    {m.items.map((item) => (
                      <li key={item} className="flex items-start gap-2 py-1.5 text-sm text-foreground-700 leading-relaxed">
                        <i className="ri-arrow-right-s-fill text-primary-400 mt-0.5 shrink-0"></i>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {course.curriculum.tables && course.curriculum.tables.length > 0 && (
            <div className="mt-6 space-y-6">
              {course.curriculum.tables.map((table) => (
                <InfoTableBlock key={table.heading} table={table} />
              ))}
            </div>
          )}

          {course.caseTable && <CaseTableBlock table={course.caseTable} />}

          {course.learningModules && (
            <div className="mt-6 rounded-3xl border border-background-200 bg-background-50 shadow-sm overflow-hidden">
              <div className="p-6 md:p-7 border-b border-background-200">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 shrink-0 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                    <i className="ri-list-check-2 text-lg"></i>
                  </span>
                  <h4 className="font-heading font-extrabold text-lg md:text-xl text-foreground-950">
                    {course.learningModules.heading}
                  </h4>
                </div>
                {course.learningModules.description && (
                  <p className="mt-3 text-sm text-foreground-600 leading-relaxed">
                    {course.learningModules.description}
                  </p>
                )}
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[720px] border-collapse text-sm">
                  <thead>
                    <tr className="bg-primary-500 text-background-50">
                      <th className="px-4 py-3 font-semibold text-left whitespace-nowrap">구분</th>
                      <th className="px-4 py-3 font-semibold text-left whitespace-nowrap">과정명</th>
                      <th className="px-4 py-3 font-semibold text-left">기능 내용 요약</th>
                      <th className="px-4 py-3 font-semibold text-left whitespace-nowrap">교육 대상</th>
                    </tr>
                  </thead>
                  <tbody>
                    {course.learningModules.rows.map((row) => (
                      <tr key={row.no} className="border-b border-background-200 last:border-0 hover:bg-primary-50/40 transition-colors">
                        <td className="px-4 py-3 font-label font-bold text-primary-600 whitespace-nowrap">{row.no}</td>
                        <td className="px-4 py-3 font-semibold text-foreground-950">{row.name}</td>
                        <td className="px-4 py-3 text-foreground-700 leading-relaxed">{row.content}</td>
                        <td className="px-4 py-3 text-foreground-600 whitespace-nowrap">{row.target}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>
      )}

      {/* 5. 신청방법 및 절차 (첨부 자료에 있는 경우만) */}
      {course.procedure && (
        <section className="w-full px-4 md:px-10 lg:px-20 py-12 md:py-16">
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">PROCESS</p>
          <h2 className="font-heading font-extrabold text-xl md:text-3xl mt-2 text-foreground-950">
            {course.procedure.heading}
          </h2>
          {course.procedure.description && (
            <p className="mt-3 text-sm md:text-base text-foreground-600 leading-relaxed">{course.procedure.description}</p>
          )}
          <ol className="mt-8 space-y-3">
            {course.procedure.steps.map((step, i) => (
              <li
                key={step.no}
                className="relative flex items-start gap-4 bg-background-50 rounded-2xl border border-background-200 p-5 md:p-6"
              >
                <span className="flex flex-col items-center">
                  <span className="w-11 h-11 shrink-0 rounded-full bg-primary-500 text-background-50 font-heading font-extrabold flex items-center justify-center">
                    {step.no}
                  </span>
                  {i < course.procedure!.steps.length - 1 && (
                    <span className="hidden sm:block w-px flex-1 min-h-[16px] bg-primary-200 mt-2"></span>
                  )}
                </span>
                <div className="min-w-0 pt-0.5">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground-950">{step.title}</h3>
                  <p className="mt-1.5 text-sm text-foreground-600 leading-relaxed">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}

      {/* 6. 다른 기업교육 과정 */}
      <section className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-3 mb-8">
          <div>
            <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">MORE COURSES</p>
            <h2 className="font-heading font-extrabold text-xl md:text-3xl mt-2 text-foreground-950">다른 기업교육 과정</h2>
          </div>
          <Link
            to="/corporate"
            className="text-sm font-semibold text-primary-600 hover:text-primary-700 whitespace-nowrap cursor-pointer"
          >
            전체 과정 보기 <i className="ri-arrow-right-line"></i>
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {related.map((r) => (
            <Link
              key={r.slug}
              to={`/corporate/${r.slug}`}
              className="group bg-background-50 rounded-3xl border border-background-200 p-6 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 hover:-translate-y-1 transition-all cursor-pointer"
            >
              <h3 className="font-heading font-bold text-base md:text-lg text-foreground-950 group-hover:text-primary-700 leading-snug">
                {r.title}
              </h3>
              <p className="mt-2 text-sm text-foreground-600 leading-relaxed line-clamp-2">{r.summary}</p>
              <span className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-primary-600">
                자세히 보기 <i className="ri-arrow-right-line"></i>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* 7. 교육관련 문의 */}
      <section className="w-full px-4 md:px-10 lg:px-20 py-12 md:py-16">
        <div className="relative overflow-hidden rounded-3xl bg-foreground-950 px-6 md:px-12 py-10 md:py-14">
          <div className="absolute -top-16 -right-10 w-56 h-56 rounded-full bg-primary-500/30 blur-3xl"></div>
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-primary-300 font-label font-semibold text-sm tracking-widest">CONTACT</p>
              <h2 className="mt-2 font-heading font-extrabold text-2xl md:text-3xl text-background-50">교육관련 문의</h2>
              <p className="mt-3 text-sm md:text-base text-background-200/80 leading-relaxed max-w-xl">
                {course.title} 과정에 대한 교육 대상·일정·비용 등 궁금한 점을 남겨주시면 담당 컨설턴트가 안내해 드립니다.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-500 text-background-50 text-sm font-semibold hover:bg-primary-600 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-chat-3-line"></i> 교육 문의하기
              </a>
              <a
                href="/corporate"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-background-50/10 border border-background-50/30 text-background-50 text-sm font-semibold hover:bg-background-50/20 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-arrow-left-line"></i> 기업교육 목록
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}