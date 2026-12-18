import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import StartupCourseDetailBody from '@/pages/startup/components/CourseDetailBody';
import { startupCourses } from '@/mocks/startupCourses';

export default function StartupCourseDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const index = startupCourses.findIndex((c) => c.slug === slug);
  const course = index >= 0 ? startupCourses[index] : undefined;

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [slug]);

  useEffect(() => {
    if (course) {
      document.title = `드림토피아 | 창업교육 - ${course.title}`;
    }
  }, [course]);

  if (!course) {
    return (
      <div className="min-h-screen bg-background-50">
        <Navbar />
        <main className="w-full px-4 md:px-10 lg:px-20 py-24 md:py-32 text-center">
          <span className="inline-flex w-16 h-16 items-center justify-center rounded-2xl bg-primary-50 text-primary-600">
            <i className="ri-file-search-line text-3xl"></i>
          </span>
          <h1 className="mt-6 font-heading font-extrabold text-2xl md:text-3xl text-foreground-950">
            과정을 찾을 수 없습니다
          </h1>
          <p className="mt-3 text-sm md:text-base text-foreground-600">
            주소가 변경되었거나 삭제된 과정입니다. 창업교육 목록에서 다시 확인해 주세요.
          </p>
          <a
            href="/startup"
            className="mt-7 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary-500 text-background-50 text-sm font-semibold shadow-lg shadow-primary-500/25 hover:bg-primary-600 whitespace-nowrap cursor-pointer"
          >
            <i className="ri-arrow-left-line"></i> 창업교육 목록으로
          </a>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <StartupCourseDetailBody course={course} index={index} />
      <Footer />
    </div>
  );
}