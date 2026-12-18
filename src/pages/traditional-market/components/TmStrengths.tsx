import { tmStrengths } from '@/mocks/traditionalMarketContent';

export default function TmStrengths() {
  return (
    <section id="strengths" className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-16 md:py-24 scroll-mt-24">
      <div className="max-w-3xl">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">OUR STRENGTHS</p>
        <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 text-foreground-950 leading-[1.3]">
          드림토피아가 만드는
          <br className="hidden sm:block" /> 차별화된 교육
        </h2>
        <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">
          철저한 교육 대상 및 환경 분석을 기반으로 시장과 점포의 특성에 맞는 교육 프로그램을 개발하고, 분야별
          전문 강사진을 통해 현장 중심의 교육과 컨설팅을 운영합니다.
        </p>
      </div>

      <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {tmStrengths.map((item) => (
          <article
            key={item.no}
            className="group relative flex flex-col rounded-3xl bg-background-50 border border-background-200 p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 transition-shadow"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex w-12 h-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-background-50 transition-colors">
                <i className={`${item.icon} text-xl`}></i>
              </span>
              <div className="min-w-0">
                <span className="font-label text-[11px] font-bold tracking-widest text-primary-500">
                  {item.no}
                </span>
                <h3 className="font-heading font-extrabold text-lg md:text-xl text-foreground-950 leading-snug">
                  {item.title}
                </h3>
              </div>
            </div>
            <ul className="mt-4 flex-1 space-y-2">
              {item.items.map((text) => (
                <li key={text} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                  <i className="ri-check-line text-primary-500 mt-0.5 shrink-0"></i>
                  {text}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}