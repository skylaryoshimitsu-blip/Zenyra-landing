import { createHmac, timingSafeEqual } from 'node:crypto';
import { clip, insertRow } from './_lib/supabase.js';

// POST /api/cal-webhook
// Cal.com "Booking Created" webhook. Saves one acceptance record per attendee, linking the
// booking to the site checkbox (consent_id) and Cal.com's own required Terms question.
//
// Env: CAL_WEBHOOK_SECRET (the secret set on the Cal.com webhook),
//      CAL_TERMS_FIELD (the Cal.com booking question identifier, default "terms")

type Attendee = { name?: string; email?: string };
type CalPayload = {
  triggerEvent?: string;
  payload?: {
    uid?: string;
    title?: string;
    startTime?: string;
    attendees?: Attendee[];
    responses?: Record<string, { value?: unknown } | undefined>;
    metadata?: Record<string, unknown>;
  };
};

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

function validSignature(raw: string, header: string | null, secret: string) {
  if (!header) return false;
  const expected = createHmac('sha256', secret).update(raw).digest('hex');
  const a = Buffer.from(expected);
  const b = Buffer.from(header);
  return a.length === b.length && timingSafeEqual(a, b);
}

export async function POST(request: Request) {
  const secret = process.env.CAL_WEBHOOK_SECRET;
  if (!secret) return json({ error: 'Not configured' }, 503);

  const raw = await request.text();
  if (raw.length > 100_000) return json({ error: 'Too large' }, 413);
  if (!validSignature(raw, request.headers.get('x-cal-signature-256'), secret)) return json({ error: 'Bad signature' }, 401);

  let body: CalPayload;
  try {
    body = JSON.parse(raw);
  } catch {
    return json({ error: 'Bad request' }, 400);
  }
  if (body.triggerEvent !== 'BOOKING_CREATED' || !body.payload) return json({ ok: true, skipped: true });

  const p = body.payload;
  const field = process.env.CAL_TERMS_FIELD || 'terms';
  const consentId = clip(p.metadata?.consent_id, 64);
  const version = clip(p.metadata?.terms_version, 32);

  const rows = (p.attendees ?? []).slice(0, 20).map((a) => ({
    context: 'cal_booking',
    terms_version: version || 'unknown',
    email: clip(a.email, 200) || null,
    name: clip(a.name, 120) || null,
    booking_uid: clip(p.uid, 120) || null,
    consent_id: UUID.test(consentId) ? consentId : null,
    details: {
      cal_terms_checked: p.responses?.[field]?.value === true,
      title: clip(p.title, 200),
      start_time: clip(p.startTime, 40),
    },
  }));

  await Promise.allSettled(rows.map((r) => insertRow('terms_acceptances', r)));
  return json({ ok: true, saved: rows.length });
}
