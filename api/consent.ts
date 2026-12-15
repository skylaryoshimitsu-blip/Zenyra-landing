import { clip, insertRow, requestFacts } from './_lib/supabase.js';

// POST /api/consent
// Records that a visitor checked the Terms/Privacy box before booking a call.
// Body: { context: 'booking', version, page }. Returns { id } to attach to the Cal.com booking.

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

export async function POST(request: Request) {
  const raw = await request.text();
  if (raw.length > 2_000) return json({ error: 'Too large' }, 413);

  let body: { context?: unknown; version?: unknown; page?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: 'Bad request' }, 400);
  }

  const version = clip(body.version, 32);
  if (body.context !== 'booking' || !/^\d{4}-\d{2}-\d{2}$/.test(version)) return json({ error: 'Bad request' }, 400);

  const id = await insertRow(
    'terms_acceptances',
    {
      context: 'booking_gate',
      terms_version: version,
      page: clip(body.page, 120) || null,
      ...requestFacts(request),
    },
    true,
  );

  return json({ id });
}
