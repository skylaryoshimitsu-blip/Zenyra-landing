// Server-only: the rules that turn an audit summary into "top three moves".
// Files under api/_lib are not routes and never ship to the browser.

type Bucket = { name: string; premium: number; count: number };
export type Summary = {
  rows: number;
  totalPremium: number;
  end: string | null;
  hasTimes: boolean;
  hourly: number[];
  products: Bucket[];
  carriers: Bucket[];
  agents: Bucket[];
  weekly: { week: string; premium: number }[];
  cancelRate: number | null;
};
export type Move = { title: string; detail: string };

// Thresholds approved Dec 5, 2026. Tune here.
const T = {
  peakShare: 0.4,
  carrierShare: 0.5,
  agentRatio: 3,
  agentMinSubs: 5,
  hiddenShare: 0.1,
  hiddenAvgLift: 1.15,
  cancelRate: 0.15,
  weeklyDrop: 0.15,
};

const pct = (x: number) => `${Math.round(x * 100)}%`;
const usd = (x: number) => `$${Math.round(x).toLocaleString('en-US')}`;
const hour = (h: number) => `${((h + 11) % 12) + 1}${h < 12 ? 'am' : 'pm'}`;

export function buildMoves(s: Summary): Move[] {
  const found: { score: number; move: Move }[] = [];
  const total = s.totalPremium || 1;

  // Peak window: needs times in the file.
  if (s.hasTimes) {
    const subs = s.hourly.reduce((a, b) => a + b, 0) || 1;
    let best = 0;
    let at = 0;
    for (let h = 0; h <= 21; h++) {
      const n = s.hourly[h] + s.hourly[h + 1] + s.hourly[h + 2];
      if (n > best) [best, at] = [n, h];
    }
    const share = best / subs;
    if (share >= T.peakShare) {
      found.push({
        score: share * 100,
        move: {
          title: `Put your full team on the phones from ${hour(at)} to ${hour(at + 3)}`,
          detail: `${pct(share)} of the month's submissions landed in that window (times as recorded in your file). Move breaks, training and admin time outside it.`,
        },
      });
    }
  }

  // Carrier concentration.
  const top = s.carriers[0];
  if (top && s.carriers.length > 0) {
    const share = top.premium / total;
    if (share >= T.carrierShare) {
      found.push({
        score: 50 + (share - T.carrierShare) * 200,
        move: {
          title: `Add a second carrier next to ${top.name}`,
          detail: `${top.name} carries ${pct(share)} of your premium. One rate change or underwriting shift there hits most of your book.`,
        },
      });
    }
  }

  // Agent spread, among agents with enough submissions to judge.
  const judged = s.agents.filter((a) => a.count >= T.agentMinSubs).sort((a, b) => b.premium - a.premium);
  if (judged.length >= 2) {
    const ratio = judged[0].premium / Math.max(judged[judged.length - 1].premium, 1);
    if (ratio >= T.agentRatio) {
      found.push({
        score: Math.min(90, ratio * 15),
        move: {
          title: 'Coach your bottom producers on what your top one does differently',
          detail: `Your top agent wrote ${ratio.toFixed(1)}× the premium of your lowest producer. Pull three of the top agent's calls and walk the bottom agents through them.`,
        },
      });
    }
  }

  // A small product that pays well per sale.
  const overallAvg = total / Math.max(s.rows, 1);
  const hidden = s.products
    .filter((p) => p.count >= 3 && p.premium / total < T.hiddenShare && p.premium / p.count > overallAvg * T.hiddenAvgLift)
    .sort((a, b) => b.premium / b.count - a.premium / a.count)[0];
  if (hidden) {
    found.push({
      score: 60,
      move: {
        title: `Push ${hidden.name} harder`,
        detail: `It's only ${pct(hidden.premium / total)} of your premium, but each sale averages ${usd(hidden.premium / hidden.count)} against ${usd(overallAvg)} overall.`,
      },
    });
  }

  // Cancellations, when the file has a status column.
  if (s.cancelRate !== null && s.cancelRate >= T.cancelRate) {
    found.push({
      score: s.cancelRate * 300,
      move: {
        title: 'Fix the step where policies fall off',
        detail: `${pct(s.cancelRate)} of submissions are cancelled or charged back. Add a verification call within 48 hours of every submission.`,
      },
    });
  }

  // Slipping trend: compare the last two complete weeks.
  const weeks = [...s.weekly];
  if (weeks.length && s.end) {
    const lastMonday = new Date(`${weeks[weeks.length - 1].week}T00:00:00Z`);
    const lastSunday = new Date(lastMonday.getTime() + 6 * 864e5);
    if (new Date(`${s.end}T00:00:00Z`) < lastSunday) weeks.pop();
  }
  if (weeks.length >= 2) {
    const [prev, last] = weeks.slice(-2);
    const drop = prev.premium > 0 ? (prev.premium - last.premium) / prev.premium : 0;
    if (drop >= T.weeklyDrop) {
      found.push({
        score: 55,
        move: {
          title: 'Find out what changed in your most recent week',
          detail: `Premium fell ${pct(drop)} from one full week to the next. Check lead flow, schedules and carrier issues for that week first.`,
        },
      });
    }
  }

  const fallbacks: Move[] = [
    { title: 'Track submissions daily, not weekly', detail: 'Problems you see on Tuesday can be fixed by Friday. Problems you see on Monday are already last week.' },
    { title: 'Review your carrier and product mix every month', detail: 'Concentration builds slowly. A monthly look keeps one carrier or one product from quietly owning your book.' },
    { title: 'Score a handful of calls every week', detail: 'Five scored calls per agent per week is enough to spot the step where deals stall.' },
  ];

  const moves = found.sort((a, b) => b.score - a.score).map((f) => f.move);
  for (const f of fallbacks) if (moves.length < 3) moves.push(f);
  return moves.slice(0, 3);
}
