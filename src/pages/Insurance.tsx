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
      <section className="bg-hero">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-16 pt-14 text-center md:px-8 md:pb-20 md:pt-20">
          <p className="rounded-full border border-[#D9DEF7] bg-white/80 px-4 py-2 text-sm font-medium text-zen-blue">{hero.eyebrow}</p>
          <h1 className="font-display mt-7 max-w-5xl text-[40px] font-extrabold leading-[1.05] md:text-7xl">
            {hero.headline} <span className="text-gradient">{hero.headlineAccent}</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zen-muted md:text-2xl md:leading-relaxed">{hero.subhead}</p>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <CtaLink to={hero.primary.to}>{hero.primary.label} →</CtaLink>
            <CtaLink to={hero.secondary.to} variant="secondary">{hero.secondary.label}</CtaLink>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-2.5" aria-label="Lines we serve">
            {hero.lines.map((l) => (
              <li key={l} className="rounded-full border border-zen-border bg-white px-3.5 py-2 text-sm text-zen-muted shadow-card">{l}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Four jobs */}
      <section className="mx-auto flex max-w-6xl flex-col gap-7 px-5 py-16 md:px-8 md:py-20">
        <div className="flex max-w-3xl flex-col gap-3">
          <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[44px]">{jobs.heading}</h2>
          <p className="text-lg leading-relaxed text-zen-muted">{jobs.lead}</p>
        </div>
        <div className="grid items-start gap-4 md:grid-cols-2">
          {jobs.items.map((j) => (
            <div key={j.title} className="flex flex-col overflow-hidden rounded-[18px] border border-zen-border/70 bg-white shadow-card">
              {j.image && <img src={j.image} alt="" loading="lazy" className="h-56 w-full border-b border-zen-border/70 object-cover object-top" />}
              <div className="flex flex-1 flex-col gap-2.5 p-7">
              <p className="text-[13px] font-semibold text-zen-violet-dark">
                {j.eyebrow}
                {j.live && <LiveTag />}
              </p>
              <h3 className="font-display text-2xl font-extrabold">{j.title}</h3>
              <p className="leading-relaxed text-zen-muted">{j.body}</p>
              {j.cta && (
                <CtaLink to={j.cta.to} variant="primary" className="mt-3 self-start">
                  {j.cta.label}
                </CtaLink>
              )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Pilot proof: hidden until the attorney OKs it */}
      {proof.published && (
        <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
          <div className="flex flex-col gap-6 rounded-[20px] border border-zen-border/70 bg-white shadow-card p-8 md:p-10">
            <div className="flex flex-col gap-2">
              <p className="text-[13px] font-semibold text-zen-violet-dark">{proof.label}</p>
              <h2 className="font-display text-[30px] font-extrabold">{proof.heading}</h2>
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
      <section className="px-5 md:px-8">
        <div className="bg-gradient-brand mx-auto flex max-w-6xl flex-wrap items-center gap-10 rounded-3xl px-7 py-12 text-white md:px-12 md:py-14">
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
            <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[40px]">{audit.heading}</h2>
            <p className="text-lg leading-relaxed text-white/85">{audit.body}</p>
            <p className="text-[15px] text-white/70">{audit.fine}</p>
          </div>
          <CtaLink
            to={audit.cta.to}
            variant="text"
            className="flex min-w-0 flex-[1_1_360px] flex-col items-center gap-4 rounded-[18px] border-2 border-dashed border-white/50 bg-white/10 px-7 py-12 !text-white hover:bg-white/15"
          >
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3" />
            </svg>
            <span className="font-display text-[22px] font-bold">{audit.cta.label}</span>
            <span className="rounded-[10px] bg-white px-5 py-3 text-[#4338CA]">Open the audit</span>
          </CtaLink>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto flex max-w-3xl flex-col gap-6 px-5 py-16 md:px-8 md:py-20">
        <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[44px]">Questions agency owners ask</h2>
        <div className="flex flex-col divide-y divide-zen-border rounded-[18px] border border-zen-border/70 bg-white shadow-card">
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
