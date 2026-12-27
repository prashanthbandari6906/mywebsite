import { useEffect, useState } from 'react';
import {
  MotionConfig,
  AnimatePresence,
  motion,
  useReducedMotion,
} from 'motion/react';
import { Header } from './components/Header';
import { HeroSection, ProblemSection } from './components/HeroAndProblem';
import { WhatIDoSection } from './components/WhatIDo';
import {
  AboutSection,
  BeforeAfterSection,
  FinalInvitationSection,
  Footer,
  HowWeStartSection,
  QuestionsSection,
} from './components/StorySections';
import { STUDIO_EASE } from './components/MotionPrimitives';
import { SITE } from './data/site';

function MobileStickyBar() {
  const [visible, setVisible] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const onScroll = () => {
      const hero = document.getElementById('top');
      if (!hero) {
        setVisible(window.scrollY > 480);
        return;
      }
      const rect = hero.getBoundingClientRect();
      setVisible(rect.bottom <= 60);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={shouldReduceMotion ? undefined : { y: '100%', opacity: 0 }}
          animate={{ y: '0%', opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { y: '100%', opacity: 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.28, ease: STUDIO_EASE }}
          className="fixed right-0 bottom-0 left-0 z-40 border-t border-[#14121A]/12 bg-[#F6F1E7] px-4 py-1.5 md:hidden"
        >
          <a
            href={SITE.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] w-full items-center justify-center rounded-full bg-[#C98A2E] px-5 py-2 text-[14px] font-semibold whitespace-nowrap text-[#14121A] active:scale-[0.98]"
          >
            Book a 20 minute call
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F1E7] text-[#14121A]">
        <Header />
        <main>
          <HeroSection />
          <ProblemSection />
          <WhatIDoSection />
          <BeforeAfterSection />
          <HowWeStartSection />
          <AboutSection />
          <QuestionsSection />
          <FinalInvitationSection />
        </main>
        <Footer />
        <MobileStickyBar />
      </div>
    </MotionConfig>
  );
}
