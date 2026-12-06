import { about } from '../content/about';
import { meta } from '../content/site';
import { usePageMeta } from '../lib/usePageMeta';
import { CtaBand, PageHero, SectionHeading } from '../components/ui/Blocks';

export function About() {
  usePageMeta(meta.about);
  const { hero, story, name, principles, closing } = about;

  return (
    <>
      <PageHero {...hero} />

      <section className="mx-auto max-w-3xl px-5 py-16 md:px-8 md:py-20">
        <div className="flex flex-col gap-6 rounded-3xl border border-zen-border/70 bg-white p-8 shadow-card md:p-12">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#EEF0FB]">
            <img src="/brand/zenyra-mark.png" alt="" className="h-9 w-auto" />
          </div>
          {story.map((p) => (
            <p key={p} className="text-lg leading-relaxed md:text-xl md:leading-relaxed">{p}</p>
          ))}
          <p className="font-semibold">{name}</p>
        </div>
      </section>

      <section className="mx-auto flex max-w-6xl flex-col gap-8 px-5 pb-16 md:px-8">
        <SectionHeading>{principles.heading}</SectionHeading>
        <div className="grid gap-4 md:grid-cols-3">
          {principles.items.map((p) => (
            <div key={p.title} className="flex flex-col gap-2.5 rounded-[18px] border border-zen-border/70 bg-white p-7 shadow-card">
              <h3 className="font-display text-xl font-extrabold">{p.title}</h3>
              <p className="leading-relaxed text-zen-muted">{p.body}</p>
            </div>
          ))}
        </div>
      </section>

      <CtaBand {...closing} />
    </>
  );
}
