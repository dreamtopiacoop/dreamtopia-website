import { stats } from '@/mocks/programs';

const values = [
  { icon: 'ri-search-eye-line', title: '진단', text: '대상과 조직의 현재 상태를 면밀히 분석합니다.' },
  { icon: 'ri-draft-line', title: '설계', text: '목표에 맞는 맞춤형 커리큘럼을 설계합니다.' },
  { icon: 'ri-presentation-line', title: '운영', text: '분야별 전문 강사진이 실전형으로 교육합니다.' },
  { icon: 'ri-line-chart-line', title: '성과관리', text: '교육 후 성과를 측정하고 사후관리합니다.' },
];

export default function AboutStats() {
  return (
    <>
      <section className="w-full py-16 md:py-24 px-4 md:px-10 lg:px-20 flex flex-col lg:flex-row gap-12 items-center">
        <div className="w-full lg:w-1/2">
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">ABOUT DREAMTOPIA</p>
          <h2 className="font-heading font-extrabold text-3xl md:text-4xl mt-3 leading-snug">사람의 가능성을 믿는<br />교육컨설팅 파트너</h2>
          <p className="mt-6 text-foreground-600 leading-relaxed">
            드림토피아는 학생 교육부터 취업, 창업, 기업 인재개발까지 생애 전 주기에 걸친 교육을 설계하고 운영합니다. 현장의 언어로 가르치고, 결과로 증명하는 교육을 지향합니다.
          </p>
        </div>
        <div className="w-full lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {values.map((v, i) => (
            <div key={v.title} className="p-6 rounded-3xl bg-background-50 border border-background-200 shadow-sm">
              <div className="flex items-center justify-between">
                <span className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center"><i className={`${v.icon} text-2xl`}></i></span>
                <span className="font-heading font-extrabold text-3xl text-background-300">0{i + 1}</span>
              </div>
              <h3 className="mt-4 font-bold text-lg">{v.title}</h3>
              <p className="mt-1 text-sm text-foreground-600">{v.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="w-full bg-primary-600 text-background-50 py-14 px-4 md:px-10 lg:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          {stats.map((s) => (
            <div key={s.label}>
              <p className="font-heading font-extrabold text-3xl md:text-5xl text-accent-200">{s.value}</p>
              <p className="mt-2 text-sm text-primary-100">{s.label}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}