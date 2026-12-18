import Navbar from '@/components/feature/Navbar';
import Hero from './components/Hero';
import ProgramBanners from './components/ProgramBanners';
import AboutStats from './components/AboutStats';
import ContactSection from './components/ContactSection';
import Footer from '@/components/feature/Footer';

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <ProgramBanners />
        <AboutStats />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}