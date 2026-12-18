const values = [
  { icon: 'ri-focus-3-line', title: '현장 중심', text: '교실과 조직 현장에서 실제로 통하는 내용만 담습니다.' },
  { icon: 'ri-equalizer-line', title: '맞춤 설계', text: '대상과 목표를 먼저 진단하고 과정을 설계합니다.' },
  { icon: 'ri-line-chart-line', title: '성과 증명', text: '교육 이후의 변화를 측정하고 다음 과정에 반영합니다.' },
  { icon: 'ri-heart-3-line', title: '사람 우선', text: '사람의 가능성을 믿고 끝까지 함께합니다.' },
];

export default function AboutStory() {
  return (
    <>
      <section className="w-full px-4 md:px-10 lg:px-20 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <div className="relative w-full h-[280px] md:h-[420px] rounded-[2rem] overflow-hidden border-4 border-background-50 shadow-2xl shadow-primary-900/10">
            <img
              src="https://readdy.ai/api/search-image?query=Close-up%20of%20four%20Korean%20education%20consultants%20smiling%20and%20collaborating%20around%20a%20long%20wooden%20table%20with%20notebooks%20and%20laptops%2C%20faces%20and%20upper%20bodies%20clearly%20visible%2C%20bright%20airy%20office%20with%20large%20windows%2C%20light%20blue%20and%20white%20interior%20palette%2C%20clean%20editorial%20corporate%20photography%2C%20natural%20daylight&width=1200&height=1000&seq=dt-about-team&orientation=landscape&nocache=true"
              alt="드림토피아 교육 컨설팅 팀 회의 모습"
              title="드림토피아 기업소개 - 교육컨설팅 파트너"
              className="w-full h-full object-cover object-center"
              style={{ objectPosition: '50% 45%' }}
            />
          </div>
          <div>
            <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">GREETING</p>
            <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 leading-snug text-foreground-950">
              배움이 삶의 방향을<br />바꾼다고 믿습니다
            </h2>
            <div className="mt-6 space-y-4 text-sm md:text-base text-foreground-600 leading-relaxed">
              <p>드림토피아는 2011년 진로교육에서 시작해 기업교육, 취업교육, 창업교육까지 영역을 넓혀온 교육컨설팅 기업입니다.</p>
              <p>학생에게는 스스로 진로를 찾는 힘을, 구직자에게는 자신의 경력을 가장 잘 보여주는 방법을, 기업에게는 조직이 성장하는 교육 체계를 제안합니다.</p>
              <p>교육은 한 번의 강의로 끝나지 않습니다. 진단하고, 설계하고, 운영하고, 성과를 확인하는 전 과정을 함께 책임지는 것이 드림토피아의 방식입니다.</p>
            </div>
            <div className="mt-7 flex items-center gap-4">
              <span className="w-12 h-12 rounded-full bg-primary-50 text-primary-600 flex items-center justify-center">
                <i className="ri-double-quotes-r text-xl"></i>
              </span>
              <div>
                <p className="font-heading font-bold text-foreground-950">드림토피아 이사장 김애향</p>
                <p className="text-xs text-foreground-500">교육컨설팅 · 생애 단계별 맞춤 교육</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-background-100 px-4 md:px-10 lg:px-20 py-16 md:py-20">
        <div className="text-center mb-10">
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">OUR VALUES</p>
          <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 text-foreground-950">드림토피아가 지키는 것</h2>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {values.map((v) => (
            <div key={v.title} className="bg-background-50 rounded-3xl border border-background-200 p-6 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 transition-shadow">
              <span className="w-12 h-12 rounded-xl bg-primary-50 text-primary-600 flex items-center justify-center">
                <i className={`${v.icon} text-2xl`}></i>
              </span>
              <h3 className="mt-4 font-heading font-bold text-lg text-foreground-950">{v.title}</h3>
              <p className="mt-1.5 text-sm text-foreground-600 leading-relaxed">{v.text}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}