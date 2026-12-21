export default function InstructorIntro() {
  return (
    <section className="w-full border-t border-background-200 bg-gradient-to-b from-primary-50 to-background-50 px-4 pt-14 md:px-10 md:pt-20 lg:px-20">
      <div className="max-w-3xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-background-200 bg-background-50 px-4 py-2 text-xs text-foreground-700 shadow-sm md:text-sm">
          <i className="ri-team-line text-primary-500"></i>
          Instructors
        </span>
        <h2 className="mt-5 font-heading text-3xl font-extrabold leading-[1.3] text-foreground-950 md:text-4xl">
          현장을 아는 강사가
          <br />
          <span className="text-primary-600">배움을 바꿉니다</span>
        </h2>
        <p className="mt-4 text-sm leading-relaxed text-foreground-600 md:text-base">
          기업교육과 교육컨설팅, 고객 서비스 현장을 경험한 전문 강사가 함께합니다. 이론이 아니라 현장의 언어로
          가르칩니다.
        </p>
      </div>
    </section>
  );
}