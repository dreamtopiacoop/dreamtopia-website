import { tmEffects } from '@/mocks/traditionalMarketContent';

export default function TmEffect() {
  return (
    <section id="effect" className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-16 md:py-24 scroll-mt-24">
      <div className="text-center max-w-2xl mx-auto">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">EXPECTED EFFECT</p>
        <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 text-foreground-950 leading-[1.3]">
          상인의 변화가
          <br className="hidden sm:block" /> 시장의 미래를 만듭니다
        </h2>
        <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">
          전통시장활성화 사업이 지향하는 목표와 기대되는 변화입니다. 상인 한 사람의 변화가 점포와 시장, 나아가
          지역사회로 이어집니다.
        </p>
      </div>

      <div className="mt-10 md:mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-5">
        {tmEffects.map((effect, index) => (
          <article
            key={effect.text}
            className="group flex items-center gap-4 rounded-2xl bg-background-50 border border-background-200 p-5 md:p-6 shadow-sm hover:shadow-lg hover:shadow-primary-900/10 hover:border-primary-200 transition-all"
          >
            <span className="inline-flex w-12 h-12 shrink-0 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-background-50 transition-colors">
              <i className={`${effect.icon} text-xl`}></i>
            </span>
            <div className="min-w-0">
              <span className="font-label text-[11px] font-bold tracking-widest text-primary-400">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-0.5 font-heading font-bold text-sm md:text-base text-foreground-950 leading-snug">
                {effect.text}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}