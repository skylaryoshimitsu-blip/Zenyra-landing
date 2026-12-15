// Minimal server-side insert into Supabase via REST, using the service role key.
// Env: SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY

export async function insertRow(table: string, row: Record<string, unknown>, returnId = false): Promise<string | null> {
  const { SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY } = process.env;
  if (!SUPABASE_URL || !SUPABASE_SERVICE_ROLE_KEY) return null;
  const r = await fetch(`${SUPABASE_URL}/rest/v1/${table}${returnId ? '?select=id' : ''}`, {
    method: 'POST',
    headers: {
      apikey: SUPABASE_SERVICE_ROLE_KEY,
      // Legacy service_role keys are JWTs and also go in Authorization; sb_secret_ keys must not.
      ...(SUPABASE_SERVICE_ROLE_KEY.startsWith('eyJ') ? { authorization: `Bearer ${SUPABASE_SERVICE_ROLE_KEY}` } : {}),
      'content-type': 'application/json',
      prefer: returnId ? 'return=representation' : 'return=minimal',
    },
    body: JSON.stringify(row),
  });
  if (!r.ok) {
    console.error(`${table} insert failed`, r.status, await r.text());
    return null;
  }
  if (!returnId) return null;
  const rows = (await r.json()) as { id?: string }[];
  return rows[0]?.id ?? null;
}

/** Request details stored with each acceptance, as evidence of who agreed and from where. */
export function requestFacts(request: Request) {
  const fwd = request.headers.get('x-forwarded-for') ?? '';
  return {
    ip: fwd.split(',')[0].trim().slice(0, 64) || null,
    user_agent: (request.headers.get('user-agent') ?? '').slice(0, 400) || null,
  };
}

export const clip = (v: unknown, n: number) => (typeof v === 'string' ? v.trim().slice(0, n) : '');
