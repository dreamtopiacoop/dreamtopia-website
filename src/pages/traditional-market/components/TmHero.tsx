import type { MouseEvent } from 'react';

export default function TmHero() {
  const handleIntro = (e: MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const el = document.getElementById('intro');
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 96;
    window.scrollTo({ top, behavior: 'smooth' });
  };

  return (
    <section className="relative w-full bg-gradient-to-b from-primary-100 via-background-50 to-background-50 overflow-hidden">
      <div className="absolute -top-32 right-0 w-[420px] h-[420px] rounded-full bg-accent-200/50 blur-3xl"></div>
      <div className="absolute top-10 -left-24 w-[320px] h-[320px] rounded-full bg-secondary-200/40 blur-3xl"></div>

      <div className="relative px-4 md:px-10 lg:px-20 py-12 md:py-20">
        <nav className="flex flex-wrap items-center gap-2 text-xs md:text-sm text-foreground-500">
          <a href="/" className="hover:text-primary-600 cursor-pointer">홈</a>
          <i className="ri-arrow-right-s-line"></i>
          <span className="text-primary-600 font-semibold">전통시장활성화 사업</span>
        </nav>

        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          <div className="max-w-2xl fade-up">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-50 border border-background-200 shadow-sm font-label text-[11px] md:text-xs tracking-[0.18em] text-primary-600">
              <i className="ri-store-3-line"></i>
              TRADITIONAL MARKET REVITALIZATION
            </span>

            <h1 className="font-heading font-extrabold text-3xl md:text-[2.9rem] mt-5 leading-[1.28] text-foreground-950">
              시장의 경쟁력을 높이고,
              <br />
              <span className="text-primary-600">지역의 가치를 더하다</span>
            </h1>

            <p className="mt-4 font-heading font-bold text-base md:text-lg text-foreground-800">
              지역맞춤형·고객중심형 선진 전통시장으로의 도약
            </p>
            <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed max-w-xl">
              협동조합 드림토피아는 전통시장 상인의 역량 강화와 서비스 혁신, 점포별 맞춤형 교육 및 컨설팅을
              통해 전통시장의 경쟁력을 높이고 지속 가능한 시장 발전을 지원합니다.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#intro"
                onClick={handleIntro}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-500 text-background-50 text-sm font-semibold shadow-lg shadow-primary-500/25 hover:bg-primary-600 whitespace-nowrap cursor-pointer"
              >
                사업 살펴보기 <i className="ri-arrow-down-line"></i>
              </a>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-background-50 border border-background-300 text-foreground-800 text-sm font-semibold hover:border-primary-400 hover:text-primary-600 whitespace-nowrap cursor-pointer"
              >
                <i className="ri-chat-3-line"></i> 상담 신청
              </a>
            </div>
          </div>

          <div className="relative fade-up">
            <div className="absolute -inset-3 rounded-[2.5rem] bg-gradient-to-br from-primary-200/60 via-accent-100/40 to-secondary-200/40 blur-xl"></div>
            <div className="relative w-full aspect-[4/3] rounded-[2rem] overflow-hidden border border-background-200 shadow-2xl shadow-primary-900/15">
              <img
                src="https://public.readdy.ai/ai/img_res/edited_8287c782a88fd7e67ae9818bf2472adc_52a55780.jpg"
                alt="활기찬 한국 전통시장에서 상인과 고객이 소통하는 모습"
                title="전통시장활성화 사업 - 지역맞춤형·고객중심형 선진 전통시장"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-foreground-950/70 to-transparent"></div>
              <div className="absolute left-5 bottom-5 right-5 flex items-center gap-3">
                <span className="inline-flex w-10 h-10 shrink-0 items-center justify-center rounded-xl bg-background-50/95 text-primary-600">
                  <i className="ri-heart-3-line text-lg"></i>
                </span>
                <p className="text-xs md:text-sm font-semibold text-background-50 leading-snug">
                  상인과 고객이 함께 만드는<br />지속 가능한 전통시장
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}