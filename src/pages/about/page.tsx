import { useEffect } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import PageHero from '@/components/feature/PageHero';
import InstructorGrid from '@/pages/instructors/components/InstructorGrid';
import AboutStory from './components/AboutStory';
import AboutHistory from './components/AboutHistory';
import InstructorIntro from './components/InstructorIntro';

export default function About() {
  useEffect(() => {
    document.title = '드림토피아 | 기업소개 · 강사소개';
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <div id="company" className="scroll-mt-24">
          <PageHero
            category="기업소개"
            badgeIcon="ri-seedling-line"
            badgeText="About Dreamtopia · Since 2011"
            titleLead="사람의 가능성을 키우는"
            titleAccent="교육컨설팅 파트너"
            description="학생의 진로부터 기업의 인재개발까지, 생애 전 주기에 걸친 교육을 설계하고 운영합니다. 현장의 언어로 가르치고 결과로 증명하는 교육을 지향합니다."
            actions={[
              { label: '교육 과정 보기', href: '/#programs', icon: 'ri-arrow-down-line', primary: true },
              { label: '상담 문의', href: '/#contact', icon: 'ri-chat-3-line' },
            ]}
          />
        </div>
        <AboutStory />
        <AboutHistory />

        <section id="instructors" className="w-full scroll-mt-24">
          <InstructorIntro />
          <InstructorGrid />
          <div className="w-full px-4 pb-16 md:px-10 md:pb-20 lg:px-20">
            <div className="flex flex-col justify-between gap-6 rounded-[2rem] bg-gradient-to-r from-primary-600 to-secondary-500 p-8 text-background-50 shadow-xl shadow-primary-900/15 md:flex-row md:items-center md:p-14">
              <div>
                <h2 className="font-heading text-2xl font-extrabold md:text-4xl">교육에 맞는 강사가 필요하신가요?</h2>
                <p className="mt-3 text-primary-100">교육 목적과 대상에 맞는 강사를 추천해 드립니다.</p>
              </div>
              <a
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-background-50 px-8 py-4 font-bold text-primary-700 cursor-pointer"
              >
                <i className="ri-mail-line"></i>강사 섭외 문의
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}