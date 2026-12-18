import { useEffect, useRef } from 'react';
import type { Instructor } from '@/pages/instructors/types';
import {
  CareerTimeline,
  CertificateList,
  EducationList,
  ProfileSection,
  PublicationList,
} from './InstructorDetailSections';
import InstructorPhoto from './InstructorPhoto';

const KAKAO_CHAT_URL = 'https://pf.kakao.com/_MxbKxmX/chat';

interface Props {
  instructor: Instructor;
  onClose: () => void;
}

export default function InstructorProfileModal({ instructor, onClose }: Props) {
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeydown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKeydown);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeydown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: 0, behavior: 'auto' });
  }, [instructor.slug]);

  const details = instructor.details;
  const careers = details?.careers ?? [];
  const education = details?.education ?? [];
  const publications = details?.publications ?? [];
  const certificates = details?.certificates ?? [];

  const careerItems = details?.careerList?.length
    ? details.careerList
    : careers.map((career) => ({ title: career }));
  const educationItems = details?.educationList?.length
    ? details.educationList
    : education.map((item) => ({ title: item }));

  const roleText = instructor.modalRole ?? instructor.role;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-stretch justify-center bg-foreground-950/55 backdrop-blur-sm sm:items-center sm:p-6 lg:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructor-profile-title"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full flex-col overflow-hidden bg-background-50 sm:h-[88vh] sm:max-h-[880px] sm:max-w-6xl sm:rounded-lg"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="상세 프로필 닫기"
          className="absolute top-4 right-4 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-background-50/90 text-foreground-600 transition-colors hover:bg-background-100 hover:text-foreground-950"
        >
          <i className="ri-close-line text-xl"></i>
        </button>

        <div ref={scrollRef} className="min-h-0 flex-1 overflow-y-auto">
          <div className="grid grid-cols-1 items-center gap-8 px-5 pt-10 pb-9 sm:px-10 lg:grid-cols-[1fr_400px] lg:gap-14 lg:py-14">
            <div className="order-2 lg:order-1 lg:pr-2">
              <h3
                id="instructor-profile-title"
                className="font-heading text-[1.75rem] font-extrabold leading-tight tracking-tight text-foreground-950 md:text-[2.25rem]"
              >
                {instructor.name}
              </h3>

              {roleText && <p className="mt-2 text-base font-semibold leading-relaxed text-primary-600">{roleText}</p>}

              {instructor.fields.length > 0 && (
                <p className="mt-3 text-base font-medium leading-relaxed text-foreground-600">
                  {instructor.fields.join('   ·   ')}
                </p>
              )}

              {instructor.intro && (
                <p className="mt-5 max-w-xl text-base leading-[1.85] text-foreground-700">{instructor.intro}</p>
              )}
            </div>

            <div className="order-1 w-full lg:order-2">
              <InstructorPhoto instructor={instructor} className="rounded-lg" />
            </div>
          </div>

          <div className="border-t border-background-200 px-5 py-9 sm:px-10 lg:px-12">
            <div className="grid grid-cols-1 gap-x-14 gap-y-9 lg:grid-cols-2">
              {careerItems.length > 0 && (
                <ProfileSection title="현재 경력">
                  <CareerTimeline items={careerItems} />
                </ProfileSection>
              )}

              {educationItems.length > 0 && (
                <ProfileSection title="학력 및 학위">
                  <EducationList items={educationItems} />
                </ProfileSection>
              )}

              {certificates.length > 0 && (
                <ProfileSection title="전문 자격 사항">
                  <CertificateList items={certificates} />
                </ProfileSection>
              )}

              {instructor.fields.length > 0 && (
                <ProfileSection title="주요 강의 분야">
                  <ul className="flex flex-wrap gap-x-6 gap-y-2">
                    {instructor.fields.map((field) => (
                      <li key={field} className="text-base leading-relaxed text-foreground-700">
                        {field}
                      </li>
                    ))}
                  </ul>
                </ProfileSection>
              )}

              {publications.length > 0 && (
                <ProfileSection title="논문 및 저서">
                  <PublicationList items={publications} />
                </ProfileSection>
              )}
            </div>
          </div>
        </div>

        <div className="shrink-0 border-t border-background-200 bg-background-50 px-5 py-4 sm:px-10 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
            <p className="text-base leading-relaxed text-foreground-500">
              교육 일정과 대상에 맞춘 강의를 제안해 드립니다.
            </p>
            <a
              href={KAKAO_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FEE500] px-6 py-3 text-sm font-bold text-foreground-950 transition-colors hover:bg-[#FADA0A] sm:w-auto"
            >
              <i className="ri-kakao-talk-fill text-base"></i>
              교육 및 강의 문의하기
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}