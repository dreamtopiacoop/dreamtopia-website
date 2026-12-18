import { useState } from 'react';
import { programCategories } from '@/mocks/programs';

const detailLinks: Record<string, string> = {
  corporate: '/corporate',
  startup: '/startup',
  student: '/student',
  research: '/research',
  'traditional-market': '/traditional-market',
};

export default function ProgramBanners() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="programs" className="w-full bg-background-100 py-16 md:py-24 px-4 md:px-10 lg:px-20">
      <div className="text-center mb-12">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">PROGRAMS</p>
        <h2 className="font-heading font-extrabold text-3xl md:text-4xl mt-3 text-foreground-950">드림토피아 5대 교육</h2>
        <p className="mt-4 text-foreground-600 text-sm md:text-base">각 분야를 눌러 세부 교육과정을 확인하세요.</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 items-stretch">
        {programCategories.map((c) => {
          const isOpen = openId === c.id;
          return (
            <article id={c.id} key={c.id} className="scroll-mt-24 h-full flex flex-col bg-background-50 rounded-3xl overflow-hidden border border-background-200 shadow-sm hover:shadow-xl hover:shadow-primary-900/10 transition-shadow">
              <div className="relative w-full h-48 md:h-52 shrink-0">
                <img src={c.image} alt={`${c.title} 프로그램`} title={`드림토피아 ${c.title}`} className="w-full h-full object-cover object-center" style={{ objectPosition: '50% 42%' }} />
                <span className="absolute top-4 left-4 w-11 h-11 rounded-xl bg-primary-500 text-background-50 flex items-center justify-center shadow-md shadow-primary-900/20">
                  <i className={`${c.icon} text-xl`}></i>
                </span>
              </div>
              <div className="p-5 flex-1 flex flex-col">
                <p className="text-xs text-primary-500 font-label font-semibold tracking-widest">{c.en.toUpperCase()}</p>
                <h3 className="font-heading font-extrabold text-2xl mt-1 text-foreground-950">{c.title}</h3>
                <p className="mt-2 text-sm text-foreground-600 leading-relaxed line-clamp-3 min-h-[3.75rem]">{c.desc}</p>
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? null : c.id)}
                  className={`mt-5 w-full flex items-center justify-between px-4 py-3 rounded-full text-sm font-semibold whitespace-nowrap cursor-pointer transition-colors ${isOpen ? 'bg-primary-500 text-background-50' : 'bg-primary-50 text-primary-700 hover:bg-primary-100'}`}
                >
                  교육과정 {c.courses.length}개 보기
                  <i className={`ri-arrow-down-s-line text-lg transition-transform ${isOpen ? 'rotate-180' : ''}`}></i>
                </button>
                <div className={`shrink-0 overflow-y-auto transition-all duration-300 ${isOpen ? 'h-36 mt-3' : 'h-0'}`}>
                  <ul>
                    {c.courses.map((course) => (
                      <li key={course} className="flex items-start gap-2 py-2.5 border-b border-background-200 last:border-0 text-sm text-foreground-800">
                        <i className="ri-check-line text-secondary-500 mt-0.5"></i>
                        {course}
                      </li>
                    ))}
                  </ul>
                </div>
                {detailLinks[c.id] && (
                  <a href={detailLinks[c.id]} className="mt-auto pt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary-600 hover:text-primary-700 whitespace-nowrap cursor-pointer">
                    {c.title} 상세 보기 <i className="ri-arrow-right-up-line"></i>
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}