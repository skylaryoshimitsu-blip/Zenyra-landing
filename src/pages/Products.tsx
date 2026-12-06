import { products } from '../content/products';
import { meta } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';
import { CtaLink } from '../components/ui/CtaLink';
import { LiveTag } from '../components/ui/LiveTag';
import { Check, CtaBand, PageHero, Shot } from '../components/ui/Blocks';

export function Products() {
  usePageMeta(meta.products);
  const { hero, items, closing } = products;

  return (
    <>
      <PageHero {...hero} />

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:px-8 md:py-20">
        {items.map((p, i) => (
          <section
            key={p.name}
            className="flex flex-wrap items-center gap-10 rounded-3xl border border-zen-border/70 bg-white p-7 shadow-card md:p-10"
          >
            <div className={`flex min-w-0 flex-[1_1_360px] flex-col gap-4 ${i % 2 && p.image ? 'md:order-2' : ''}`}>
              <p className="text-[13px] font-semibold text-zen-violet-dark">
                {p.name}
                {p.live && <LiveTag />}
              </p>
              <h2 className="font-display text-3xl font-extrabold leading-tight">{p.job}</h2>
              <ul className="flex flex-col gap-3">
                {p.outcomes.map((o) => (
                  <li key={o} className="flex gap-3 leading-relaxed text-zen-muted">
                    <Check />
                    {o}
                  </li>
                ))}
              </ul>
              <div className="mt-2">
                <CtaLink to={p.cta?.to ?? '/book'} variant={p.cta ? 'primary' : 'secondary'}>
                  {p.cta?.label ?? 'Book a demo'}
                </CtaLink>
              </div>
            </div>
            {p.image && <Shot src={p.image} alt={p.imageAlt ?? ''} className="min-w-0 flex-[1_1_460px]" />}
          </section>
        ))}
      </div>

      <CtaBand {...closing} />
    </>
  );
}
