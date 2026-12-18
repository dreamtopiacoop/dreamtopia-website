import { useEffect } from 'react';
import Navbar from '@/components/feature/Navbar';
import Footer from '@/components/feature/Footer';
import TmHero from '@/pages/traditional-market/components/TmHero';
import TmBackground from '@/pages/traditional-market/components/TmBackground';
import TmCoreStrategy from '@/pages/traditional-market/components/TmCoreStrategy';
import TmPrograms from '@/pages/traditional-market/components/TmPrograms';
import TmStrengths from '@/pages/traditional-market/components/TmStrengths';
import TmProcess from '@/pages/traditional-market/components/TmProcess';
import TmEffect from '@/pages/traditional-market/components/TmEffect';
import TmConsult from '@/pages/traditional-market/components/TmConsult';

export default function TraditionalMarket() {
  useEffect(() => {
    document.title = '드림토피아 | 전통시장활성화 사업 - 친절시장 만들기·상인 교육·현장 컨설팅';
  }, []);

  return (
    <div className="min-h-screen bg-background-50">
      <Navbar />
      <main>
        <TmHero />
        <TmBackground />
        <TmCoreStrategy />
        <TmPrograms />
        <TmStrengths />
        <TmProcess />
        <TmEffect />
        <TmConsult />
      </main>
      <Footer />
    </div>
  );
}