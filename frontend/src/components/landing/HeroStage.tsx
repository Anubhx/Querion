'use client';

import Link from 'next/link';
import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { BraidedEnergyCanvas } from './BraidedEnergyCanvas';
import { Navbar } from './Navbar';
import { primaryButton } from './cta';

export function HeroStage() {
  const ref = useRef<HTMLElement>(null);
  const calm = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const rise = useTransform(scrollYProgress, [0, 1], ['18%', '0%']);

  return (
    <section ref={ref} aria-label="What Querion does" className="relative flex min-h-[max(100svh,38rem)] flex-col overflow-hidden bg-[#040714]">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_45%,#10245f_0%,#091128_45%,#040714_100%)]" />
      <BraidedEnergyCanvas className="absolute inset-0 size-full opacity-60 sm:opacity-100" />
      <Navbar />

      <div className="relative z-10 grid flex-1 content-start gap-10 px-5 pt-[8svh] sm:px-8 lg:grid-cols-[minmax(0,24rem)_1fr_minmax(0,21rem)] lg:content-center lg:pt-0">
        <p className="indent-10 text-[clamp(1.05rem,1.5vw,1.35rem)] leading-relaxed text-white/90 [text-shadow:0_1px_12px_#040714]">
          Querion turns a question like “who spent the most this month” into SQL, runs it, and shows you the query next to the answer.
        </p>
        <div className="lg:col-start-3 lg:self-end">
          <p className="text-[14px] leading-relaxed text-white/80 [text-shadow:0_1px_12px_#040714]">
            Read the SQL before you trust the number. Then view it as a table, a chart or raw JSON.
          </p>
          <Link href="/sign-up" className={`${primaryButton} mt-5 w-full`}>Get started free</Link>
        </div>
      </div>

      <motion.p
        aria-hidden="true"
        style={calm ? undefined : { y: rise }}
        className="pointer-events-none relative z-10 -mb-[0.2em] select-none whitespace-nowrap bg-gradient-to-b from-[#E8EEF8] via-[#C4D2EA] to-[#8FA4C7]/20 bg-clip-text text-center font-display text-[27vw] font-light leading-[0.9] tracking-[-0.045em] text-transparent"
      >
        Querion
      </motion.p>
    </section>
  );
}
