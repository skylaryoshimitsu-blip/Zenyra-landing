import { useEffect, useMemo, useRef, useState, type DragEvent, type FormEvent } from 'react';
import { audit } from '../content/audit';
import { CtaLink } from '../components/ui/CtaLink';
import { guessMapping, missingFields, parseCsv, toRows } from '../lib/audit/parse';
import { forServer, peakWindow, summarize } from '../lib/audit/summarize';
import { sampleRows } from '../lib/audit/sample';
import type { AuditRow, AuditSummary, FieldKey, Mapping, Move } from '../lib/audit/types';
import { usePageMeta } from '../lib/usePageMeta';
import { meta, site } from '../content/site';
import { readTracking, type Tracking } from '../lib/audit/tracking';
import { sensitiveColumns } from '../../api/_lib/sensitive';

const usd = (x: number) => `$${Math.round(x).toLocaleString('en-US')}`;
const pct = (x: number) => `${Math.round(x * 100)}%`;
const hourLabel = (h: number) => `${((h + 11) % 12) + 1}${h < 12 ? 'am' : 'pm'}`;

type Source = { kind: 'file'; name: string; headers: string[]; data: Record<string, string>[] } | { kind: 'sample' };

export function Audit() {
  usePageMeta(meta.audit);
  const [source, setSource] = useState<Source | null>(null);
  const [mapping, setMapping] = useState<Mapping>({});
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState('');
  const tracking = useMemo(() => readTracking(), []);

  const rows: AuditRow[] = useMemo(() => {
    if (!source) return [];
    if (source.kind === 'sample') return sampleRows();
    return missingFields(mapping).length ? [] : toRows(source.data, mapping);
  }, [source, mapping]);

  const summary = useMemo(() => (rows.length ? summarize(rows) : null), [rows]);

  async function loadFile(file: File) {
    setError('');
    if (!/\.csv$/i.test(file.name)) return setError('Please choose a .csv file. In Excel or Google Sheets: File › Download › CSV.');
    try {
      const { headers, data } = await parseCsv(file);
      const sensitive = sensitiveColumns(headers);
      if (sensitive.length) return setError(audit.sensitive(sensitive));
      if (!data.length) return setError('That file has no rows.');
      const map = guessMapping(headers);
      setMapping(map);
      setEditing(missingFields(map).length > 0);
      setSource({ kind: 'file', name: file.name, headers, data });
    } catch {
      setError("We couldn't read that file. Check it's a CSV and try again.");
    }
  }

  function reset() {
    setSource(null);
    setMapping({});
    setError('');
  }

  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-12 pt-10 md:px-8 md:pt-14">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-zen-blue">{audit.eyebrow}</p>
          <h1 className="max-w-3xl font-display text-4xl font-extrabold tracking-tight md:text-5xl">
            {summary ? audit.report.ready : audit.intro.heading}
          </h1>
          {source ? (
            <div className="flex flex-wrap items-center gap-2.5 text-sm">
              <span className="rounded-full border border-zen-border bg-white px-3.5 py-2 text-zen-muted">
                {source.kind === 'sample' ? 'Sample data: made-up numbers' : `${source.name} · ${source.data.length} rows`}
              </span>
              <span className="rounded-full bg-[#E5F4E4] px-3.5 py-2 text-[#0E6B4C]">{audit.report.browserOnly}</span>
              <button type="button" onClick={reset} className="no-print px-2 py-2 font-semibold text-zen-blue hover:text-[#2E2596]">
                Start over
              </button>
            </div>
          ) : (
            <>
              <p className="max-w-2xl text-lg leading-relaxed text-zen-muted">{audit.intro.body}</p>
              <p className="max-w-2xl text-[15px] text-zen-muted">{audit.intro.fine}</p>
            </>
          )}
        </div>
      </section>

      <div className="mx-auto flex max-w-6xl flex-col gap-5 px-5 py-10 md:px-8">
        {!source && <DropZone onFile={loadFile} onSample={() => setSource({ kind: 'sample' })} error={error} />}

        {source?.kind === 'file' && (
          <MappingPanel
            headers={source.headers}
            mapping={mapping}
            editing={editing}
            onEdit={() => setEditing(true)}
            onChange={(k, v) => setMapping((m) => ({ ...m, [k]: v || undefined }))}
          />
        )}

        {source?.kind === 'file' && !missingFields(mapping).length && !rows.length && (
          <p className="rounded-2xl border border-zen-border bg-white p-5">{audit.missing}</p>
        )}

        {summary && (
          <Report
            summary={summary}
            sample={source?.kind === 'sample'}
            columns={source?.kind === 'file' ? source.headers : []}
            tracking={tracking}
          />
        )}
      </div>
    </>
  );
}

