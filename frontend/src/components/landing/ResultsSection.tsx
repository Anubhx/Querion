'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import { SAMPLES } from './samples';

export function ResultsSection() {
  // The first sample is already on screen at the top, so start on the next one.
  const [picked, setPicked] = useState(1);
  const sample = SAMPLES[picked];
  const max = Math.max(...sample.rows.map(([, v]) => v));

  return (
    <section id="try" aria-labelledby="try-title" className="border-t border-line bg-band px-5 py-20 sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 id="try-title" className="font-display text-[clamp(1.9rem,3.8vw,2.75rem)] font-semibold leading-[1.15] tracking-tight">
          Pick a question, see the SQL
        </h2>
        <p className="mt-4 max-w-md text-soft">A preview with made-up numbers. In the app, Querion writes the query from your own words.</p>

        <div role="group" aria-label="Sample questions" className="mt-10 flex flex-wrap gap-3">
          {SAMPLES.map((s, i) => (
            <button
              key={s.question}
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className="min-h-11 rounded-md border border-line-strong bg-white px-4 text-left text-[15px] transition-colors hover:border-cobalt aria-pressed:border-cobalt aria-pressed:bg-cobalt aria-pressed:text-white"
            >
              {s.question}
            </button>
          ))}
        </div>

        <div className="card mt-5 grid overflow-hidden rounded-xl lg:grid-cols-2">
          <pre aria-label="Generated SQL" tabIndex={0} className="overflow-x-auto border-b border-line p-6 font-code text-[13px] leading-7 lg:border-b-0 lg:border-r">
            {sample.sql}
          </pre>
          <table className="w-full self-center">
            <caption className="sr-only">Sample result for: {sample.question}</caption>
            <thead className="sr-only">
              <tr>{sample.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
            </thead>
            <tbody>
              {sample.rows.map(([name, value], i) => (
                <tr key={`${picked}-${name}`} className="grid grid-cols-[6rem_1fr_4rem] items-center gap-3 px-6 py-3">
                  <th scope="row" className="text-left font-normal">{name}</th>
                  <td aria-hidden="true">
                    <motion.span
                      className="block h-2 origin-left rounded-sm bg-cobalt"
                      style={{ width: `${(value / max) * 100}%` }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </td>
                  <td className="text-right font-code text-[13px] tabular-nums">{value.toLocaleString('en-US')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
