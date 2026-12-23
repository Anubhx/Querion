'use client';

import { useEffect, useRef, useState } from 'react';
import { animate, motion, useInView, useReducedMotion } from 'motion/react';

const SAMPLES = [
  {
    question: 'Who are the top customers by total spending?',
    sql: 'SELECT c.name, SUM(o.amount) AS total\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.name\nORDER BY total DESC\nLIMIT 4',
    columns: ['name', 'total'],
    rows: [['Asha Rao', 8420], ['Ben Ortiz', 6975], ['Chen Wei', 5310], ['Dana Cole', 4180]] as [string, number][],
  },
  {
    question: 'How much did each city order?',
    sql: 'SELECT c.city, SUM(o.amount) AS total\nFROM customers c\nJOIN orders o ON o.customer_id = c.id\nGROUP BY c.city\nORDER BY total DESC\nLIMIT 100',
    columns: ['city', 'total'],
    rows: [['Pune', 12640], ['Austin', 9310], ['Leeds', 7045], ['Osaka', 4890]] as [string, number][],
  },
  {
    question: 'How many orders came in each month?',
    sql: "SELECT to_char(created_at, 'Mon') AS month, COUNT(*) AS orders\nFROM orders\nGROUP BY month, date_trunc('month', created_at)\nORDER BY date_trunc('month', created_at)\nLIMIT 100",
    columns: ['month', 'orders'],
    rows: [['Jan', 92], ['Feb', 108], ['Mar', 131], ['Apr', 117]] as [string, number][],
  },
];

const FACTS = [
  { to: 100, unit: 'rows', text: 'added as a limit when a query has none' },
  { to: 5, unit: 'seconds', text: 'before a slow query is stopped' },
  { to: 3, unit: 'views', text: 'table, chart and raw JSON, with CSV export' },
];

function Count({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const seen = useInView(ref, { once: true });
  const calm = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!seen || calm) return;
    const run = animate(0, to, { duration: 1.1, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) });
    return () => run.stop();
  }, [seen, calm, to]);

  return <span ref={ref}>{calm ? to : value}</span>;
}

export function ResultsSection() {
  const [picked, setPicked] = useState(0);
  const sample = SAMPLES[picked];
  const max = Math.max(...sample.rows.map(([, v]) => v));

  return (
    <section id="try" aria-labelledby="try-title" className="bg-[#040714] px-5 py-24 text-white sm:px-8">
      <div className="mx-auto max-w-6xl">
        <h2 id="try-title" className="max-w-[18ch] font-display text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-[1.05] tracking-[-0.02em]">
          Pick a question, see the SQL
        </h2>
        <p className="mt-4 max-w-md text-white/70">A preview with made-up numbers. In the app, Querion writes the query from your own words.</p>

        <div role="group" aria-label="Sample questions" className="mt-10 flex flex-wrap gap-3">
          {SAMPLES.map((s, i) => (
            <button
              key={s.question}
              type="button"
              aria-pressed={i === picked}
              onClick={() => setPicked(i)}
              className="min-h-11 rounded-lg border border-white/10 px-4 text-left text-[14px] text-white/80 transition-colors hover:border-[#38BDF8]/60 aria-pressed:border-[#0F3BFF] aria-pressed:bg-[#0F3BFF] aria-pressed:text-white"
            >
              {s.question}
            </button>
          ))}
        </div>

        <div className="mt-5 grid overflow-hidden rounded-2xl border border-white/10 bg-[#091128] lg:grid-cols-2">
          <pre aria-label="Generated SQL" tabIndex={0} className="overflow-x-auto border-b border-white/10 p-6 font-mono text-[13px] leading-7 text-[#DDF4FF] lg:border-b-0 lg:border-r">
            {sample.sql}
          </pre>
          <table className="w-full self-center text-[14px]">
            <caption className="sr-only">Sample result for: {sample.question}</caption>
            <thead className="sr-only">
              <tr>{sample.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
            </thead>
            <tbody>
              {sample.rows.map(([name, value], i) => (
                <tr key={`${picked}-${name}`} className="grid grid-cols-[6rem_1fr_4rem] items-center gap-3 px-6 py-3">
                  <th scope="row" className="text-left font-normal text-white/80">{name}</th>
                  <td aria-hidden="true">
                    <motion.span
                      className="block h-2 origin-left rounded-full bg-[#38BDF8]"
                      style={{ width: `${(value / max) * 100}%` }}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.6, delay: i * 0.07, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </td>
                  <td className="text-right font-mono tabular-nums">{value.toLocaleString('en-US')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <dl className="mt-20 grid gap-10 sm:grid-cols-3">
          {FACTS.map((f) => (
            <div key={f.unit}>
              <dt className="font-display text-[clamp(3rem,7vw,5.5rem)] font-light leading-none tabular-nums">
                <Count to={f.to} /> <span className="text-[0.3em] text-[#7BE3FF]">{f.unit}</span>
              </dt>
              <dd className="mt-3 max-w-[24ch] text-white/70">{f.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
