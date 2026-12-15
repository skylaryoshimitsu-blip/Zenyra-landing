import { buildMoves, type Summary } from './_lib/moves.js';
import { insertRow, requestFacts } from './_lib/supabase.js';

// POST /api/audit
// Without contact details: returns the first move only (the free preview).
// With name, agency and email: returns all three moves, saves the lead and pings Discord.
//
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_LEADS_WEBHOOK_URL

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
    termsAccepted?: unknown;
    termsVersion?: unknown;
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
  const termsVersion = clip(body.termsVersion, 32);
  if (body.termsAccepted !== true || !termsVersion) {
    return json({ error: 'Please agree to the Terms of Service and Privacy Policy to unlock your report.' }, 400);
  }
  const acceptedAt = new Date().toISOString();

  const lead = {
    source: body.sample ? 'agency_audit_sample' : 'agency_audit',
    name: clip(body.name, 120),
    agency: clip(body.agency, 160),
    email,
    summary: {
      rows: summary.rows,
      totalPremium: Math.round(summary.totalPremium),
      products: summary.products.slice(0, 10),
      carriers: summary.carriers.slice(0, 10),
      agentCount: summary.agents.length,
      cancelRate: summary.cancelRate,
    },
    moves,
    terms_version: termsVersion,
    terms_accepted_at: acceptedAt,
  };

  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, SITE_LEADS_WEBHOOK_URL } = process.env;

  // Saving and notifying never block the visitor's report.
  const tasks: Promise<unknown>[] = [];
  if (SUPABASE_URL && SUPABASE_SERVICE_ROLE_KEY) {
    tasks.push(
      fetch(`${SUPABASE_URL}/rest/v1/site_leads`, {
        method: 'POST',
        headers: {
          apikey: SUPABASE_SERVICE_ROLE_KEY,
          // Legacy service_role keys are JWTs and also go in Authorization.
          // Newer sb_secret_ keys are not JWTs and must only be sent as apikey.
          ...(SUPABASE_SERVICE_ROLE_KEY.startsWith('eyJ') ? { authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}` } : {}),
          'content-type': 'application/json',
          prefer: 'return=minimal',
        },
        body: JSON.stringify(lead),
      }).then(async (r) => {
        if (!r.ok) console.error('site_leads insert failed', r.status, await r.text());
      }),
    );
  }
  if (SITE_LEADS_WEBHOOK_URL) {
    const premium = `$${lead.summary.totalPremium.toLocaleString('en-US')}`;
    tasks.push(
      fetch(SITE_LEADS_WEBHOOK_URL, {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({
          content:
            `New audit lead${body.sample ? ' (sample report)' : ''}: ${lead.name || 'No name'}, ${lead.agency || 'No agency'} <${email}>\n` +
            `${summary.rows} submissions, ${premium} premium, ${summary.agents.length} agents\n` +
            `Top move: ${moves[0]?.title ?? 'none'}`,
          allowed_mentions: { parse: [] },
        }),
      }).catch((e) => console.error('webhook failed', e)),
    );
  }
  tasks.push(
    insertRow('terms_acceptances', {
      context: 'audit_unlock',
      terms_version: termsVersion,
      email,
      name: lead.name || null,
      company: lead.agency || null,
      page: '/audit',
      created_at: acceptedAt,
      ...requestFacts(request),
    }),
  );
  await Promise.allSettled(tasks);

  return json({ moves });
}