function DropZone({ onFile, onSample, error }: { onFile: (f: File) => void; onSample: () => void; error: string }) {
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);

  const drop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    const f = e.dataTransfer.files[0];
    if (f) onFile(f);
  };

  return (
    <div className="flex flex-col gap-4">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={drop}
        className={`flex flex-col items-center gap-4 rounded-[20px] border-2 border-dashed bg-white px-6 py-14 text-center transition-colors ${over ? 'border-zen-violet bg-zen-violet-soft' : 'border-[#C9C3FF]'}`}
      >
        <svg width="44" height="44" viewBox="0 0 24 24" fill="none" stroke="#6D5BF7" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
        </svg>
        <p className="font-display text-2xl font-bold">{audit.drop.title}</p>
        <button type="button" onClick={() => input.current?.click()} className="rounded-xl bg-zen-navy px-6 py-3.5 font-semibold text-white hover:bg-zen-navy-2">
          Choose a CSV file
        </button>
        <input ref={input} type="file" accept=".csv,text/csv" className="hidden" onChange={(e) => e.target.files?.[0] && onFile(e.target.files[0])} />
        <button type="button" onClick={onSample} className="font-semibold text-zen-violet-dark hover:text-[#2E2596]">
          {audit.drop.sample} →
        </button>
      </div>
      {error && <p role="alert" className="rounded-2xl border border-[#F3C9B8] bg-[#FDF1EC] p-4 text-[#8A3B12]">{error}</p>}
    </div>
  );
}

