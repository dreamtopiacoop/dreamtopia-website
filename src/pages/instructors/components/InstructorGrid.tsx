import { useState, type CSSProperties } from 'react';
import { instructors } from '@/mocks/instructors';
import type { Instructor } from '@/pages/instructors/types';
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
    <section className="w-full px-4 md:px-10 lg:px-20 py-16 md:py-20">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-primary-500 font-label font-semibold text-sm tracking-widest">INSTRUCTORS</p>
          <h2 className="font-heading font-extrabold text-2xl md:text-4xl mt-2 text-foreground-950">분야별 전문 강사진</h2>
        </div>
        <p className="text-sm text-foreground-500">총 {allInstructors.length}명의 강사가 함께합니다.</p>
      </div>

      <div className="mx-auto grid max-w-4xl grid-cols-1 sm:grid-cols-2 gap-6">
        {allInstructors.map((i) => (
          <article
            key={i.slug}
            className="flex flex-col overflow-hidden rounded-3xl border border-background-200 bg-background-50 shadow-sm transition-shadow hover:shadow-xl hover:shadow-primary-900/10"
          >
            <div
              className={`relative h-[280px] w-full overflow-hidden md:h-[320px] ${
                i.imageFit === 'contain' ? 'bg-background-50' : 'bg-background-100'
              }`}
            >
              {i.image ? (
                <button
                  type="button"
                  onClick={() => openProfile(i)}
                  aria-label={`${i.name} 강사 상세 프로필 보기`}
                  className="h-full w-full cursor-pointer"
                >
                  <img
                    src={i.image}
                    alt={`${i.name} 프로필`}
                    title={`드림토피아 강사 ${i.name}`}
                    className={`h-full w-full ${
                      i.cardPhotoClass
                        ? i.cardPhotoClass
                        : i.imageFit === 'contain'
                          ? 'object-contain'
                          : 'object-cover'
                    }`}
                    style={
                      i.cardPhotoClass
                        ? undefined
                        : ({
                            objectPosition: i.imagePosition ?? '50% 8%',
                            transform: i.imageTransform,
                            transformOrigin: i.imageTransformOrigin ?? '50% 0%',
                          } as CSSProperties)
                    }
                  />
                </button>
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-background-100 to-background-200 text-foreground-400">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-background-50/80">
                    <i className="ri-user-line text-3xl"></i>
                  </span>
                  <span className="text-xs font-medium">프로필 준비 중</span>
                </div>
              )}
            </div>

            <div className="flex flex-1 flex-col p-5 md:p-6">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                {hasDetails(i) ? (
                  <button
                    type="button"
                    onClick={() => openProfile(i)}
                    className="self-start text-left font-heading text-xl leading-none font-extrabold text-foreground-950 transition-colors hover:text-primary-600 cursor-pointer"
                  >
                    {i.name}
                  </button>
                ) : (
                  <h3 className="font-heading text-xl leading-none font-extrabold text-foreground-950">{i.name}</h3>
                )}
                {i.role && (
                  <span className="inline-flex items-center text-xs leading-none font-semibold text-primary-600">{i.role}</span>
                )}
              </div>

              {i.fields.length > 0 && (
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {i.fields.map((f) => (
                    <span
                      key={f}
                      className="rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-[11px] font-semibold text-accent-800"
                    >
                      {f}
                    </span>
                  ))}
                </div>
              )}

              {i.intro && <p className="mt-3 text-sm leading-relaxed text-foreground-600">{i.intro}</p>}

              {i.careers && i.careers.length > 0 ? (
                <ul className="mt-4 flex-1 space-y-1.5 border-t border-background-200 pt-4">
                  {i.careers.map((c) => (
                    <li key={c} className="flex items-start gap-2 text-xs leading-relaxed text-foreground-700">
                      <i className="ri-check-line mt-0.5 text-primary-500"></i>
                      {c}
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="mt-4 flex-1 border-t border-background-200 pt-4">
                  <p className="text-xs leading-relaxed text-foreground-500">{i.pendingNote}</p>
                </div>
              )}

              {hasDetails(i) && (
                <button
                  type="button"
                  onClick={() => openProfile(i)}
                  className="mt-5 inline-flex items-center justify-center gap-1.5 rounded-full border border-primary-200 bg-primary-50 px-5 py-2.5 text-xs font-semibold text-primary-700 transition-colors hover:bg-primary-100 hover:border-primary-300 cursor-pointer whitespace-nowrap"
                >
                  상세 프로필 보기
                  <i className="ri-arrow-right-line"></i>
                </button>
              )}
            </div>
          </article>
        ))}
      </div>

      <p className="mt-8 text-xs text-foreground-500">강사진은 과정 일정과 분야에 따라 배정되며, 상담 시 희망 강사를 요청하실 수 있습니다.</p>

      {selected && <InstructorProfileModal instructor={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}