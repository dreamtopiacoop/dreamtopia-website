import { useEffect } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import CourseHero from '@/components/feature/CourseHero';
import CourseShowcase from '@/components/feature/CourseShowcase';
import CourseProcess from '@/components/feature/CourseProcess';
import StudentStrategy from '@/pages/student/components/StudentStrategy';
import { studentProcess } from '@/mocks/studentCourses';
import { studentShowcase } from '@/mocks/studentShowcase';

export default function Student() {
  useEffect(() => {
    document.title = '드림토피아 | 취업/학생 교육 - AFBC 전략·중·고등·성공취업·중장년 과정';
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <CourseHero
          category="취업/학생 교육"
          badgeIcon="ri-graduation-cap-line"
          badgeText="Career & Student Education · 5개 과정"
          titleLead="진로를 찾고, 내 일을 찾아가는"
          titleAccent="취업/학생 교육 프로그램"
          description="AFBC 전략 기반의 중·고등 진로·인성·비전·리더십 교육부터 성공취업, 공기업/대기업 NCS 채용, 대기업 맞춤형 취업, 중장년 재취업까지. 대상과 목표에 맞춰 현장에 맞는 방식으로 진행합니다."
        />
        <StudentStrategy />
        <CourseShowcase
          label="COURSE LIST"
          heading="취업/학생 교육 5개 과정"
          description="중·고등 진로·인성 교육부터 성공취업, NCS 기반 블라인드 채용, 대기업 맞춤형 취업, 중장년 재취업까지 5개 과정을 대상별로 확인하실 수 있습니다. 학교 학사 일정과 지원 전형에 맞춰 시간·커리큘럼을 조정합니다."
          programs={studentShowcase}
        />
        <CourseProcess
          steps={studentProcess}
          ctaTitle="우리 학교·기관에 맞는 교육이 필요하신가요?"
          ctaText="대상과 인원, 원하는 주제를 알려주시면 맞춤 프로그램을 제안해 드립니다."
        />
      </main>
      <Footer />
    </div>
  );
}