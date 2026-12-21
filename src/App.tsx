import { useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Skillset } from './components/Skillset';

const SECTION_IDS = ['home', 'about', 'projects', 'workflow', 'experience', 'contact'];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 });

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      const vh = window.innerHeight;
      setIsScrolled(y > 32);
      setShowBackToTop(y > 620);

      const trigger = y + vh * 0.36;
      const current = SECTION_IDS.filter((id) => {
        const el = document.getElementById(id);
        return el && el.offsetTop <= trigger;
      }).pop();

      setActiveSection(current ?? 'home');
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="scroll-progress-bar" style={{ scaleX }} aria-hidden="true" />

      <Navbar activeSection={activeSection} isScrolled={isScrolled} />

      <main>
        <Hero />
        <About />
        <Projects />
        <Skillset />
        <Experience />
        <Contact />
      </main>

      <AnimatePresence>
        {showBackToTop && (
          <motion.a
            href="#home"
            className="back-to-top"
            aria-label="Back to top"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
          >
            <ArrowUp size={18} />
          </motion.a>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
