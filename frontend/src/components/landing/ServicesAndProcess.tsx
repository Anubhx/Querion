'use client';

import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

const FEATURES = [
  ['Plain-English questions', 'Llama 3.3 70B, running on Groq, writes the PostgreSQL query for you.'],
  ['The query stays visible', 'Every answer comes with the SQL that produced it, so you can check it.'],
  ['Table, chart or JSON', 'Switch views on the same result, or export it as a CSV file.'],
  ['History in your browser', 'Past questions are kept on your device, ready to run again.'],
];

const STEPS = [
  ['You ask', 'Type the question the way you would say it to a colleague.'],
  ['A model writes SQL', 'It is given the table names and columns, and asked for a query only.'],
  ['The query is checked', 'It must be a single SELECT with no write commands. A row limit is added.'],
  ['You see the answer', 'The query runs with a time limit and comes back with its SQL.'],
];

const REFUSED = ['DROP', 'DELETE', 'UPDATE', 'INSERT', 'ALTER', 'TRUNCATE', 'CREATE', 'GRANT'];
const title = 'font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.02em]';

function Reveal({ children, delay = 0, className }: { children: ReactNode; delay?: number; className?: string }) {
  const calm = useReducedMotion();
  return (
    <motion.li
      className={className}
      initial={calm ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.5, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.li>
  );
}

export function ServicesAndProcess() {
  return (
    <div className="bg-[#091128] text-white">
      <section id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <h2 id="features-title" className={title}>What you get</h2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {FEATURES.map(([name, text], i) => (
            <Reveal key={name} delay={(i % 2) * 0.08} className="rounded-2xl border border-white/[0.09] bg-[#040714] p-7 transition-colors hover:border-[#38BDF8]/60">
              <h3 className="text-xl font-semibold">{name}</h3>
              <p className="mt-2 max-w-[36ch] leading-relaxed text-white/70">{text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="how" aria-labelledby="how-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <h2 id="how-title" className={title}>From question to answer</h2>
        <ol className="mt-12">
          {STEPS.map(([name, text]) => (
            <Reveal key={name} className="grid gap-2 border-t border-white/10 py-7 md:grid-cols-2">
              <h3 className="font-display text-2xl font-light sm:text-3xl">{name}</h3>
              <p className="max-w-[40ch] leading-relaxed text-white/70">{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="safety" aria-labelledby="safety-title" className="mx-auto max-w-6xl px-5 py-24 sm:px-8">
        <h2 id="safety-title" className={title}>What it refuses to run</h2>
        <ul className="mt-10 flex flex-wrap gap-x-8 gap-y-3 font-display text-[clamp(2rem,6vw,4.5rem)] font-light text-white/45">
          {REFUSED.map((word) => <li key={word} className="line-through decoration-[#E5A9E8] decoration-2">{word}</li>)}
        </ul>
        <p className="mt-8 max-w-xl leading-relaxed text-white/70">
          The query text is checked, then run in a read-only transaction. On real data, also connect with a database user that can only read.
        </p>
      </section>
    </div>
  );
}
