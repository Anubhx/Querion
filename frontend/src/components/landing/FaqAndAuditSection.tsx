'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { StartButton } from './StartButton';

const QUESTIONS = [
  ['Which database does it answer about?', 'PostgreSQL. This hosted version knows one sample schema, a shop with customers and orders. To use your own, run it yourself and change the schema it is given.'],
  ['Do I need to know SQL?', 'No. It helps to read the query it shows you, because a model can misread a question.'],
  ['Can it change my data?', 'It accepts a single SELECT, checks it for write commands and runs it in a read-only transaction. Give it a read-only database user as well.'],
  ['Where is my history kept?', 'In your browser’s local storage. Clearing your browser data removes it.'],
  ['Can I run it myself?', 'Yes. The source is on GitHub: a Next.js front end and a FastAPI back end.'],
];

export function FaqAndAuditSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <>
      <section id="faq" aria-labelledby="faq-title" className="border-t border-line bg-band px-5 py-20 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[1fr_1.6fr]">
          <h2 id="faq-title" className="font-display text-[clamp(1.9rem,3.8vw,2.75rem)] font-semibold leading-[1.15] tracking-tight">Questions</h2>
          <ul className="border-b border-line-strong">
            {QUESTIONS.map(([q, a], i) => (
              <li key={q} className="border-t border-line-strong">
                <h3>
                  <button
                    type="button"
                    aria-expanded={open === i}
                    aria-controls={`answer-${i}`}
                    onClick={() => setOpen(open === i ? null : i)}
                    className="flex min-h-16 w-full items-center justify-between gap-4 py-4 text-left text-lg font-medium"
                  >
                    {q}
                    {open === i ? <Minus className="size-5 shrink-0" aria-hidden="true" /> : <Plus className="size-5 shrink-0" aria-hidden="true" />}
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div id={`answer-${i}`} initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <p className="max-w-[60ch] pb-5 leading-relaxed text-soft">{a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="start-title" className="px-5 py-24 text-center sm:px-8">
        <h2 id="start-title" className="font-display text-[clamp(1.9rem,3.8vw,2.75rem)] font-semibold leading-[1.15] tracking-tight">
          Ask it something
        </h2>
        <p className="mx-auto mt-4 max-w-md text-soft">Make an account and try a question on the sample data.</p>
        <StartButton className="mt-8" />
      </section>

      <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-line px-5 py-8 text-sm text-soft sm:px-8">
        <p>Querion. Built with Next.js, FastAPI and Groq.</p>
        <a href="https://github.com/Anubhx/Querion" className="rounded underline underline-offset-4 hover:text-ink">Source on GitHub</a>
      </footer>
    </>
  );
}
