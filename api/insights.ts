// GET /api/insights          -> list of published founder posts (newest first)
// GET /api/insights?slug=... -> one post with its full text and sources
//
// Reads Content Studio's database on the server only. A post appears once its LinkedIn
// post is marked posted, and never while it still contains the REWRITE marker.
//
// Env: CONTENT_STUDIO_URL, CONTENT_STUDIO_SERVICE_KEY

type Row = {
  id: string;
  title: string;
  format: 'deep_dive' | 'single_stat' | null;
  founder_date: string | null;
  first_comment: string | null;
  scheduled_posts: { posted_at: string | null; posted_url: string | null }[];
  captions: { body: string }[];
  founder_sources: { source_url: string; source_title: string }[];
};

export type Insight = {
  slug: string;
  title: string;
  format: 'deep_dive' | 'single_stat' | null;
  date: string;
  excerpt: string;
  body?: string;
  postedUrl?: string | null;
  sources?: { title: string; url: string }[];
};

const json = (body: unknown, status = 200, cache = true) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      ...(cache ? { 'cache-control': 'public, s-maxage=600, stale-while-revalidate=3600' } : {}),
    },
  });

const slugify = (title: string, id: string) =>
  `${title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 70)
    .replace(/-$/, '')}-${id.slice(0, 6)}`;

function excerptOf(body: string) {
  const first = body.split(/\n\s*\n/).find((p) => p.trim() && !p.trim().startsWith('-')) ?? body;
  const text = first.replace(/\s+/g, ' ').trim();
  return text.length > 220 ? `${text.slice(0, 217).replace(/\s+\S*$/, '')}…` : text;
}

/** Sources from Content Studio's saved links, falling back to the "Sources:" first comment. */
function sourcesOf(row: Row) {
  const seen = new Set<string>();
  const out: { title: string; url: string }[] = [];
  for (const s of row.founder_sources ?? []) {
    if (!seen.has(s.source_url)) {
      seen.add(s.source_url);
      out.push({ title: s.source_title || new URL(s.source_url).hostname, url: s.source_url });
    }
  }
  if (!out.length && row.first_comment) {
    for (const line of row.first_comment.split('\n')) {
      const m = line.match(/^(.*?):\s*(https?:\/\/\S+)\s*$/);
      if (m && !seen.has(m[2])) {
        seen.add(m[2]);
        out.push({ title: m[1].trim(), url: m[2] });
      }
    }
  }
  return out;
}

export async function GET(request: Request) {
  const { CONTENT_STUDIO_URL, CONTENT_STUDIO_SERVICE_KEY } = process.env;
  if (!CONTENT_STUDIO_URL || !CONTENT_STUDIO_SERVICE_KEY) return json({ posts: [] }, 200, false);

  const select =
    'id,title,format,founder_date,first_comment,' +
    'scheduled_posts(posted_at,posted_url),captions(body),founder_sources(source_url,source_title)';
  const params = new URLSearchParams({
    select,
    source: 'eq.founder',
    is_test: 'eq.false',
    'scheduled_posts.platform': 'eq.linkedin',
    'scheduled_posts.status': 'eq.posted',
    'captions.platform': 'eq.linkedin',
    'captions.is_selected': 'eq.true',
  });

  const key = CONTENT_STUDIO_SERVICE_KEY;
  const res = await fetch(`${CONTENT_STUDIO_URL}/rest/v1/content_items?${params}`, {
    headers: {
      apikey: key,
      // Legacy service_role keys are JWTs; newer sb_secret_ keys only go in apikey.
      ...(key.startsWith('eyJ') ? { authorization: `Bearer ${key}` } : {}),
    },
  });
  if (!res.ok) {
    console.error('insights fetch failed', res.status, await res.text());
    return json({ posts: [] }, 200, false);
  }

  const rows = (await res.json()) as Row[];
  const posts = rows
    .map((r) => {
      const posted = (r.scheduled_posts ?? []).filter((p) => p.posted_at).sort((a, b) => (a.posted_at! < b.posted_at! ? -1 : 1))[0];
      // On the site the sources are listed under the post, so drop LinkedIn's pointer to the comments.
      const body = (r.captions?.[0]?.body ?? '').replace(/\n*\s*sources (are )?in the (first )?comments?\.?\s*$/i, '').trim();
      if (!posted || !body || /REWRITE/.test(body)) return null;
      return { row: r, posted, body };
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((a, b) => (a.posted.posted_at! > b.posted.posted_at! ? -1 : 1));

  const slug = new URL(request.url).searchParams.get('slug');
  if (slug) {
    const hit = posts.find((p) => slugify(p.row.title, p.row.id) === slug);
    if (!hit) return json({ error: 'Not found' }, 404);
    const post: Insight = {
      slug,
      title: hit.row.title,
      format: hit.row.format,
      date: hit.posted.posted_at!,
      excerpt: excerptOf(hit.body),
      body: hit.body,
      postedUrl: hit.posted.posted_url,
      sources: sourcesOf(hit.row),
    };
    return json({ post });
  }

  const list: Insight[] = posts.map((p) => ({
    slug: slugify(p.row.title, p.row.id),
    title: p.row.title,
    format: p.row.format,
    date: p.posted.posted_at!,
    excerpt: excerptOf(p.body),
  }));
  return json({ posts: list });
}
