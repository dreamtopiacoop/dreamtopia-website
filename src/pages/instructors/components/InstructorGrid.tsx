import { useState } from 'react';
import { instructors } from '@/mocks/instructors';
import type { Instructor } from '@/pages/instructors/types';
import InstructorPhoto from './InstructorPhoto';
import InstructorProfileModal from './InstructorProfileModal';

const allInstructors = instructors as Instructor[];

export default function InstructorGrid() {
  const [selected, setSelected] = useState<Instructor | null>(null);

  const hasDetails = (instructor: Instructor) => Boolean(instructor.details);

  const openProfile = (instructor: Instructor) => {
    if (!hasDetails(instructor)) return;
    setSelected(instructor);
  };

  return (
    <section className="w-full bg-background-50 px-4 pb-16 md:px-10 md:pb-20 lg:px-16">
      <div className="mx-auto w-full max-w-[1240px]">
        <div className="flex flex-col gap-2 border-b border-background-200 pb-7 md:flex-row md:items-end md:justify-between">
          <h2 className="font-heading text-2xl font-extrabold leading-tight text-foreground-950 md:text-4xl">
            분야별 전문 강사진
          </h2>
          <p className="text-base text-foreground-500">총 {allInstructors.length}명의 강사가 함께합니다.</p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 md:grid-cols-2 md:gap-10">
          {allInstructors.map((instructor) => (
            <article
              key={instructor.slug}
              className="flex flex-col overflow-hidden rounded-xl border border-background-200 bg-background-50"
            >
              <InstructorPhoto
                instructor={instructor}
                clickable={hasDetails(instructor)}
                onClick={() => openProfile(instructor)}
              />

              <div className="flex flex-1 flex-col px-6 pt-7 pb-7 md:px-8 md:pt-8 md:pb-8">
                <h3 className="font-heading text-[1.625rem] font-extrabold leading-tight tracking-tight text-foreground-950 md:text-[1.75rem]">
                  {instructor.name}
                </h3>

                {instructor.role && (
                  <p className="mt-2 text-base font-semibold leading-relaxed text-primary-600">{instructor.role}</p>
                )}

                {instructor.fields.length > 0 && (
                  <p className="mt-3 text-base font-medium leading-relaxed text-foreground-600">
                    {instructor.fields.join('   ·   ')}
                  </p>
                )}

                {instructor.intro && (
                  <p className="mt-5 text-base leading-[1.85] text-foreground-700">{instructor.intro}</p>
                )}

                <div className="mt-6 flex-1 border-t border-background-200 pt-6">
                  {instructor.careers && instructor.careers.length > 0 ? (
                    <ul className="space-y-3">
                      {instructor.careers.map((career) => (
                        <li
                          key={career}
                          className="flex items-start gap-3 text-base leading-relaxed text-foreground-700"
                        >
                          <span className="mt-[11px] h-1 w-1 shrink-0 rounded-full bg-primary-500"></span>
                          <span className="break-words">{career}</span>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="text-base leading-relaxed text-foreground-500">{instructor.pendingNote}</p>
                  )}
                </div>

                {hasDetails(instructor) && (
                  <button
                    type="button"
                    onClick={() => openProfile(instructor)}
                    className="mt-8 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-background-300 bg-background-50 px-6 py-3.5 text-base font-semibold text-foreground-950 transition-colors hover:border-primary-500 hover:text-primary-600"
                  >
                    상세 프로필 보기
                    <i className="ri-arrow-right-line text-base"></i>
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-9 text-sm leading-relaxed text-foreground-500">
          강사진은 과정 일정과 분야에 따라 배정되며, 상담 시 희망 강사를 요청하실 수 있습니다.
        </p>
      </div>

      {selected && <InstructorProfileModal instructor={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}