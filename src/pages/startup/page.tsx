import { useEffect } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import CourseHero from '@/components/feature/CourseHero';
import CourseShowcase from '@/components/feature/CourseShowcase';
import CourseProcess from '@/components/feature/CourseProcess';
import { startupProcess } from '@/mocks/startupCourses';
import { startupShowcase } from '@/mocks/startupShowcase';

export default function Startup() {
  useEffect(() => {
    document.title = '드림토피아 | 창업교육 - Start-up Camp·30시간·48시간 아카데미';
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <CourseHero
          category="창업교육"
          badgeIcon="ri-rocket-2-line"
          badgeText="Start-up Training · 5개 과정"
          titleLead="아이디어에서 사업화까지"
          titleAccent="창업교육 프로그램"
          description="대학생 창업 캠프부터 30시간 실전 과정, 48시간 창업 아카데미까지. 예비·초기 창업자가 실제로 사업을 시작할 수 있도록 단계별로 함께합니다."
        />
        <CourseShowcase
          label="COURSE LIST"
          heading="창업교육 5개 과정"
          description="대학생 창업 캠프부터 30시간 실전 과정, 맞춤형 창업교육, 48시간 창업 아카데미, 모듈별 커리큘럼까지 5개 과정을 확인하실 수 있습니다. 교육 시간과 커리큘럼은 창업 단계에 따라 조정됩니다."
          programs={startupShowcase}
        />
        <CourseProcess
          steps={startupProcess}
          ctaTitle="창업, 어디서부터 준비해야 할까요?"
          ctaText="창업 단계와 아이디어만 알려주시면 맞는 과정과 일정을 제안해 드립니다."
        />
      </main>
      <Footer />
    </div>
  );
}