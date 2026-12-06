import type { AuditRow, AuditSummary, Bucket } from './types';

const CANCELLED = /cancel|charge ?back|lapse|declin|not taken|withdrawn|terminat/i;

function bucket(rows: AuditRow[], key: 'agent' | 'product' | 'carrier'): Bucket[] {
  const m = new Map<string, Bucket>();
  for (const r of rows) {
    const b = m.get(r[key]) ?? { name: r[key], premium: 0, count: 0 };
    b.premium += r.premium;
    b.count += 1;
    m.set(r[key], b);
  }
  return [...m.values()].sort((a, b) => b.premium - a.premium);
}

/** Monday of the row's week, as YYYY-MM-DD. */
function weekOf(d: Date): string {
  const x = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
  const day = (x.getUTCDay() + 6) % 7;
  x.setUTCDate(x.getUTCDate() - day);
  return x.toISOString().slice(0, 10);
}

export function summarize(rows: AuditRow[]): AuditSummary {
  const dated = rows.filter((r) => r.date);
  const timed = dated.filter((r) => r.hasTime);
  const hasTimes = timed.length >= rows.length * 0.5;

  const hourly = Array(24).fill(0) as number[];
  if (hasTimes) for (const r of timed) hourly[r.date!.getHours()] += 1;

  const weeks = new Map<string, number>();
  for (const r of dated) weeks.set(weekOf(r.date!), (weeks.get(weekOf(r.date!)) ?? 0) + r.premium);

  const times = dated.map((r) => r.date!.getTime());
  const withStatus = rows.filter((r) => r.status);

  return {
    rows: rows.length,
    totalPremium: rows.reduce((s, r) => s + r.premium, 0),
    start: times.length ? new Date(Math.min(...times)).toISOString().slice(0, 10) : null,
    end: times.length ? new Date(Math.max(...times)).toISOString().slice(0, 10) : null,
    hasTimes,
    hourly,
    products: bucket(rows, 'product'),
    carriers: bucket(rows, 'carrier'),
    agents: bucket(rows, 'agent'),
    weekly: [...weeks.entries()].sort(([a], [b]) => a.localeCompare(b)).map(([week, premium]) => ({ week, premium })),
    cancelRate: withStatus.length >= rows.length * 0.5 ? withStatus.filter((r) => CANCELLED.test(r.status)).length / withStatus.length : null,
  };
}

/** The 3-hour window with the most submissions, as [startHour, share]. */
export function peakWindow(hourly: number[]): [number, number] {
  const total = hourly.reduce((a, b) => a + b, 0) || 1;
  let best = 0;
  let at = 0;
  for (let h = 0; h <= 21; h++) {
    const n = hourly[h] + hourly[h + 1] + hourly[h + 2];
    if (n > best) {
      best = n;
      at = h;
    }
  }
  return [at, best / total];
}

/** What the server receives: the summary with agent names removed. */
export function forServer(s: AuditSummary): AuditSummary {
  return { ...s, agents: s.agents.map((a, i) => ({ ...a, name: `Agent ${i + 1}` })) };
}
