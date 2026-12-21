import { useEffect, useRef } from 'react';
import type { Instructor } from '@/pages/instructors/types';
import {
  CareerTimeline,
  CertificateList,
  EducationList,
  ProfileSection,
  PublicationList,
} from './InstructorDetailSections';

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
  const isoCertificates = details?.isoCertificates ?? [];

  const careerItems = details?.careerList?.length
    ? details.careerList
    : careers.map((career) => ({ title: career }));
  const educationItems = details?.educationList?.length
    ? details.educationList
    : education.map((item) => ({ title: item }));

  const profileImage = instructor.detailImage ?? instructor.image;
  const roleText = instructor.modalRole ?? instructor.role;

  return (
    <div
      className="fixed inset-0 z-[80] flex items-center justify-center overflow-hidden bg-foreground-950/60 p-3 backdrop-blur-sm sm:p-6 md:p-10"
      role="dialog"
      aria-modal="true"
      aria-labelledby="instructor-profile-title"
      onClick={onClose}
    >
      <div
        className="instructor-dialog relative flex h-[88vh] max-h-[760px] w-full max-w-5xl flex-col overflow-clip rounded-[1.5rem] bg-background-50 shadow-2xl shadow-foreground-950/30 md:h-[82vh] md:max-h-[780px] md:min-h-[min(560px,88dvh)] md:flex-row md:rounded-[2rem]"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="상세 프로필 닫기"
          className="absolute top-3 right-3 z-30 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-background-50/90 text-foreground-600 shadow-md backdrop-blur transition-colors hover:bg-background-100 hover:text-foreground-950 md:top-4 md:right-4"
        >
          <i className="ri-close-line text-xl"></i>
        </button>

        <div className="instructor-portrait relative h-[min(280px,34dvh)] w-full shrink-0 overflow-hidden bg-background-100 sm:h-[min(340px,38dvh)] md:h-auto md:w-[36%]">
          {profileImage && (
            <img
              src={profileImage}
              alt={`${instructor.name} 프로필 사진`}
              title={`드림토피아 강사 ${instructor.name} 상세 프로필`}
              className={`absolute inset-0 h-full w-full ${
                instructor.detailPhotoClass ? instructor.detailPhotoClass : 'object-cover'
              }`}
              style={
                instructor.detailPhotoClass
                  ? undefined
                  : { objectPosition: instructor.detailImagePosition ?? '50% 0%' }
              }
            />
          )}
        </div>

        <div className="flex min-h-0 w-full flex-1 flex-col md:w-[64%]">
          <div ref={scrollRef} className="instructor-modal-scroll min-h-0 flex-1 overflow-y-auto px-5 py-6 md:px-9 md:py-8">
            <div className="pr-12 md:pr-10">
              <p className="font-label text-xs font-semibold tracking-widest text-primary-500">INSTRUCTOR PROFILE</p>
              <h3 id="instructor-profile-title" className="mt-2 font-heading text-2xl font-extrabold text-foreground-950 md:text-3xl">
                {instructor.name}
              </h3>
            </div>

            {instructor.fields.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {instructor.fields.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-accent-200 bg-accent-50 px-3 py-1 text-[11px] font-semibold text-accent-800"
                  >
                    {f}
                  </span>
                ))}
              </div>
            )}

            {instructor.intro && <p className="mt-4 text-sm leading-relaxed text-foreground-600">{instructor.intro}</p>}

            <div className="mt-5 grid grid-cols-1 gap-2 rounded-2xl border border-primary-100 bg-primary-50/60 p-4 sm:grid-cols-2">
              <div className="min-w-0">
                <p className="text-[11px] font-semibold tracking-wide text-primary-600">성명</p>
                <p className="mt-0.5 text-sm font-semibold text-foreground-950">{instructor.name}</p>
              </div>
              {roleText && (
                <div className="min-w-0">
                  <p className="text-[11px] font-semibold tracking-wide text-primary-600">직책</p>
                  <p className="mt-0.5 text-sm font-semibold leading-relaxed text-foreground-950 break-words">{roleText}</p>
                </div>
              )}
            </div>

            <div className="mt-6 space-y-6">
              {careerItems.length > 0 && (
                <ProfileSection icon="ri-briefcase-4-line" title="주요 경력">
                  <CareerTimeline items={careerItems} />
                </ProfileSection>
              )}

              {educationItems.length > 0 && (
                <ProfileSection icon="ri-graduation-cap-line" title="학력 사항">
                  <EducationList items={educationItems} />
                </ProfileSection>
              )}

              {publications.length > 0 && (
                <ProfileSection icon="ri-file-text-line" title="논문 및 저서">
                  <PublicationList items={publications} />
                </ProfileSection>
              )}

              {(certificates.length > 0 || isoCertificates.length > 0) && (
                <ProfileSection icon="ri-award-line" title="보유 자격증">
                  <CertificateList items={certificates} isoItems={isoCertificates} />
                </ProfileSection>
              )}
            </div>
          </div>

          <div className="shrink-0 border-t border-background-200 bg-background-50 px-5 py-4 md:px-9 md:py-5">
            <a
              href={KAKAO_CHAT_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#FEE500] px-6 py-3.5 text-sm font-bold text-foreground-950 transition-colors hover:bg-[#FADA0A]"
            >
              <i className="ri-kakao-talk-fill text-lg"></i>
              교육 및 강의 문의하기
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}