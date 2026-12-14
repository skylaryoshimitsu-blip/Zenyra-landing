import { buildMoves, type Summary } from './_lib/moves.js';
import { sensitiveColumns } from './_lib/sensitive.js';

// POST /api/audit
// Without contact details: returns the first move only (the free preview).
// With name, agency and email: returns all three moves, saves the lead and pings Discord.
// The saved lead carries the visitor's personal code (ref) and LinkedIn post
// tags (utm_*); a database trigger links it to the right Pipeline prospect
// and moves them along (Pipeline sql/038). The page also sends its column
// names (never data): a file with beneficiary-looking columns is refused.
//
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_LEADS_WEBHOOK_URL,
// PIPELINE_URL (optional: adds a link to the prospect in the Discord alert)

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');

function validSummary(s: unknown): s is Summary {
  if (!s || typeof s !== 'object') return false;
  const x = s as Summary;
  return (
    typeof x.rows === 'number' &&
    typeof x.totalPremium === 'number' &&
    Array.isArray(x.hourly) &&
    x.hourly.length === 24 &&
    Array.isArray(x.products) &&
    Array.isArray(x.carriers) &&
    Array.isArray(x.agents) &&
    Array.isArray(x.weekly)
  );
}

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 60_000) return json({ error: 'Too large' }, 413);

  let body: {
    summary?: unknown;
    name?: unknown;
    agency?: unknown;
    email?: unknown;
    sample?: unknown;
    columns?: unknown;
    ref?: unknown;
    utm_source?: unknown;
    utm_campaign?: unknown;
    utm_content?: unknown;
  };
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: 'Bad request' }, 400);
  }
  if (!validSummary(body.summary)) return json({ error: 'Bad summary' }, 400);

  const summary = body.summary;
  const moves = buildMoves(summary);
  const email = clip(body.email, 200);

  if (!email) return json({ moves: moves.slice(0, 1), locked: moves.length - 1 });
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json({ error: 'Please enter a valid email.' }, 400);

  const columns = Array.isArray(body.columns) ? body.columns.slice(0, 200).map((c) => clip(c, 120)) : [];
  const sensitive = sensitiveColumns(columns);
  if (sensitive.length) {
    return json(
      { error: `This file has columns that look like beneficiary details (${sensitive.join(', ')}). Remove them and try again.` },
      400,
    );
  }

  const ref = clip(body.ref, 20).toLowerCase();
  const lead = {
    source: body.sample ? 'agency_audit_sample' : 'agency_audit',
    name: clip(body.name, 120),
    agency: clip(body.agency, 160),
    email,
    ref: /^[a-z0-9]{8}$/.test(ref) ? ref : null,
    utm_source: clip(body.utm_source, 120) || null,
    utm_campaign: clip(body.utm_campaign, 120) || null,
    utm_content: clip(body.utm_content, 120) || null,
    summary: {
      rows: summary.rows,
      totalPremium: Math.round(summary.totalPremium),
      products: summary.products.slice(0, 10),
      carriers: summary.carriers.slice(0, 10),
      agentCount: summary.agents.length,
      cancelRate: summary.cancelRate,
    },
    moves,
  };

  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_LEADS_WEBHOOK_URL, PIPELINE_URL } = process.env;

  // Saving and notifying never block the visitor's report: failures are
  // logged and the report is returned either way.
  type Saved = { contact_id?: string; matched_by?: string };
  type Contact = { name?: string; agency_name?: string; icp_tier?: string };
  let saved = null as Saved | null;
  let contact = null as Contact | null;
  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    const headers = {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      // Legacy service_role keys are JWTs and also go in Authorization.
      // Newer sb_secret_ keys are not JWTs and must only be sent as apikey.
      ...(SUPABASE_SERVICE_ROLE_KEY.startsWith('eyJ') ? { authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}` } : {}),
      'content-type': 'application/json',
    };
    try {
      const r = await fetch(`${SUPABASE_URL}/rest/v1/site_leads?select=contact_id,matched_by`, {
        method: 'POST',
        headers: { ...headers, prefer: 'return=representation' },
        body: JSON.stringify(lead),
      });
      if (!r.ok) console.error('site_leads insert failed', r.status, await r.text());
      else saved = ((await r.json()) as Saved[])[0] ?? null;
      if (saved?.contact_id) {
        const c = await fetch(
          `${SUPABASE_URL}/rest/v1/zp_contacts?id=eq.${encodeURIComponent(saved.contact_id)}&select=name,agency_name,icp_tier`,
          { headers },
        );
        if (c.ok) contact = ((await c.json()) as Contact[])[0] ?? null;
      }
    } catch (e) {
      console.error('site_leads save failed', e);
    }
  }

  if (SITE_LEADS_WEBHOOK_URL) {
    const premium = `$${lead.summary.totalPremium.toLocaleString('en-US')}`;
    const name = contact?.name || lead.name || 'No name';
    const agency = contact?.agency_name || lead.agency || 'No agency';
    const matched =
      saved?.matched_by === 'ref'
        ? 'Matched by personal audit link'
        : saved?.matched_by === 'email'
          ? 'Matched by email'
          : saved?.matched_by === 'new'
            ? 'New prospect, added to Pipeline'
            : 'Not linked to Pipeline';
    const source = lead.utm_content
      ? `LinkedIn post ${lead.utm_content}${lead.utm_campaign ? ` (${lead.utm_campaign})` : ''}`
      : lead.ref
        ? 'Personal audit link'
        : lead.utm_source || 'Direct visit';
    const findings = moves
      .slice(0, 2)
      .map((m, i) => `${i + 1}. ${m.title}`)
      .join('\n');
    const base = (PIPELINE_URL || '').replace(/\/+$/, '');
    const link = saved?.contact_id && base ? `\n${base}/dashboard?contact=${saved.contact_id}` : '';
    try {
      const r = await fetch(SITE_LEADS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          content:
            `${body.sample ? 'Sample report viewed' : 'Audit completed'}: **${name}**, ${agency}` +
            `${contact?.icp_tier ? ` · Tier ${contact.icp_tier}` : ''} <${email}>\n` +
            `${matched} · Source: ${source}\n` +
            `${summary.rows} submissions, ${premium} premium, ${summary.agents.length} agents\n` +
            (findings ? `Top findings:\n${findings}` : 'No findings') +
            link,
          allowed_mentions: { parse: [] },
        }),
      });
      if (!r.ok) console.error('webhook failed', r.status, await r.text());
    } catch (e) {
      console.error('webhook failed', e);
    }
  }

  return json({ moves });
}
