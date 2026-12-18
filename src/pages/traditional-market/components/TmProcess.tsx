import { tmProcess } from '@/mocks/traditionalMarketContent';

export default function TmProcess() {
  return (
    <section id="process" className="w-full bg-background-50 px-4 md:px-10 lg:px-20 py-16 md:py-24 scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">BUSINESS PROCESS</p>
        <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 text-foreground-950 leading-[1.3]">
          현장 분석부터 성과관리까지
        </h2>
        <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">
          시장과 점포의 특성을 충분히 이해하는 것에서 시작해, 맞춤형 교육과 컨설팅, 그리고 성과관리까지
          체계적으로 운영합니다.
        </p>
      </div>

      {/* 데스크톱 타임라인 */}
      <div className="mt-12 md:mt-16 hidden lg:block">
        <div className="relative">
          <div className="absolute left-[10%] right-[10%] top-8 border-t-2 border-dashed border-primary-200"></div>
          <div className="grid grid-cols-5 gap-4">
            {tmProcess.map((step) => (
              <div key={step.step} className="relative flex flex-col items-center text-center">
                <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-background-50 shadow-lg shadow-primary-500/25">
                  <i className={`${step.icon} text-2xl`}></i>
                </span>
                <span className="mt-4 font-label text-xs font-bold tracking-widest text-primary-500">
                  STEP {step.step}
                </span>
                <h3 className="mt-1.5 font-heading font-bold text-base text-foreground-950 leading-snug">
                  {step.title}
                </h3>
                <p className="mt-2 max-w-[200px] text-sm text-foreground-600 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 모바일·태블릿 세로 타임라인 */}
      <div className="mt-10 lg:hidden">
        <div className="relative pl-16">
          <div className="absolute left-[30px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary-300 via-primary-200 to-secondary-200"></div>
          <div className="space-y-6">
            {tmProcess.map((step) => (
              <div key={step.step} className="relative">
                <span className="absolute -left-16 top-0 flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-background-50 shadow-lg shadow-primary-500/25">
                  <i className={`${step.icon} text-xl`}></i>
                </span>
                <div className="rounded-2xl bg-background-50 border border-background-200 p-5 shadow-sm">
                  <span className="font-label text-[11px] font-bold tracking-widest text-primary-500">
                    STEP {step.step}
                  </span>
                  <h3 className="mt-1 font-heading font-bold text-base text-foreground-950 leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-foreground-600 leading-relaxed">{step.text}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}