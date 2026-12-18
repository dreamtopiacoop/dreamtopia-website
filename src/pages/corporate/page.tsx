import { useEffect } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import CourseHero from '@/components/feature/CourseHero';
import CourseShowcase from '@/components/feature/CourseShowcase';
import CourseProcess from '@/components/feature/CourseProcess';
import CorporateStrategy from '@/pages/corporate/components/CorporateStrategy';
import { corporateProcess } from '@/mocks/corporateCourses';
import { corporateShowcase } from '@/mocks/corporateShowcase';

export default function Corporate() {
  useEffect(() => {
    document.title = '드림토피아 | 기업교육 6개 과정 - 직무·법정의무·근로자 지원';
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <CourseHero
          category="기업교육"
          badgeIcon="ri-building-2-line"
          badgeText="Corporate Training · 6개 과정"
          titleLead="조직의 성장을 설계하는"
          titleAccent="기업교육 프로그램"
          description="서비스 직무 기본교육부터 일 학습 병행제, 사업주 훈련, 근로자 지원(EAP), 법정의무교육까지. 기업의 상황에 맞춰 필요한 교육만 골라 설계합니다."
        />
        <CorporateStrategy />
        <CourseShowcase
          label="COURSE LIST"
          heading="기업교육 6개 과정"
          description="서비스 직무 기본교육부터 일 학습 병행제, 사업주 훈련, 근로자 지원(EAP), 스트레스 클리닉, 법정의무교육까지 6개 과정을 과정별로 확인하실 수 있습니다. 교육 대상과 시간은 기업 요청에 따라 조정 가능합니다."
          programs={corporateShowcase}
        />
        <CourseProcess
          steps={corporateProcess}
          ctaTitle="기업 맞춤 교육, 어떻게 시작할까요?"
          ctaText="교육 대상과 목적만 알려주시면 컨설턴트가 과정을 제안해 드립니다."
        />
      </main>
      <Footer />
    </div>
  );
}