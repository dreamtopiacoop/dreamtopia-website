import { tmStrategies } from '@/mocks/traditionalMarketContent';

export default function TmCoreStrategy() {
  return (
    <section
      id="kind-market"
      className="relative w-full bg-background-100 px-4 md:px-10 lg:px-20 py-16 md:py-24 scroll-mt-24 overflow-hidden"
    >
      <div className="absolute -top-24 right-0 w-[360px] h-[360px] rounded-full bg-primary-100/60 blur-3xl"></div>

      <div className="relative">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">CORE STRATEGY</p>
            <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 text-foreground-950 leading-[1.3]">
              친절시장 만들기
            </h2>
            <p className="mt-4 inline-flex items-start gap-2 rounded-2xl bg-background-50 border border-primary-100 px-4 py-3 text-sm md:text-base font-semibold text-primary-700 leading-relaxed">
              <i className="ri-double-quotes-l text-primary-400 mt-0.5"></i>
              지역맞춤형, 고객중심형 선진 전통시장으로 도약
            </p>
          </div>
          <div className="max-w-md space-y-2 text-sm md:text-base text-foreground-600 leading-relaxed">
            <p>
              전통시장의 활성화와 경쟁력 제고를 위해 상인의 의식 수준 향상, 마케팅 차별화 전략 수립, 상인회의
              결속력 강화 및 고객 경험 가치 향상을 추진합니다.
            </p>
            <p>
              시장별 특성과 교육 수요를 반영한 찾아가는 현장교육 및 상인특화교육을 통해 실질적인 변화를
              지원합니다.
            </p>
          </div>
        </div>

        {/* 네 가지 전략 - 하나의 추진 체계 */}
        <div className="mt-10 md:mt-14 relative">
          <div className="absolute left-0 right-0 top-10 hidden lg:block border-t-2 border-dashed border-primary-200"></div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
            {tmStrategies.map((strategy) => (
              <article
                key={strategy.no}
                className="relative flex flex-col rounded-3xl bg-background-50 border border-background-200 p-6 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 transition-shadow"
              >
                <div className="flex items-center justify-between">
                  <span className="relative z-10 inline-flex w-11 h-11 items-center justify-center rounded-full bg-primary-500 text-background-50 shadow-lg shadow-primary-500/25">
                    <i className={`${strategy.icon} text-lg`}></i>
                  </span>
                  <span className="font-label font-extrabold text-2xl text-background-300">{strategy.no}</span>
                </div>
                <h3 className="mt-4 font-heading font-extrabold text-base md:text-lg text-foreground-950 leading-snug">
                  {strategy.title}
                </h3>
                <ul className="mt-3 flex-1 space-y-1.5">
                  {strategy.items.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed"
                    >
                      <i className="ri-check-line text-primary-500 mt-0.5 shrink-0"></i>
                      {item}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-8 flex items-start gap-3 rounded-2xl bg-background-50 border border-background-200 p-5 md:p-6">
          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary-100 text-primary-600">
            <i className="ri-links-line text-base"></i>
          </span>
          <p className="text-sm md:text-base text-foreground-700 leading-relaxed">
            네 가지 전략은 서로 분리된 과제가 아니라, 상인·상인회·지역이 함께 움직이는 하나의 사업 추진 체계로
            연결됩니다. 서비스 혁신과 역량 강화가 공동체 의식으로 이어지고, 차별화 전략이 시장의 지속
            가능성을 완성합니다.
          </p>
        </div>
      </div>
    </section>
  );
}