import { useState } from 'react';
import { meta, site } from '../content/site';
import { LEGAL_VERSION } from '../content/legal';
import { usePageMeta } from '../lib/usePageMeta';
import { TermsCheckbox } from '../components/ui/TermsCheckbox';

const STORE_KEY = `zen-consent-${LEGAL_VERSION}`;

function savedConsent(): string | null {
  try {
    return sessionStorage.getItem(STORE_KEY);
  } catch {
    return null;
  }
}

export function Book() {
  usePageMeta(meta.book);
  // consentId: '' means agreed but the record didn't save; null means not agreed yet.
  const [consentId, setConsentId] = useState<string | null>(savedConsent);
  const [checked, setChecked] = useState(false);
  const [sending, setSending] = useState(false);

  async function agree() {
    if (!checked) return;
    setSending(true);
    let id = '';
    try {
      const r = await fetch('/api/consent', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ context: 'booking', version: LEGAL_VERSION, page: '/book' }),
      });
      if (r.ok) id = ((await r.json()) as { id?: string }).id ?? '';
    } catch {
      // Never block a booking on the log. Cal.com's own required checkbox still records agreement.
    }
    try {
      sessionStorage.setItem(STORE_KEY, id);
    } catch {
      /* storage unavailable */
    }
    setConsentId(id);
    setSending(false);
  }

  const params = new URLSearchParams({ embed: 'true', layout: 'month_view', theme: 'light' });
  params.set('metadata[terms_version]', LEGAL_VERSION);
  if (consentId) params.set('metadata[consent_id]', consentId);
  const calUrl = `${site.bookingUrl}?${params.toString()}`;

  return (
    <>
      <section className="bg-hero">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-12 pt-10 md:px-8 md:pt-14">
          <h1 className="font-display text-4xl font-extrabold tracking-tight md:text-5xl">Book a call</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zen-muted">
            30 minutes on your agency or operation: where the numbers are leaking and what we'd build first.
          </p>
        </div>
      </section>
      <section className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:px-8">
        {consentId === null ? (
          <div className="flex max-w-2xl flex-col gap-4 rounded-[20px] border border-zen-border bg-white p-6 shadow-card md:p-8">
            <h2 className="font-display text-xl font-bold">Before you pick a time</h2>
            <p className="leading-relaxed text-zen-muted">
              Demos show unreleased features and confidential work. Please review and agree to our terms to continue.
            </p>
            <TermsCheckbox id="book-terms" checked={checked} onChange={setChecked} />
            <button
              type="button"
              onClick={agree}
              disabled={!checked || sending}
              className="self-start rounded-xl bg-gradient-brand px-7 py-4 font-semibold text-white shadow-lg shadow-indigo-500/25 transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-50"
            >
              {sending ? 'One moment…' : 'Continue to calendar'}
            </button>
          </div>
        ) : (
          <>
            <div className="overflow-hidden rounded-[20px] border border-zen-border bg-white">
              <iframe
                src={calUrl}
                title="Book a 30-minute call with Zenyra Intelligence"
                className="h-[720px] w-full border-0"
                loading="lazy"
              />
            </div>
            <p className="text-sm text-zen-muted">
              Calendar not loading?{' '}
              <a href={calUrl.replace('embed=true&', '')} target="_blank" rel="noopener noreferrer" className="font-semibold text-zen-violet-dark">
                Open it on Cal.com
              </a>{' '}
              or email{' '}
              <a href={`mailto:${site.email}`} className="font-semibold text-zen-violet-dark">
                {site.email}
              </a>
              .
            </p>
          </>
        )}
      </section>
    </>
  );
}
