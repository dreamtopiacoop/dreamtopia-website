import type { TmProgram } from '@/mocks/traditionalMarketContent';
import { tmVisitingProgram, tmMerchantProgram } from '@/mocks/traditionalMarketContent';

function ProgramBlock({ program }: { program: TmProgram }) {
  return (
    <article id={program.id} className="scroll-mt-24">
      <div className="overflow-hidden rounded-[2rem] border border-background-200 bg-background-100 shadow-sm">
        {/* 헤더 */}
        <div className="px-6 md:px-10 pt-8 md:pt-10">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center rounded-full bg-primary-500 px-3.5 py-1.5 font-label text-[11px] md:text-xs font-bold tracking-widest text-background-50">
              PROGRAM {program.no}
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-primary-100 bg-primary-50 px-3 py-1.5 font-label text-[10px] md:text-[11px] font-semibold text-primary-700">
              <i className="ri-heart-3-line text-xs"></i>
              친절시장 만들기 세부 프로그램
            </span>
          </div>
          <h3 className="mt-4 font-heading font-extrabold text-2xl md:text-3xl text-foreground-950 leading-tight">
            {program.title}
          </h3>
          <p className="mt-2 text-sm md:text-base font-semibold text-primary-600">{program.subtitle}</p>
        </div>

        {/* 이미지 + 목적/대상 */}
        <div className="px-6 md:px-10 mt-6 md:mt-8 grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 items-start">
          <div className="w-full aspect-[4/3] rounded-2xl overflow-hidden border border-background-200 shadow-sm">
            <img
              src={program.image}
              alt={program.imageAlt}
              title={`${program.title} - 전통시장활성화 사업`}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="space-y-5">
            <div>
              <h4 className="flex items-center gap-2 font-heading font-bold text-base md:text-lg text-foreground-950">
                <span className="inline-flex w-8 h-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <i className="ri-flag-line text-base"></i>
                </span>
                사업 내용 및 목적
              </h4>
              <div className="mt-3 space-y-2.5">
                {program.purpose.map((paragraph, i) => (
                  <p key={`${program.id}-purpose-${i}`} className="text-sm md:text-[15px] text-foreground-700 leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-background-50 border border-background-200 p-5">
              <h4 className="flex items-center gap-2 font-heading font-bold text-sm md:text-base text-foreground-950">
                <span className="inline-flex w-7 h-7 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
                  <i className="ri-group-line text-sm"></i>
                </span>
                교육 대상
              </h4>
              <ul className="mt-3 space-y-1.5">
                {program.targets.map((target) => (
                  <li key={target} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                    <i className="ri-checkbox-circle-line text-primary-500 mt-0.5 shrink-0"></i>
                    {target}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 주요 교육 내용 */}
        <div className="mt-8 md:mt-10 bg-background-50 border-t border-background-200 px-6 md:px-10 py-8 md:py-10">
          <h4 className="flex items-center gap-2 font-heading font-bold text-base md:text-lg text-foreground-950">
            <span className="inline-flex w-8 h-8 items-center justify-center rounded-lg bg-primary-50 text-primary-600">
              <i className="ri-list-check-3 text-base"></i>
            </span>
            {program.groupsHeading}
          </h4>

          <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {program.groups.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-background-200 bg-background-50 p-5 shadow-sm"
              >
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex w-9 h-9 shrink-0 items-center justify-center rounded-xl bg-primary-50 text-primary-600">
                    <i className={`${group.icon} text-base`}></i>
                  </span>
                  <h5 className="font-heading font-bold text-sm md:text-base text-foreground-950 leading-snug">
                    {group.title}
                  </h5>
                </div>
                <ul className="mt-3 space-y-1.5">
                  {group.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-foreground-700 leading-relaxed">
                      <i className="ri-arrow-right-s-fill text-primary-400 mt-0.5 shrink-0"></i>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

export default function TmPrograms() {
  return (
    <section className="w-full bg-background-50 px-4 md:px-10 lg:px-20 py-16 md:py-24">
      <div className="max-w-3xl">
        <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">EDUCATION PROGRAM</p>
        <div className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs md:text-sm font-semibold text-foreground-500">
          <span>전통시장활성화 사업</span>
          <i className="ri-arrow-right-s-line text-primary-400"></i>
          <span className="text-primary-600">친절시장 만들기</span>
          <i className="ri-arrow-right-s-line text-primary-400"></i>
          <span>세부 교육 프로그램</span>
        </div>
        <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-3 text-foreground-950 leading-[1.3]">
          친절시장 만들기
          <br className="hidden sm:block" /> 세부 교육 프로그램
        </h2>
        <p className="mt-4 text-sm md:text-base text-foreground-600 leading-relaxed">
          찾아가는 현장교육과 상인특화교육은 친절시장 만들기 사업에 포함되는 세부 교육 프로그램입니다. 시장별 특성과
          상인의 교육 수요에 맞춰 운영하며, 사업 목적과 교육 대상, 주요 교육 내용을 프로그램별로 확인하실 수
          있습니다.
        </p>
      </div>

      <div className="mt-10 md:mt-14 space-y-10 md:space-y-16">
        <ProgramBlock program={tmVisitingProgram} />
        <ProgramBlock program={tmMerchantProgram} />
      </div>
    </section>
  );
}