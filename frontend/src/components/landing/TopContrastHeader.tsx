'use client';

import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';
import { Mark } from './Mark';

/** The white plane: what this is, and the one limit that makes it safe to try. */
export function TopContrastHeader() {
  const ref = useRef<HTMLElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const y = useTransform(progress, [0, 1], ['0%', '14%']);

  return (
    <header ref={ref} className="relative flex min-h-[78svh] flex-col overflow-hidden bg-white text-[#0B0D12]">
      <div className="px-5 pt-5 sm:px-8 sm:pt-7">
        <Mark className="size-9" />
      </div>
      <div className="px-5 pt-10 sm:px-8 sm:pt-14">
        <h1 className="max-w-[14ch] font-display text-[clamp(2.25rem,6vw,5rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
          Ask your database in plain English
        </h1>
      </div>
      <div className="mt-auto flex flex-col items-end pt-8">
        <p className="max-w-[30ch] px-5 text-right text-[15px] leading-relaxed text-[#3A4156] sm:px-8">
          The most rows one question can bring back. Querion only reads, and stops any query after 5 seconds.
        </p>
        <motion.p
          style={calm ? undefined : { y }}
          className="-mb-[0.14em] -mr-[0.04em] mt-2 font-display text-[clamp(11rem,40vw,36rem)] font-semibold leading-[0.82] tracking-[-0.025em] tabular-nums"
        >
          100
        </motion.p>
      </div>
    </header>
  );
}
