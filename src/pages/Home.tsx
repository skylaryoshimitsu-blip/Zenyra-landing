import { home } from '../content/home';
import { meta, site } from '../content/site';
import { CtaLink } from '../components/ui/CtaLink';
import { LiveTag } from '../components/ui/LiveTag';
import { usePageMeta } from '../lib/usePageMeta';
import { useInsights } from '../lib/insights';
import { InsightCard } from '../components/InsightCard';

const dot = { amber: 'bg-[#FFB547]', violet: 'bg-zen-violet', mint: 'bg-zen-mint' } as const;
const routerTone = ['text-zen-violet-dark', 'text-[#0E8A63]', 'text-[#B4570B]'];

export function Home() {
  usePageMeta(meta.home);
  const { hero, router, idea, products, work, founder, closing } = home;
  const cases = work.cases.filter((c) => c.published);
  const insights = useInsights();

  return (
    <>
      {/* Hero */}
      <section className="bg-hero">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-5 pb-16 pt-14 text-center md:px-8 md:pb-20 md:pt-20">
          <p className="inline-flex items-center gap-2 rounded-full border border-[#D9DEF7] bg-white/80 px-4 py-2 text-sm font-medium text-zen-blue">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 3l1.8 4.7L18.5 9.5l-4.7 1.8L12 16l-1.8-4.7L5.5 9.5l4.7-1.8z" /><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z" /></svg>
            {hero.eyebrow}
          </p>
          <h1 className="font-display mt-7 max-w-4xl text-[40px] font-extrabold leading-[1.05] md:text-7xl">
            {hero.headline} <span className="text-gradient">{hero.headlineAccent}</span>
          </h1>
          <p className="mt-6 max-w-3xl text-lg leading-relaxed text-zen-muted md:text-2xl md:leading-relaxed">{hero.subhead}</p>
          <div className="mt-9 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
            <CtaLink to={hero.primary.to}>{hero.primary.label} →</CtaLink>
            <CtaLink to={hero.secondary.to} variant="secondary">{hero.secondary.label}</CtaLink>
          </div>
          <p className="mt-5 text-[15px] text-zen-muted">{site.originLine}</p>

          <dl className="mt-14 grid w-full max-w-5xl grid-cols-2 gap-y-8 rounded-3xl border border-zen-border/70 bg-white px-6 py-8 shadow-card md:grid-cols-4">
            {hero.stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-2 px-3">
                <dt className="sr-only">{s.label}</dt>
                <dd className="font-display text-gradient text-4xl font-extrabold md:text-5xl">{s.value}</dd>
                <dd className="text-sm leading-snug text-zen-muted md:text-[15px]">{s.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Router */}
      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pb-10 pt-16 md:px-8 md:pt-20">
        <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[44px]">{router.heading}</h2>
        <div className="grid gap-5 md:grid-cols-3">
          {router.cards.map((c, i) => (
            <CtaLink
              key={c.title}
              to={c.cta!.to}
              variant="text"
              className="flex flex-col gap-3 rounded-[18px] border border-zen-border/70 bg-white shadow-card p-7 !text-left !text-zen-ink hover:border-[#C9C3FF]"
            >
              <span className={`text-[13px] font-semibold uppercase tracking-[0.08em] ${routerTone[i]}`}>{c.eyebrow}</span>
              <span className="font-display text-2xl font-extrabold">{c.title}</span>
              <span className="font-normal leading-relaxed text-zen-muted">{c.body}</span>
              <span className="mt-auto text-zen-violet-dark">{c.cta!.label}</span>
            </CtaLink>
          ))}
        </div>
      </section>

      {/* The idea */}
      <section className="mx-auto flex max-w-6xl flex-wrap items-center gap-10 px-5 py-14 md:px-8">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-6">
          <div className="flex flex-col gap-3">
            <h2 className="font-display text-3xl font-extrabold md:text-[44px] md:leading-[1.1]">{idea.heading}</h2>
            <p className="text-lg leading-relaxed text-zen-muted">{idea.body}</p>
          </div>
          <ol className="flex flex-col gap-4">
            {idea.steps.map((s, i) => (
              <li key={s.title} className="flex gap-4">
                <span className="font-display text-gradient text-2xl font-extrabold" aria-hidden="true">0{i + 1}</span>
                <div>
                  <h3 className="font-display text-lg font-bold">{s.title}</h3>
                  <p className="leading-relaxed text-zen-muted">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 rounded-3xl border border-zen-border/70 bg-white p-6 shadow-card">
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-bold">{hero.movesTitle}</p>
            <span className="rounded-full border border-zen-border px-2.5 py-1 text-xs text-zen-muted">{hero.movesTag}</span>
          </div>
          {hero.moves.map((m) => (
            <div key={m.title} className="flex items-start gap-3.5 rounded-xl bg-zen-page p-4">
              <span className={`mt-1.5 h-2.5 w-2.5 flex-none rounded-full ${dot[m.tone]}`} aria-hidden="true" />
              <div>
                <p className="font-semibold">{m.title}</p>
                <p className="mt-1 text-sm text-zen-muted">{m.note}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Products */}
      <section>
        <div className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[44px]">{products.heading}</h2>
            <CtaLink to="/products" variant="text">All products →</CtaLink>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {products.items.map((p) => (
              <div key={p.title} className="flex flex-col gap-2 rounded-2xl border border-zen-border/70 bg-white p-5 shadow-card">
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
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[44px]">{work.heading}</h2>
            <CtaLink to="/work" variant="text">See all work →</CtaLink>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {cases.map((c) => (
              <article key={c.label} className="overflow-hidden rounded-[18px] border border-zen-border/70 bg-white shadow-card">
                {c.image && <img src={c.image} alt="" className="h-48 w-full object-cover object-top" loading="lazy" />}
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

      {/* Latest insights: shows once at least one post is published */}
      {!!insights?.length && (
        <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[44px]">Latest insights</h2>
            <CtaLink to="/insights" variant="text">All insights →</CtaLink>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {insights.slice(0, 3).map((p) => (
              <InsightCard key={p.slug} post={p} />
            ))}
          </div>
        </section>
      )}

      {/* Founder note */}
      <section className="mx-auto max-w-6xl px-5 py-14 md:px-8">
        <figure className="flex flex-wrap items-center gap-8 rounded-[20px] border border-zen-border/70 bg-white shadow-card p-8 md:p-10">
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
      <section className="px-5 pb-16 md:px-8">
        <div className="bg-gradient-brand mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-8 rounded-3xl px-7 py-12 text-white md:px-12 md:py-14">
          <div className="flex min-w-0 flex-[1_1_480px] flex-col gap-3">
            <h2 className="font-display text-3xl font-extrabold leading-tight md:text-[40px]">{closing.heading}</h2>
            <p className="text-lg leading-relaxed text-white/85">{closing.body}</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <CtaLink to={closing.primary.to} variant="white">{closing.primary.label}</CtaLink>
            <CtaLink to={closing.secondary.to} variant="on-color">{closing.secondary.label}</CtaLink>
          </div>
        </div>
      </section>
    </>
  );
}
