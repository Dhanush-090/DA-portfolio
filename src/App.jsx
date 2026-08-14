import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import EducationLeadership from './components/EducationLeadership';
import Projects from './components/Projects';
import Experience from './components/Experience';

import Contact from './components/Contact';
import CurrentlyExploring from './components/CurrentlyExploring';
import Footer from './components/Footer';
import ScrollProgress from './components/ScrollProgress';
import CursorGlow from './components/CursorGlow';
import ParticleBackground from './components/ParticleBackground';

function LoadingScreen({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(onComplete, 2200);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[200] bg-dark-900 flex items-center justify-center"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="text-center">
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="text-5xl font-black mb-4"
        >
          <span className="gradient-text">DA</span>
          <span className="text-slate-600">.</span>
        </motion.div>
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          transition={{ delay: 0.5, duration: 1.2, ease: 'easeInOut' }}
          className="h-[2px] mx-auto rounded-full"
          style={{ background: 'linear-gradient(90deg, #f5c518, #d4a017)' }}
        />
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="text-slate-600 text-sm mt-4 font-mono"
        >
          Loading portfolio...
        </motion.p>
      </div>
    </motion.div>
  );
}

export default function App() {
  const [loading, setLoading] = useState(true);

  return (
    <div className="noise-bg relative">
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <>
          <CursorGlow />
          <ScrollProgress />
          <ParticleBackground />
          <Navbar />
          <main>
            <Hero />
            <About />
            <EducationLeadership />
            <Skills />
            <Projects />
            <Experience />
            <CurrentlyExploring />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </div>
  );
}
