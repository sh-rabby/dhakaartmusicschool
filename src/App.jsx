import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp, MessageCircle } from 'lucide-react';
import SeoHead from './components/SeoHead';
import TopUtilityBar from './components/TopUtilityBar';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import MarqueeRibbon from './components/MarqueeRibbon';
import Pillars from './components/Pillars';
import About from './components/About';
import Programs from './components/Programs';
import AdmissionSteps from './components/AdmissionSteps';
import Fees from './components/Fees';
import Schedule from './components/Schedule';
import Gallery from './components/Gallery';
import Team from './components/Team';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import AdmissionsForm from './components/AdmissionsForm';
import Footer from './components/Footer';
import { programsData, schoolInfo } from './data/data';

export default function App() {
  const [selectedProgram, setSelectedProgram] = useState(programsData.items[0].title);
  const [selectionVersion, setSelectionVersion] = useState(0);
  const [showBackToTop, setShowBackToTop] = useState(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setShowBackToTop(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectProgramAndScroll = useCallback((programTitle) => {
    setSelectedProgram(programTitle);
    setSelectionVersion((v) => v + 1);
    const admissionsSection = document.getElementById('admissions');
    if (admissionsSection) {
      admissionsSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const quickWhatsAppUrl = `https://wa.me/${schoolInfo.whatsappNumber}?text=${encodeURIComponent(
    `Assalamu Alaikum / Hello ${schoolInfo.name}! I would like information about admissions and class timings in Demra.`
  )}`;

  return (
    <MotionConfig reducedMotion="user">
      <SeoHead />
      {/* Subtle luxury scroll progress bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] z-50 origin-left bg-gradient-to-r from-[#E05A47] via-[#F59E0B] to-[#2563EB]"
      />

      <div className="min-h-screen flex flex-col bg-[#FFFBF5] text-[#14213D] overflow-x-clip">
        <TopUtilityBar />
        <Navbar />
        <main className="flex-1">
          <Hero />
          <MarqueeRibbon />
          <Pillars />
          <About />
          <Programs onReserveTrial={handleSelectProgramAndScroll} />
          <AdmissionSteps />
          <Fees onSelectPlan={handleSelectProgramAndScroll} />
          <Schedule />
          <Gallery />
          <Team />
          <Testimonials />
          <Faq />
          <AdmissionsForm
            selectedProgram={selectedProgram}
            onProgramChange={setSelectedProgram}
            selectionVersion={selectionVersion}
          />
        </main>
        <Footer />

        {/* Floating WhatsApp Concierge Pill (Bottom Left) */}
        <a
          href={quickWhatsAppUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with Dhaka Art & Music School on WhatsApp"
          className="fixed bottom-4 left-4 sm:bottom-5 sm:left-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0F766E] text-white text-xs sm:text-sm font-bold shadow-xl border border-white/25 hover:bg-[#0c5d57] hover:-translate-y-0.5 transition-all"
        >
          <MessageCircle className="w-4 h-4 shrink-0" />
          <span className="hidden sm:inline">WhatsApp Desk</span>
        </a>

        {/* Floating Back-to-Top Button (Bottom Right) */}
        <AnimatePresence>
          {showBackToTop && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 12, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.9 }}
              transition={{ duration: 0.2 }}
              onClick={scrollToTop}
              aria-label="Back to top"
              className="fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#14213D] text-[#FFFBF5] border border-white/20 shadow-xl flex items-center justify-center hover:bg-[#E05A47] hover:-translate-y-0.5 transition-all cursor-pointer"
            >
              <ArrowUp className="w-5 h-5" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
