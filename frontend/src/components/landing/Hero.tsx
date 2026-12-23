'use client';

import { motion, useReducedMotion } from 'motion/react';
import { primaryButton, secondaryButton } from './cta';
import { SAMPLES } from './samples';

const EXAMPLE = SAMPLES[0];

function GitHubIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-4" fill="currentColor" aria-hidden="true">
      <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38v-1.49c-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82a7.4 7.4 0 014 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48v2.2c0 .21.15.46.55.38A8.01 8.01 0 0016 8c0-4.42-3.58-8-8-8z" />
    </svg>
  );
}

export function Hero() {
  const calm = useReducedMotion();
  const step = (delay: number) => ({
    initial: calm ? false : { opacity: 0, y: 10 },
    animate: { opacity: 1, y: 0 },
    transition: { delay, duration: 0.4, ease: 'easeOut' as const },
  });

  return (
    <header className="px-5 pb-16 pt-28 sm:px-8 lg:pb-20 lg:pt-32">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <h1 className="font-display text-[clamp(2.1rem,9vw,3rem)] font-semibold leading-[1.08] tracking-tight xl:text-6xl">
            <span className="block">Ask your database</span> <span className="block">in plain English</span>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-relaxed text-soft">
            Type a question, get verified read-only SQL and instant charts—no analyst bottleneck.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#try" className={primaryButton}>Try an example</a>
            <a href="https://github.com/Anubhx/Querion" className={secondaryButton}>
              <GitHubIcon /> Read the code
            </a>
          </div>
          <p className="mt-6 text-sm text-soft">Built with Next.js, FastAPI, PostgreSQL and gpt-oss 120B on Groq.</p>
        </div>

        <figure className="card m-0 overflow-hidden rounded-xl">
          <motion.p {...step(0.1)} className="border-b border-line px-5 py-4 font-semibold">{EXAMPLE.question}</motion.p>
          <motion.pre {...step(0.35)} className="overflow-x-auto border-b border-line bg-band px-5 py-4 font-code text-[12.5px] leading-6">
            {EXAMPLE.sql}
          </motion.pre>
          <motion.table {...step(0.6)} className="w-full py-1">
            <caption className="sr-only">Example result</caption>
            <tbody>
              {EXAMPLE.rows.map(([name, total]) => (
                <tr key={name} className="grid grid-cols-[6rem_1fr_3.5rem] items-center gap-3 px-5 py-2">
                  <th scope="row" className="text-left font-normal">{name}</th>
                  <td aria-hidden="true">
                    <span className="block h-2 rounded-sm bg-cobalt" style={{ width: `${(total / EXAMPLE.rows[0][1]) * 100}%` }} />
                  </td>
                  <td className="text-right font-code text-[13px] tabular-nums">{total.toLocaleString('en-US')}</td>
                </tr>
              ))}
            </tbody>
          </motion.table>
          <figcaption className="border-t border-line px-5 py-3 text-sm text-soft">Example with made-up data.</figcaption>
        </figure>
      </div>
    </header>
  );
}
