import { insurance } from '../content/insurance';
import { CtaLink } from '../components/ui/CtaLink';
import { LiveTag } from '../components/ui/LiveTag';
import { usePageMeta } from '../lib/usePageMeta';
import { meta } from '../content/site';

export function Insurance() {
  usePageMeta(meta.insurance);
  const { hero, jobs, proof, audit, faq } = insurance;

  return (
    <>
      {/* Hero */}
      <section className="bg-zen-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 pb-20 pt-12 md:px-8 md:pb-24 md:pt-16">
          <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#A99FFF]">{hero.eyebrow}</p>
          <h1 className="max-w-4xl font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-[56px]">
            {hero.headline}
          </h1>
          <p className="max-w-2xl text-lg leading-relaxed text-zen-mist md:text-xl">{hero.subhead}</p>
          <div className="mt-1 flex flex-col gap-3 sm:flex-row">
            <CtaLink to={hero.primary.to}>{hero.primary.label}</CtaLink>
            <CtaLink to={hero.secondary.to} variant="outline-dark">{hero.secondary.label}</CtaLink>
          </div>
          <ul className="mt-4 flex flex-wrap gap-2.5" aria-label="Lines we serve">
            {hero.lines.map((l) => (
              <li key={l} className="rounded-full border border-zen-line px-3.5 py-2 text-sm text-zen-mist">{l}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Four jobs */}
      <section className="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-16 md:px-8 md:py-20">
        <div className="flex max-w-3xl flex-col gap-3">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{jobs.heading}</h2>
          <p className="text-lg leading-relaxed text-zen-muted">{jobs.lead}</p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {jobs.items.map((j) => (
            <div key={j.title} className="flex flex-col gap-2.5 rounded-[18px] border border-zen-border bg-white p-7">
              <p className="text-[13px] font-semibold text-zen-violet-dark">
                {j.eyebrow}
                {j.live && <LiveTag />}
              </p>
              <h3 className="font-display text-2xl font-bold">{j.title}</h3>
              <p className="leading-relaxed text-zen-muted">{j.body}</p>
              {j.cta && (
                <CtaLink to={j.cta.to} variant="light" className="mt-3 self-start">
                  {j.cta.label}
                </CtaLink>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Pilot proof: hidden until the attorney OKs it */}
      {proof.published && (
        <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <div className="flex flex-col gap-6 rounded-[20px] border border-zen-border bg-white p-8 md:p-10">
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-zen-violet-dark">{proof.label}</p>
              <h2 className="font-display text-[30px] font-bold">{proof.heading}</h2>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              {proof.items.map((p) => (
                <div key={p.title} className="flex flex-col gap-2 rounded-2xl bg-zen-page p-6">
                  <h3 className="font-display text-lg font-bold">{p.title}</h3>
                  <p className="leading-relaxed text-zen-muted">{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Audit */}
      <section className="bg-zen-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-5 py-16 md:px-8 md:py-20">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
            <h2 className="font-display text-3xl font-bold md:text-[38px]">{audit.heading}</h2>
            <p className="text-lg leading-relaxed text-zen-mist">{audit.body}</p>
            <p className="text-[15px] text-zen-dim">{audit.fine}</p>
          </div>
          <CtaLink
            to={audit.cta.to}
            variant="text"
            className="flex min-w-0 flex-[1_1_360px] flex-col items-center gap-4 rounded-[18px] border-2 border-dashed border-[#4A538A] px-7 py-12 !text-white hover:border-[#A99FFF]"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#A99FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
            <span className="font-display text-[22px]">{audit.cta.label}</span>
            <span className="rounded-[10px] bg-zen-violet px-5 py-3">Open the audit</span>
          </CtaLink>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">Questions agency owners ask</h2>
        <div className="flex flex-col divide-y divide-zen-border rounded-[18px] border border-zen-border bg-white">
          {faq.map((f) => (
            <details key={f.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-xl text-zen-violet-dark transition-transform group-open:rotate-45" aria-hidden="true">+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-zen-muted">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
