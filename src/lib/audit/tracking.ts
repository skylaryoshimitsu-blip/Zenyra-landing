// Where an audit visitor came from: their personal Pipeline code (?ref=)
// and LinkedIn post tags (?utm_source= &utm_campaign= &utm_content=).
// Kept for the browser session so it survives "Start over" and moving
// around the site before unlocking the report.
const KEY = 'zen_audit_tracking';
const FIELDS = ['ref', 'utm_source', 'utm_campaign', 'utm_content'] as const;

export type Tracking = Partial<Record<(typeof FIELDS)[number], string>>;

export function readTracking(): Tracking {
  const params = new URLSearchParams(window.location.search);
  const fromUrl: Tracking = {};
  for (const f of FIELDS) {
    const v = params.get(f)?.trim();
    if (v) fromUrl[f] = v.slice(0, 120);
  }
  try {
    if (Object.keys(fromUrl).length) {
      sessionStorage.setItem(KEY, JSON.stringify(fromUrl));
      return fromUrl;
    }
    const saved = sessionStorage.getItem(KEY);
    return saved ? (JSON.parse(saved) as Tracking) : {};
  } catch {
    return fromUrl;
  }
}
