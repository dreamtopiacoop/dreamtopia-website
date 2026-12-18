import type { CourseDiagram } from '@/mocks/studentCourses';

interface LargeEnterpriseDiagramProps {
  diagram: CourseDiagram;
}

const NODE_TONES = {
  top: {
    ring: 'ring-primary-300',
    bg: 'bg-primary-500',
    icon: 'ri-community-line',
  },
  left: {
    ring: 'ring-accent-300',
    bg: 'bg-accent-500',
    icon: 'ri-graduation-cap-line',
  },
  right: {
    ring: 'ring-secondary-400',
    bg: 'bg-secondary-500',
    icon: 'ri-building-4-line',
  },
};

export default function LargeEnterpriseDiagram({ diagram }: LargeEnterpriseDiagramProps) {
  return (
    <section className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-12 md:py-16">
      <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">STRUCTURE</p>
      <h2 className="font-heading font-extrabold text-xl md:text-3xl mt-2 text-foreground-950">
        {diagram.heading}
      </h2>
      {diagram.description && (
        <p className="mt-3 text-sm md:text-base text-foreground-600 leading-relaxed max-w-3xl">
          {diagram.description}
        </p>
      )}

      {/* 삼각형 다이어그램 */}
      <div className="mt-8 md:mt-10 mx-auto max-w-3xl">
        <div className="relative rounded-[2.5rem] border-2 border-dashed border-primary-300 bg-background-50 px-5 md:px-10 py-8 md:py-10 shadow-sm">
          <div className="flex flex-col items-center gap-8 md:gap-6">
            {/* 상단 노드 */}
            <div className="flex flex-col items-center text-center max-w-[220px]">
              <span
                className={`w-24 h-24 md:w-28 md:h-28 rounded-full ${NODE_TONES.top.bg} text-background-50 flex items-center justify-center ring-8 ${NODE_TONES.top.ring} shadow-lg shadow-primary-500/30`}
              >
                <i className={`${NODE_TONES.top.icon} text-3xl md:text-4xl`}></i>
              </span>
              <span className="mt-3 font-heading font-extrabold text-sm md:text-base text-foreground-950">
                {diagram.top}
              </span>
            </div>

            {/* 하단 두 노드 + 가운데 다리 */}
            <div className="grid grid-cols-1 sm:grid-cols-[1fr_auto_1fr] items-center gap-6 sm:gap-4 w-full">
              <div className="flex flex-col items-center text-center order-1">
                <span
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full ${NODE_TONES.left.bg} text-background-50 flex items-center justify-center ring-8 ${NODE_TONES.left.ring} shadow-lg shadow-accent-500/30`}
                >
                  <i className={`${NODE_TONES.left.icon} text-2xl md:text-3xl`}></i>
                </span>
                <span className="mt-3 font-heading font-extrabold text-sm md:text-base text-foreground-950">
                  {diagram.left}
                </span>
              </div>

              <div className="order-3 sm:order-2 flex flex-col items-center justify-center gap-1 px-2">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-primary-50 text-primary-500">
                  <i className="ri-arrow-left-right-line text-lg"></i>
                </span>
                <span className="mt-1 text-center text-xs md:text-sm font-semibold text-primary-700 leading-snug max-w-[120px]">
                  {diagram.bridge}
                </span>
              </div>

              <div className="flex flex-col items-center text-center order-2 sm:order-3">
                <span
                  className={`w-20 h-20 md:w-24 md:h-24 rounded-full ${NODE_TONES.right.bg} text-background-50 flex items-center justify-center ring-8 ${NODE_TONES.right.ring} shadow-lg shadow-secondary-500/30`}
                >
                  <i className={`${NODE_TONES.right.icon} text-2xl md:text-3xl`}></i>
                </span>
                <span className="mt-3 font-heading font-extrabold text-sm md:text-base text-foreground-950">
                  {diagram.right}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 세부 대상별 컬럼 */}
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5">
          {diagram.columns.map((col, i) => (
            <div
              key={col.title}
              className="rounded-3xl border border-background-200 bg-background-50 p-6 md:p-7 shadow-sm"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center justify-center w-11 h-11 shrink-0 rounded-xl bg-primary-50 text-primary-600 font-heading font-extrabold">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="font-heading font-bold text-base md:text-lg text-foreground-950">{col.title}</h3>
              </div>
              <ul className="mt-4 space-y-1.5">
                {col.items.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                    <i className="ri-arrow-right-s-fill text-primary-400 mt-0.5 shrink-0"></i>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}