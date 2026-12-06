import Papa from 'papaparse';
import { audit } from '../../content/audit';
import type { AuditRow, FieldKey, Mapping } from './types';

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();

export function parseCsv(file: File): Promise<{ headers: string[]; data: Record<string, string>[] }> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: 'greedy',
      complete: (res) => resolve({ headers: res.meta.fields ?? [], data: res.data }),
      error: reject,
    });
  });
}

/** Match each field to a header by name: exact guesses first, then headers that contain a guess. */
export function guessMapping(headers: string[]): Mapping {
  const map: Mapping = {};
  const used = new Set<string>();
  for (const f of audit.fields) {
    const guesses = f.guesses.map(norm);
    const exact = headers.find((h) => !used.has(h) && guesses.includes(norm(h)));
    const partial = headers.find((h) => !used.has(h) && guesses.some((g) => g.length > 2 && norm(h).includes(g)));
    const hit = exact ?? partial;
    if (hit) {
      map[f.key as FieldKey] = hit;
      used.add(hit);
    }
  }
  return map;
}

export function missingFields(map: Mapping): string[] {
  return audit.fields.filter((f) => f.required && !map[f.key as FieldKey]).map((f) => f.label);
}

function toNumber(v: string | undefined): number {
  if (!v) return 0;
  const n = Number(v.replace(/[$,\s]/g, '').replace(/^\((.*)\)$/, '-$1'));
  return Number.isFinite(n) ? n : 0;
}

function toDate(v: string | undefined): { date: Date | null; hasTime: boolean } {
  if (!v) return { date: null, hasTime: false };
  const d = new Date(v.trim());
  if (Number.isNaN(d.getTime())) return { date: null, hasTime: false };
  return { date: d, hasTime: /\d{1,2}:\d{2}/.test(v) };
}

/** Keep only the mapped columns; every other column (names, phone numbers, notes) is dropped here. */
export function toRows(data: Record<string, string>[], map: Mapping): AuditRow[] {
  const get = (r: Record<string, string>, k: FieldKey) => (map[k] ? (r[map[k]!] ?? '').trim() : '');
  return data
    .map((r) => {
      const { date, hasTime } = toDate(get(r, 'date'));
      return {
        date,
        hasTime,
        agent: get(r, 'agent') || 'Unknown',
        product: get(r, 'product') || 'Unknown',
        carrier: get(r, 'carrier') || 'Unknown',
        premium: toNumber(get(r, 'premium')),
        status: get(r, 'status'),
      };
    })
    .filter((r) => r.premium !== 0 || r.date);
}