function MappingPanel({
  headers,
  mapping,
  editing,
  onEdit,
  onChange,
}: {
  headers: string[];
  mapping: Mapping;
  editing: boolean;
  onEdit: () => void;
  onChange: (k: FieldKey, v: string) => void;
}) {
  const missing = missingFields(mapping);
  return (
    <div className="no-print flex flex-col gap-4 rounded-2xl border border-zen-border bg-white p-5">
      <div className="flex flex-wrap items-center gap-2.5">
        <p className="mr-2 font-semibold">{missing.length ? 'Match your columns' : 'Columns matched'}</p>
        {!editing &&
          audit.fields.map((f) =>
            mapping[f.key as FieldKey] ? (
              <span key={f.key} className="rounded-lg bg-zen-violet-soft px-2.5 py-1.5 text-sm text-[#2E2596]">
                {f.label.replace(' (optional)', '')} ← “{mapping[f.key as FieldKey]}”
              </span>
            ) : null,
          )}
        {!editing && (
          <button type="button" onClick={onEdit} className="ml-auto text-sm font-semibold text-zen-violet-dark">
            Edit matches
          </button>
        )}
      </div>
      {editing && (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {audit.fields.map((f) => (
            <label key={f.key} className="flex flex-col gap-1.5 text-sm">
              <span className="font-medium">{f.label}</span>
              <select
                value={mapping[f.key as FieldKey] ?? ''}
                onChange={(e) => onChange(f.key as FieldKey, e.target.value)}
                className="rounded-[10px] border border-zen-border bg-white px-3 py-2.5 text-base"
              >
                <option value="">{f.required ? 'Choose a column' : 'None'}</option>
                {headers.map((h) => (
                  <option key={h} value={h}>{h}</option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}
      {missing.length > 0 && <p className="text-sm text-[#8A3B12]">Still needed: {missing.join(', ')}.</p>}
    </div>
  );
}

function Tile({ label, value, warn }: { label: string; value: string; warn?: boolean }) {
  return (
    <div className="flex flex-col gap-1.5 rounded-2xl border border-zen-border bg-white p-5">
      <p className="text-sm text-[#6A7190]">{label}</p>
      <p className={`font-display text-[28px] font-bold md:text-[32px] ${warn ? 'text-[#B4570B]' : ''}`}>{value}</p>
    </div>
  );
}

function Bars({ title, items, total }: { title: string; items: { name: string; premium: number }[]; total: number }) {
  return (
    <div className="flex flex-col gap-3.5 rounded-2xl border border-zen-border bg-white p-6">
      <h2 className="font-display text-lg font-bold">{title}</h2>
      {items.slice(0, 6).map((p) => {
        const share = p.premium / (total || 1);
        return (
          <div key={p.name} className="flex flex-col gap-1.5">
            <div className="flex justify-between gap-3 text-sm">
              <span className="truncate">{p.name}</span>
              <span className="font-semibold">{pct(share)}</span>
            </div>
            <div className="h-2.5 rounded-full bg-[#EEF0F8]">
              <div className="h-2.5 rounded-full bg-[#6D5BF7]" style={{ width: `${Math.max(share * 100, 1)}%` }} />
            </div>
          </div>
        );
      })}
    </div>
  );
}

function Hours({ summary }: { summary: AuditSummary }) {
  const [start, share] = peakWindow(summary.hourly);
  const used = summary.hourly.map((n, h) => ({ n, h })).filter((x) => x.n > 0);
  const first = used[0]?.h ?? 9;
  const last = used[used.length - 1]?.h ?? 17;
  const span = summary.hourly.slice(first, last + 1);
  const max = Math.max(...span, 1);
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-zen-border bg-white p-6">
      <h2 className="font-display text-lg font-bold">Submissions by hour</h2>
      <div className="flex h-40 items-end gap-1.5 border-b border-zen-border" aria-hidden="true">
        {span.map((n, i) => {
          const h = first + i;
          const inPeak = h >= start && h < start + 3;
          return <div key={h} className={`flex-1 rounded-t ${inPeak ? 'bg-[#6D5BF7]' : 'bg-[#C9C3FF]'}`} style={{ height: `${(n / max) * 100}%` }} />;
        })}
      </div>
      <div className="flex justify-between text-[13px] text-[#6A7190]">
        <span>{hourLabel(first)}</span>
        <span>{hourLabel(last)}</span>
      </div>
      <p className="text-sm text-zen-muted">
        {pct(share)} of submissions landed between {hourLabel(start)} and {hourLabel(start + 3)}, by the times recorded in your file.
      </p>
    </div>
  );
}

function Report({
  summary,
  sample,
  columns,
  tracking,
}: {
  summary: AuditSummary;
  sample: boolean;
  columns: string[];
  tracking: Tracking;
}) {
  const [moves, setMoves] = useState<Move[]>([]);
  const [booking, setBooking] = useState(site.bookingUrl);
  const [locked, setLocked] = useState(2);
  const [unlocked, setUnlocked] = useState(false);
  const [sending, setSending] = useState(false);
  const [formError, setFormError] = useState('');

  const payload = useMemo(() => forServer(summary), [summary]);

  useEffect(() => {
    let live = true;
    setUnlocked(false);
    fetch('/api/audit', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ summary: payload, sample }) })
      .then((r) => r.json())
      .then((d) => {
        if (!live) return;
        setMoves(d.moves ?? []);
        setLocked(d.locked ?? 2);
      })
      .catch(() => live && setMoves([]));
    return () => {
      live = false;
    };
  }, [payload, sample]);

  async function unlock(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    setSending(true);
    setFormError('');
    try {
      const r = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          summary: payload,
          sample,
          name: form.get('name'),
          agency: form.get('agency'),
          email: form.get('email'),
          columns,
          ...tracking,
        }),
      });
      const d = await r.json();
      if (!r.ok) throw new Error(d.error || 'Something went wrong.');
      setMoves(d.moves);
      setUnlocked(true);
      // Book from the report with their details already filled in.
      const params = new URLSearchParams();
      for (const k of ['name', 'email'] as const) {
        const v = String(form.get(k) ?? '').trim();
        if (v) params.set(k, v);
      }
      if (tracking.ref) params.set('metadata[ref]', tracking.ref);
      setBooking(`${site.bookingUrl}?${params}`);
    } catch (err) {
      setFormError(err instanceof Error ? err.message : 'Something went wrong.');
    } finally {
      setSending(false);
    }
  }

  const judged = summary.agents.filter((a) => a.count >= 5);
  const ratio = judged.length >= 2 ? judged[0].premium / Math.max(judged[judged.length - 1].premium, 1) : null;
  const topCarrier = summary.carriers[0];
  const carrierShare = topCarrier ? topCarrier.premium / (summary.totalPremium || 1) : 0;

  return (
    <>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Tile label="Premium submitted" value={usd(summary.totalPremium)} />
        <Tile label="Submissions" value={summary.rows.toLocaleString('en-US')} />
        <Tile label="Top carrier's share" value={pct(carrierShare)} warn={carrierShare >= 0.5} />
        <Tile label="Top agent vs bottom agent" value={ratio ? `${ratio.toFixed(1)}×` : '—'} warn={!!ratio && ratio >= 3} />
      </div>

      <div className="grid gap-4 lg:grid-cols-2">
        {summary.hasTimes ? (
          <Hours summary={summary} />
        ) : (
          <div className="flex flex-col justify-center gap-2 rounded-2xl border border-zen-border bg-white p-6">
            <h2 className="font-display text-lg font-bold">Submissions by hour</h2>
            <p className="text-zen-muted">Your file has dates but no times. Add submission times to see your best hours.</p>
          </div>
        )}
        <Bars title="Product mix by premium" items={summary.products} total={summary.totalPremium} />
        <Bars title="Carrier mix by premium" items={summary.carriers} total={summary.totalPremium} />
        <Bars title="Top agents by premium" items={summary.agents} total={summary.totalPremium} />
      </div>

      <div className="flex flex-wrap gap-8 rounded-[20px] border border-zen-border bg-white p-6 md:p-8">
        <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3.5">
          <h2 className="font-display text-2xl font-bold">{audit.report.movesHeading}</h2>
          {moves.map((m, i) => (
            <div key={m.title} className="flex gap-3.5 rounded-2xl bg-zen-page p-5">
              <span className="font-display text-xl font-bold text-[#6D5BF7]">{i + 1}</span>
              <div>
                <p className="font-semibold">{m.title}</p>
                <p className="mt-1 leading-relaxed text-zen-muted">{m.detail}</p>
              </div>
            </div>
          ))}
          {!unlocked &&
            Array.from({ length: locked }, (_, i) => (
              <div key={i} className="flex gap-3.5 rounded-2xl bg-zen-page p-5 opacity-50">
                <span className="font-display text-xl font-bold text-[#6D5BF7]">{moves.length + i + 1}</span>
                <p className="text-zen-muted">{audit.report.locked}</p>
              </div>
            ))}
        </div>

        <div className="no-print flex min-w-0 flex-[1_1_320px] flex-col gap-3 self-start rounded-2xl bg-zen-navy p-6 text-white">
          {unlocked ? (
            <>
              <h3 className="font-display text-xl font-bold">Your full report is unlocked</h3>
              <p className="text-zen-mist">Save it as a PDF, or talk it through with us.</p>
              <button type="button" onClick={() => window.print()} className="mt-2 rounded-xl bg-zen-violet px-5 py-3.5 font-semibold hover:bg-[#6a5af0]">
                Download PDF
              </button>
              <CtaLink to={booking} variant="on-color">Book a call</CtaLink>
            </>
          ) : (
            <form onSubmit={unlock} className="flex flex-col gap-2.5">
              <h3 className="font-display text-xl font-bold">{audit.unlock.heading}</h3>
              <label htmlFor="au-name" className="mt-2 text-sm text-zen-mist">{audit.unlock.name}</label>
              <input id="au-name" name="name" autoComplete="name" required className="rounded-[10px] border border-zen-line bg-zen-navy-2 p-3 text-base text-white" />
              <label htmlFor="au-agency" className="text-sm text-zen-mist">{audit.unlock.agency}</label>
              <input id="au-agency" name="agency" autoComplete="organization" required className="rounded-[10px] border border-zen-line bg-zen-navy-2 p-3 text-base text-white" />
              <label htmlFor="au-email" className="text-sm text-zen-mist">{audit.unlock.email}</label>
              <input id="au-email" name="email" type="email" autoComplete="email" required className="rounded-[10px] border border-zen-line bg-zen-navy-2 p-3 text-base text-white" />
              <button type="submit" disabled={sending} className="mt-2 rounded-xl bg-zen-violet p-3.5 font-semibold hover:bg-[#6a5af0] disabled:opacity-60">
                {sending ? 'Unlocking…' : audit.unlock.button}
              </button>
              {formError && <p role="alert" className="text-sm text-[#FFC9B0]">{formError}</p>}
              <p className="text-[13px] text-zen-dim">{audit.unlock.fine}</p>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
