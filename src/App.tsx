import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Footer from './components/Footer';
import BackgroundGlow from './components/BackgroundGlow';

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isIntroLoaded, setIsIntroLoaded] = useState(false);

  // Segmented intersection observer implementation for smooth scroll highlighted sections
  useEffect(() => {
    const sections = ['home', 'about', 'skills', 'projects', 'contact'];
    
    const handleScroll = () => {
      // Offset position to trigger section activation when scrolled roughly to 1/3 height
      const scrollPos = window.scrollY + window.innerHeight / 3;
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    // Trigger on load for pre-scrolled tabs
    handleScroll();
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Soft cinematic enter layout loading timeline
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsIntroLoaded(true);
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#050212] selection:bg-brand-cyan/20 selection:text-white">
      {/* Immersive Mesh, Grain and Grid Shader Background */}
      <BackgroundGlow />

      <AnimatePresence>
        {isIntroLoaded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            className="relative z-10 flex flex-col min-h-screen"
          >
            {/* Nav Pill Floating Tracker */}
            <Navbar activeSection={activeSection} />

            {/* Structured Page layout segments */}
            <main className="flex-grow w-full">
              {/* Home/Hero visual showcase */}
              <Hero />

              {/* 01 / Creative Philosophy and bio narrative */}
              <About />

              {/* 02 / Specialties grid containing restricted skills cards */}
              <Skills />

              {/* 03 / Bento portfolio grids and Behance attachments */}
              <Projects />

              {/* 04 / Inquire response box form with focus glowing fields */}
              <Contact />
            </main>

            {/* Minimal footer layout and thin glowing divider */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
