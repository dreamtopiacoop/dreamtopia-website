export default function TmConsult() {
  return (
    <section className="w-full bg-background-50 px-4 md:px-10 lg:px-20 py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-r from-primary-600 to-secondary-500 px-6 md:px-12 py-10 md:py-16 shadow-xl shadow-primary-900/15">
        <div className="absolute -top-16 -right-10 w-64 h-64 rounded-full bg-background-50/10 blur-3xl"></div>
        <div className="absolute -bottom-20 -left-10 w-64 h-64 rounded-full bg-accent-300/20 blur-3xl"></div>

        <div className="relative flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="max-w-2xl">
            <p className="font-label text-xs tracking-[0.2em] text-primary-100">CONTACT</p>
            <h2 className="mt-3 font-heading font-extrabold text-2xl md:text-4xl text-background-50 leading-[1.3]">
              전통시장의 새로운 변화,
              <br className="hidden sm:block" /> 드림토피아와 함께하세요.
            </h2>
            <p className="mt-4 text-sm md:text-base text-primary-100 leading-relaxed">
              시장별 특성과 상인의 교육 수요에 맞춘 교육 및 컨설팅 프로그램을 제안합니다. 전통시장활성화
              사업과 관련한 교육 및 사업 운영에 대해 문의해 주세요.
            </p>
          </div>

          <div className="shrink-0">
            <a
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-background-50 text-primary-700 text-sm md:text-base font-bold shadow-lg whitespace-nowrap hover:bg-background-100 cursor-pointer"
            >
              <i className="ri-mail-send-line"></i> 사업 및 교육 문의
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}