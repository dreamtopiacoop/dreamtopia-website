import { studentStrategy } from '@/mocks/studentCourses';

const LETTER_STYLES = [
  { text: 'text-primary-500', bg: 'bg-primary-50', ring: 'ring-primary-200', chip: 'bg-primary-500' },
  { text: 'text-accent-500', bg: 'bg-accent-50', ring: 'ring-accent-200', chip: 'bg-accent-500' },
  { text: 'text-secondary-600', bg: 'bg-secondary-50', ring: 'ring-secondary-200', chip: 'bg-secondary-500' },
  { text: 'text-primary-600', bg: 'bg-primary-50', ring: 'ring-primary-200', chip: 'bg-primary-600' },
];

export default function StudentStrategy() {
  return (
    <section className="relative w-full bg-background-50 px-4 md:px-10 lg:px-20 py-16 md:py-20 overflow-hidden">
      <div className="absolute -top-24 -left-20 w-[320px] h-[320px] rounded-full bg-primary-100/60 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[280px] h-[280px] rounded-full bg-accent-100/50 blur-3xl"></div>

      <div className="relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">
              {studentStrategy.label}
            </p>
            <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 leading-snug text-foreground-950">
              {studentStrategy.heading}
            </h2>
            <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">
              {studentStrategy.description}
            </p>
          </div>
          <span className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-xs md:text-sm font-semibold whitespace-nowrap">
            <i className="ri-calendar-check-line"></i>
            {studentStrategy.note}
          </span>
        </div>

        <div className="flex flex-wrap gap-2.5 mb-8">
          {studentStrategy.badges.map((b) => (
            <span
              key={b.label}
              className="inline-flex items-center gap-2 rounded-full border border-background-200 bg-background-50 px-4 py-2 shadow-sm text-xs md:text-sm text-foreground-700"
            >
              <i className={`${b.icon} text-primary-500`}></i>
              <span className="font-semibold text-foreground-950">{b.value}</span>
            </span>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {studentStrategy.pillars.map((p, i) => {
            const style = LETTER_STYLES[i % LETTER_STYLES.length];
            return (
              <article
                key={p.letter}
                className={`group relative overflow-hidden rounded-3xl border border-background-200 ${style.bg} p-6 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 hover:-translate-y-1 transition-all`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-baseline gap-1">
                    <span className={`font-heading font-extrabold text-5xl md:text-6xl leading-none ${style.text}`}>
                      {p.letter}
                    </span>
                    <span className="font-heading font-bold text-lg md:text-xl text-foreground-950">
                      {p.word}
                    </span>
                  </div>
                  <span className={`w-10 h-10 rounded-xl ${style.chip} text-background-50 flex items-center justify-center shrink-0`}>
                    <i className={`${p.icon} text-lg`}></i>
                  </span>
                </div>

                <div className="mt-5 flex items-center gap-3">
                  <span className={`font-label font-extrabold text-sm ${style.text}`}>{p.no}</span>
                  <span className="h-px flex-1 bg-foreground-200"></span>
                </div>

                <h3 className="mt-3 font-heading font-bold text-base md:text-lg text-foreground-950 leading-snug">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm text-foreground-600 leading-relaxed">{p.text}</p>
              </article>
            );
          })}
        </div>

        {/* 교육 이후의 여정 타임라인 */}
        <div className="mt-12 md:mt-16 rounded-[2rem] border border-background-200 bg-background-50 p-6 md:p-10 shadow-sm">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-accent-500 font-label font-semibold text-sm tracking-widest">
                {studentStrategy.journey.label}
              </p>
              <h3 className="font-heading font-extrabold text-xl md:text-3xl mt-2 text-foreground-950 leading-snug">
                {studentStrategy.journey.heading}
              </h3>
              <p className="mt-3 text-sm md:text-base text-foreground-600 leading-relaxed">
                {studentStrategy.journey.description}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 self-start md:self-auto px-4 py-2 rounded-full bg-accent-50 border border-accent-200 text-accent-700 text-xs md:text-sm font-semibold whitespace-nowrap">
              <i className="ri-route-line"></i>
              수료 후 45일 + 3개월
            </span>
          </div>

          <ol className="relative mt-8 md:mt-10 grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-5">
            <span className="hidden md:block absolute top-7 left-6 right-6 h-0.5 bg-gradient-to-r from-primary-200 via-accent-200 to-secondary-200" aria-hidden="true"></span>
            {studentStrategy.journey.steps.map((s, i) => (
              <li key={s.no} className="relative flex md:flex-col items-start gap-4 md:gap-0">
                <div className="relative z-10 flex md:flex-col items-center md:items-start gap-3 shrink-0">
                  <span className="w-14 h-14 rounded-2xl bg-primary-500 text-background-50 flex items-center justify-center shadow-lg shadow-primary-500/25">
                    <i className={`${s.icon} text-2xl`}></i>
                  </span>
                  {i < studentStrategy.journey.steps.length - 1 && (
                    <span className="md:hidden w-px flex-1 min-h-[24px] bg-background-300" aria-hidden="true"></span>
                  )}
                </div>
                <div className="md:mt-4 flex-1 min-w-0">
                  <span className="font-label font-extrabold text-xs tracking-widest text-primary-500">
                    {s.period}
                  </span>
                  <h4 className="mt-1 font-heading font-bold text-base md:text-lg text-foreground-950">
                    <span className="text-primary-300 mr-1.5">{s.no}</span>
                    {s.title}
                  </h4>
                  <p className="mt-1.5 text-sm text-foreground-600 leading-relaxed">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}