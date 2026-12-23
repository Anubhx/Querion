'use client';

import { useEffect, useState } from 'react';
import { getSummary, Summary } from '@/lib/api';
import { ChartViewer } from './ChartViewer';
import { MetricCard } from './MetricCard';
import { HistoryEntry, timeAgo } from './QueryHistory';

interface OverviewProps {
  history: HistoryEntry[];
  onRerun: (question: string) => void;
  onViewAll: () => void;
}

const panel = 'bg-surface border border-border-subtle rounded-[12px] shadow-[0_1px_3px_rgba(0,0,0,.06)]';
const format = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 });

/** Headline numbers, monthly order totals and this browser's recent questions. */
export function Overview({ history, onRerun, onViewAll }: OverviewProps) {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    getSummary().then(setSummary, () => setFailed(true));
  }, []);

  const metrics: [string, number | undefined][] = [
    ['Total order value', summary?.revenue],
    ['Orders', summary?.orders],
    ['Average order', summary?.average_order],
    ['Customers', summary?.customers],
  ];

  return (
    <>
      {failed ? (
        <div role="alert" className={`${panel} p-4 text-[13px] text-text-3`}>
          Could not load the database summary. You can still ask a question above.
        </div>
      ) : (
        <div className="grid grid-cols-4 gap-3">
          {metrics.map(([label, value]) => (
            <MetricCard key={label} label={label} value={format(value ?? 0)} loading={!summary} />
          ))}
        </div>
      )}

      <div className="grid gap-4" style={{ gridTemplateColumns: '1fr 380px' }}>
        <div className={`${panel} p-5`}>
          <div className="text-[13px] font-semibold text-text-main">Order value by month</div>
          <div className="text-[12px] text-muted mt-0.5 mb-4">From the orders table</div>
          {summary && summary.monthly.length > 0 ? (
            <ChartViewer type="bar" data={summary.monthly} xKey="month" yKey="revenue" />
          ) : (
            <div className="h-36 flex items-center justify-center text-[13px] text-text-3">
              {failed ? 'Not available.' : summary ? 'No orders yet.' : 'Loading…'}
            </div>
          )}
        </div>

        <div className={`${panel} overflow-hidden`}>
          <div className="flex items-center justify-between p-4 pb-2">
            <div className="text-[13px] font-semibold text-text-main">Recent queries</div>
            {history.length > 0 && (
              <button onClick={onViewAll} className="text-[11px] text-text-3 hover:text-primary bg-transparent border-none cursor-pointer font-medium">
                View all →
              </button>
            )}
          </div>
          <div className="p-3 flex flex-col gap-1.5">
            {history.length === 0 && (
              <p className="px-1 py-6 text-center text-[13px] text-text-3">Questions you ask will appear here.</p>
            )}
            {history.slice(0, 4).map((entry, i) => (
              <button
                key={i}
                onClick={() => onRerun(entry.question)}
                className="p-2.5 px-3 text-left border border-border-subtle rounded-[8px] bg-surface cursor-pointer hover:border-primary transition-colors"
              >
                <div className="text-[13px] font-medium text-text-main mb-1 truncate">{entry.question}</div>
                <div className="flex items-center gap-2 text-[11px] text-muted">
                  {entry.at && <span>{timeAgo(entry.at)}</span>}
                  {entry.rowCount !== null && <span>{entry.rowCount} {entry.rowCount === 1 ? 'row' : 'rows'}</span>}
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
