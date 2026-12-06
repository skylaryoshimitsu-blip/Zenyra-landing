import { meta, site } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';

export function Book() {
  usePageMeta(meta.book);
  const embed = `${site.bookingUrl}?embed=true&layout=month_view&theme=light`;

  return (
    <>
      <section className="bg-zen-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 pb-12 pt-10 md:px-8 md:pt-14">
          <h1 className="font-display text-4xl font-bold tracking-tight md:text-5xl">Book a call</h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zen-mist">
            30 minutes on your agency or operation: where the numbers are leaking and what we'd build first.
          </p>
        </div>
      </section>
      <section className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 md:px-8">
        <div className="overflow-hidden rounded-[20px] border border-zen-border bg-white">
          <iframe
            src={embed}
            title="Book a 30-minute call with Zenyra Intelligence"
            className="h-[720px] w-full border-0"
            loading="lazy"
          />
        </div>
        <p className="text-sm text-zen-muted">
          Calendar not loading?{' '}
          <a href={site.bookingUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-zen-violet-dark">
            Open it on Cal.com
          </a>{' '}
          or email{' '}
          <a href={`mailto:${site.email}`} className="font-semibold text-zen-violet-dark">
            {site.email}
          </a>
          .
        </p>
      </section>
    </>
  );
}
