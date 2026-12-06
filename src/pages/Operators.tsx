import { operators } from '../content/operators';
import { meta } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';
import { CtaLink } from '../components/ui/CtaLink';
import { CtaBand, PageHero, SectionHeading, Shot } from '../components/ui/Blocks';

export function Operators() {
  usePageMeta(meta.operators);
  const { hero, features, story, notVending, closing } = operators;

  return (
    <>
      <PageHero {...hero} />

      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 py-16 md:px-8 md:py-20">
        <SectionHeading>{features.heading}</SectionHeading>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.items.map((f) => (
            <div key={f.title} className="flex flex-col gap-2.5 rounded-[18px] border border-zen-border/70 bg-white p-7 shadow-card">
              <h3 className="font-display text-xl font-extrabold">{f.title}</h3>
              <p className="leading-relaxed text-zen-muted">{f.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <div className="flex flex-wrap items-center gap-10 rounded-3xl border border-zen-border/70 bg-white p-7 shadow-card md:p-10">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-4">
            <p className="text-[13px] font-semibold text-[#0E8A63]">{story.label}</p>
            <h2 className="font-display text-3xl font-extrabold leading-tight">{story.heading}</h2>
            {story.body.map((p) => (
              <p key={p} className="leading-relaxed text-zen-muted">{p}</p>
            ))}
            <p className="text-sm text-[#6A7190]">{story.credit}</p>
          </div>
          <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-4">
            {story.images.map((i) => (
              <Shot key={i.src} src={i.src} alt={i.alt} />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-3xl border border-zen-border/70 bg-white p-8 shadow-card md:p-10">
          <div className="flex min-w-0 flex-[1_1_520px] flex-col gap-2">
            <h2 className="font-display text-2xl font-extrabold">{notVending.heading}</h2>
            <p className="leading-relaxed text-zen-muted">{notVending.body}</p>
          </div>
          <CtaLink to={notVending.cta.to} variant="secondary">
            {notVending.cta.label}
          </CtaLink>
        </div>
      </section>

      <CtaBand {...closing} />
    </>
  );
}
