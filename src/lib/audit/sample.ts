import type { AuditRow } from './types';

/** Made-up month of submissions for the "See a sample report" button. Deterministic, so it looks the same every time. */
export function sampleRows(): AuditRow[] {
  let seed = 7;
  const rand = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const pick = <T,>(xs: [T, number][]) => {
    const r = rand() * xs.reduce((s, [, w]) => s + w, 0);
    let acc = 0;
    for (const [x, w] of xs) if ((acc += w) >= r) return x;
    return xs[0][0];
  };
  const agents: [string, number][] = [['Agent A', 9], ['Agent B', 7], ['Agent C', 6], ['Agent D', 5], ['Agent E', 4], ['Agent F', 3], ['Agent G', 2], ['Agent H', 2]];
  const products: [string, number][] = [['Medicare Advantage', 55], ['Hospital indemnity', 25], ['Home health', 8], ['Dental and vision', 12]];
  const premiumFor: Record<string, [number, number]> = {
    'Medicare Advantage': [300, 500],
    'Hospital indemnity': [500, 900],
    'Home health': [900, 1500],
    'Dental and vision': [350, 600],
  };
  const carriers: [string, number][] = [['Carrier 1', 70], ['Carrier 2', 18], ['Carrier 3', 12]];
  const hours: [number, number][] = [[9, 3], [10, 5], [11, 6], [12, 11], [13, 12], [14, 11], [15, 6], [16, 4], [17, 2]];

  const rows: AuditRow[] = [];
  for (let i = 0; i < 412; i++) {
    const product = pick(products);
    const [lo, hi] = premiumFor[product];
    const day = 1 + Math.floor(rand() * 30);
    const date = new Date(2026, 10, day, pick(hours), Math.floor(rand() * 60));
    rows.push({
      date,
      hasTime: true,
      agent: pick(agents),
      product,
      carrier: pick(carriers),
      premium: Math.round(lo + rand() * (hi - lo)),
      status: rand() < 0.11 ? 'Cancelled' : 'Active',
    });
  }
  return rows;
}
