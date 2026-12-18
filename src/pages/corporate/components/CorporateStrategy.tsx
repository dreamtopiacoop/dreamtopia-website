import { corporateStrategy } from '@/mocks/corporateCourses';

export default function CorporateStrategy() {
  return (
    <section className="w-full bg-background-50 px-4 md:px-10 lg:px-20 py-16 md:py-20">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">
            {corporateStrategy.label}
          </p>
          <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 leading-snug text-foreground-950">
            {corporateStrategy.heading}
          </h2>
          <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">
            {corporateStrategy.description}
          </p>
        </div>
        <span className="inline-flex items-center gap-2 self-start lg:self-auto px-4 py-2 rounded-full bg-primary-50 text-primary-700 text-xs md:text-sm font-semibold whitespace-nowrap">
          <i className="ri-compass-3-line"></i>
          {corporateStrategy.note}
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {corporateStrategy.pillars.map((p) => (
          <article
            key={p.no}
            className="group bg-background-50 rounded-3xl border border-background-200 p-6 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 hover:-translate-y-1 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="w-12 h-12 rounded-2xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <i className={`${p.icon} text-2xl`}></i>
              </span>
              <span className="font-label font-extrabold text-2xl text-background-300 group-hover:text-primary-200 transition-colors">
                {p.no}
              </span>
            </div>
            <h3 className="mt-5 font-heading font-bold text-base md:text-lg text-foreground-950 leading-snug">
              {p.title}
            </h3>
            <p className="mt-2 text-sm text-foreground-600 leading-relaxed">{p.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}