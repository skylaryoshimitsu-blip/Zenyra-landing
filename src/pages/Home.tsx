import { home } from '../content/home';
import { meta, site } from '../content/site';
import { CtaLink } from '../components/ui/CtaLink';
import { LiveTag } from '../components/ui/LiveTag';
import { usePageMeta } from '../lib/usePageMeta';

const dot = { amber: 'bg-[#FFB547]', violet: 'bg-zen-violet', mint: 'bg-zen-mint' } as const;
const routerTone = ['text-zen-violet-dark', 'text-[#0E8A63]', 'text-[#B4570B]'];

export function Home() {
  usePageMeta(meta.home);
  const { hero, router, idea, products, work, founder, closing } = home;
  const cases = work.cases.filter((c) => c.published);

  return (
    <>
      {/* Hero */}
      <section className="bg-zen-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-12 px-5 pb-20 pt-12 md:gap-14 md:px-8 md:pb-24 md:pt-16">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-6">
            <p className="text-sm font-semibold uppercase tracking-[0.12em] text-[#A99FFF]">{hero.eyebrow}</p>
            <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl">{hero.headline}</h1>
            <p className="max-w-xl text-lg leading-relaxed text-zen-mist md:text-xl">{hero.subhead}</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <CtaLink to={hero.primary.to}>{hero.primary.label}</CtaLink>
              <CtaLink to={hero.secondary.to} variant="outline-dark">{hero.secondary.label}</CtaLink>
            </div>
            <p className="text-[15px] text-zen-dim">{site.originLine}</p>
          </div>

          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 rounded-[20px] border border-zen-line bg-zen-navy-2 p-6">
            <div className="flex items-center justify-between">
              <p className="font-display text-lg font-semibold">{hero.movesTitle}</p>
              <span className="rounded-full border border-zen-line px-2.5 py-1 text-xs text-zen-dim">{hero.movesTag}</span>
            </div>
            {hero.moves.map((m) => (
              <div key={m.title} className="flex items-start gap-3.5 rounded-xl bg-zen-navy p-4">
                <span className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${dot[m.tone]}`} aria-hidden="true" />
                <div>
                  <p className="font-semibold">{m.title}</p>
                  <p className="mt-1 text-sm text-zen-dim">{m.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Router */}
      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pb-10 pt-16 md:px-8 md:pt-20">
        <h2 className="font-display text-3xl font-bold md:text-4xl">{router.heading}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {router.cards.map((c, i) => (
            <CtaLink
              key={c.title}
              to={c.cta!.to}
              variant="text"
              className="flex flex-col gap-3 rounded-[18px] border border-zen-border bg-white p-7 !text-left !text-zen-ink hover:border-[#C9C3FF]"
            >
              <span className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${routerTone[i]}`}>{c.eyebrow}</span>
              <span className="font-display text-2xl font-bold">{c.title}</span>
              <span className="font-normal leading-relaxed text-zen-muted">{c.body}</span>
              <span className="mt-auto text-zen-violet-dark">{c.cta!.label}</span>
            </CtaLink>
          ))}
        </div>
      </section>

      {/* The idea */}
      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-14 md:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{idea.heading}</h2>
          <p className="text-lg leading-relaxed text-zen-muted">{idea.body}</p>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {idea.steps.map((s, i) => (
            <div key={s.title} className="flex flex-col gap-2.5 rounded-[18px] border border-zen-border bg-white p-7">
              <p className="font-display text-4xl font-bold text-[#8F84F0]" aria-hidden="true">0{i + 1}</p>
              <h3 className="font-display text-[22px] font-bold">{s.title}</h3>
              <p className="leading-relaxed text-zen-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section className="border-y border-zen-border bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:px-8">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{products.heading}</h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.items.map((p) => (
              <div key={p.title} className="flex flex-col gap-2 rounded-2xl border border-zen-border p-5">
                <p className="text-[13px] text-[#6A7190]">
                  {p.eyebrow}
                  {p.live && <LiveTag />}
                </p>
                <h3 className="font-display text-lg font-bold">{p.title}</h3>
                {p.cta && (
                  <CtaLink to={p.cta.to} variant="text" className="mt-auto pt-2 !text-left text-[15px]">
                    {p.cta.label}
                  </CtaLink>
                )}
              </div>
            ))}
          </div>
          <div className="mt-2 flex flex-col gap-4">
            <h3 className="font-display text-[22px] font-bold">{products.servicesHeading}</h3>
            <ul className="flex flex-wrap gap-2.5">
              {products.services.map((s) => (
                <li key={s} className="rounded-full bg-zen-violet-soft px-4 py-2.5 font-medium text-[#2E2596]">{s}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Work: renders only approved case studies */}
      {cases.length > 0 && (
        <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:px-8">
          <h2 className="font-display text-3xl font-bold md:text-4xl">{work.heading}</h2>
          <div className="grid gap-5 md:grid-cols-2">
            {cases.map((c) => (
              <article key={c.label} className="overflow-hidden rounded-[18px] border border-zen-border bg-white">
                <div className="flex h-48 items-center justify-center bg-[#E9EBF5] text-sm text-[#6A7190]">{c.imageNote}</div>
                <div className="flex flex-col gap-2 p-6">
                  <p className="text-[13px] font-semibold text-zen-violet-dark">{c.label}</p>
                  <h3 className="font-display text-[22px] font-bold">{c.title}</h3>
                  {c.body && <p className="leading-relaxed text-zen-muted">{c.body}</p>}
                  {c.credit && <p className="text-sm text-[#6A7190]">{c.credit}</p>}
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Founder note */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <figure className="flex flex-wrap items-center gap-8 rounded-[20px] border border-zen-border bg-white p-8 md:p-10">
          <div className="flex h-24 w-24 flex-none items-center justify-center rounded-full bg-[#E9EBF5]">
            <img src="/brand/zenyra-mark.png" alt="" className="h-10 w-auto" />
          </div>
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-3">
            <blockquote className="text-lg leading-relaxed md:text-xl">“{founder.quote}”</blockquote>
            <figcaption className="font-semibold">{founder.name}</figcaption>
          </div>
        </figure>
      </section>

      {/* Closing */}
      <section className="bg-zen-navy text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 px-5 py-16 md:px-8 md:py-20">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3">
            <h2 className="font-display text-3xl font-bold md:text-[40px]">{closing.heading}</h2>
            <p className="text-lg leading-relaxed text-zen-mist">{closing.body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink to={closing.primary.to}>{closing.primary.label}</CtaLink>
            <CtaLink to={closing.secondary.to} variant="outline-dark">{closing.secondary.label}</CtaLink>
          </div>
        </div>
      </section>
    </>
  );
}
