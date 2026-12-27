import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'motion/react';
import { WORK_ITEMS, type WorkItem } from '../data/site';
import { MediaPanel } from './MediaPanel';
import { MaskLine } from './MotionPrimitives';

function WorkCard({
  item,
  className = '',
}: {
  item: WorkItem;
  className?: string;
}) {
  return (
    <article
      className={`flex flex-col overflow-hidden rounded-[28px] border border-[#14121A]/12 bg-[#F6F1E7] ${className}`}
    >
      {/* Top 60%: Work visual panel */}
      <div className="relative h-[58%] min-h-[210px] w-full overflow-hidden border-b border-[#14121A]/12 sm:min-h-[250px] lg:h-[60%]">
        <MediaPanel
          src={item.image}
          alt={item.alt}
          fallbackLabel={item.number}
          className="h-full w-full"
          labelClassName="text-[128px] sm:text-[160px] lg:text-[200px]"
        />
      </div>

      {/* Bottom 40%: Number, title, Today, With Bandari Picks */}
      <div className="flex flex-1 flex-col justify-between p-6 sm:p-7 lg:p-8">
        <div>
          <div className="flex items-baseline gap-4">
            <span className="font-sans text-[14px] font-semibold tabular-nums text-[#14121A]/55">
              {item.number}
            </span>
            <h3 className="font-serif text-[28px] leading-[1.08] tracking-[-0.01em] text-[#14121A] sm:text-[32px] lg:text-[36px]">
              {item.title}
            </h3>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 sm:mt-5 lg:grid-cols-2 lg:gap-6">
            <p className="text-[15px] leading-[1.55] text-[#14121A]/75 sm:text-[16px]">
              <span className="font-semibold text-[#14121A]">Today: </span>
              {item.today}
            </p>
            <p className="text-[15px] leading-[1.55] text-[#14121A] sm:text-[16px]">
              <span className="font-semibold text-[#14121A]">
                With Bandari Picks:{' '}
              </span>
              {item.withBrand}
            </p>
          </div>
        </div>
      </div>
    </article>
  );
}

export function WhatIDoSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [maxShift, setMaxShift] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (!trackRef.current || !viewportRef.current) return;
      const trackWidth = trackRef.current.scrollWidth;
      const viewportWidth = viewportRef.current.clientWidth;
      setMaxShift(Math.max(0, trackWidth - viewportWidth));
    };

    measure();
    window.addEventListener('resize', measure);
    const timer = window.setTimeout(measure, 150);
    return () => {
      window.removeEventListener('resize', measure);
      window.clearTimeout(timer);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);

  // Reduced motion: simple vertical stacked list
  if (shouldReduceMotion) {
    return (
      <section
        id="what-i-do"
        data-surface="cream"
        className="border-b border-[#14121A]/12 bg-[#F6F1E7] py-16 sm:py-24 lg:py-[120px]"
      >
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8 lg:px-12">
          <div className="mb-10 max-w-[68ch] lg:mb-14">
            <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#14121A] sm:text-[60px] lg:text-[72px]">
              What I set up
            </h2>
          </div>
          <div className="flex flex-col gap-8">
            {WORK_ITEMS.map((item) => (
              <WorkCard key={item.number} item={item} className="lg:h-[520px]" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="what-i-do"
      data-surface="cream"
      className="border-b border-[#14121A]/12 bg-[#F6F1E7]"
    >
      {/* Desktop pinned horizontal scroll */}
      <div
        ref={containerRef}
        className="relative hidden lg:block"
        style={{ height: '280vh' }}
      >
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pt-[76px]">
          <div className="mx-auto w-full max-w-[1320px] px-12">
            <div className="mb-8 flex items-end justify-between gap-8">
              <h2 className="font-serif text-[64px] leading-[1.0] tracking-[-0.02em] text-[#14121A] xl:text-[72px]">
                <MaskLine>What I set up</MaskLine>
              </h2>
              <p className="max-w-[34ch] pb-1 text-[16px] leading-[1.5] text-[#14121A]/70">
                Scroll down to look through each part of your setup.
              </p>
            </div>
          </div>

          <div ref={viewportRef} className="w-full overflow-hidden">
            <motion.div
              ref={trackRef}
              style={{ x }}
              className="flex w-max gap-8 pl-[max(3rem,calc((100vw-1320px)/2+3rem))] pr-[max(3rem,calc((100vw-1320px)/2+3rem))]"
            >
              {WORK_ITEMS.map((item) => (
                <WorkCard
                  key={item.number}
                  item={item}
                  className="h-[min(66vh,560px)] w-[min(68vw,900px)] shrink-0"
                />
              ))}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Mobile & tablet horizontal swipe deck (zero page overflow) */}
      <div className="py-16 sm:py-24 lg:hidden">
        <div className="mx-auto max-w-[1320px] px-5 sm:px-8">
          <div className="mb-8">
            <h2 className="font-serif text-[44px] leading-[1.0] tracking-[-0.02em] text-[#14121A] sm:text-[56px]">
              <MaskLine>What I set up</MaskLine>
            </h2>
            <p className="mt-3 text-[15px] text-[#14121A]/65">
              Swipe sideways to see each part.
            </p>
          </div>
        </div>

        <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-2 sm:gap-6 sm:px-8">
          {WORK_ITEMS.map((item) => (
            <WorkCard
              key={item.number}
              item={item}
              className="w-[86vw] max-w-[440px] shrink-0 snap-center sm:w-[74vw]"
            />
          ))}
        </div>
      </div>
    </section>
  );
}
