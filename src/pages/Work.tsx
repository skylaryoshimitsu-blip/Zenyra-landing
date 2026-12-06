import { work } from '../content/work';
import { meta } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';
import { CtaBand, PageHero, Shot } from '../components/ui/Blocks';

export function Work() {
  usePageMeta(meta.work);
  const { hero, cases, closing } = work;

  return (
    <>
      <PageHero {...hero} />

      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-16 md:px-8 md:py-20">
        {cases.map((c) => (
          <article key={c.label} className="flex flex-wrap gap-10 rounded-3xl border border-zen-border/70 bg-white p-7 shadow-card md:p-10">
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
              <div className="flex flex-col gap-2">
                <p className="text-[13px] font-semibold text-zen-violet-dark">{c.label}</p>
                <h2 className="font-display text-3xl font-extrabold leading-tight">{c.title}</h2>
              </div>
              <dl className="flex flex-col gap-4">
                {[
                  ['The situation', c.situation],
                  ['What we built', c.built],
                  ['What changed', c.changed],
                ].map(([k, v]) => (
                  <div key={k}>
                    <dt className="text-sm font-semibold uppercase tracking-[0.08em] text-zen-ink">{k}</dt>
                    <dd className="mt-1 leading-relaxed text-zen-muted">{v}</dd>
                  </div>
                ))}
              </dl>
              {c.credit && <p className="text-sm text-[#6A7190]">{c.credit}</p>}
            </div>
            <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
              {c.images.map((i) => (
                <Shot key={i.src} src={i.src} alt={i.alt} />
              ))}
              {c.note && <p className="text-sm text-[#6A7190]">{c.note}</p>}
            </div>
          </article>
        ))}
      </div>

      <CtaBand {...closing} />
    </>
  );
}
