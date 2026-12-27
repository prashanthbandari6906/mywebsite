import { useRef } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from 'motion/react';
import { SITE } from '../data/site';
import { MediaPanel } from './MediaPanel';
import {
  ClipReveal,
  FilmGrainOverlay,
  MagneticLink,
  MaskLine,
  SectionReveal,
} from './MotionPrimitives';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Arch image moves slightly slower than the page
  const archY = useTransform(scrollYProgress, [0, 1], [0, 56]);

  return (
    <section
      id="top"
      ref={sectionRef}
      data-surface="cream"
      className="relative bg-[#F6F1E7] pt-[92px] pb-16 sm:pt-[116px] sm:pb-24 lg:min-h-[92vh] lg:pt-[128px] lg:pb-[120px] flex items-center"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: words (below arch on phone) */}
          <div className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7">
            <SectionReveal immediate delay={0.05}>
              <p className="mb-5 text-[15px] font-medium leading-[1.5] text-[#14121A]/75 sm:mb-6">
                {SITE.heroKicker}
              </p>
            </SectionReveal>

            <h1 className="font-serif text-[46px] font-normal leading-[0.98] tracking-[-0.02em] text-[#14121A] text-balance sm:text-[64px] lg:text-[78px] xl:text-[88px]">
              <MaskLine immediate delay={0.1}>
                {SITE.promiseBefore}
                <em className="italic text-[#C98A2E]">{SITE.promiseItalic}</em>
              </MaskLine>
              <MaskLine immediate delay={0.2}>
                {SITE.promiseAfter.trim()}
              </MaskLine>
            </h1>

            <SectionReveal immediate delay={0.3}>
              <p className="mt-6 max-w-[54ch] text-[17px] leading-[1.6] text-[#14121A]/80 sm:mt-7 sm:text-[18px]">
                {SITE.heroSubline}
              </p>
            </SectionReveal>

            <SectionReveal immediate delay={0.4} className="w-full">
              <div className="mt-8 flex flex-col items-start gap-4 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-6">
                <MagneticLink
                  href={SITE.bookingUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center rounded-full bg-[#C98A2E] px-7 py-3.5 text-[15px] font-semibold whitespace-nowrap text-[#14121A] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14121A] sm:w-auto"
                >
                  Book a 20 minute call
                </MagneticLink>

                <a
                  href={SITE.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center border-b border-[#14121A]/35 pb-0.5 text-[15px] font-medium whitespace-nowrap text-[#14121A] transition-colors duration-200 hover:border-[#14121A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E]"
                >
                  Message me on WhatsApp
                </a>
              </div>
            </SectionReveal>
          </div>

          {/* Right column: tall arch portrait (above words on phone) */}
          <div className="order-1 lg:order-2 lg:col-span-5">
            <motion.div
              style={shouldReduceMotion ? undefined : { y: archY }}
              className="relative mx-auto w-full max-w-[340px] sm:max-w-[400px] lg:ml-auto lg:mr-0 lg:max-w-[440px]"
            >
              <ClipReveal immediate delay={0.18}>
                <div className="overflow-hidden rounded-t-full border border-[#14121A]/12 bg-[#14121A]">
                  <MediaPanel
                    src="/me.jpg"
                    alt={`${SITE.ownerName}, founder of ${SITE.businessName}`}
                    fallbackLabel={SITE.initials}
                    className="aspect-[3/4] w-full"
                    labelClassName="text-[120px] sm:text-[152px] lg:text-[168px]"
                    objectPosition="object-top"
                  />
                </div>
              </ClipReveal>

              {/* Floating attribution card on bottom corner */}
              <SectionReveal
                immediate
                delay={0.45}
                className="relative z-20 -mt-7 ml-3 mr-3 sm:absolute sm:bottom-5 sm:left-[-24px] sm:m-0 sm:max-w-[270px]"
              >
                <div className="rounded-[20px] border border-[#14121A]/12 bg-[#F6F1E7] px-5 py-3.5 text-[14px] leading-[1.45] text-[#14121A]">
                  <span className="font-semibold">{SITE.ownerName}</span>,
                  founder of {SITE.businessName}
                </div>
              </SectionReveal>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

interface WordTokenProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
}

function WordToken({ word, progress, range }: WordTokenProps) {
  const opacity = useTransform(progress, range, [0.22, 1]);
  return (
    <motion.span style={{ opacity }} className="inline-block mr-[0.26em]">
      {word}
    </motion.span>
  );
}

export function ProblemSection() {
  const ref = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.8', 'end 0.45'],
  });

  const words = SITE.problemSentence.split(' ');

  return (
    <section
      ref={ref}
      data-surface="ink"
      className="relative overflow-hidden bg-[#14121A] py-20 text-[#F6F1E7] sm:py-28 lg:py-[156px]"
      style={{
        backgroundImage:
          'radial-gradient(90% 80% at 85% 20%, rgba(43, 33, 64, 0.55) 0%, rgba(20, 18, 26, 0) 70%)',
      }}
    >
      <FilmGrainOverlay />

      <div className="relative z-10 mx-auto max-w-[1160px] px-5 sm:px-8 lg:px-12">
        <p className="font-serif text-[34px] leading-[1.12] tracking-[-0.01em] text-[#F6F1E7] sm:text-[48px] lg:text-[64px] xl:text-[72px]">
          {shouldReduceMotion
            ? SITE.problemSentence
            : words.map((word, index) => {
                const start = (index / words.length) * 0.85;
                const end = Math.min(1, start + 0.18);
                return (
                  <WordToken
                    key={`${word}-${index}`}
                    word={word}
                    progress={scrollYProgress}
                    range={[start, end]}
                  />
                );
              })}
        </p>
      </div>
    </section>
  );
}
