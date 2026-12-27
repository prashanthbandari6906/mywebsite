import { useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { Plus } from 'lucide-react';
import {
  FAQ_ITEMS,
  LETTER_PARAGRAPHS,
  SITE,
  START_STEPS,
  WITH_LINES,
  WITHOUT_LINES,
} from '../data/site';
import { LogoMark, MediaPanel } from './MediaPanel';
import {
  FilmGrainOverlay,
  MagneticLink,
  MaskLine,
  SectionReveal,
  STUDIO_EASE,
} from './MotionPrimitives';

export function BeforeAfterSection() {
  const [view, setView] = useState<'without' | 'with'>('without');
  const shouldReduceMotion = useReducedMotion();

  const isWith = view === 'with';

  return (
    <section
      data-surface="cream"
      className="border-b border-[#14121A]/12 bg-[#F6F1E7] py-16 sm:py-24 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start gap-7 md:flex-row md:items-end md:justify-between">
          <div>
            <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#14121A] sm:text-[60px] lg:text-[72px]">
              <MaskLine>Your evening,</MaskLine>
              <MaskLine delay={0.08}>side by side</MaskLine>
            </h2>
          </div>

          {/* Two-position switch */}
          <div
            role="tablist"
            aria-label="Compare evenings"
            className="inline-flex w-full rounded-full border border-[#14121A]/12 bg-[#F6F1E7] p-1 sm:w-auto"
          >
            <button
              type="button"
              role="tab"
              aria-selected={!isWith}
              onClick={() => setView('without')}
              className={`min-h-[42px] flex-1 rounded-full px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C98A2E] sm:flex-none sm:px-5 sm:text-[14px] ${
                !isWith
                  ? 'bg-[#14121A] text-[#F6F1E7]'
                  : 'text-[#14121A]/70 hover:text-[#14121A]'
              }`}
            >
              Without {SITE.businessName}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={isWith}
              onClick={() => setView('with')}
              className={`min-h-[42px] flex-1 rounded-full px-3 py-2 text-[13px] font-semibold whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C98A2E] sm:flex-none sm:px-5 sm:text-[14px] ${
                isWith
                  ? 'bg-[#C98A2E] text-[#14121A]'
                  : 'text-[#14121A]/70 hover:text-[#14121A]'
              }`}
            >
              With {SITE.businessName}
            </button>
          </div>
        </div>

        {/* Stacked crossfade grid: both lists share exact space, zero empty moment */}
        <div className="mt-12 grid border-t border-[#14121A]/12">
          <motion.ul
            aria-hidden={isWith}
            animate={
              shouldReduceMotion
                ? { opacity: isWith ? 0 : 1 }
                : { opacity: isWith ? 0 : 1, y: isWith ? -10 : 0 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: STUDIO_EASE }}
            className={`col-start-1 row-start-1 divide-y divide-[#14121A]/12 ${
              isWith ? 'pointer-events-none' : ''
            }`}
          >
            {WITHOUT_LINES.map((line) => (
              <li
                key={line}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-7"
              >
                <p className="max-w-[58ch] text-[18px] leading-[1.6] text-[#14121A]/85 sm:text-[20px]">
                  {line}
                </p>
              </li>
            ))}
          </motion.ul>

          <motion.ul
            aria-hidden={!isWith}
            animate={
              shouldReduceMotion
                ? { opacity: isWith ? 1 : 0 }
                : { opacity: isWith ? 1 : 0, y: isWith ? 0 : 10 }
            }
            transition={{ duration: shouldReduceMotion ? 0 : 0.45, ease: STUDIO_EASE }}
            className={`col-start-1 row-start-1 divide-y divide-[#14121A]/12 ${
              !isWith ? 'pointer-events-none' : ''
            }`}
          >
            {WITH_LINES.map((line) => (
              <li
                key={line}
                className="flex flex-col gap-2 py-6 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8 sm:py-7"
              >
                <p className="max-w-[58ch] text-[18px] leading-[1.6] text-[#14121A] sm:text-[20px]">
                  {line}
                </p>
              </li>
            ))}
          </motion.ul>
        </div>
      </div>
    </section>
  );
}

export function HowWeStartSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.72', 'end 0.55'],
  });

  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section
      id="how-we-start"
      data-surface="cream"
      className="border-b border-[#14121A]/12 bg-[#F6F1E7] py-16 sm:py-24 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[1040px] px-5 sm:px-8 lg:px-12">
        <div className="mb-12 sm:mb-16">
          <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#14121A] sm:text-[60px] lg:text-[72px]">
            <MaskLine>How we start</MaskLine>
          </h2>
        </div>

        <div ref={trackRef} className="relative pl-10 sm:pl-14">
          {/* Background thin vertical hairline */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-[#14121A]/15 sm:left-[15px]"
          />

          {/* Scroll-filled Cinema Amber vertical line */}
          <motion.div
            aria-hidden="true"
            style={{
              scaleY: shouldReduceMotion ? 1 : lineScale,
              transformOrigin: 'top center',
            }}
            className="absolute top-2 bottom-2 left-[11px] w-[2px] -translate-x-[0.5px] bg-[#C98A2E] sm:left-[15px]"
          />

          <ol className="space-y-12 sm:space-y-16">
            {START_STEPS.map((step, index) => (
              <li key={step.number} className="relative">
                {/* Small numbered marker */}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-10 flex h-6 w-6 items-center justify-center rounded-full border border-[#14121A]/20 bg-[#F6F1E7] text-[12px] font-semibold tabular-nums text-[#14121A] sm:-left-14 sm:h-8 sm:w-8 sm:text-[13px]"
                >
                  {step.number}
                </span>

                <SectionReveal delay={index * 0.08}>
                  <h3 className="font-serif text-[32px] leading-[1.08] tracking-[-0.01em] text-[#14121A] sm:text-[40px]">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[58ch] text-[17px] leading-[1.6] text-[#14121A]/80 sm:text-[18px]">
                    {step.description}
                  </p>

                  {step.showPrice && (
                    <div className="mt-7 border-t border-[#14121A]/12 pt-5">
                      <p className="font-serif text-[28px] leading-[1.15] text-[#14121A] sm:text-[34px]">
                        {SITE.price}
                      </p>
                    </div>
                  )}
                </SectionReveal>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section
      id="about"
      data-surface="cream"
      className="border-b border-[#14121A]/12 bg-[#F6F1E7] py-16 sm:py-24 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[820px] px-5 sm:px-8 lg:px-12">
        <SectionReveal>
          <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center sm:gap-7">
            <div className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-full border border-[#14121A]/12 sm:h-[104px] sm:w-[104px]">
              <MediaPanel
                src="/me.jpg"
                alt={SITE.ownerName}
                fallbackLabel={SITE.initials}
                className="h-full w-full"
                labelClassName="text-[44px] sm:text-[52px]"
                objectPosition="object-top"
              />
            </div>

            <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#14121A] text-balance sm:text-[56px] lg:text-[64px]">
              A note from {SITE.ownerName}
            </h2>
          </div>

          <div className="mt-10 max-w-[60ch] space-y-6 text-[19px] leading-[1.68] text-[#14121A]/90 sm:mt-12 sm:text-[21px]">
            {LETTER_PARAGRAPHS.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10">
            <p className="font-script text-[52px] leading-none text-[#14121A] sm:text-[60px]">
              {SITE.firstName}
            </p>
            <div className="mt-6">
              <a
                href={SITE.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center border-b border-[#14121A]/40 pb-0.5 text-[16px] font-medium text-[#14121A] transition-colors duration-200 hover:border-[#14121A] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E]"
              >
                Book a 20 minute call with {SITE.firstName}
              </a>
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

export function QuestionsSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      data-surface="cream"
      className="bg-[#F6F1E7] py-16 sm:py-24 lg:py-[120px]"
    >
      <div className="mx-auto max-w-[920px] px-5 sm:px-8 lg:px-12">
        <div className="mb-10 sm:mb-14">
          <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#14121A] sm:text-[60px] lg:text-[72px]">
            <MaskLine>Questions</MaskLine>
          </h2>
        </div>

        <div className="border-t border-[#14121A]/12">
          {FAQ_ITEMS.map((item, index) => {
            const isOpen = openIndex === index;
            const panelId = `faq-panel-${index}`;
            const buttonId = `faq-button-${index}`;

            return (
              <div
                key={item.question}
                className="border-b border-[#14121A]/12"
              >
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E] sm:py-7"
                >
                  <span className="font-serif text-[26px] leading-[1.15] text-[#14121A] sm:text-[30px]">
                    {item.question}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{
                      duration: shouldReduceMotion ? 0 : 0.28,
                      ease: STUDIO_EASE,
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#14121A]/15 text-[#14121A]"
                  >
                    <Plus className="h-4 w-4" strokeWidth={1.75} />
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={buttonId}
                      initial={
                        shouldReduceMotion
                          ? undefined
                          : {
                              opacity: 0,
                              y: -6,
                              clipPath: 'inset(0% 0% 100% 0%)',
                            }
                      }
                      animate={{
                        opacity: 1,
                        y: 0,
                        clipPath: 'inset(0% 0% 0% 0%)',
                      }}
                      exit={
                        shouldReduceMotion
                          ? undefined
                          : {
                              opacity: 0,
                              y: -6,
                              clipPath: 'inset(0% 0% 100% 0%)',
                            }
                      }
                      transition={{
                        duration: shouldReduceMotion ? 0 : 0.36,
                        ease: STUDIO_EASE,
                      }}
                      className="pb-6 pr-8 sm:pb-7 sm:pr-14"
                    >
                      <p className="max-w-[62ch] text-[17px] leading-[1.6] text-[#14121A]/80 sm:text-[18px]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function FinalInvitationSection() {
  return (
    <section
      data-surface="ink"
      className="relative overflow-hidden bg-[#14121A] py-20 text-[#F6F1E7] sm:py-28 lg:py-[140px]"
      style={{
        backgroundImage:
          'radial-gradient(85% 90% at 50% 100%, rgba(43, 33, 64, 0.72) 0%, rgba(20, 18, 26, 0) 70%)',
      }}
    >
      <FilmGrainOverlay />

      <div className="relative z-10 mx-auto max-w-[1040px] px-5 text-center sm:px-8 lg:px-12">
        <h2 className="mx-auto max-w-[16ch] font-serif text-[46px] leading-[1.0] tracking-[-0.02em] text-[#F6F1E7] text-balance sm:text-[68px] lg:text-[84px]">
          <MaskLine>Let&apos;s give your</MaskLine>
          <MaskLine delay={0.08}>
            movie nights <em className="italic text-[#C98A2E]">back.</em>
          </MaskLine>
        </h2>

        <SectionReveal delay={0.2}>
          <div className="mt-9 flex justify-center sm:mt-11">
            <MagneticLink
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[54px] w-full max-w-[320px] items-center justify-center rounded-full bg-[#C98A2E] px-8 py-3.5 text-[16px] font-semibold whitespace-nowrap text-[#14121A] transition-opacity duration-200 hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F6F1E7] sm:w-auto sm:max-w-none"
            >
              Book a 20 minute call
            </MagneticLink>
          </div>

          <div className="mt-7 flex flex-col items-center justify-center gap-4 text-[16px] text-[#F6F1E7]/85 sm:flex-row sm:gap-8">
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[40px] inline-flex items-center border-b border-[#F6F1E7]/30 pb-0.5 transition-colors duration-200 hover:border-[#F6F1E7] hover:text-[#F6F1E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E]"
            >
              Message me on WhatsApp
            </a>
            <a
              href={SITE.emailUrl}
              className="min-h-[40px] inline-flex items-center border-b border-[#F6F1E7]/30 pb-0.5 transition-colors duration-200 hover:border-[#F6F1E7] hover:text-[#F6F1E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E]"
            >
              {SITE.email}
            </a>
          </div>
        </SectionReveal>
      </div>
    </section>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer
      data-surface="ink"
      className="relative overflow-hidden border-t border-[#F6F1E7]/12 bg-[#14121A] pt-12 pb-24 text-[#F6F1E7] md:pb-12"
    >
      <FilmGrainOverlay />

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex flex-col items-start gap-3">
            <a
              href="#top"
              aria-label={SITE.businessName}
              className="focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E]"
            >
              <LogoMark onInk size="md" />
            </a>
            <p className="text-[14px] text-[#F6F1E7]/70">{SITE.cityShort}</p>
          </div>

          <div className="flex flex-col items-start gap-3 text-[15px] text-[#F6F1E7]/85 sm:flex-row sm:flex-wrap sm:items-center sm:gap-7">
            <a
              href={SITE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F6F1E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E]"
            >
              Book a 20 minute call
            </a>
            <a
              href={SITE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap transition-colors hover:text-[#F6F1E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E]"
            >
              Message me on WhatsApp
            </a>
            <a
              href={SITE.emailUrl}
              className="break-all transition-colors hover:text-[#F6F1E7] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C98A2E] sm:break-normal"
            >
              {SITE.email}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-[#F6F1E7]/12 pt-6 text-[13px] text-[#F6F1E7]/60">
          © {year} {SITE.businessName}
        </div>
      </div>
    </footer>
  );
}
