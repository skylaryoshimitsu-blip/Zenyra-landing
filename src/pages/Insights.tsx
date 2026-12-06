import { meta } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';
import { useInsights } from '../lib/insights';
import { InsightCard } from '../components/InsightCard';
import { CtaBand, PageHero } from '../components/ui/Blocks';

export function Insights() {
  usePageMeta(meta.insights);
  const posts = useInsights();

  return (
    <>
      <PageHero
        eyebrow="Insights"
        headline="What's moving in Medicare,"
        headlineAccent="and what it means for your floor."
        subhead="Data-driven notes for Medicare agency owners: commissions, carriers, enrollment and the numbers behind them. Sources on every post."
      />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        {posts === null && <p className="text-zen-muted">Loading…</p>}
        {posts?.length === 0 && (
          <div className="mx-auto max-w-2xl rounded-3xl border border-zen-border/70 bg-white p-10 text-center shadow-card">
            <h2 className="font-display text-2xl font-extrabold">The first insight publishes this week.</h2>
            <p className="mt-3 leading-relaxed text-zen-muted">New posts go up every Tuesday and Thursday. In the meantime, run the free audit on your own numbers.</p>
          </div>
        )}
        {!!posts?.length && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p) => (
              <InsightCard key={p.slug} post={p} />
            ))}
          </div>
        )}
      </section>

      <CtaBand
        heading="See what your own numbers say."
        body="Drop in one month of submissions and get your top three moves in seconds."
        primary={{ label: 'Start my free audit', to: '/audit' }}
        secondary={{ label: 'Book a call', to: '/book' }}
      />
    </>
  );
}
