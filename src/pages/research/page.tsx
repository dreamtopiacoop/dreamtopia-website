import { useEffect } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import CourseHero from '@/components/feature/CourseHero';
import CourseShowcase from '@/components/feature/CourseShowcase';
import CourseProcess from '@/components/feature/CourseProcess';
import { researchProcess } from '@/mocks/researchCourses';
import { researchShowcase } from '@/mocks/researchShowcase';

export default function Research() {
  useEffect(() => {
    document.title = '드림토피아 | 리서치 서비스 - 교육 니즈·조직문화·성과 분석 조사';
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <CourseHero
          category="리서치 서비스"
          badgeIcon="ri-file-search-line"
          badgeText="Research Service · 4개 과정"
          titleLead="데이터로 확인하는"
          titleAccent="교육 리서치 서비스"
          description="교육 니즈 진단부터 조직문화, 성과 분석, 정책 조사까지. 설문·인터뷰·통계 분석으로 의사결정에 필요한 근거를 제공합니다."
        />
        <CourseShowcase
          label="RESEARCH SERVICE"
          heading="리서치 서비스 4개 과정"
          description="교육 니즈 진단부터 조직문화, 교육 성과 분석, 정책·시장 조사까지 4개 조사 분야를 확인하실 수 있습니다. 조사 목적과 기간에 따라 프로젝트 단위로 진행됩니다."
          programs={researchShowcase}
        />
        <CourseProcess
          steps={researchProcess}
          ctaTitle="교육에 필요한 데이터, 어떻게 확인할까요?"
          ctaText="궁금한 과제와 목적을 알려주시면 맞는 조사 방법을 제안해 드립니다."
        />
      </main>
      <Footer />
    </div>
  );
}