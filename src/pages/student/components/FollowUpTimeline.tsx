import type { CourseProcedure } from '@/mocks/corporateCourses';

interface FollowUpTimelineProps {
  procedure: CourseProcedure;
}

const STEP_STYLES = [
  {
    icon: 'ri-share-forward-line',
    circle: 'bg-primary-500',
    ring: 'ring-primary-200',
    text: 'text-primary-600',
    badge: 'bg-primary-50 text-primary-700 border-primary-200',
  },
  {
    icon: 'ri-star-line',
    circle: 'bg-accent-500',
    ring: 'ring-accent-200',
    text: 'text-accent-600',
    badge: 'bg-accent-50 text-accent-700 border-accent-200',
  },
  {
    icon: 'ri-compass-3-line',
    circle: 'bg-secondary-500',
    ring: 'ring-secondary-200',
    text: 'text-secondary-700',
    badge: 'bg-secondary-50 text-secondary-700 border-secondary-200',
  },
];

export default function FollowUpTimeline({ procedure }: FollowUpTimelineProps) {
  const steps = procedure.steps.map((step, i) => {
    const [word, ...rest] = step.title.split(' — ');
    return {
      ...step,
      word: rest.length > 0 ? word : step.no,
      detail: rest.length > 0 ? rest.join(' — ') : step.title,
      style: STEP_STYLES[i % STEP_STYLES.length],
    };
  });

  return (
    <section className="relative w-full bg-background-100 px-4 md:px-10 lg:px-20 py-12 md:py-16 overflow-hidden">
      <div className="absolute -top-24 right-0 w-[280px] h-[280px] rounded-full bg-primary-100/60 blur-3xl"></div>

      <div className="relative">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">FOLLOW-UP CARE</p>
        <h2 className="font-heading font-extrabold text-xl md:text-3xl mt-2 text-foreground-950">
          {procedure.heading}
        </h2>
        {procedure.description && (
          <p className="mt-3 text-sm md:text-base text-foreground-600 leading-relaxed max-w-3xl">
            {procedure.description}
          </p>
        )}

        <ol className="relative mt-10 md:mt-12 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
          <span
            className="hidden md:block absolute top-10 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-primary-300 via-accent-300 to-secondary-300"
            aria-hidden="true"
          ></span>

          {steps.map((step, i) => (
            <li key={step.no} className="relative flex md:flex-col items-start gap-4 md:gap-0">
              <div className="relative z-10 flex md:flex-col items-center md:items-start gap-3 shrink-0">
                <span
                  className={`w-16 h-16 md:w-20 md:h-20 rounded-full ${step.style.circle} text-background-50 flex items-center justify-center ring-8 ${step.style.ring} shadow-lg shadow-primary-900/10`}
                >
                  <i className={`${step.style.icon} text-2xl md:text-3xl`}></i>
                </span>
                {i < steps.length - 1 && (
                  <span className="md:hidden w-px flex-1 min-h-[24px] bg-background-300" aria-hidden="true"></span>
                )}
              </div>

              <div className="md:mt-5 flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className={`font-heading font-extrabold text-xl md:text-2xl ${step.style.text}`}>
                    {step.word}
                  </span>
                  <span
                    className={`inline-flex items-center rounded-full border px-2 py-0.5 text-[11px] font-bold ${step.style.badge}`}
                  >
                    STEP {step.no}
                  </span>
                </div>
                <h3 className="mt-1.5 font-heading font-bold text-base md:text-lg text-foreground-950 leading-snug">
                  {step.detail}
                </h3>
                <p className="mt-2 text-sm text-foreground-600 leading-relaxed">{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}