import CustomCursor from '@/components/CustomCursor';
import Navbar from '@/components/Navbar';
import HeroCanvas from '@/components/HeroCanvas';
import About from '@/components/About';
import Collections from '@/components/Collections';
import Founders from '@/components/Founders';
import Craftsmanship from '@/components/Craftsmanship';
import GlobalPresence from '@/components/GlobalPresence';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';
import GoldenThread from '@/components/GoldenThread';
import LenisProvider from '@/components/LenisProvider';

export default function Home() {
  return (
    <LenisProvider>
      {/* Noise Texture Overlay for visual excellence */}
      <div className="noise-overlay" />
      
      {/* Custom Cursor follower */}
      <CustomCursor />
      
      {/* Fixed Luxury Navigation */}
      <Navbar />
      
      {/* The 3D golden thread flowing across the layout */}
      <GoldenThread />
      
      {/* The main sections */}
      <main>
        <section id="hero">
          <HeroCanvas />
        </section>
        
        <About />
        
        <Collections />
        
        <Founders />
        
        <Craftsmanship />
        
        <GlobalPresence />
        
        <Contact />
      </main>
      
      <Footer />
    </LenisProvider>
  );
}

