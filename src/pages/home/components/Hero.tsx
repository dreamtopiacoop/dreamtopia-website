const chips = [
  { icon: 'ri-building-2-line', label: '기업교육' },
  { icon: 'ri-graduation-cap-line', label: '취업/학생 교육' },
  { icon: 'ri-rocket-2-line', label: '창업교육' },
  { icon: 'ri-file-search-line', label: '리서치 서비스' },
  { icon: 'ri-store-3-line', label: '전통시장활성화' },
];

export default function Hero() {
  return (
    <section className="relative w-full min-h-[560px] md:h-[min(100vh,760px)] flex items-center overflow-hidden bg-gradient-to-b from-primary-100 via-background-50 to-background-50">
      <div className="absolute -top-24 -left-24 w-[420px] h-[420px] rounded-full bg-accent-200/50 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full bg-secondary-200/40 blur-3xl"></div>

      <div className="relative w-full max-w-4xl mx-auto px-4 md:px-10 lg:px-20 py-16 md:py-20 text-center fade-up">
        <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-background-50 border border-background-200 shadow-sm text-xs md:text-sm text-foreground-700">
          <i className="ri-sparkling-2-line text-primary-500"></i>
          생애 단계별 맞춤형 교육 · 드림토피아
        </span>
        <h1 className="font-heading font-extrabold text-4xl md:text-6xl leading-[1.25] mt-6 text-foreground-950 tracking-tight">
          내일을 준비하고,<br />
          내 일을 찾아가는 <span className="text-primary-600">교육</span>
        </h1>
        <p className="mt-6 mx-auto text-foreground-600 text-sm md:text-base max-w-xl leading-relaxed">
          청소년의 진로 탐색부터 취업 준비, 창업 도전, 기업의 역량 강화, 전통시장 활성화까지.
          각자의 자리에서 필요한 배움을 함께 설계합니다.
        </p>
        <div className="mt-9 flex flex-col sm:flex-row justify-center gap-3">
          <a href="#contact" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-primary-500 text-background-50 font-semibold shadow-lg shadow-primary-500/25 hover:bg-primary-600 whitespace-nowrap cursor-pointer">
            <i className="ri-chat-3-line"></i> 교육 상담 받기
          </a>
          <a href="#programs" className="inline-flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-background-50 border border-background-300 text-foreground-800 font-semibold hover:border-primary-400 hover:text-primary-600 whitespace-nowrap cursor-pointer">
            어떤 과정이 있나요? <i className="ri-arrow-down-line"></i>
          </a>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
          {chips.map((c) => (
            <span key={c.label} className="inline-flex items-center gap-1.5 text-xs md:text-sm text-foreground-500">
              <i className={`${c.icon} text-primary-500`}></i>
              {c.label}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}