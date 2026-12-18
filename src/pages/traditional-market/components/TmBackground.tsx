import { tmBackground } from '@/mocks/traditionalMarketContent';

export default function TmBackground() {
  return (
    <section id="intro" className="w-full bg-background-50 px-4 md:px-10 lg:px-20 py-16 md:py-24 scroll-mt-24">
      <div className="max-w-3xl">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">BUSINESS BACKGROUND</p>
        <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 text-foreground-950 leading-[1.3]">
          지속 가능한 전통시장을 위한
          <br className="hidden sm:block" /> 변화의 시작
        </h2>
        <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">
          전통시장을 둘러싼 환경이 빠르게 변하고 있습니다. 드림토피아는 상인과 시장, 지역이 함께 성장할 수
          있도록 세 가지 방향에서 변화를 이끕니다.
        </p>
      </div>

      <div className="mt-10 md:mt-14 grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6">
        {tmBackground.map((card) => (
          <article
            key={card.no}
            className="group relative flex flex-col rounded-3xl bg-background-50 border border-background-200 p-6 md:p-8 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 hover:-translate-y-1 transition-all"
          >
            <div className="flex items-center justify-between">
              <span className="inline-flex w-14 h-14 items-center justify-center rounded-2xl bg-primary-50 text-primary-600 group-hover:bg-primary-500 group-hover:text-background-50 transition-colors">
                <i className={`${card.icon} text-2xl`}></i>
              </span>
              <span className="font-label font-extrabold text-3xl text-background-300 group-hover:text-primary-200 transition-colors">
                {card.no}
              </span>
            </div>

            <h3 className="mt-5 font-heading font-extrabold text-lg md:text-xl text-foreground-950 leading-snug">
              {card.title}
            </h3>

            <div className="mt-3 flex-1 space-y-2.5">
              {card.paragraphs.map((paragraph, i) => (
                <p key={`${card.no}-p-${i}`} className="text-sm text-foreground-700 leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-5 flex flex-wrap gap-1.5 pt-4 border-t border-background-200">
              {card.keywords.map((keyword) => (
                <span
                  key={keyword}
                  className="inline-flex items-center rounded-full bg-background-100 px-2.5 py-1 font-label text-[11px] font-semibold text-foreground-600"
                >
                  #{keyword}
                </span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}