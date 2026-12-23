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
const title = 'font-display text-[clamp(1.9rem,3.8vw,2.75rem)] font-semibold leading-[1.15] tracking-tight';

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
    <div className="px-5 sm:px-8">
      <section id="features" aria-labelledby="features-title" className="mx-auto max-w-6xl py-20">
        <h2 id="features-title" className={title}>What you get</h2>
        <ul className="mt-12 grid gap-4 md:grid-cols-2">
          {FEATURES.map(([name, text], i) => (
            <Reveal key={name} delay={(i % 2) * 0.08} className="card rounded-xl p-7 transition-colors hover:border-cobalt">
              <h3 className="text-xl font-semibold">{name}</h3>
              <p className="mt-2 max-w-[36ch] leading-relaxed text-soft">{text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section id="how" aria-labelledby="how-title" className="mx-auto max-w-6xl border-t border-line py-20">
        <h2 id="how-title" className={title}>From question to answer</h2>
        <ol className="mt-12">
          {STEPS.map(([name, text]) => (
            <Reveal key={name} className="grid gap-2 border-t border-line py-6 md:grid-cols-2">
              <h3 className="font-display text-2xl font-semibold">{name}</h3>
              <p className="max-w-[40ch] leading-relaxed text-soft">{text}</p>
            </Reveal>
          ))}
        </ol>
      </section>

      <section id="safety" aria-labelledby="safety-title" className="mx-auto max-w-6xl border-t border-line py-20">
        <h2 id="safety-title" className={title}>What it refuses to run</h2>
        <ul className="mt-10 flex flex-wrap gap-3 font-code text-[15px]">
          {REFUSED.map((word) => <li key={word} className="card rounded-md px-4 py-2 text-soft line-through decoration-cobalt decoration-2">{word}</li>)}
        </ul>
        <p className="mt-8 max-w-xl leading-relaxed text-soft">
          The query text is checked, then run in a read-only transaction. On real data, also connect with a database user that can only read.
        </p>
      </section>
    </div>
  );
}
