import { services } from '../content/services';
import { meta } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';
import { CtaBand, PageHero, SectionHeading } from '../components/ui/Blocks';

export function Services() {
  usePageMeta(meta.services);
  const { hero, items, process, closing } = services;

  return (
    <>
      <PageHero {...hero} />

      <section className="mx-auto max-w-6xl px-5 py-16 md:px-8 md:py-20">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {items.map((s, i) => (
            <div key={s.title} className="flex flex-col gap-3 rounded-[18px] border border-zen-border/70 bg-white p-7 shadow-card">
              <span className="font-display text-gradient text-2xl font-extrabold" aria-hidden="true">0{i + 1}</span>
              <h2 className="font-display text-xl font-extrabold">{s.title}</h2>
              <p className="leading-relaxed text-zen-muted">{s.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pb-16 md:px-8">
        <SectionHeading>{process.heading}</SectionHeading>
        <ol className="grid gap-4 md:grid-cols-4">
          {process.steps.map((s, i) => (
            <li key={s.title} className="flex flex-col gap-2 rounded-[18px] border border-zen-border/70 bg-white p-6 shadow-card">
              <span className="bg-gradient-brand flex h-9 w-9 items-center justify-center rounded-full font-bold text-white">{i + 1}</span>
              <h3 className="font-display mt-2 text-lg font-extrabold">{s.title}</h3>
              <p className="leading-relaxed text-zen-muted">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand {...closing} />
    </>
  );
}
