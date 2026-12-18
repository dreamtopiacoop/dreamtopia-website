const fields = [
  { icon: 'ri-building-2-line', title: '기업교육', desc: '직무·법정의무·리더십 교육', href: '/corporate' },
  { icon: 'ri-graduation-cap-line', title: '취업/학생 교육', desc: '중·고등 진로부터 청년·중장년 취업까지', href: '/student' },
  { icon: 'ri-rocket-2-line', title: '창업교육', desc: '예비·초기 창업자 사업화', href: '/startup' },
  { icon: 'ri-file-search-line', title: '리서치 서비스', desc: '교육 니즈·성과 분석 조사', href: '/research' },
  { icon: 'ri-store-3-line', title: '전통시장활성화', desc: '상인 교육·활성화 컨설팅', href: '/traditional-market' },
];

const history = [
  { year: '2011', text: '드림토피아 설립, 진로교육 프로그램 운영 시작' },
  { year: '2014', text: '기업교육 사업 확장, 사업주 직업능력개발훈련 실시' },
  { year: '2017', text: '취업교육 프로그램 도입, 공기업·대기업 채용 대비 과정 운영' },
  { year: '2020', text: '온라인·비대면 교육 과정 개발 및 운영' },
  { year: '2023', text: '창업교육 아카데미 개설, 창업 지원 기관 협력 확대' },
  { year: '2026', text: '누적 교육생 85,000명, 협력 기관·기업 340곳' },
];

export default function AboutHistory() {
  return (
    <>
      <section className="w-full px-4 md:px-10 lg:px-20 py-16 md:py-20">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">WHAT WE DO</p>
            <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 text-foreground-950">생애 전 주기를 잇는 5개 교육 분야</h2>
          </div>
          <p className="text-sm text-foreground-500">분야를 누르면 상세 과정을 볼 수 있습니다.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fields.map((f) => (
            <a key={f.title} href={f.href} className="group bg-background-50 rounded-3xl border border-background-200 p-6 hover:border-primary-300 hover:shadow-xl hover:shadow-primary-900/10 transition-all cursor-pointer">
              <span className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <i className={`${f.icon} text-2xl`}></i>
              </span>
              <h3 className="mt-4 font-heading font-bold text-lg text-foreground-950">{f.title}</h3>
              <p className="mt-1 text-sm text-foreground-600">{f.desc}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary-600">
                과정 보기 <i className="ri-arrow-right-line transition-transform group-hover:translate-x-1"></i>
              </span>
            </a>
          ))}
        </div>
      </section>

      <section className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-16 md:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16">
          <div>
            <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">HISTORY</p>
            <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 text-foreground-950">드림토피아의 걸어온 길</h2>
            <ul className="mt-8 space-y-5 border-l-2 border-primary-200 pl-6">
              {history.map((h) => (
                <li key={h.year} className="relative">
                  <span className="absolute -left-[31px] top-1.5 w-3.5 h-3.5 rounded-full bg-primary-500 ring-4 ring-background-100"></span>
                  <p className="font-label font-bold text-primary-600 text-sm">{h.year}</p>
                  <p className="mt-1 text-sm md:text-base text-foreground-700">{h.text}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">LOCATION</p>
            <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 text-foreground-950">오시는 길</h2>
            <div className="mt-6 w-full h-[260px] rounded-3xl overflow-hidden border border-background-200 bg-background-50">
              <iframe
                title="드림토피아 오시는 길"
                src="https://maps.google.com/maps?q=%EB%B6%80%EC%82%B0%EA%B4%91%EC%97%AD%EC%8B%9C%20%EB%8F%99%EA%B5%AC%20%EC%A4%91%EC%95%99%EB%8C%80%EB%A1%9C%20274%EB%B2%88%EA%B8%B8%204&z=16&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
            <ul className="mt-5 space-y-3 text-sm text-foreground-700">
              <li className="flex items-start gap-3">
                <i className="ri-map-pin-line text-primary-500 mt-0.5"></i>
                부산광역시 동구 중앙대로 274번길 4(동아빌딩)
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-phone-line text-primary-500 mt-0.5"></i>
                051-893-3600 (평일 09:00 ~ 18:00)
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-mail-line text-primary-500 mt-0.5"></i>
                dreamtopia_coop@naver.com
              </li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}